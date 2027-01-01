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


## 2026-12-29 — Post-calibration candidate pose review

- Rechecked `main` at `08fee3b0b9b55f1ad37685117950cda38d0b62d1`. The repository test command remains `npm test` (`node --test tests/*.test.js`).
- Latest completed CI run for this HEAD: `52159471766`; both `engine-tests` and `remotion-render` completed successfully. The render job generated and uploaded the candidate pose artifact.
- Retrieved artifact `candidate-rig-pose-qa` (ID `17995442527`) and opened all six PNG frames as a contact sheet. These frames were rendered after the 2026-12-27 IK rest-chain calibration.
- Visual result: calibration did not remove the critical deformation defects. Elbow-flex still converges both hands in front of the body; raised-arm/reach poses still show disconnected or mechanically folded arm silhouettes, especially on the female; whole-leg swing still rotates each entire leg as one rigid piece; weight shift does not create natural limb articulation.
- The neutral frame remains readable as two distinct stylized human-cartoon candidates, but the female is still substantially shorter and more compact in silhouette. This is not a turnaround review and does not establish production readiness.
- No artwork or rig was replaced in this review. The post-calibration artifact is retained as evidence that pivot-length/angle calibration alone is insufficient.
- Next highest task: rebuild candidate arm attachment/deformation geometry and prevent bilateral hand self-intersection; then split thigh/calf artwork with explicit knee pivots. Keep production assets untouched and Phase A active.

## 2026-12-30 — Female shoulder attachment experiment

- Added pivot-local shoulder-cap overlap paths to both female upper-arm candidate groups. The caps share the upper-arm transform, so they rotate with the arm rather than remaining fixed to the torso.
- Added a source-level regression test requiring both cap paths to remain inside their independently addressable upper-arm groups and use the candidate skin/clothing fill.
- This is an isolated candidate-artwork experiment. Production artwork and production rigs are unchanged.
- CI render and visual review are pending. Do not mark shoulder continuity as solved until the post-change raised-arm and reach frames are opened and inspected.
- Next: inspect the rendered female arm poses; if the shoulder seam remains open, replace the rigid arm attachment with a continuous deformation mesh rather than adding further decorative overlap patches.


## 2026-12-31 — Shoulder-cap regression matcher correction

- Rechecked main at `9b6948eff958170c4bb389c588c0d0980b5e2c2e`. The 2026-12-30 shoulder-cap experiment produced candidate pose and production render artifacts, but all three engine-test runs for commits `56e3806`, `52e2fb8` and `9b6948e` failed. The latest run's Remotion render succeeded while engine-tests failed.
- Retrieved and opened all six PNGs from candidate-rig-pose-qa artifact `18270326648` (run `52822102814`). The caps are visible in the raised-arm pose but do not establish continuous shoulder anatomy: the female upper arms still read as detached raised wedges. Elbow-flex still brings both hands together; the legs still rotate as rigid whole-leg targets. The neutral frame still shows the female candidate substantially shorter and more compact.
- Source diagnosis: the new shoulder-cap test used over-escaped regular expressions (`[\\\\s\\\\S]` and `url\\\\(#c\\\\)`), so it searched for literal backslashes instead of whitespace/non-whitespace and literal parentheses. The SVG contains the expected paths and fills; the test matcher was defective.
- Corrected the regex literals in `tests/character-redesign-candidates.test.js` in commit `ee9a6b1`. Post-fix CI is required before claiming the test suite is green.
- Phase A remains active. The shoulder-cap experiment is not visually accepted as a solution. Next: verify the corrected test run, then replace rigid shoulder attachment with a continuous deformation representation; hand spacing and thigh/calf/knee articulation remain open.


## 2027-01-01 — Post-regex-fix candidate visual and motion audit

- Rechecked `main` at `7cd3e9923145c7cb9e20068f0370079001fc2bca`; read both candidate rig manifests, both candidate SVGs, `candidate-pose-suite.js`, `svg-rig.js`, the candidate review composition, and the existing deformable-limb tests.
- The full CI run for regex-fix commit `ee9a6b1` is `53026481394`; both `engine-tests` and `remotion-render` completed successfully. This is the first verified green run after the shoulder-cap matcher correction.
- Retrieved and opened the actual `redesign-candidate-artwork` artifact (ID `18355186840`) and all six frames from `candidate-rig-pose-qa` (ID `18354079369`). The artwork artifact shows the current male and female candidate neutral views; the pose artifact shows neutral, elbow-flex, raised-arms, reach-IK, whole-leg swing, and weight-shift states.
- Visual audit: the male candidate has a taller, more balanced full-body silhouette and readable clothing/face details. The female remains markedly shorter and more compact, with a broad torso/skirt and short lower-body silhouette. Both still have simplified limb segmentation; the female shoulder caps do not form convincing continuous shoulder anatomy. The pose suite confirms the leg limitation explicitly: each whole leg is one rigid target and knee flexion is unavailable. Hand spacing and elbow/shoulder continuity remain insufficient in flex/reach poses.
- No source artwork or production rig was changed in this audit. A local source/test execution environment was not available; validation evidence is the completed GitHub Actions run above. The existing `deformable-limb.js` utility is not currently integrated into candidate rig rendering, so adding more overlap patches would not address the root representation problem.
- Next highest implementation task: create a separate experimental candidate leg construction with independently addressable thigh, knee, calf and foot regions (preserving existing candidate assets), then wire a knee hierarchy and motion QA. Do not promote until rendered flexion and walk/weight-transfer frames show continuous anatomy. In parallel, replace shoulder overlap patches with a continuous deformation representation rather than stacking more caps.
- Phase A remains active; the art gate is NOT passed.
