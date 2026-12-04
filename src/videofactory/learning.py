"""Evidence ledger for experiments; it does not pretend views prove causation."""
from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timezone
from typing import Any


@dataclass(frozen=True)
class Experiment:
    experiment_id: str
    hypothesis: str
    change: str
    primary_metric: str
    baseline: float | None = None
    metadata: dict[str, Any] = field(default_factory=dict)


@dataclass(frozen=True)
class Observation:
    experiment_id: str
    platform: str
    content_id: str
    measured_at: datetime
    window_hours: int
    metrics: dict[str, float]
    context: dict[str, Any] = field(default_factory=dict)


@dataclass
class LearningLedger:
    experiments: dict[str, Experiment] = field(default_factory=dict)
    observations: list[Observation] = field(default_factory=list)

    def propose(self, experiment: Experiment) -> None:
        if experiment.experiment_id in self.experiments:
            raise ValueError(f"Experiment already exists: {experiment.experiment_id}")
        if not experiment.hypothesis.strip() or not experiment.primary_metric.strip():
            raise ValueError("Hypothesis and primary metric are required")
        self.experiments[experiment.experiment_id] = experiment

    def record(self, observation: Observation) -> None:
        if observation.experiment_id not in self.experiments:
            raise LookupError(f"Unknown experiment: {observation.experiment_id}")
        if observation.window_hours <= 0:
            raise ValueError("Measurement window must be positive")
        self.observations.append(observation)

    def summarize(self, experiment_id: str) -> dict[str, Any]:
        experiment = self.experiments[experiment_id]
        rows = [o for o in self.observations if o.experiment_id == experiment_id]
        values = [o.metrics[experiment.primary_metric] for o in rows if experiment.primary_metric in o.metrics]
        return {
            "experiment_id": experiment_id,
            "hypothesis": experiment.hypothesis,
            "primary_metric": experiment.primary_metric,
            "observation_count": len(values),
            "values": values,
            "mean": sum(values) / len(values) if values else None,
            "interpretation": "descriptive_only; do not infer causation without a controlled comparison",
            "generated_at": datetime.now(timezone.utc).isoformat(),
        }
