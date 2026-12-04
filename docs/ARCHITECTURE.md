# Architecture: compositional production

## Core abstraction

The system is a coordinator of capabilities, not a monolithic video template. A production plan expresses the viewer promise, audience, language, creative direction, and timed scenes. It does not dictate that scenes must be stick figures, 3D, stock footage, charts, typography, or any other single visual form.

## Capability boundary

Each provider declares:
- stable name, version, and capability kind;
- description and runtime requirements;
- license and commercial-use verification state;
- metadata needed for reproducibility.

Capability kinds currently defined: research, script, voice, visual, sound, render, publish, analytics. Providers are registered independently. A visual provider can be Remotion-based motion graphics, 3D rendering, generated imagery, data visualization, or another engine without changing the production coordinator.

## Composition model

A scene contains narrative purpose, narration, duration, visual brief, on-screen text, and sound cues. The plan is the shared timing and meaning contract across voice, visuals, and sound. Provider-specific scene instructions belong in metadata or provider payloads, not in the core contract.

## Evaluation model

Technical checks are machine-verifiable and carry severity. Editorial quality (clarity, novelty, emotional credibility, visual specificity, viewer-time value) must be evaluated separately and must include evidence or reviewer notes. A technical pass is not a virality prediction.

## Learning loop

1. State a falsifiable hypothesis.
2. Change one meaningful variable where feasible.
3. Identify a primary metric and measurement window before publishing.
4. Capture platform observations with content identifiers and context.
5. Compare against a suitable baseline or control.
6. Record uncertainty and confounders.
7. Keep, revise, or revert the change based on evidence.

The initial ledger stores experiments and observations. It does not yet connect to TikTok or make automated creative decisions.

## Explicit non-goals of this foundation

- No claim of autonomous self-improvement.
- No claim of TikTok publishing or analytics integration.
- No claim that a license is safe merely because a package is open source.
- No fixed visual style or mandatory story format.
