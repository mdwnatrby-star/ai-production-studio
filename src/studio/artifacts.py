"""Content-addressed artifact storage with lightweight production provenance."""
from __future__ import annotations

import hashlib
import mimetypes
import shutil
from pathlib import Path
from typing import Any

from .models import Artifact, Project


class ArtifactStore:
    def __init__(self, root: str | Path):
        self.root = Path(root)
        self.root.mkdir(parents=True, exist_ok=True)

    def ingest(self, project: Project, source: str | Path, *, kind: str,
               created_by: str, parent_artifact_ids: list[str] | None = None,
               metadata: dict[str, Any] | None = None) -> Artifact:
        source_path = Path(source)
        if not source_path.is_file():
            raise FileNotFoundError(source_path)
        if not kind.strip() or not created_by.strip():
            raise ValueError("kind and created_by are required")
        digest = hashlib.sha256(source_path.read_bytes()).hexdigest()
        suffix = source_path.suffix.lower()
        destination_dir = self.root / project.id
        destination_dir.mkdir(parents=True, exist_ok=True)
        destination = destination_dir / f"{digest}{suffix}"
        if not destination.exists():
            temporary = destination.with_suffix(destination.suffix + ".tmp")
            shutil.copyfile(source_path, temporary)
            if hashlib.sha256(temporary.read_bytes()).hexdigest() != digest:
                temporary.unlink(missing_ok=True)
                raise IOError("artifact checksum changed during ingestion")
            temporary.replace(destination)
        artifact = Artifact(
            name=source_path.name, kind=kind,
            uri=destination.relative_to(self.root).as_posix(),
            media_type=mimetypes.guess_type(source_path.name)[0]
                       or "application/octet-stream",
            sha256=digest,
            metadata={
                **(metadata or {}),
                "created_by": created_by,
                "parent_artifact_ids": list(parent_artifact_ids or []),
            },
        )
        project.add_artifact(artifact)
        return artifact
