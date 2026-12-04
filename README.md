# two-character-engine

An original two-character 2D cartoon system built from layered SVG art and a deterministic, frame-addressable rig.

## Current implementation
- Original full-body male and female vector drawings; no image-generation dependency.
- Separate SVG groups for head, torso, arms, forearms, legs and female ponytail.
- Per-character rig definitions with pivots, parent joints and rotation limits.
- Expression specifications and starter pose data.
- Dependency-free JavaScript keyframe evaluator and SVG rig player.
- A two-character greeting/wave clip and browser preview with a frame scrubber.
- Node built-in tests; no paid services and no third-party runtime dependency.

## Start
Read `AGENTS.md`. Then:
```bash
npm test
npm run preview
```
Open `http://localhost:4173/animation/preview.html`.

## Design principle
Character identity is authored in editable vector geometry. Animation is data: a clip plus a rig plus an exact frame produces a reproducible pose. The same clip can later be adapted to Remotion without making the drawing dependent on a generative-image service.
