"""Capability registry: visual styles and production tools are plugins, not assumptions."""
from __future__ import annotations

from collections import defaultdict
from typing import Protocol, Any

from .contracts import CapabilityDescriptor, CapabilityKind


class Capability(Protocol):
    descriptor: CapabilityDescriptor

    def execute(self, payload: Any) -> Any: ...


class CapabilityRegistry:
    def __init__(self) -> None:
        self._items: dict[CapabilityKind, dict[str, Capability]] = defaultdict(dict)

    def register(self, capability: Capability) -> None:
        descriptor = capability.descriptor
        if not descriptor.name.strip() or not descriptor.version.strip():
            raise ValueError("Capability name and version are required")
        self._items[descriptor.kind][descriptor.name] = capability

    def get(self, kind: CapabilityKind, name: str) -> Capability:
        try:
            return self._items[kind][name]
        except KeyError as exc:
            raise LookupError(f"No {kind.value} capability registered as {name!r}") from exc

    def list(self, kind: CapabilityKind | None = None) -> tuple[CapabilityDescriptor, ...]:
        groups = (self._items[kind],) if kind else self._items.values()
        return tuple(
            capability.descriptor
            for group in groups
            for capability in group.values()
        )

    def eligible_for_commercial_use(self, kind: CapabilityKind) -> tuple[CapabilityDescriptor, ...]:
        """Only verified commercial-use entries are eligible; unknown is not treated as allowed."""
        return tuple(
            item for item in self.list(kind)
            if item.commercial_use.strip().lower() == "verified"
        )
