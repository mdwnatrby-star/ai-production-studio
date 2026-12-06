# two-character-engine

An original, editable two-character 2D cartoon system. Character artwork is authored as layered SVG; movement is data-driven and evaluated at exact frame numbers.

## Implemented
- Two original full-body SVG character designs, each split into independently addressable body parts.
- Hierarchical rigs with pivots, parent joints, rotation limits and two-bone IK chains for both hands.
- Switchable SVG face artwork: neutral, happy, surprised and sad expressions.
- Authored mouth shapes for REST, MB, AA, EE, OO and FV visemes.
- Keyframe animation with easing and deterministic frame sampling.
- Deterministic damped-spring follow-through, currently used for ponytail secondary motion.
- Two-character greeting clip with IK hand paths, face-state changes and a hand-authored viseme sequence.
- Browser preview with frame scrubbing.
- Remotion composition at 1080×1920, 30 fps, plus Studio, bundle and MP4 render commands.
- Automated engine tests and a CI Remotion bundle check.

## Run
```bash
npm install
npm test
npm run preview
npm run studio
npm run render
```
The preview is at `http://localhost:4173/animation/preview.html`. Remotion Studio opens through `npm run studio`; `npm run render` exports `outputs/two-character-demo.mp4`.

## Engineering boundaries
- IK is analytic two-bone IK; it is not full-body IK or foot planting.
- Limbs are still cut-out SVG parts. Weighted mesh deformation / smooth skinning is not implemented.
- Viseme shapes and timeline tracks exist, but automatic speech-to-phoneme alignment and audio-driven lip sync are not implemented.
- Spring follow-through exists; full rigid-body physics, collision resolution and contact constraints are not implemented.
- The current GitHub Actions workflow runs engine tests, renders an MP4, checks that the MP4 is non-empty, and extracts visual QA frames. A successful render is technical evidence only; it does not establish character-art quality. Record visual review separately, with the exact frames inspected.
