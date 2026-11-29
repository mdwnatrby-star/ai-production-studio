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


def test_capability_input_schema_is_enforced(tmp_path):
    calls = []
    runtime = StudioRuntime(tmp_path, build_registry(calls))
    project = runtime.create_project(ProjectSpec(
        title="Validation", form="film", treatment="documentary",
        creative_language="live action",
    ))
    import pytest
    with pytest.raises(ValueError, match="missing required"):
        runtime.run(project.id, "writing.draft", {}, idempotency_key="invalid")
    assert calls == []


def test_idempotency_key_cannot_alias_different_inputs(tmp_path):
    import pytest
    runtime = StudioRuntime(tmp_path, build_registry([]))
    project = runtime.create_project(ProjectSpec(
        title="Identity", form="film", treatment="essay",
        creative_language="animation",
    ))
    runtime.run(project.id, "writing.draft", {"topic": "ocean"},
                idempotency_key="same-key")
    with pytest.raises(ValueError, match="different inputs"):
        runtime.run(project.id, "writing.draft", {"topic": "mountain"},
                    idempotency_key="same-key")


def test_interrupted_running_record_is_not_reexecuted(tmp_path):
    import pytest
    runtime = StudioRuntime(tmp_path, build_registry([]))
    project = runtime.create_project(ProjectSpec(
        title="Recovery", form="episode", treatment="investigation",
        creative_language="mixed media",
    ))
    import hashlib
    run_id = hashlib.sha256(
        f"{project.id}:writing.draft:crash".encode()
    ).hexdigest()
    inputs = {"topic": "recovery"}
    canonical = json.dumps(inputs, sort_keys=True, ensure_ascii=False,
                           separators=(",", ":"))
    digest = hashlib.sha256(canonical.encode()).hexdigest()
    (tmp_path / "runs" / f"{run_id}.json").write_text(json.dumps({
        "run_id": run_id, "project_id": project.id,
        "capability_id": "writing.draft", "input_sha256": digest,
        "status": "running", "checkpoint": "started",
    }))
    with pytest.raises(RuntimeError, match="inspect or recover"):
        runtime.run(project.id, "writing.draft", inputs, idempotency_key="crash")


def test_artifact_ingestion_is_content_addressed_and_records_lineage(tmp_path):
    from studio.models import Artifact
    source = tmp_path / "voice.wav"
    source.write_bytes(b"sample-audio")
    runtime = StudioRuntime(tmp_path / "studio")
    project = runtime.create_project(ProjectSpec(
        title="Sound", form="documentary", treatment="interview",
        creative_language="audio-led",
    ))
    first = runtime.ingest_artifact(project.id, source, kind="audio",
                                    created_by="host-agent")
    second = runtime.ingest_artifact(project.id, source, kind="audio",
                                     created_by="host-agent",
                                     parent_artifact_ids=[first.sha256])
    assert first.sha256 == second.sha256
    assert first.uri == second.uri
    assert (tmp_path / "studio" / "artifacts" / first.uri).read_bytes() == b"sample-audio"
    saved = runtime.load_project(project.id)
    assert len(saved.artifacts) == 2
    assert saved.artifacts[1].metadata["parent_artifact_ids"] == [first.sha256]
