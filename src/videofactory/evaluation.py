"""Hard technical gates are kept separate from editorial judgments."""
from __future__ import annotations

from .contracts import Check, ProductionRecord


def evaluate_record(record: ProductionRecord) -> tuple[Check, ...]:
    checks: list[Check] = []
    plan = record.plan
    checks.append(Check(
        name="scene_presence",
        passed=bool(plan.scenes),
        severity="error",
        detail=f"{len(plan.scenes)} scene(s) declared",
    ))
    checks.append(Check(
        name="positive_scene_durations",
        passed=all(scene.duration_seconds > 0 for scene in plan.scenes),
        severity="error",
        detail="Every scene must have a duration greater than zero",
    ))
    checks.append(Check(
        name="duration_alignment",
        passed=abs(plan.duration_seconds - plan.target_duration_seconds) <= max(3.0, plan.target_duration_seconds * 0.08),
        severity="warning",
        detail=f"Planned {plan.duration_seconds:.2f}s; target {plan.target_duration_seconds:.2f}s",
    ))
    record.checks.extend(checks)
    return tuple(checks)


def has_blocking_failures(checks: tuple[Check, ...]) -> bool:
    return any(not check.passed and check.severity == "error" for check in checks)
