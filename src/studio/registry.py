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
        if not isinstance(self.output, dict):
            raise TypeError("capability output must be an object")
        if not isinstance(self.artifacts, list):
            raise TypeError("capability artifacts must be a list")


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


_JSON_TYPES = {
    "object": dict, "array": list, "string": str, "boolean": bool,
    "integer": int, "number": (int, float), "null": type(None),
}


def validate_inputs(schema: dict[str, Any], value: Any, path: str = "$") -> None:
    """Validate the portable JSON-Schema subset used by capability contracts."""
    if not isinstance(schema, dict):
        raise TypeError("input_schema must be a JSON Schema object")
    expected = schema.get("type")
    if expected:
        py_type = _JSON_TYPES.get(expected)
        if py_type is None:
            raise ValueError(f"unsupported schema type at {path}: {expected}")
        if expected == "integer" and isinstance(value, bool):
            raise ValueError(f"{path} must be integer")
        if not isinstance(value, py_type):
            raise ValueError(f"{path} must be {expected}")
    if "enum" in schema and value not in schema["enum"]:
        raise ValueError(f"{path} must be one of {schema['enum']!r}")
    if isinstance(value, dict):
        required = schema.get("required", [])
        missing = [key for key in required if key not in value]
        if missing:
            raise ValueError(f"{path} missing required properties: {', '.join(missing)}")
        properties = schema.get("properties", {})
        if schema.get("additionalProperties") is False:
            extra = set(value) - set(properties)
            if extra:
                raise ValueError(f"{path} has unexpected properties: {', '.join(sorted(extra))}")
        for key, item in value.items():
            if key in properties:
                validate_inputs(properties[key], item, f"{path}.{key}")
    if isinstance(value, list):
        if "minItems" in schema and len(value) < schema["minItems"]:
            raise ValueError(f"{path} has fewer than {schema['minItems']} items")
        if "maxItems" in schema and len(value) > schema["maxItems"]:
            raise ValueError(f"{path} has more than {schema['maxItems']} items")
        item_schema = schema.get("items")
        if item_schema:
            for index, item in enumerate(value):
                validate_inputs(item_schema, item, f"{path}[{index}]")


class CapabilityRegistry:
    def __init__(self) -> None:
        self._items: dict[str, Capability] = {}

    def register(self, capability: Capability) -> None:
        if not capability.id.strip() or not capability.version.strip():
            raise ValueError("capability id and version must not be empty")
        if capability.id in self._items:
            raise ValueError(f"capability already registered: {capability.id}")
        if not isinstance(capability.input_schema, dict):
            raise TypeError("capability input_schema must be a JSON Schema object")
        schema_type = capability.input_schema.get("type")
        if schema_type is not None and schema_type not in _JSON_TYPES:
            raise ValueError(f"unsupported capability input schema type: {schema_type}")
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
        capability = self.get(capability_id)
        if not isinstance(inputs, dict):
            raise TypeError("capability inputs must be an object")
        validate_inputs(capability.input_schema, inputs)
        result = capability.handler(inputs, context or {})
        if not isinstance(result, CapabilityResult):
            raise TypeError("capability handler must return CapabilityResult")
        return result
