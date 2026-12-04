# AGENTS.md

Purpose: build and operate a reusable two-character cartoon system, from original vector artwork to deterministic animation and vertical video.

## Implemented path
1. Canonical SVG artwork: `characters/<id>/design/character.svg`.
2. Hierarchical rig and IK chains: `characters/<id>/rig/rig.json`.
3. Face art and expression/viseme states: `characters/<id>/expressions/` and SVG `data-expression` / `data-viseme` groups.
4. Keyframe clips and deterministic secondary motion: `animation/clips/`, `src/engine/timeline.js`, `src/engine/spring.js`.
5. IK solver and SVG pose application: `src/engine/ik.js`, `src/engine/svg-rig.js`.
6. Browser preview and tests: `animation/preview.html`, `tests/`.
7. Remotion composition and export: `src/remotion/`, `scripts/sync-remotion-assets.js`.

## Rules
1. Preserve canonical character identities; do not regenerate the art to solve a rig or motion bug.
2. Keep art, rig, clips, face state, physics and rendering adapters separate.
3. Exact clip + exact frame must yield the same pose. No randomness or wall-clock time in evaluation.
4. Every rig target and parent must resolve; every IK chain must name valid joints and have measured rest geometry.
5. Do not claim mesh deformation, automatic lip sync, full contact physics or successful MP4 rendering until implemented and tested.
6. Inspect rendered frames at phone size; passing unit tests alone is not visual QA.
7. Never invent character names, personalities, relationships or backstories.
8. Prefer free local tools and verify licensing before reuse.
