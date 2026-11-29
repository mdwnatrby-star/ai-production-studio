"""Small durable runtime. Host agents call this API; they are not embedded in it."""
from __future__ import annotations

import hashlib
import json
from pathlib import Path
from typing import Any

from .artifacts import ArtifactStore
from .models import Artifact, Project, ProjectSpec
from .registry import CapabilityRegistry


class StudioRuntime:
    def __init__(self, root: str | Path, registry: CapabilityRegistry | None = None):
        self.root = Path(root)
        self.projects_dir = self.root / "projects"
        self.runs_dir = self.root / "runs"
        self.projects_dir.mkdir(parents=True, exist_ok=True)
        self.runs_dir.mkdir(parents=True, exist_ok=True)
        self.registry = registry or CapabilityRegistry()
        self.artifact_store = ArtifactStore(self.root / "artifacts")

    def create_project(self, spec: ProjectSpec) -> Project:
        project = Project(spec=spec)
        project.record("project.created", form=spec.form,
                       treatment=spec.treatment,
                       creative_language=spec.creative_language)
        self.save_project(project)
        return project

    def save_project(self, project: Project) -> Path:
        path = self.projects_dir / f"{project.id}.json"
        self._atomic_json(path, project.to_dict())
        return path

    def load_project(self, project_id: str) -> Project:
        if not project_id or Path(project_id).name != project_id:
            raise ValueError("invalid project id")
        path = self.projects_dir / f"{project_id}.json"
        return Project.from_dict(json.loads(path.read_text(encoding="utf-8")))

    def ingest_artifact(self, project_id: str, source: str | Path, *,
                        kind: str, created_by: str,
                        parent_artifact_ids: list[str] | None = None,
                        metadata: dict[str, Any] | None = None) -> Artifact:
        """Copy an output into durable studio storage and attach provenance."""
        project = self.load_project(project_id)
        artifact = self.artifact_store.ingest(
            project, source, kind=kind, created_by=created_by,
            parent_artifact_ids=parent_artifact_ids, metadata=metadata,
        )
        self.save_project(project)
        return artifact

    def list_projects(self) -> list[dict[str, Any]]:
        items = []
        for path in sorted(self.projects_dir.glob("*.json")):
            data = json.loads(path.read_text(encoding="utf-8"))
            items.append({"id": data["id"], "title": data["spec"]["title"],
                          "status": data["status"], "updated_at": data["updated_at"]})
        return items

    def run(self, project_id: str, capability_id: str,
            inputs: dict[str, Any], *, idempotency_key: str) -> dict[str, Any]:
        """Replay identical requests; reject key reuse with different inputs."""
        if not isinstance(idempotency_key, str) or not idempotency_key.strip():
            raise ValueError("idempotency_key is required")
        project = self.load_project(project_id)
        # Validate before creating a durable run record.
        capability = self.registry.get(capability_id)
        from .registry import validate_inputs
        validate_inputs(capability.input_schema, inputs)
        canonical_inputs = json.dumps(inputs, sort_keys=True, ensure_ascii=False,
                                      separators=(",", ":"), allow_nan=False)
        input_hash = hashlib.sha256(canonical_inputs.encode("utf-8")).hexdigest()
        key_material = f"{project_id}:{capability_id}:{idempotency_key}".encode()
        run_id = hashlib.sha256(key_material).hexdigest()
        run_path = self.runs_dir / f"{run_id}.json"
        if run_path.exists():
            existing = json.loads(run_path.read_text(encoding="utf-8"))
            if existing.get("input_sha256") != input_hash:
                raise ValueError("idempotency_key was already used with different inputs")
            if existing.get("status") in {"succeeded", "failed", "needs_input"}:
                return existing
            # An interrupted run is visible and is never silently replayed.
            raise RuntimeError(
                f"run {run_id} is {existing.get('status', 'unknown')}; inspect or recover it explicitly"
            )

        record = {"run_id": run_id, "project_id": project_id,
                  "capability_id": capability_id, "input_sha256": input_hash,
                  "status": "running", "output": {}, "artifacts": [],
                  "message": "", "checkpoint": "started"}
        self._atomic_json(run_path, record)
        project.record("capability.started", capability_id=capability_id,
                       run_id=run_id, input_sha256=input_hash)
        self.save_project(project)
        try:
            result = self.registry.invoke(capability_id, inputs,
                                          {"project_id": project_id, "run_id": run_id})
            record.update(status=result.status, output=result.output,
                          artifacts=result.artifacts, message=result.message,
                          checkpoint="completed")
        except Exception as exc:
            record.update(status="failed", message=f"{type(exc).__name__}: {exc}",
                          checkpoint="failed")
        self._atomic_json(run_path, record)
        project = self.load_project(project_id)
        project.record("capability.finished", run_id=run_id,
                       capability_id=capability_id, status=record["status"])
        self.save_project(project)
        return record

    @staticmethod
    def _atomic_json(path: Path, value: dict[str, Any]) -> None:
        temporary = path.with_suffix(path.suffix + ".tmp")
        temporary.write_text(json.dumps(value, indent=2, ensure_ascii=False,
                                        allow_nan=False), encoding="utf-8")
        temporary.replace(path)
