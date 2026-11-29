import json

from studio.models import ProjectSpec
from studio.registry import Capability, CapabilityRegistry, CapabilityResult
from studio.runtime import StudioRuntime


def build_registry(calls):
    registry = CapabilityRegistry()

    def draft(inputs, context):
        calls.append((inputs, context))
        return CapabilityResult("succeeded", {"draft": inputs["topic"]})

    registry.register(Capability(
        id="writing.draft", version="1.0.0",
        description="Create a first-pass production draft.",
        input_schema={"type": "object", "required": ["topic"]},
        handler=draft, tags=["writing", "development"],
    ))
    return registry


def test_project_survives_runtime_reopen_and_keeps_creative_axes(tmp_path):
    runtime = StudioRuntime(tmp_path)
    project = runtime.create_project(ProjectSpec(
        title="The Glass Ocean", form="episodic series",
        treatment="speculative mystery", creative_language="stylized 3D",
        metadata={"world": "archipelago"},
    ))
    reopened = StudioRuntime(tmp_path).load_project(project.id)
    assert reopened.spec.form == "episodic series"
    assert reopened.spec.treatment == "speculative mystery"
    assert reopened.spec.creative_language == "stylized 3D"
    assert reopened.spec.metadata["world"] == "archipelago"
    assert reopened.events[0].type == "project.created"


def test_host_can_discover_and_invoke_capability_idempotently(tmp_path):
    calls = []
    registry = build_registry(calls)
    runtime = StudioRuntime(tmp_path, registry)
    project = runtime.create_project(ProjectSpec(
        title="A Brief History of Tides", form="short film",
        treatment="factual explainer", creative_language="mixed media",
    ))
    manifest = registry.discover(tags={"writing"})
    assert manifest[0]["id"] == "writing.draft"

    first = runtime.run(project.id, "writing.draft", {"topic": "tides"},
                        idempotency_key="draft-v1")
    second = runtime.run(project.id, "writing.draft", {"topic": "tides"},
                         idempotency_key="draft-v1")
    assert first == second
    assert first["status"] == "succeeded"
    assert len(calls) == 1
    stored = json.loads((tmp_path / "runs" / f'{first["run_id"]}.json').read_text())
    assert stored["output"]["draft"] == "tides"


def test_failed_capability_is_recorded_and_replayed(tmp_path):
    registry = CapabilityRegistry()
    registry.register(Capability(
        id="render.preview", version="0.1.0", description="Preview render",
        input_schema={"type": "object"},
        handler=lambda _inputs, _context: (_ for _ in ()).throw(RuntimeError("renderer offline")),
    ))
    runtime = StudioRuntime(tmp_path, registry)
    project = runtime.create_project(ProjectSpec(
        title="Preview", form="test", treatment="test",
        creative_language="procedural",
    ))
    result = runtime.run(project.id, "render.preview", {}, idempotency_key="one")
    assert result["status"] == "failed"
    assert result["message"] == "renderer offline"
    assert runtime.run(project.id, "render.preview", {}, idempotency_key="one") == result
