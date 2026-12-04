# Deterministic SVG animation engine

## Phase 2 — playback
The animation core is deliberately dependency-free JavaScript. It samples keyframes from an explicit frame number; it does not use wall-clock time, random values, CSS animation or requestAnimationFrame in the evaluator. The browser preview uses requestAnimationFrame only as a playback clock and asks the deterministic evaluator for each exact frame.

## Clip format
- `durationInFrames` and `fps` define the timebase.
- A track target is `character.joint`, e.g. `male.armRight` or `female.root`.
- Supported first-pass properties: joint `rotation`; root `x`, `y`, and `rotation`.
- Keyframe values are numeric. Easing belongs to the destination key and supports `linear`, `easeIn`, `easeOut`, `easeInOut`, and `smooth`.
- Non-looping clips clamp to their first/last frame; looping clips wrap modulo duration.

## Rig evaluation
Each rig declares stable SVG target IDs, pivot coordinates, parent joints and angular limits. The evaluator composes parent rotations into child pivots so elbows, wrists, knees and hair remain attached during movement. Positive angles are clockwise in SVG coordinates. Joint limits are enforced at application time.

## Run
1. Install Node.js 18 or later; no npm packages are required.
2. Run `npm test`.
3. Run `npm run preview`.
4. Open `http://localhost:4173/animation/preview.html`.

## Current scope and next engineering steps
This is a first functional cut-out rig: rotations and root translation, one greeting clip, and a manual frame scrubber. It is not yet a full IK editor, mesh deformation system, lip-sync system, facial-expression renderer or production Remotion composition. Those are separate extensions; do not claim them as implemented.
