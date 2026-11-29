# AI Production Studio

An adaptive virtual production studio for conceiving, developing, directing, and producing complete audiovisual works.

Its ambition is to create films and series—including long-form, episodic, and cinematic projects—at a professional standard. Films and series are the studio's central production ambition, not a restriction on the kinds of work it can undertake. It can also produce documentaries, educational works, factual series, news and explainers, experimental pieces, and other audiovisual formats.

The studio is not defined by a subject niche, genre, visual style, fixed cast of agents, or single renderer. Its defining specialization is **the craft and organization of production itself**: understanding an idea, discovering the right creative approach, assembling the necessary expertise, directing the work, executing it, evaluating the actual result, and improving through evidence.

## Product identity

- **Production-first, not niche-bound:** films and series are a central ambition; subject matter, genre, format, and audience are determined by each project.
- **Format-flexible:** narrative, documentary, educational, historical, scientific, fictional, news, experimental, 2D, 3D, and hybrid work.
- **Project-shaped teams:** expertise and collaboration patterns are selected for the work, not hard-coded as a permanent cast.
- **Real creative review:** specialists propose, challenge, critique, revise, and compare alternatives; role labels alone do not count as collaboration.
- **Direction before tooling:** choose the creative language, production method, and tools according to the work—not the other way around.
- **Engine-agnostic production:** combine replaceable tools and renderers according to quality, cost, licensing, and available hardware.
- **Durable project memory:** preserve briefs, decisions, assets, versions, provenance, reviews, and measured outcomes.
- **Evidence-based improvement:** logs and automated repair counts are not proof of learning.
- **Host independence:** remain usable across compatible agent hosts and model providers.

## Three independent creative dimensions

The studio must not confuse:
1. **Work form:** feature film, short film, series, episode, documentary, educational programme, and other deliverables.
2. **Subject and treatment:** narrative, factual, educational, historical, scientific, fictional, and other subject approaches.
3. **Creative language:** live-action, animation, 2D, 3D, documentary realism, stylized, experimental, or hybrid.

These dimensions are project choices, not fixed product silos. A project may combine them.

## Repository boundaries

This repository owns the studio's coordination, project model, creative collaboration, memory, evaluation, and integration architecture.

The existing `mdwnatrby-star/videofactory` repository is a potential source of reusable production capabilities. It is not the architectural template for this studio. Reuse must be based on inspection, interface fit, tests, license, and runtime constraints. This repository does not authorize changes to that separate repository.

## Engineering principles

1. Start from the work and its intended audience, not fashionable frameworks.
2. Keep the studio's domain model independent from any one agent framework.
3. Separate creative judgment from deterministic execution and validation.
4. Make consequential decisions, artifacts, and revisions traceable.
5. Prefer replaceable adapters over deep vendor or framework coupling.
6. Treat safety, rights, privacy, licensing, and budget limits as explicit constraints.
7. Design for constrained machines: resource-aware scheduling, bounded concurrency, resumability, and graceful degradation.
8. Do not claim autonomy, collaboration, memory, learning, or quality without a testable mechanism and evidence.

## Current status

The initial executable kernel now exists: portable project records, a capability contract/registry, a small host-callable runtime, idempotency-keyed execution records, schema-validated capability calls, interruption-aware run records, content-addressed artifact ingestion with checksums and parent provenance, a CLI discovery surface, an automated test workflow, and a director-led production blueprint with explicit work dependencies, approval gates, and a post-release feedback route. The reference workflow is adaptable: role slots are not mandatory separate agents. This is an early foundation—not yet a complete production studio: automatic recovery of interrupted handlers, concurrency-safe run claims, real production adapters, creative critique/revision records, and host-to-host integration remain future work.

## Documentation

- [Studio vision](docs/VISION.md)
- [Architecture principles and candidate shape](docs/ARCHITECTURE.md)
- [Decision record 0001: architecture boundaries](docs/decisions/0001-architecture-boundaries.md)
- [Roadmap](docs/ROADMAP.md)\n- [Director-led production model](docs/PRODUCTION_MODEL.md)
- [Evidence and evaluation policy](docs/EVALUATION.md)
