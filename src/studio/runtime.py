"""Small durable runtime. Host agents call this API; they are not embedded in it."""
from __future__ import annotations

import hashlib
import json
from pathlib import Path
from typing import Any

from .models import Project, ProjectSpec
from .registry import CapabilityRegistry


class StudioRuntime:
    def __init__(self, root: str | Path, registry: CapabilityRegistry | None = None):
        self.root = Path(root)
        self.projects_dir = self.root / "projects"
        self.runs_dir = self.root / "runs"
        self.projects_dir.mkdir(parents=True, exist_ok=True)
        self.runs_dir.mkdir(parents=True, exist_ok=True)
        self.registry = registry or CapabilityRegistry()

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
        path = self.projects_dir / f"{project_id}.json"
        return Project.from_dict(json.loads(path.read_text(encoding="utf-8")))

    def list_projects(self) -> list[dict[str, Any]]:
        items = []
        for path in sorted(self.projects_dir.glob("*.json")):
            data = json.loads(path.read_text(encoding="utf-8"))
            items.append({"id": data["id"], "title": data["spec"]["title"],
                          "status": data["status"], "updated_at": data["updated_at"]})
        return items

    def run(self, project_id: str, capability_id: str,
            inputs: dict[str, Any], *, idempotency_key: str) -> dict[str, Any]:
        """Replay a completed run for the same key; persist outcomes for recovery."""
        if not idempotency_key.strip():
            raise ValueError("idempotency_key is required")
        project = self.load_project(project_id)
        key_material = f"{project_id}:{capability_id}:{idempotency_key}".encode()
        run_id = hashlib.sha256(key_material).hexdigest()
        run_path = self.runs_dir / f"{run_id}.json"
        if run_path.exists():
            return json.loads(run_path.read_text(encoding="utf-8"))

        project.record("capability.started", capability_id=capability_id,
                       run_id=run_id)
        self.save_project(project)
        try:
            result = self.registry.invoke(capability_id, inputs,
                                          {"project_id": project_id, "run_id": run_id})
            record = {"run_id": run_id, "project_id": project_id,
                      "capability_id": capability_id, "status": result.status,
                      "output": result.output, "artifacts": result.artifacts,
                      "message": result.message}
        except Exception as exc:
            record = {"run_id": run_id, "project_id": project_id,
                      "capability_id": capability_id, "status": "failed",
                      "output": {}, "artifacts": [], "message": str(exc)}
        self._atomic_json(run_path, record)
        project = self.load_project(project_id)
        project.record("capability.finished", run_id=run_id,
                       capability_id=capability_id, status=record["status"])
        self.save_project(project)
        return record

    @staticmethod
    def _atomic_json(path: Path, value: dict[str, Any]) -> None:
        temporary = path.with_suffix(path.suffix + ".tmp")
        temporary.write_text(json.dumps(value, indent=2, ensure_ascii=False),
                             encoding="utf-8")
        temporary.replace(path)
