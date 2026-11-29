"""Host-agent-independent production studio."""

from .artifacts import ArtifactStore
from .models import Project, ProjectSpec, Artifact, ProductionEvent
from .production import (
    ApprovalGate, GateDecision, GateLedger, ProductionBlueprint,
    RoleSlot, WorkUnit, reference_production_blueprint,
)
from .registry import Capability, CapabilityRegistry, CapabilityResult
from .runtime import StudioRuntime

__all__ = [
    "Project", "ProjectSpec", "Artifact", "ProductionEvent",
    "Capability", "CapabilityRegistry", "CapabilityResult",
    "StudioRuntime", "ArtifactStore",
    "RoleSlot", "WorkUnit", "ApprovalGate", "GateDecision",
    "ProductionBlueprint", "GateLedger", "reference_production_blueprint",
]
