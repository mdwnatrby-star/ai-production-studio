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
- [x] Split each candidate hand into an independently addressable SVG target and add a wrist joint parented to its forearm; structural and pose-hierarchy regression tests added on 2026-12-25. This does not yet prove IK endpoint alignment or visual deformation.\n- [x] Calibrate shoulder/elbow/wrist rest-chain lengths and angles from the candidate rig pivots; automated landmark regression tests added 2026-12-27. Rendered confirmation of seam continuity remains open.
- [x] Add a candidate-only neutral artwork render path and publish its PNG artifact independently of the production composition.
- [x] Extend candidate QA to render six candidate-rig pose states through applyCharacterPose; visual inspection completed 2026-12-27. This proves transform application, not anatomically continuous deformation.
- [ ] Split both candidate legs into independently drawn thigh and calf artwork with knee pivots; the current single rigid leg targets cannot produce a real walk cycle or knee flexion.
- [ ] Pass the art gate only after visual review and motion tests establish coherent, distinctive, appealing human-cartoon characters without major deformation.

## Direct tooling blockers

- [x] Ensure CI can render and publish visual QA frame artifacts without depending on an unprovided system ffmpeg binary.
- [ ] Add automated candidate checks for coordinate-space consistency, unique rig targets, valid joint origins and visible hand/foot geometry. These checks supplement, not replace, visual review.

## Gate rule

Camera, lighting, backgrounds, effects, audio and later roadmap work remain blocked until every Phase A gate item above is complete and the visual/motion gate is explicitly recorded as passed.
\n- [ ] Build and inspect front/side/three-quarter/back turnarounds and detailed face/hand/foot plates for both candidates.\n
- [ ] Re-render calibrated arm poses and verify shoulder/elbow seams, wrist endpoints and hand spacing remain continuous in both candidates.

- [ ] Replace rigid arm-segment attachment with overlap/deformation geometry that preserves shoulder and elbow continuity under large rotations.
