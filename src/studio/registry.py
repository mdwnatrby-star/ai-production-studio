"""Capabilities are tools the host agent can discover and invoke."""
from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any, Callable


@dataclass
class CapabilityResult:
    status: str
    output: dict[str, Any] = field(default_factory=dict)
    artifacts: list[dict[str, Any]] = field(default_factory=list)
    message: str = ""

    def __post_init__(self) -> None:
        if self.status not in {"succeeded", "failed", "needs_input"}:
            raise ValueError("status must be succeeded, failed, or needs_input")


@dataclass
class Capability:
    id: str
    version: str
    description: str
    input_schema: dict[str, Any]
    handler: Callable[[dict[str, Any], dict[str, Any]], CapabilityResult]
    tags: list[str] = field(default_factory=list)
    host_requirements: list[str] = field(default_factory=list)

    def manifest(self) -> dict[str, Any]:
        return {
            "id": self.id, "version": self.version,
            "description": self.description, "input_schema": self.input_schema,
            "tags": self.tags, "host_requirements": self.host_requirements,
        }


class CapabilityRegistry:
    def __init__(self) -> None:
        self._items: dict[str, Capability] = {}

    def register(self, capability: Capability) -> None:
        if capability.id in self._items:
            raise ValueError(f"capability already registered: {capability.id}")
        self._items[capability.id] = capability

    def get(self, capability_id: str) -> Capability:
        try:
            return self._items[capability_id]
        except KeyError as exc:
            raise KeyError(f"unknown capability: {capability_id}") from exc

    def discover(self, *, tags: set[str] | None = None) -> list[dict[str, Any]]:
        found = self._items.values()
        if tags:
            found = (item for item in found if tags.intersection(item.tags))
        return [item.manifest() for item in sorted(found, key=lambda x: x.id)]

    def invoke(self, capability_id: str, inputs: dict[str, Any],
               context: dict[str, Any] | None = None) -> CapabilityResult:
        return self.get(capability_id).handler(inputs, context or {})
