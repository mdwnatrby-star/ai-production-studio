from videofactory.contracts import (
    CapabilityDescriptor, CapabilityKind, Scene, VideoPlan, Artifact
)
from videofactory.registry import CapabilityRegistry
from videofactory.pipeline import ProductionPipeline
from videofactory.evaluation import evaluate_record, has_blocking_failures
from videofactory.learning import Experiment, Observation, LearningLedger
from datetime import datetime, timezone


def sample_plan():
    return VideoPlan(
        title="Why shadows move",
        audience="Curious general audience",
        promise="Understand why a shadow changes direction",
        language="en",
        target_duration_seconds=30,
        scenes=(Scene("s1", "show the phenomenon", "The shadow moves.", 30, "A real object under moving light"),),
    )


def test_pipeline_accepts_valid_plan():
    pipeline = ProductionPipeline(CapabilityRegistry())
    record = pipeline.start("run-1", sample_plan())
    assert record.status == "ready"
    checks = evaluate_record(record)
    assert not has_blocking_failures(checks)


def test_pipeline_rejects_missing_scenes():
    plan = VideoPlan("x", "audience", "promise", "en", 10, ())
    record = ProductionPipeline(CapabilityRegistry()).start("run-2", plan)
    assert record.status == "rejected"


def test_registry_keeps_visual_providers_interchangeable():
    class Provider:
        descriptor = CapabilityDescriptor(
            "simple-2d", CapabilityKind.VISUAL, "1.0", "2D motion graphics",
            license="MIT", commercial_use="verified"
        )
        def execute(self, payload):
            return Artifact("video", "out.mp4", "video/mp4")

    registry = CapabilityRegistry()
    registry.register(Provider())
    assert registry.get(CapabilityKind.VISUAL, "simple-2d").descriptor.name == "simple-2d"
    assert len(registry.eligible_for_commercial_use(CapabilityKind.VISUAL)) == 1


def test_learning_ledger_requires_known_experiment():
    ledger = LearningLedger()
    ledger.propose(Experiment("e1", "A stronger opening improves retention", "change opening", "avg_watch_seconds"))
    ledger.record(Observation("e1", "tiktok", "video-1", datetime.now(timezone.utc), 24, {"avg_watch_seconds": 12.5}))
    assert ledger.summarize("e1")["mean"] == 12.5
