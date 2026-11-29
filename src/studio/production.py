"""Director-led production blueprint and approval gates."""
from __future__ import annotations
from dataclasses import asdict, dataclass, field
from datetime import datetime, timezone
from typing import Any
from uuid import uuid4


def _now() -> str:
    return datetime.now(timezone.utc).isoformat()


@dataclass(frozen=True)
class RoleSlot:
    id: str
    title: str
    responsibility: str
    optional: bool = False


@dataclass(frozen=True)
class WorkUnit:
    id: str
    title: str
    phase: str
    role_slots: tuple[str, ...]
    depends_on: tuple[str, ...] = ()


@dataclass(frozen=True)
class ApprovalGate:
    id: str
    title: str
    after_phase: str
    approver_role: str = "director"
    required_evidence: tuple[str, ...] = ()


@dataclass
class GateDecision:
    gate_id: str
    decision: str
    signed_by: str
    rationale: str
    evidence: list[str] = field(default_factory=list)
    id: str = field(default_factory=lambda: str(uuid4()))
    decided_at: str = field(default_factory=_now)

    def __post_init__(self) -> None:
        if self.decision not in {"approved", "rework", "rejected"}:
            raise ValueError("decision must be approved, rework, or rejected")
        if not self.signed_by.strip():
            raise ValueError("a named approver is required")


@dataclass(frozen=True)
class ProductionBlueprint:
    id: str
    title: str
    phases: tuple[str, ...]
    roles: tuple[RoleSlot, ...]
    work_units: tuple[WorkUnit, ...]
    gates: tuple[ApprovalGate, ...]
    feedback_target: str = "development.idea_research"

    def validate(self) -> None:
        phase_set = set(self.phases)
        role_ids = {r.id for r in self.roles}
        unit_ids = {u.id for u in self.work_units}
        if len(phase_set) != len(self.phases):
            raise ValueError("phase ids must be unique")
        if len(role_ids) != len(self.roles) or len(unit_ids) != len(self.work_units):
            raise ValueError("role and work-unit ids must be unique")
        if len({g.id for g in self.gates}) != len(self.gates):
            raise ValueError("gate ids must be unique")
        for unit in self.work_units:
            if unit.phase not in phase_set:
                raise ValueError(f"unknown phase for work unit: {unit.id}")
            if set(unit.role_slots) - role_ids or set(unit.depends_on) - unit_ids:
                raise ValueError(f"unknown role or dependency in work unit: {unit.id}")
        for gate in self.gates:
            if gate.after_phase not in phase_set or gate.approver_role not in role_ids:
                raise ValueError(f"invalid gate configuration: {gate.id}")
        graph = {u.id: set(u.depends_on) for u in self.work_units}
        visiting: set[str] = set()
        visited: set[str] = set()
        def visit(node: str) -> None:
            if node in visiting:
                raise ValueError(f"cyclic work dependency at: {node}")
            if node in visited:
                return
            visiting.add(node)
            for parent in graph[node]:
                visit(parent)
            visiting.remove(node)
            visited.add(node)
        for node in graph:
            visit(node)

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


def reference_production_blueprint() -> ProductionBlueprint:
    """Editable reference configuration based on the supplied flow diagram."""
    roles = (
        RoleSlot("director", "Director / final approver", "Owns creative coherence and signs every formal gate."),
        RoleSlot("idea_research", "Idea owner and researcher", "Develops the premise, research, audience value, and references."),
        RoleSlot("screenwriter", "Screenwriter", "Shapes script, structure, and dialogue where applicable."),
        RoleSlot("character_design", "Character designer", "Defines character identity and design."),
        RoleSlot("preproduction_sound", "Pre-production sound", "Plans voice, dialogue, and sound requirements."),
        RoleSlot("storyboard", "Storyboard artist", "Turns the concept into visual sequence plans."),
        RoleSlot("production_manager", "Planner and production manager", "Integrates schedule, resources, and readiness."),
        RoleSlot("engine_animator", "Engine and animator", "Builds scenes using the selected medium."),
        RoleSlot("camera_motion", "Camera and movement director", "Defines framing, camera language, and movement."),
        RoleSlot("lighting", "Lighting", "Shapes atmosphere, visibility, and continuity."),
        RoleSlot("sound", "Production sound", "Creates and integrates production sound."),
        RoleSlot("editor", "Editor", "Builds the cut and controls pacing and continuity."),
        RoleSlot("vfx_color", "Effects and color", "Finishes effects, compositing, and color."),
        RoleSlot("post_sound_music", "Post sound and music", "Completes sound design, mix, and music."),
        RoleSlot("publisher", "Publisher", "Packages and releases approved work."),
        RoleSlot("analyst", "Analyst", "Analyzes outcomes and records findings."),
    )
    units = (
        WorkUnit("development.idea_research", "Idea and research", "development", ("idea_research",)),
        WorkUnit("development.script", "Script and structure", "development", ("screenwriter",), ("development.idea_research",)),
        WorkUnit("development.character_design", "Character design", "development", ("character_design",), ("development.script",)),
        WorkUnit("development.preproduction_sound", "Pre-production sound plan", "development", ("preproduction_sound",), ("development.script",)),
        WorkUnit("development.storyboard", "Storyboard", "development", ("storyboard",), ("development.character_design",)),
        WorkUnit("development.production_plan", "Production plan and readiness", "development", ("production_manager",), ("development.storyboard", "development.preproduction_sound")),
        WorkUnit("production.engine_animation", "Engine and animation", "production", ("engine_animator",), ("development.production_plan",)),
        WorkUnit("production.camera_motion", "Camera and movement", "production", ("camera_motion",), ("production.engine_animation",)),
        WorkUnit("production.lighting", "Lighting", "production", ("lighting",), ("production.camera_motion",)),
        WorkUnit("production.sound", "Production sound", "production", ("sound",), ("production.engine_animation",)),
        WorkUnit("post.editor", "Editing", "post", ("editor",), ("production.lighting", "production.sound")),
        WorkUnit("post.vfx_color", "Effects and color", "post", ("vfx_color",), ("post.editor",)),
        WorkUnit("post.sound_music", "Final sound and music", "post", ("post_sound_music",), ("post.vfx_color",)),
        WorkUnit("release.publish", "Publish", "release", ("publisher",), ("post.sound_music",)),
        WorkUnit("release.analyze", "Analyze outcome", "release", ("analyst",), ("release.publish",)),
    )
    gates = (
        ApprovalGate("gate.preproduction", "Pre-production lock", "development",
                     required_evidence=("approved concept and research", "script or equivalent plan", "storyboard or medium-appropriate visual plan", "production and sound readiness")),
        ApprovalGate("gate.production", "Production approval", "production",
                     required_evidence=("production outputs", "technical and continuity review")),
        ApprovalGate("gate.release", "Final release approval", "post",
                     required_evidence=("edited master", "effects and color review", "final sound and music review")),
    )
    result = ProductionBlueprint("studio.reference.production.v1",
        "Director-led staged audiovisual production",
        ("development", "production", "post", "release"), roles, units, gates)
    result.validate()
    return result


class GateLedger:
    """A recorded director sign-off is required to unlock each next phase."""
    def __init__(self, blueprint: ProductionBlueprint):
        blueprint.validate()
        self.blueprint = blueprint
        self.decisions: list[GateDecision] = []

    def sign(self, gate_id: str, *, signed_by: str, role: str,
             decision: str, rationale: str, evidence: list[str] | None = None) -> GateDecision:
        gate = next((g for g in self.blueprint.gates if g.id == gate_id), None)
        if gate is None:
            raise KeyError(f"unknown approval gate: {gate_id}")
        if role != gate.approver_role:
            raise PermissionError(f"{gate.title} must be signed by role '{gate.approver_role}'")
        if any(d.gate_id == gate_id and d.decision == "approved" for d in self.decisions):
            raise ValueError(f"gate already approved: {gate_id}")
        item = GateDecision(gate_id, decision, signed_by, rationale, list(evidence or []))
        self.decisions.append(item)
        return item

    def is_unlocked(self, phase: str) -> bool:
        if phase not in self.blueprint.phases:
            raise KeyError(f"unknown phase: {phase}")
        index = self.blueprint.phases.index(phase)
        if index == 0:
            return True
        previous = self.blueprint.phases[index - 1]
        gates = [g for g in self.blueprint.gates if g.after_phase == previous]
        return bool(gates) and all(
            any(d.gate_id == g.id and d.decision == "approved" for d in self.decisions)
            for g in gates
        )

    def feedback(self, finding: str, *, source: str = "post-release-analysis") -> dict[str, str]:
        if not finding.strip():
            raise ValueError("feedback finding must not be empty")
        return {"event": "production.feedback.recorded", "source": source,
                "target": self.blueprint.feedback_target, "finding": finding}
