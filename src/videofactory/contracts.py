"""Stable data contracts shared by independent production capabilities."""
from __future__ import annotations

from dataclasses import dataclass, field
from enum import Enum
from typing import Any


class CapabilityKind(str, Enum):
    RESEARCH = "research"
    SCRIPT = "script"
    VOICE = "voice"
    VISUAL = "visual"
    SOUND = "sound"
    RENDER = "render"
    PUBLISH = "publish"
    ANALYTICS = "analytics"


@dataclass(frozen=True)
class CapabilityDescriptor:
    name: str
    kind: CapabilityKind
    version: str
    description: str
    license: str = "unknown"
    commercial_use: str = "unverified"
    requirements: tuple[str, ...] = ()
    metadata: dict[str, Any] = field(default_factory=dict)


@dataclass(frozen=True)
class Scene:
    """A timed semantic unit; visual realization is delegated to a visual capability."""
    scene_id: str
    purpose: str
    narration: str
    duration_seconds: float
    visual_brief: str
    on_screen_text: tuple[str, ...] = ()
    sound_cues: tuple[str, ...] = ()
    metadata: dict[str, Any] = field(default_factory=dict)


@dataclass(frozen=True)
class VideoPlan:
    title: str
    audience: str
    promise: str
    language: str
    target_duration_seconds: float
    scenes: tuple[Scene, ...]
    creative_direction: str = ""
    metadata: dict[str, Any] = field(default_factory=dict)

    @property
    def duration_seconds(self) -> float:
        return sum(scene.duration_seconds for scene in self.scenes)


@dataclass(frozen=True)
class Artifact:
    artifact_type: str
    uri: str
    media_type: str
    metadata: dict[str, Any] = field(default_factory=dict)


@dataclass(frozen=True)
class Check:
    name: str
    passed: bool
    severity: str
    detail: str


@dataclass
class ProductionRecord:
    run_id: str
    plan: VideoPlan
    selected_capabilities: dict[str, CapabilityDescriptor] = field(default_factory=dict)
    artifacts: list[Artifact] = field(default_factory=list)
    checks: list[Check] = field(default_factory=list)
    decisions: list[str] = field(default_factory=list)
    status: str = "planned"
