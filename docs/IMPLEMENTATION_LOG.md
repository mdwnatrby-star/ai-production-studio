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
