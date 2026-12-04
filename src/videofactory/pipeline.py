"""Small orchestration kernel; concrete providers remain independently replaceable."""
from __future__ import annotations

from .contracts import (
    Artifact, CapabilityKind, ProductionRecord, VideoPlan,
)
from .registry import CapabilityRegistry


class ProductionPipeline:
    def __init__(self, registry: CapabilityRegistry) -> None:
        self.registry = registry

    def validate_plan(self, plan: VideoPlan) -> list[str]:
        errors: list[str] = []
        if not plan.title.strip():
            errors.append("Video title is empty")
        if not plan.audience.strip():
            errors.append("Target audience is missing")
        if not plan.promise.strip():
            errors.append("Viewer promise is missing")
        if not plan.scenes:
            errors.append("Video plan contains no scenes")
        if plan.target_duration_seconds <= 0:
            errors.append("Target duration must be positive")
        for index, scene in enumerate(plan.scenes):
            if scene.duration_seconds <= 0:
                errors.append(f"Scene {index + 1} has non-positive duration")
            if not scene.purpose.strip():
                errors.append(f"Scene {index + 1} has no narrative purpose")
            if not scene.visual_brief.strip():
                errors.append(f"Scene {index + 1} has no visual brief")
        return errors

    def start(self, run_id: str, plan: VideoPlan) -> ProductionRecord:
        errors = self.validate_plan(plan)
        record = ProductionRecord(run_id=run_id, plan=plan)
        if errors:
            record.status = "rejected"
            record.decisions.extend(errors)
            return record
        record.status = "ready"
        record.decisions.append(
            "Plan validated; provider execution is intentionally delegated to registered capabilities."
        )
        return record

    def execute_capability(
        self, record: ProductionRecord, kind: CapabilityKind, name: str, payload: object
    ) -> object:
        if record.status not in {"ready", "in_progress"}:
            raise RuntimeError(f"Cannot execute capability while run is {record.status}")
        capability = self.registry.get(kind, name)
        record.selected_capabilities[kind.value] = capability.descriptor
        record.status = "in_progress"
        result = capability.execute(payload)
        if isinstance(result, Artifact):
            record.artifacts.append(result)
        return result
