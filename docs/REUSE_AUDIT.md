# Reuse Audit: legacy videofactory

**Status:** partial source audit; repository tree inspected in full, selected implementation files read.  
**Source repository:** `mdwnatrby-star/videofactory` (read-only; no changes made).  
**Target:** `mdwnatrby-star/ai-production-studio`.

## Executive finding

The legacy repository contains a substantial **vertical-video rendering subsystem**, not a complete production studio. Its strongest reusable value at this stage is its demonstrated design knowledge: scene-level visual routing, structured scene validation, a software-rendered 3D stick-figure path, audio timing/mixing utilities, pre-render linting, and measurable technical render QA.

It does **not** establish the existence of a general-purpose film/series production system, autonomous creative collaboration, durable project memory, research provenance, or semantic/creative quality evaluation. Those capabilities must be designed and tested independently.

## Repository inventory

The recursive Git tree endpoint returned `truncated: false`. The tree includes:
- Python core: validation, lint, director routing, visual audit, auto-staging, CLI.
- JavaScript rendering: engine, shared helpers, CDP integration, spatial 3D and stickman 3D code.
- Visual style modules: documentary, infographic, news, spatial3d, stick, stickman3d.
- Audio: timing, mixing, placeholder utilities.
- Story schema and example/demo story assets.
- Tests for routing, validation, visual audit, spatial3d, hybrid routing and stickman3d.
- GitHub Actions workflows for quality and hybrid rendering.
- Documentation describing agent usage, visual direction, emotional story construction, scene types and 3D implementation.

This is an inventory of paths, not proof that every component runs or is production-ready.

## Confirmed capabilities from inspected source

### 1. Structured scene validation
`core/validate.py` validates a phrase/scene-based story structure, scene types, per-scene visual-language selection, stickman cast/actors/props/poses/moods, camera values and spatial-3D object parameters. It includes limits such as a 120-object per-shot cap and checks for malformed vectors, duplicate object IDs and invalid enumerated values.

**Reusable concept:** strict, deterministic validation at the boundary between a creative plan and a renderer.  
**Limitation:** its vocabulary and schema are tailored to this short-form video engine; it is not a universal production schema.

### 2. Per-scene visual direction and hybrid routing
Previously inspected `core/director.py` and `tests/test_hybrid_routing.py` support a project-level fallback plus explicit per-scene visual-language overrides. Tests cover mixed infographic, spatial3d and news scenes, and invalid visual-language rejection.

**Reusable concept:** visual language should be selected at scene/shot level, not locked globally for an entire project.  
**Limitation:** the supported modes are a finite implementation-specific set, not an open-ended directing system.

### 3. Pre-render craft lint
`core/lint.py` produces warnings rather than hard validation failures. It estimates duration from text before voice exists, checks hook length and beat density, and includes heuristic checks for emotional-story structure and concrete detail.

The code itself labels these as estimates and crude substring heuristics. Some checks are language- and genre-specific; they cannot judge whether a scene is emotionally effective or whether a hook truly earns attention.

**Reusable concept:** separate hard validity errors from advisory craft warnings.  
**Do not reuse as:** an authoritative retention predictor or a substitute for human/empirical evaluation.

### 4. Stickman 3D rendering approach
Inspected `styles/stickman3d/lib3d.js` describes a compact software 3D layer implemented over Canvas 2D, with camera projection, depth sorting, lighting/shading, primitives and an optional ink treatment. It explicitly avoids WebGL/GPU dependence.

The stickman implementation also encodes poses, facial expressions, gaze, character appearance and scene props. Tests verify sample-story validation and include a render smoke test that is conditional on Chrome, ffmpeg and Node being installed.

**Reusable concept:** a deliberately lightweight 3D-like renderer can offer a low-GPU fallback for certain stylized productions.  
**Limitation:** this is a specialized visual technique, not a general 3D film renderer. A conditional smoke test is not evidence that it passed in the current environment.

### 5. Audio timing and mix
Earlier inspection of `audio/timing.py` found sentence timing derived from silence gaps, with proportional fallback when gaps are insufficient; word timing is approximate and may be overridden by explicit `story.word_starts`.

The tree confirms `audio/mix.py` exists, but its full implementation has not yet been reviewed in this audit. No detailed claims about its mixing algorithms are made here.

**Reusable concept:** preserve explicit timing overrides and label inferred timing as approximate.  
**Open review:** inspect mix.py and its tests before considering any implementation reuse.

### 6. Technical QA
Earlier inspection of `qa/qa.py` found technical checks for resolution, frame rate, duration, loudness, voice lag, freezes, black frames, text overflow and subtitle speed. The module explicitly warns that measurements do not replace watching and listening.

**Reusable concept:** objective media-integrity checks belong in a post-render gate.  
**Limitation:** technical compliance is not semantic, narrative, aesthetic or emotional quality.

### 7. CLI and execution path
Earlier inspection of `vf.py` found a CLI that renders a structured story plus WAV, using Node, ffmpeg and Chrome, with export presets including generic, TikTok, Reels and Shorts.

**Reusable concept:** isolate rendering behind an adapter/command boundary.  
**Limitation:** the CLI contract and story format are tied to this engine and short-form output.

## Licensing and provenance gate

The legacy `LICENSES.md` states that the project's own code in `core/`, `audio/`, `qa/`, `styles/`, `vf.py` and `run.sh` has no specified license and requires the owner's permission before redistribution; it should be treated as all-rights-reserved until clarified.

The Noto fonts are identified as SIL Open Font License 1.1 with notices/conditions. Other assets may carry separate rights; the licensing notes specifically warn against redistributing a news screenshot without permission.

**Decision:** do not copy legacy source code, bundled assets, screenshots, fonts or other files into this repository merely because the source repository is accessible. Reuse only independently expressed ideas, interface requirements and design lessons unless written permission and file-level license/provenance clearance are obtained. Third-party dependencies require their own license review.

## What is not established

The inspected material does not establish:
- a general film/series project model or production-bible/continuity system;
- autonomous research, source verification or claim-level provenance;
- real multi-agent collaboration that demonstrably improves output;
- durable orchestration, crash recovery, idempotent external actions or project memory;
- semantic review of story meaning, performance, emotional truth or audience response;
- portability across arbitrary agent hosts;
- successful execution on the current Muse.ai agent machine;
- passing test results from a verified runtime environment.

These are **not tested / not established**, not claims that such capabilities are impossible.

## Reuse recommendations for AI Production Studio

1. **Adopt the boundary patterns, not the legacy schema wholesale:** project/scene/shot plans should validate before execution, with extensible domain contracts.
2. **Preserve scene-level visual direction:** allow a production to mix live-action references, 2D, 3D, motion graphics, documentary inserts and other modalities where the project calls for them.
3. **Separate quality dimensions:** structural validity, technical media QA, factual verification, continuity, performance and audience testing must be distinct gates.
4. **Treat heuristic lint as advisory:** every heuristic should state its scope, language, assumptions and false-positive/false-negative limitations.
5. **Keep rendering engines replaceable:** the legacy renderer may become one optional adapter after license clearance and runtime benchmarking, not the foundation or identity of the studio.
6. **Require provenance for every adopted component:** source URL/revision, license, notices, modifications, model/data terms where relevant, and evidence of compatibility.
7. **Benchmark before adoption:** measure output quality, runtime, memory, recovery behavior and maintenance burden on the actual target host.

## Audit coverage and next work

- Full recursive tree: inspected; GitHub returned `truncated: false`.
- Selected source files: read, including validation, lint, auto-stage, rendering/3D and test files.
- License notes: read; project-code redistribution restriction identified.
- Not yet a complete line-by-line audit: all style modules, full schema, all tests, workflows, dependency transitive licenses, audio mixer internals and every story/demo asset.
- No local runtime was available in this GitHub-only inspection; no tests or renders were executed.
- No writes were made to the legacy repository.


## Supplementary review — 2026-11-29

A second pass inspected additional implementation and workflow files: `core/validate.py`, `core/lint.py`, `core/autostage.py`, `core/engine.js`, `core/gl3d.js`, `audio/mix.py`, `docs/DECONSTRUCTION_REPORT.md`, `docs/NOT_TRANSFERABLE.md`, `docs/DIRECTOR_AND_SPATIAL3D.md`, `docs/STICKMAN3D.md`, `AGENTS.md`, selected tests, and both GitHub Actions workflows.

### Additional confirmed findings

- `core/autostage.py` is explicitly rule-based, not AI. It maps Arabic keyword patterns to props/moods/poses and emits an Arabic-language story draft. Its own module docstring says the output is a starting point that must be reviewed and manually edited.
- `core/engine.js` constructs a continuous scene timeline from phrase timing and scene start indices. It resolves each scene's visual language from an explicit scene value or a default style and throws if no language is resolved. This reinforces the value of explicit scene-level routing.
- `core/gl3d.js` implements a WebGL2 compositor/post-processing layer (separate from the Canvas2D polygon-based spatial3d renderer described in the documentation). The existence of this module does not establish that every style uses it or that it is active in every render path.
- `audio/mix.py` contains procedural sound generation (noise-filtered whooshes, booms, ticks, pops, risers and chimes), style-dependent beds, voice-envelope ducking, and loudness normalization. This is sound design/mixing code, not a voice-generation system or a substitute for licensed music assets.
- `docs/DECONSTRUCTION_REPORT.md` records a reference-video analysis using automated measurements and frame inspection, but explicitly says the author could not listen to the audio or watch playback. Its audio/voice observations are therefore qualified inferences, not verified listening judgments.
- `docs/NOT_TRANSFERABLE.md` confirms voice generation and image generation are outside the package; it also identifies a bundled screenshot and backdrop with separate provenance/replacement concerns.
- `AGENTS.md` explicitly prohibits claiming emotional truth or virality from automated tools and requires honest reporting of what was run, watched, and heard.
- The two CI workflows overlap in unit tests, syntax checks, and render smoke tests, while declaring Python 3.11 in one workflow and 3.12 in the other. This is configuration drift to rationalize, not evidence of a current failing build.

### Domain and quality implications

The legacy system's core story model is phrase-indexed and its validator imposes short-form assumptions (including a 60-phrase limit and 90-character phrase limit). The linter uses a fixed 13-character-per-second estimate and contains Arabic-only vocabulary/heuristics. Those rules are unsuitable as universal studio constraints. New production contracts must be scoped by project form, medium, language, and delivery target.

The repository itself distinguishes technical QA from watching/listening and disclaims automated judgment of emotion and virality. The new studio should preserve this separation: technical correctness, factual accuracy, editorial quality, aesthetic quality, and audience performance are separate evidence domains.

### Updated reuse position

The best transferable lessons are:
1. explicit directing metadata and scene-level renderer selection;
2. a continuous timeline that can coordinate different visual engines;
3. layered validation and advisory lint;
4. procedural sound-design building blocks and explicit audio timing;
5. objective render QA plus visual proof artifacts;
6. fixture-based render smoke testing with honest limits.

Do not transfer the Arabic autostage heuristics, short-form phrase limits, or the renderer's fixed vocabulary into the general project kernel. Do not copy implementation code or assets while the legacy code license remains unresolved.

### Remaining review boundary

This supplementary pass is still not a complete line-by-line review of every style file, the full JSON schema, every test, every story fixture, or the complete direct/transitive dependency license graph. No test suite or render was executed. The intended Muse.ai execution host was not accessible through this GitHub connector session. Runtime compatibility, resource use, and actual rendered quality remain unverified.
