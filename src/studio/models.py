"""Portable domain records; deliberately independent of any agent framework."""
from __future__ import annotations

from dataclasses import asdict, dataclass, field
from datetime import datetime, timezone
from typing import Any
from uuid import uuid4


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()


@dataclass(frozen=True)
class ProjectSpec:
    """Creative brief with independent dimensions and open-ended metadata."""
    title: str
    form: str
    treatment: str
    creative_language: str
    intent: str = ""
    audience: str = ""
    constraints: dict[str, Any] = field(default_factory=dict)
    metadata: dict[str, Any] = field(default_factory=dict)

    def __post_init__(self) -> None:
        for key in ("title", "form", "treatment", "creative_language"):
            if not getattr(self, key).strip():
                raise ValueError(f"{key} must not be empty")


@dataclass
class Artifact:
    name: str
    kind: str
    uri: str
    media_type: str = "application/octet-stream"
    sha256: str | None = None
    created_at: str = field(default_factory=utc_now)
    metadata: dict[str, Any] = field(default_factory=dict)


@dataclass
class ProductionEvent:
    type: str
    payload: dict[str, Any] = field(default_factory=dict)
    id: str = field(default_factory=lambda: str(uuid4()))
    occurred_at: str = field(default_factory=utc_now)
    actor: str = "studio-runtime"


@dataclass
class Project:
    spec: ProjectSpec
    id: str = field(default_factory=lambda: str(uuid4()))
    status: str = "active"
    created_at: str = field(default_factory=utc_now)
    updated_at: str = field(default_factory=utc_now)
    artifacts: list[Artifact] = field(default_factory=list)
    events: list[ProductionEvent] = field(default_factory=list)

    def record(self, event_type: str, **payload: Any) -> ProductionEvent:
        event = ProductionEvent(type=event_type, payload=payload)
        self.events.append(event)
        self.updated_at = event.occurred_at
        return event

    def add_artifact(self, artifact: Artifact) -> None:
        self.artifacts.append(artifact)
        self.record("artifact.added", name=artifact.name, uri=artifact.uri,
                    kind=artifact.kind, sha256=artifact.sha256)

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> "Project":
        spec = ProjectSpec(**data["spec"])
        project = cls(
            spec=spec, id=data["id"], status=data.get("status", "active"),
            created_at=data["created_at"], updated_at=data["updated_at"],
            artifacts=[Artifact(**item) for item in data.get("artifacts", [])],
            events=[ProductionEvent(**item) for item in data.get("events", [])],
        )
        return project
