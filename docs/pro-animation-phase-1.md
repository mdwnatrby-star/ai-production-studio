# Professional animation — engineering phase 1

## Implemented in this phase
- Analytic two-bone inverse kinematics for left/right hand targets. The solver clamps unreachable targets to the chain's reachable interval and returns local shoulder/elbow rotations relative to the authored rest pose.
- Rig-level IK chain definitions for both characters.
- Real switchable SVG face artwork: brows, eyes and mouth have neutral, happy, surprised and sad states.
- Six authored mouth/viseme states (REST, MB, AA, EE, OO, FV) for phoneme-driven animation.
- Discrete expression and viseme tracks in animation clips.
- A deterministic fixed-step damped spring, currently driving female ponytail follow-through from head rotation.
- Remotion composition scaffold at 1080 × 1920, 30 fps, with exact-frame pose evaluation; CLI scripts for Studio and MP4 rendering.
- Tests for IK reachability, face switching, spring determinism and Remotion setup.

## Run locally
```bash
npm install
npm test
npm run preview
npm run studio
npm run render
```
The Remotion commands run the asset synchronization script before opening Studio or rendering.

## Not claimed as complete
- Mesh deformation / smooth weighted skinning: not implemented; current limbs remain cut-out SVG parts.
- Automatic speech-to-viseme alignment or audio-driven lip sync: viseme tracks are supported, but phoneme extraction and audio alignment are not yet connected.
- Full-body contact physics, collision handling, foot planting and constraint-based interaction are not implemented.
- Browser visual QA and an actual MP4 render must be run in an environment with Node dependencies, Remotion's browser and FFmpeg available. CI currently validates the pure-JavaScript engine tests, not the rendered pixels.
