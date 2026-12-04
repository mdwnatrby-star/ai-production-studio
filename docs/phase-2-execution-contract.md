# Phase 2 — completion contract

This is an implementation contract, not a completion report. A capability is complete only when its implementation, automated tests, and rendered evidence exist in the repository.

## Work packages

### A. Deformable character geometry
- Replace rigid cut-out limb rotation as the only deformation method with a deformable vector/mesh representation.
- Define stable anatomical landmarks (shoulder, elbow, wrist; hip, knee, ankle) in each character rig.
- Deform the limb surface continuously as joints move; preserve width, silhouette continuity, outlines, and attachment overlap.
- Keep the existing SVG artwork as the canonical identity/art direction. Do not regenerate character designs to conceal rigging defects.
- Acceptance: automated geometry tests at rest, flexion, extension and near-limit poses; browser-rendered comparison frames for both characters.

### B. Full-body pose and foot planting
- Add leg IK and ground-contact constraints, not only hand IK.
- Track planted feet in world space during a step; prevent foot sliding while the body moves.
- Add balance/center-of-mass constraints and pose limits. The system must fail safely for unreachable targets.
- Acceptance: walk/stop/turn test clips with measured foot drift and no unexplained joint discontinuities.

### C. Two-character physical interaction
- Add a shared scene coordinate system and character collision proxies.
- Support hand-to-hand/hand-to-shoulder contact targets, approach distance, contact maintenance, and separation without interpenetration.
- Add deterministic contact solving and explicit interaction events; do not call a proximity-only trigger "physics".
- Acceptance: handshake, hand-on-shoulder, pass-by and personal-space test scenes, with collision/contact assertions and rendered frames.

### D. Facial performance and automatic lip sync
- Preserve expression and viseme artwork, then add blink, gaze, brow/mouth transitions and expression blending where supported by the art.
- Integrate a real audio-to-phoneme/viseme alignment path. Hand-authored viseme keyframes are not automatic lip sync.
- Align generated timestamps to the actual audio sample rate and video frame rate; support two speakers on separate tracks.
- Acceptance: include source audio, machine-generated alignment data, timing tests, and a rendered talking sample for both characters.

### E. Remotion render and visual QA
- Render an actual MP4 from the composition, not merely a successful Remotion bundle.
- Generate contact sheets at representative frames and inspect at phone-size portrait dimensions.
- Add automated checks for missing assets, invalid transforms, off-canvas body parts, blank frames, and render failures.
- Acceptance: committed render metadata, preview/contact-sheet artifacts, and a human visual QA checklist with pass/fail notes.

## Completion gate
Do not mark this phase complete while any work package is missing code, tests, or its specified evidence. Report implemented, tested, visually inspected, and still-unverified items separately. Never infer visual quality from unit tests or a successful bundle.
