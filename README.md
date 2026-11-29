# AI Production Studio

An adaptive, agent-coordinated virtual production studio for creating diverse media projects.

The studio is not a single video renderer, a fixed team of agents, or a story-only pipeline. It is intended to understand a project brief, determine the appropriate creative and technical approach, assemble the capabilities needed for that project, coordinate production, evaluate the result, and retain evidence from which future work can improve.

## Product direction

- **Media-agnostic:** support narrative, documentary, educational, news, infographic, product, experimental, 2D, 3D, and hybrid work.
- **Project-shaped teams:** roles and collaboration patterns are selected for the work, not hard-coded as a permanent cast.
- **Real creative review:** specialists can propose, challenge, critique, revise, and compare alternatives; role labels alone do not count as collaboration.
- **Engine-agnostic production:** select and combine tools and renderers according to project needs, quality, cost, licensing, and available hardware.
- **Durable project memory:** preserve briefs, decisions, assets, versions, provenance, reviews, and measured outcomes.
- **Evidence-based improvement:** change methods only when experiments and evaluations provide evidence; logs and automated repair counts are not proof of learning.
- **Operator independence:** the studio should be usable by different agent hosts and model providers without depending on one named assistant or runtime.

## Repository boundaries

This repository owns the studio's coordination, project model, collaboration, memory, evaluation, and integration architecture.

The existing `mdwnatrby-star/videofactory` repository is a potential source of reusable production capabilities. It is not the architectural template for this studio. Reuse must be based on inspection, interface fit, tests, license, and runtime constraints. This repository does not authorize changes to that separate repository.

## Engineering principles

1. Start from observable production outcomes, not fashionable frameworks.
2. Keep the studio's domain model independent from any one agent framework.
3. Separate creative judgment from deterministic execution and validation.
4. Make every consequential decision, artifact, and revision traceable to its inputs and responsible capability.
5. Prefer replaceable adapters over deep vendor or framework coupling.
6. Treat safety, rights, privacy, licensing, and budget limits as explicit operating constraints.
7. Design for constrained machines: resource-aware scheduling, bounded concurrency, resumability, and graceful degradation.
8. Do not claim autonomy, collaboration, memory, learning, or quality unless there is a testable mechanism and evidence.

## Current status

This repository began empty. The initial work is establishing the product charter and architecture decision process. No production runtime or agent framework is selected yet.

## Documentation

- [Studio vision](docs/VISION.md)
- [Architecture principles and candidate shape](docs/ARCHITECTURE.md)
- [Decision record 0001: architecture boundaries](docs/decisions/0001-architecture-boundaries.md)
- [Roadmap](docs/ROADMAP.md)
- [Evidence and evaluation policy](docs/EVALUATION.md)
