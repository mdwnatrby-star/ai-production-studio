# Character-first R&D roadmap

Status: Phase A is active. The two-character quality gate is NOT passed.

## Phase A — original character design and deformation readiness

- [x] Isolate redesign candidates from production rigs with candidate-specific coordinate spaces (male 600×1150; female 600×1050).
- [x] Add candidate pivot transforms without changing the rest pose; male absolute artwork is counter-translated inside each pivot group.
- [ ] Validate candidate pivot locations against anatomical landmarks through rendered elbow, shoulder, neck, hip and knee deformation tests; current candidate pivots are provisional. Production artwork and rigs remain unchanged.
- [x] Render and visually inspect the current production male/female composition at full resolution using CI QA frames. This does not validate the unintegrated redesign candidates.
- [x] Render both latest redesign candidates in a candidate-only neutral Remotion composition, retrieve the PNG artifact, and inspect it visually on 2026-12-24. This is a single neutral front view, not a turnaround or motion pass.
- [ ] Rebuild the female redesign candidate with complete adult anatomy, a coherent silhouette, detailed hands/feet, and a distinct identity; current candidate is still provisional.
- [ ] Produce per-character turnaround sheets: front, side, three-quarter, back, face close-up, hand close-up and foot close-up.
- [x] Split each candidate hand into an independently addressable SVG target and add a wrist joint parented to its forearm; structural and pose-hierarchy regression tests added on 2026-12-25. This does not yet prove IK endpoint alignment or visual deformation.\n- [ ] Calibrate wrist pivots and verify the IK endpoint reaches the visible hand artwork for both candidates using rendered pose tests.
- [x] Add a candidate-only neutral artwork render path and publish its PNG artifact independently of the production composition.
- [ ] Extend candidate QA to pose renders and deformation checks; the current candidate composition does not apply candidate rigs or poses.
- [ ] Inspect the six candidate rig-pose frames; validate shoulder/elbow/wrist deformation and IK contact. Current rigs have no separate knee joints: each leg is one rigid target, so knee flexion and a true walk cycle are not yet representable. Add thigh/calf segmentation and knee pivots before claiming those tests.
- [ ] Pass the art gate only after visual review and motion tests establish coherent, distinctive, appealing human-cartoon characters without major deformation.

## Direct tooling blockers

- [x] Ensure CI can render and publish visual QA frame artifacts without depending on an unprovided system ffmpeg binary.
- [ ] Add automated candidate checks for coordinate-space consistency, unique rig targets, valid joint origins and visible hand/foot geometry. These checks supplement, not replace, visual review.

## Gate rule

Camera, lighting, backgrounds, effects, audio and later roadmap work remain blocked until every Phase A gate item above is complete and the visual/motion gate is explicitly recorded as passed.
\n- [ ] Build and inspect front/side/three-quarter/back turnarounds and detailed face/hand/foot plates for both candidates.\n