# AGENTS.md

Purpose: build and operate a reusable two-character cartoon system, from original character art to deterministic animation clips and rendered vertical scenes.

## Implemented path
1. Character design: `characters/<id>/design/character.svg`.
2. Rig: `characters/<id>/rig/rig.json`.
3. Expression and pose specifications: `characters/<id>/expressions/`, `poses/`.
4. Animation data: `animation/clips/*.json`.
5. Frame evaluation and SVG application: `src/engine/`.
6. Preview and QA: `animation/preview.html`, `tests/`.
7. Future scene, camera, sound, Remotion export and platform packaging: `scenes/`, `camera/`, `rendering/`, `outputs/`.

## Rules
1. Preserve the canonical SVG character identities; do not regenerate or redraw them to solve a motion bug.
2. Work on one engineering stage at a time; inspect the relevant skill and source files before editing.
3. Animation evaluation must be deterministic: exact clip + exact frame = exact pose. No random values or wall-clock timing in the evaluator.
4. Keep art geometry, rig data, animation clips and rendering adapters separate.
5. Every joint target must exist in the SVG; every parent must exist in the rig; validate pivots, limits and clip references.
6. Do not claim IK, mesh skinning, lip sync, facial animation, physics, Remotion rendering or production readiness until implemented and tested.
7. Never invent character names, personalities, relationships or backstories. Visual design does not establish biography.
8. Prefer free, local, license-verified tools. A public repository without an explicit license is research material only, not reusable source code.
