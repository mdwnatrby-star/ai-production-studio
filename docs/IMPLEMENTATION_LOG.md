# Implementation log

## 2026-11-29 — First executable kernel slice

This entry records committed implementation, not proposed work.

### Added
- `pyproject.toml`: installable Python 3.11+ package and `studio` CLI entry point.
- `src/studio/models.py`: portable project brief with independent `form`, `treatment`, and `creative_language` axes; open-ended constraints/metadata; artifact and production-event records; JSON reconstruction.
- `src/studio/registry.py`: versioned capability manifest, input-schema declaration, tags, host requirements, discovery, and invocation boundary.
- `src/studio/runtime.py`: filesystem-backed project persistence, event recording, capability execution, deterministic run identity from an idempotency key, and replay of recorded outcomes.
- `src/studio/cli.py`: initial CLI surface for listing projects and discovering registered capabilities.
- `tests/test_studio_runtime.py`: tests for project reconstruction, independent creative dimensions, capability discovery, idempotent execution, and failure recording/replay.
- `.github/workflows/tests.yml`: CI workflow to install the package and run pytest on pushes and pull requests.

### Design work embodied in code
- The host agent remains external. The studio exposes domain objects, discovery, invocation, persistence, and a CLI; it does not create or impersonate an agent.
- Project form, treatment, and creative language are independent fields rather than a fixed template.
- Capabilities are replaceable handlers described by manifests, not hard-wired to a specific agent framework.
- Project records and execution records are stored outside the host process so another host can reopen them.

### What this slice actually repairs or changes
- The repository is no longer documentation-only: it now contains an installable, executable Python kernel.
- The previously conceptual project model and capability-discovery boundary now have concrete implementations.
- A repeated request with the same idempotency key replays its recorded result instead of invoking the handler twice.
- Runtime failures are captured as failed run records and can be inspected/replayed deterministically.

### Verification status
- Tests were authored and committed.
- GitHub Actions was configured to execute them.
- No local interpreter was available through this GitHub-only execution path, and the workflow result has not yet been observed in this commit sequence. Therefore the tests are **not claimed as passing** until a CI run reports success.
- No real host agent (Claude, Codex, Muse, or OpenCode) has yet been connected or tested.
- No media renderer, audio/video pipeline, creative-review loop, pause/resume scheduler, or durable artifact/provenance store is implemented yet.

### Next implementation target
Extend the runtime from synchronous capability invocation to recoverable production runs with explicit states, checkpoints, and durable artifact provenance; then prove host portability using two independent host adapters against the same project store.


## 2026-11-29 — Runtime integrity and artifact lineage

### Added and corrected
- Capability invocation now validates input objects against a documented JSON-Schema subset (types, required fields, properties, enums, and array bounds) before handlers execute.
- Handler return values and capability result shapes are checked at the boundary.
- Idempotency keys are now bound to a canonical SHA-256 digest of the inputs. Reusing a key with different inputs is rejected rather than incorrectly replaying an unrelated result.
- Runs are persisted as `running` before handler execution. A process interruption therefore leaves an explicit recoverable/inspectable state; the runtime refuses to silently execute that handler again.
- Added a content-addressed artifact store. It copies outputs into studio-owned project storage, verifies SHA-256 after copying, deduplicates identical content, and records creator, media type, and parent artifact IDs.
- Integrated artifact ingestion into `StudioRuntime` and exported `ArtifactStore` from the package API.
- Added regression tests for schema rejection, idempotency-key input mismatch, and interrupted-run handling.

### Verification boundary
The changes and regression tests are committed. CI has not yet been observed, so no passing-test claim is made. The interrupted-run behavior is deliberately fail-closed: it exposes the incomplete run for explicit recovery rather than risking duplicate side effects. Concurrent workers still need a transactional claim/lock mechanism before parallel execution is safe.


## 2026-11-29 — Director-led production workflow

### Added
- `src/studio/production.py`: editable production blueprint representing development/pre-production, production, post-production, release, and analysis.
- Responsibility slots for idea/research, screenwriting, character design, pre-production sound, storyboard, production management, engine/animation, camera/movement, lighting, production sound, editing, effects/color, post sound/music, publishing, and analysis.
- Explicit work-unit dependencies. Character design and pre-production sound branch from the script; the production plan integrates both required readiness paths.
- Three formal gates: pre-production lock, production approval, and final release approval. The designated director role signs each gate; approval unlocks the next phase, while rework/rejection does not.
- A feedback route that returns post-release findings to the next idea/research cycle.
- `tests/test_production.py`: tests for branching, phase unlock, role enforcement, rework behavior, feedback routing, and cycle detection.
- `docs/PRODUCTION_MODEL.md`: explains how to adapt the diagram without turning its role boxes into mandatory separate agents.
- Public package exports for the production blueprint and gate contracts.

### Design improvement
The diagram is represented as structured, inspectable production data rather than a static illustration or a hard-coded roster of agents. Roles are capability slots and may be combined, omitted, or assigned to people, tools, or host agents according to the actual work. The workflow remains a reference configuration, not a universal template.

### Verification boundary
Files and tests are committed. The GitHub combined-status query for the latest commit returned no status entries; this is not evidence of a passing CI run. Tests have therefore not been claimed as passing. The blueprint validates identifiers, references, and cyclic dependencies in code; external rendering, publishing, and real host execution are not implied by this workflow model.
