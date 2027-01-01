# R&D decision log

## 2026-12-20 — CI visual artifacts recovered; male candidate still blocks the gate

### Starting state and CI evidence
- Inspected the current `main` history. HEAD remains `14d2320438bdf7d299979204b96b878ffc707ef9`; no later commit was present.
- Read `ROADMAP.md`, `DECISION_LOG.md`, `package.json`, the candidate SVGs, both rig JSON files, the candidate contract test and the Remotion composition.
- The workflow run for HEAD `14d2320` is run 66 (`50539135929`), completed with overall failure.
- `engine-tests`: 38 tests, 37 passed, 1 failed. The sole failure is `male candidate keeps rig IDs and pivots`, with `torso transform missing`. The female candidate contract test passed. Other engine, IK, expressions, rig and animation tests shown in the log passed.
- `remotion-render`: successful. MP4 artifact and six PNG QA frames were generated and uploaded. This confirms the Remotion-native QA extraction fix works.
- Downloaded and opened the actual QA PNGs. The opened frame shows the existing production characters, not the two unintegrated redesign candidates.

### Visual review of the production composition
- The pair reads clearly as two distinct cartoon leads with different clothing and hair silhouette.
- In the rendered pose, both hands read as mitten-like masses rather than clearly articulated hands with separated fingers. Neck/shoulder transitions and limb joints still read as simplified cut-out segments; the raised arms show visible hinge-like construction rather than continuous anatomical deformation.
- The existing female lead has a clear ponytail silhouette; both leads retain highly simplified white oval heads and minimal nose/mouth construction.
- This is a review of the production composition only. It is not a visual pass for either redesign candidate, and the six stills do not prove turnaround quality or a full motion-deformation gate.

### Candidate/rig evidence
- Male candidate `characters/male/candidates/character-redesign-v1.svg`: `viewBox="0 0 600 1150"`; male rig coordinate space is 600×900. The candidate's rig-target groups do not expose the pivot transforms required by the existing candidate test.
- Female candidate remains 600×900 and passes its current candidate ID/pivot test.
- Adding arbitrary identity transforms would only satisfy a brittle string-level test and would not prove that the paths rotate around anatomically correct joint origins. No such patch was made.
- The candidate assets have not yet been rendered independently, so no visual claim is made about their final appearance.

### Decision and work disposition
1. Keep production artwork and rig files unchanged; do not promote either candidate.
2. Mark CI QA frame generation complete because run 66 produced six non-empty PNG artifacts and the artifact was downloaded/opened.
3. Keep the candidate-to-rig integration and independent candidate visual inspection open. The male coordinate-space/real-pivot contract remains the highest blocker.
4. Continue Phase A only. No camera, lighting, background, effects or audio work is authorized.

### Evidence links
- Workflow run: https://github.com/mdwnatrby-star/ai-production-studio/actions/runs/50539135929
- QA frames artifact: https://github.com/mdwnatrby-star/ai-production-studio/actions/runs/50539135929
- Current male candidate: https://github.com/mdwnatrby-star/ai-production-studio/blob/main/characters/male/candidates/character-redesign-v1.svg
- Current female candidate: https://github.com/mdwnatrby-star/ai-production-studio/blob/main/characters/female/candidates/character-redesign-v1.svg


## 2026-12-21 — Candidate rig coordinate contract isolated from production rigs

### Starting evidence
- Current main HEAD before this cycle: 3ebeaca86ae7666cee73fbc294abf0513255b823.
- Workflow run 68 (50670599468) completed: Remotion render and six QA PNGs succeeded; engine tests failed 1 of 38.
- The sole failure was the redesign candidate contract test: the male candidate lacked the required torso pivot transform. Existing production rig/SVG contract tests passed.
- Male candidate viewBox was 600×1150 while the production male rig coordinateSpace was 600×900. The candidate is a separate asset and should not be forced into the production rig's coordinate space.

### Change
- Added candidate-only rig manifests for male and female; production rig manifests and production SVGs were not changed.
- Male candidate rig declares 600×1150 and candidate-specific joint pivots. Its artwork uses absolute SVG coordinates, so each rig group now has a translate(pivot) wrapper and a matching inner translate(-pivot) compensation. This preserves the rest pose while making the declared joint origin the rotation center.
- Female candidate rig is a separate candidate manifest at 600×900; its existing local-coordinate translated groups remain unchanged.
- Reworked candidate tests to use candidate-specific manifests and verify viewBox/rig coordinate equality, target IDs, exact pivot translations and male inverse pivot compensation.

### Validation status
- Baseline workflow before changes: 37/38 tests passed; male candidate pivot test failed.
- The latest push triggers a new Actions run. Post-change test/render outcomes are not yet available and are not claimed here.
- Independent candidate rendering and visual inspection remain open. Existing CI still renders the production composition, not candidate turnaround sheets or candidate deformation poses.
- This contract repair does not establish art quality or pass the two-character gate.

### Decision
- Keep both production designs and production rigs unchanged.
- Continue Phase A only. Next task: render both redesign candidates independently, inspect them, then address the weakest visible anatomy/hand/foot details and test candidate pose deformation.

### Clarification — pivot values are provisional
The candidate manifests now point to their own candidate SVG assets. The male pivot wrappers preserve the artwork's rest pose and provide a mathematically valid rotation origin, but the numeric pivot placements have not yet been validated against visible anatomical landmarks or deformation renders. The female candidate's translated groups likewise have only structural contract evidence. Therefore the candidate pivot-coordinate task remains open in ROADMAP.md; passing the structural contract test must not be interpreted as proof of anatomical pivot quality.


## 2026-12-22 — First corrective pass: reduce oversized candidate heads

### Change
- Updated only the isolated redesign candidate SVGs; production artwork and production rigs were not touched.
- Reduced the male and female candidate head-group scale to 0.72, retaining each head group's existing placement/pivot transform.
- This directly targets the oversized-head / childlike proportion problem visible in the previous production QA contact sheet.

### Validation
- GitHub accepted both source-file commits on `main`.
- No candidate render or automated test result is available yet for these two commits. The new proportions are therefore not visually approved and the art gate remains NOT passed.
- Female body-height and full-body proportion review remains open; shrinking the head alone does not prove adult human proportions.
- Next action: render both candidate SVGs independently at full resolution, inspect them, then adjust body/leg proportions and anatomical pivots based on the actual images.

### Commits
- Male candidate: `b28a9e161118a41e10634e3ddd1510800883e54c`
- Female candidate: `9122ba5e124d155a7ecfcdf392257cb0d5753fb0`


## 2026-12-22 — Candidate rig test parser corrected after CI exposed false negatives

### Starting evidence
- Current main before this change: 51c2ba2f4df761be28ff50f905851d7948068925.
- Workflow run 50923240293 completed with failure. The Remotion render job succeeded and uploaded its MP4 and six QA-frame artifact files; the engine test job failed 2 of 38 tests.
- Exact failures:
  - Male candidate: test could not match the inverse-pivot compensation group.
  - Female candidate: test rejected the head pivot transform.
- Inspection of both candidate SVGs and rig manifests showed two parser limitations: the test's whitespace matcher was over-escaped, and its pivot matcher rejected a valid transform when a scale transform followed the translation. The female SVG uses translate plus scale for the head and legs.
- The female candidate SVG viewBox and rig coordinate space are both 600×1050; ROADMAP had stale 600×900 metadata.

### Change
- Updated tests/character-redesign-candidates.test.js to parse whitespace correctly, accept an optional scale following the pivot translation, and validate the absolute-artwork inverse translation for the male candidate.
- Corrected the female candidate dimensions in ROADMAP from 600×900 to 600×1050 and clarified that the candidate still needs a substantive anatomy/identity rebuild.
- No candidate artwork or production artwork was modified.

### Validation limits
- The test correction is committed, but its new CI run has not yet completed. No test pass is claimed.
- The successful Remotion job in run 50923240293 rendered the existing production composition. It did not independently render either redesign candidate, so it is not candidate visual evidence.
- Neither candidate has been opened as an independently rendered image in this cycle. The two-character art gate remains NOT passed.
- Current candidate SVG review by source inspection indicates the female candidate still has highly simplified limb/hand construction and stretched leg groups; this requires actual independent renders and pose tests before any acceptance. The male candidate likewise remains unvalidated visually and under deformation.

### Decision
- Treat the 2 CI failures as test-parser defects, not evidence that the character artwork or rig deformation is correct.
- Preserve candidate and production assets. Continue Phase A only.
- Next required work: inspect the new CI result, then independently render both candidate SVGs and produce pose/deformation evidence. Do not promote either candidate or open later production stages.

### Evidence
- Failing run: https://github.com/mdwnatrby-star/ai-production-studio/actions/runs/50923240293
- Test correction commit: https://github.com/mdwnatrby-star/ai-production-studio/commit/1d3dfe16e719b771468e1310a624996f0586eee0


## 2026-12-23 — CI recovered; candidate-specific visual evidence still unavailable

### Starting state and verification
- Inspected current `main`: HEAD `edfe3e312ac2eb108fc18ba019ddfe9e77006d9f`.
- Read the current ROADMAP, this decision log, package scripts, candidate SVGs, candidate rig manifests, candidate contract tests and CI workflow.
- The repository's actual test command is `npm test` (Node's built-in test runner), not the suggested Python unittest command. The current GitHub Actions run 51154856247 completed successfully on 2026-12-22.
- The engine-test log reports 38 tests, 38 passed, 0 failed.
- The Remotion job succeeded, rendered the existing production composition, and uploaded six QA PNGs plus an MP4. This workflow still renders `characters/*/design/character.svg`, not the redesign candidates.

### Candidate source/rig inspection (not a visual approval)
- Both candidate rigs omit independently addressable hand/wrist targets from their `parts` and `joints` lists, although hand artwork is present as separate SVG geometry. The current two-bone IK endpoints therefore do not establish independent hand articulation.
- The female candidate still uses a single torso silhouette, separately drawn arm segments and hand shapes, and vertically scaled leg groups. Its candidate rig describes these as articulated pieces, but no candidate-specific pose render has demonstrated seam continuity or anatomical deformation.
- These are source-level findings only. No rendered candidate image was successfully opened in this run; no visual or motion-quality claim is made.

### Artifact access limitation
- The successful run exposes the artifact names and metadata: `two-character-visual-qa-frames` and `two-character-demo-mp4`.
- The connected GitHub interface returned artifact metadata but not the binary image files. The image inspection channel rejected remote SVG URLs and does not accept SVG as an image payload. Consequently, I could not open the CI PNGs or produce a candidate visual review in this run.
- No candidate redesign, rig promotion, or production-art replacement was made without visual verification.

### Decision and next action
1. Keep the two-character gate closed and preserve production assets.
2. Treat 38/38 as a code-test result only; it is not a character-art pass.
3. Next highest-priority engineering task: add explicit candidate hand/wrist articulation contracts and a candidate-only render/pose QA path that produces retrievable image files. Then open and inspect the actual candidate sheets and deformation poses before redesign approval.
4. Do not proceed to camera, lighting, backgrounds, effects or audio.


## 2026-12-24 — First independent visual render of redesign candidates

### Starting state and verification
- Rechecked `main`; starting HEAD was `e1be5193f6e823aebc9353e013f5e9582a8d99ef`.
- Read the current roadmap, decision log, package scripts, candidate SVGs, candidate rig JSON files, candidate contract test, Remotion entrypoint, production composition, and CI workflow.
- The repository's actual test command is `npm test` (`node --test tests/*.test.js`). The latest completed baseline CI on the starting HEAD was successful; its engine-tests and Remotion-render jobs both passed.
- Retrieved and opened the existing production QA artifact. It showed the legacy production characters, confirming it was not evidence for the redesign candidates.

### Candidate render path
- Added a candidate-only Remotion composition and an asset-sync script that reads the two candidate SVG source files. The workflow now renders and uploads a separate `redesign-candidate-artwork` PNG artifact.
- The first CI attempts exposed two workflow mistakes (missing generated candidate asset in an earlier commit run, then an invalid PNG codec invocation). Corrected the workflow to render a one-frame PNG sequence using Remotion's `--frames=0 --image-format=png` path.
- Final verification run: `51652007579`, completed successfully. `engine-tests`: 38 passed, 0 failed. `remotion-render`: successful, including the candidate-only frame.
- Retrieved artifact `redesign-candidate-artwork` (artifact ID `17795281460`) and opened `element-0.png`.

### Visual finding and source correction
- The first candidate render exposed a severe female-candidate assembly defect: the head was visibly detached from the neck and the ponytail was detached from the head. This defect was not apparent from the previous test-only evidence.
- Repositioned and enlarged the female head group from `translate(300 220) scale(0.50)` to `translate(300 252) scale(0.72)`; moved the ponytail from `translate(390 126)` to `translate(365 175)`.
- Updated the female candidate rig pivots to match the revised head and ponytail origins. Added regression assertions for these transforms.
- Re-rendered and opened the final candidate sheet. The head/neck and ponytail/head connections now visually overlap and read as attached in the neutral front view.

### Remaining quality failures
- The male candidate reads as a coherent stylized human in this neutral front view, but its rig has not been tested through candidate-specific deformation.
- The female candidate is improved, but its lower-body/hand detail, side/three-quarter/back views, and articulation remain unverified. The present render is not a character-sheet set.
- The candidate artwork render is static; it does not apply candidate rigs. No claims are made about elbow/knee deformation, walking, weight shift, or IK endpoint accuracy.
- The two-character art gate remains NOT PASSED. Production artwork and production rigs remain unchanged.

### Decision
1. Keep the candidate-only neutral artwork render as a permanent QA path.
2. Keep the female head/neck and ponytail alignment correction.
3. Next, build candidate-specific pose rendering with rig application and validate hand/wrist endpoints, elbow/knee bends, raised arms, walk and weight shift. Produce turnaround views before any production promotion.


## 2026-12-25 — Separate candidate hands and add wrist articulation targets

### Starting evidence
- Rechecked `main`: starting HEAD was `42efd7708d34645ad3f6fafd81ccf63eb0355b0d`.
- Latest completed baseline workflow on that HEAD: run `51652266275`; engine-tests and Remotion-render both succeeded. The actual test command remains `npm test`.
- Downloaded and opened the `redesign-candidate-artwork` artifact. It is a neutral front artwork render only; no candidate rig pose was applied. The male candidate has a coherent stylized full-body read in this view. The female candidate still has simplified lower-body/hand construction and an unusually rigid, cutout-like limb presentation. Neither design is approved.
- Source inspection showed both hand illustrations were grouped as one SVG group per character, so the left and right hands could not be addressed independently by the candidate rigs. Neither candidate rig declared wrist joints.

### Change
- Split each candidate's combined two-hand SVG group into independent `hand-left` and `hand-right` targets while preserving the existing neutral artwork coordinates through inverse-translation wrappers.
- Added `handLeft` and `handRight` rig joints, each parented to its corresponding forearm.
- Added structural assertions for both independent hand targets and their wrist-parent relationships.
- Added `candidate-wrist-pose.test.js`, which exercises the existing `applyCharacterPose` engine and checks that wrist rotation composes with forearm rotation.

### Validation boundary
- Baseline before changes was verified by completed CI run `51652266275` (38/38 engine tests and successful render job).
- Post-change CI is triggered by the latest commits and must complete before this cycle's test result is reported.
- No new candidate pose image has been rendered or visually inspected in this cycle. The new wrist joints are structural/engine-level progress, not proof of natural wrist deformation or correct IK hand contact.
- Wrist pivot calibration, IK endpoint-to-hand alignment, elbow/knee/shoulder deformation, turnaround sheets, walk and weight-shift tests remain open.
- Production character artwork and production rigs remain untouched.

### Decision
- Keep the isolated candidate artwork and candidate rigs separate from production assets.
- Retain the hand split and wrist joints because they remove a hard limitation: the two hands are now independently addressable.
- Continue Phase A. Next highest task: render candidate poses using the actual rig engine, inspect the wrist/forearm seams and IK endpoints, then calibrate the hand pivots from measured visible landmarks. Do not open later production stages.


### 2026-12-25 validation addendum — wrist target regression and visual style correction

- The first CI run after adding hand targets exposed a test-matcher defect: the new assertion accidentally searched for a literal backslash before the word boundary. Corrected the assertion to check the exact opening target tag.
- The corrected engine suite completed successfully: 40 tests passed, 0 failed, in run `51835846257`.
- Retrieved and opened the new neutral candidate artifact from that run. This revealed a real visual regression caused by splitting the shared hand groups: inherited skin-fill styles were lost, rendering all four hands black.
- Restored explicit skin-fill/stroke styling on the four new hand target groups and added regression assertions so target separation cannot silently remove the hand appearance again.
- Latest full verification run: `51836002886`, completed successfully on 2026-12-25. Engine suite: 40 passed, 0 failed. Production render and candidate artwork render both succeeded; all three artifacts were uploaded.
- Retrieved and opened the post-style-fix candidate artifact (`redesign-candidate-artwork`, artifact ID `17866799763`). Both characters' hand skin fills and outlines are restored. This confirms the neutral artwork appearance correction only; no rig pose is applied in this image.
- The black-hand image from artifact `17868625294` is retained as a failed intermediate QA result, not an accepted result.
- The candidate-only composition remains a neutral front view and does not apply rig poses. Wrist motion, elbow/knee deformation, turnaround views and IK contact are still unverified.


## 2026-12-26 — Candidate rig pose QA path added; knee articulation blocker confirmed

### Starting evidence
- Rechecked `main`: HEAD before this cycle was `25050123f16053e7a8c6749ca8db25dc6763ea74`.
- Read `ROADMAP.md`, `DECISION_LOG.md`, `package.json`, candidate SVGs and rig manifests, the existing candidate render component, `svg-rig.js`, `ik.js`, wrist tests and CI workflow.
- The latest completed baseline workflow on the starting HEAD was run `51836176527`: engine-tests and Remotion-render both succeeded. Repository test command is `npm test`; baseline CI reported 40 passing tests.
- Retrieved artifact `redesign-candidate-artwork` (ID `17868511661`) and opened `element-0.png`. This is still a neutral front composition. Both figures read as distinct stylized cartoon humans, but the female silhouette remains noticeably cut-out/rigid, her hands and feet are simplified, and neither character has any pose-deformation evidence.

### Rig diagnosis
- Both candidate rigs have upper-arm, forearm and wrist targets and two-bone arm IK.
- Both rigs have only one target per entire leg (`legLeft`, `legRight`). There are no thigh/calf split targets or knee joints. Therefore a real knee bend or convincing walk cycle cannot be tested without first changing the artwork and rig hierarchy; rotating the whole leg would only fake a hip swing.
- Existing `applyCharacterPose` applies rig transforms to actual SVG target groups and supports IK, so the next QA path can reuse the engine rather than duplicating transform logic.

### Changes
- Added `src/engine/candidate-pose-suite.js` with six deterministic cases: neutral, elbow/wrist flex, raised arms, two-bone reach, whole-leg swing and weight shift.
- Added `src/remotion/CandidatePoseReview.jsx`, which loads both candidate SVGs and candidate rig manifests, then applies each case through the existing `applyCharacterPose` engine.
- Registered `CandidatePoseReview` as a six-second Remotion composition at 1600×1000.
- Added `tests/candidate-pose-suite.test.js` to verify all pose joint names exist in both rigs, both IK endpoints are reachable without clamping, and no knee joint is falsely assumed.
- Extended CI to render six pose frames and upload them as `candidate-rig-pose-qa`.

### Validation status
- The pre-change baseline was successful (40/40 in run `51836176527`).
- This cycle's new test and render path have been committed, but no post-change CI result or pose PNGs are available yet at the time of this entry. No post-change test pass or visual deformation success is claimed.
- The pose suite intentionally labels the leg test as whole-leg swing; it does not pretend to validate knee bending. IK math reachability tests do not prove the resulting hand overlaps the visible hand artwork; that still requires rendered review and pivot calibration.

### Decision and next action
1. Keep production character assets untouched.
2. Inspect the new six-frame candidate pose artifact as soon as CI completes; reject any pose showing detached seams, implausible joint direction, clipped/overlapping hands or silhouette collapse.
3. Calibrate shoulder/elbow/wrist pivots against the rendered artwork. Then split each leg into thigh and calf targets and add explicit knee pivots before walk-cycle testing.
4. Continue Phase A only; the two-character quality gate remains NOT PASSED. No camera, lighting, backgrounds, effects or audio work.

### Research note
- Current public references reviewed this cycle include StandRig's validation methodology and Poseforge's versioned character-sheet/rig/pose workflow. They are reference material only; no external code or licensed assets were imported. See https://github.com/sayaka-aiart/StandRig/blob/main/docs/VALIDATION.md and https://github.com/wolfgangjblack/poseforge.


## 2026-12-26 visual QA addendum — first rig-driven candidate pose sheet inspected

- Retrieved and opened all six PNGs from CI artifact `candidate-rig-pose-qa` (artifact ID `17931897639`, run `51998941005`). Unlike the earlier neutral artwork sheet, these frames are produced by the candidate rig engine through `applyCharacterPose`.
- Neutral frame: both characters preserve their front-view artwork and hand fills. Female remains shorter/smaller in overall read than the male and has a compressed lower-body silhouette.
- Elbow-flex frame: both characters' hands converge/collide in front of the waist; the pose is not acceptable as a natural independent arm action.
- Shoulder-elevation frame: male arms spread without a clear elbow bend; female forearms fold inward and the arm/torso silhouette reads mechanically.
- Two-bone reach frame: both arms visibly separate from the torso/shoulder silhouette, most severely on the female; the rendered IK solution is mathematically reachable but does not maintain convincing artwork continuity.
- Whole-leg swing frame: both legs cross/rotate as single rigid pieces. This confirms the current rig cannot perform knee articulation or a credible walk cycle. The QA image explicitly labels the knee limitation rather than claiming a knee test.
- Weight-shift frame: root/torso transforms apply, but the single-piece limbs remain visibly rigid. No deformation mesh is currently used by these candidate SVG groups.

### Test correction
- The first added pose-suite test run failed because the transform-format assertion contained an invalid over-escaped regular expression. The subsequent attempt retained the escaping defect. Replaced the fragile regex with direct string-prefix/substring checks in commit `359396d38d7f6978620772d4c7b45ca906331679`. The CI result for this correction is pending at the time of this entry.
- Run `51998941005` successfully rendered and uploaded all six pose frames. The original pose-suite test run before adding the deeper engine-application assertion passed 42/42. Do not count the failed syntax-check run as a test pass.

### Engineering decision
- Do not calibrate the IK endpoint alone and call the arm solved: the actual failure is attachment continuity and pose composition. Rebuild arm attachment geometry/rig hierarchy so shoulder caps overlap the torso across rotations, calibrate elbow/wrist origins from visible landmarks, and constrain bilateral poses to avoid self-intersection.
- Next structural blocker after arms: split each leg into thigh and calf artwork with a knee pivot; whole-leg rotation is insufficient for gait.
- Continue Phase A. Art gate remains NOT PASSED; no production assets were replaced and no later production stages are opened.


### Final test correction status — 2026-12-26
- The first two runs after extending the pose tests failed because the transform assertion used an invalid over-escaped regex. This was a test-source syntax defect, not an engine failure. Replaced the regex assertion by a direct `startsWith("translate(")` and `includes(") rotate(")` check, then rewrote the test file cleanly in commit `be94fcb09df2ede0aa5fe9f7f82b8088c8bd8754`.
- CI run `51999267542` on that commit reports engine-tests completed successfully: 42 tests, 42 passed, 0 failed. The Remotion render job is still in progress at the time of this addendum; its completion is not claimed.


## 2026-12-27 — IK rest chains calibrated from candidate artwork pivots

### Starting state and visual evidence
- Inspected main at HEAD `3c93932e59017bc5a80303e41b8a2feb2c62b908`; read ROADMAP, DECISION_LOG, package.json, both candidate SVGs, both candidate rig manifests, pose suite, pose composition, SVG pose engine, and tests.
- The package test command is `npm test` (`node --test tests/*.test.js`). The latest available completed baseline run for the previous pose suite was run `51998941005`, with engine tests and Remotion render successful.
- Downloaded the actual `candidate-rig-pose-qa` artifact from run `51998941005`, extracted all six PNGs, and opened a contact sheet. The elbow-flex pose visibly collides both hands; raised-arm and reach poses show arm/torso continuity defects, especially on the female; the whole-leg swing confirms the legs are rigid single targets; weight shift leaves limbs rigid.

### Diagnosis and measured correction
- The IK rest configuration did not match the actual joint landmark geometry in the candidate rig. The previous upper/lower lengths and elbow rest angles were approximate rather than derived from the authored shoulder, elbow and wrist pivots.
- Recomputed lengths and relative rest angles from the SVG rig pivot coordinates. Values are rounded to 0.001 coordinate units/degrees:
  - Male: upper arm 220.127; forearm 144.222; shoulder rest angles left 107.447°, right 72.553°; relative elbow rest angles left -20.627°, right 20.627°.
  - Female: upper arm left 148.772/right 149.164; forearm 123.406; shoulder rest angles left 112.946°, right 66.701°; relative elbow rest angles left -18.298°, right 18.651°.
- Updated both candidate rig manifests and added automated tests asserting IK lengths and rest angles against the visible shoulder/elbow/wrist pivot coordinates.

### Validation status
- The new CI run for the updated rigs and regression tests is queued as run `52159414338` at the time of this entry. No post-calibration test or render result is claimed yet.
- The inspected six-frame sheet is pre-calibration evidence. A fresh post-calibration pose sheet must be rendered and opened before judging whether the adjustment improved the arm poses.
- This calibration fixes an objective rest-chain mismatch only. It does not solve the visible arm/torso seam gaps, bilateral hand collision, or rigid legs.

### Decision
1. Keep production character assets and production rigs unchanged.
2. Keep Phase A active. The next visual check is the new six-frame sheet after calibrated rest chains.
3. If seams remain broken, rebuild the shoulder/elbow overlap or mesh-deformation representation rather than merely tuning IK angles.
4. Leg split into thigh/calf/knee remains open. No camera, lighting, backgrounds, effects or audio work.

### Research reviewed this cycle
- OpenBone 0.6.2 documents weighted meshes, free-form deformation and IK; MIT license: https://openbone.io/.
- Ayatsuri2D documents mesh-based deformation, weighted bones and IK for layered art: https://github.com/Ayatsuri2D/ayatsuri_2d. Its license must be checked at the exact revision before any adoption; no code or asset was imported.


## 2026-12-29 — Calibration did not solve candidate deformation

- Inspected the post-calibration CI artifact `candidate-rig-pose-qa` from run `52159471766` (artifact `17995442527`), including neutral, elbow-flex, shoulder-elevation, two-bone reach, whole-leg swing and weight-shift frames.
- The latest CI run completed successfully: engine-tests and Remotion-render both succeeded. This is software/render pipeline validation, not an art-gate pass.
- The new frames confirm that matching IK rest-chain measurements to rig pivot coordinates is necessary but insufficient. Hand collision and shoulder/upper-arm continuity failures remain; legs remain single rigid targets with no knee articulation.
- Decision: do not perform another numeric IK-only adjustment. The next implementation must change the candidate artwork/rig representation so upper-arm/shoulder overlaps survive rotation and the two hands can occupy independent non-colliding pose regions. After that, split thigh and calf into separate targets with real knee pivots. Production art remains unchanged.
- Gate status: NOT PASSED.

## 2026-12-30 — Female shoulder overlap experiment

- Re-opened the latest available candidate pose artifact from run 52159471766. In the elbow-flex and two-bone reach frames, the female upper-arm/torso junction visibly separates into a hinge-like wedge; the male upper-arm attachment is less severe. The elbow-flex frame also shows both hands converging near the body center.
- Source inspection located the female upper-arm targets as pivot-translated groups whose artwork begins at the pivot with a narrow shoulder root. Under large rotation, the visible silhouette has insufficient overlap around the shoulder origin.
- Added small pivot-local shoulder-cap paths to the female left and right upper-arm candidate groups. Because the paths are children of the existing arm targets, they inherit the same arm rotation. No production assets or production rigs were changed.
- Added a regression test for the presence and pivot-local coordinates of both shoulder-cap paths.
- The source-level test and new Remotion render have not yet been confirmed by completed CI at the time of this entry. This experiment is not yet a visual success claim.
- Decision: retain the change only if CI passes and the new raised-arm/reach frames show a materially more continuous shoulder silhouette. Otherwise revert this candidate-only experiment and move to continuous mesh/deformation geometry. Phase A remains active; the character gate remains NOT PASSED.


## 2026-12-31 — Shoulder-cap experiment review and CI matcher defect

- Rechecked main after the 2026-12-30 commits. Runs `52822076744`, `52822097560` and `52822102814` all completed with overall failure: `remotion-render` succeeded, `engine-tests` failed. This contradicts the earlier unverified pending status; the latest three runs are not green.
- Downloaded candidate-rig-pose-qa artifact `18270326648` from run `52822102814`, extracted and opened all six PNGs. The female shoulder caps rotate with the arm, but the reach pose still produces raised wedge-like upper arms and does not create a continuous shoulder/torso silhouette. Elbow-flex still converges the hands, and whole-leg swing still crosses rigid single-piece legs. The neutral view also confirms the female candidate remains much shorter/more compact than the male.
- Inspected `tests/character-redesign-candidates.test.js` and the female candidate SVG. The new shoulder-cap assertions were over-escaped: the character-class matcher contained doubled backslashes, and the fill matcher likewise looked for literal backslashes before parentheses. The SVG source contains both expected cap paths and `fill="url(#c)"`; the failure is in the test regex, not proof that the paths are absent.
- Corrected those regex literals in commit `ee9a6b1a2b1b86869a2e2938025a73469de2317d`. The follow-up CI result was not yet available when this entry was written.
- Decision: keep the candidate-only cap experiment temporarily for controlled comparison, but do not call it a visual fix or promote it. If corrected CI passes, continue with a proper continuous shoulder deformation model rather than adding more cap patches. Keep production artwork/rigs untouched and Phase A active.


## 2027-01-01 — Candidate audit after regression matcher correction

### Verified repository and CI state
- Rechecked `main` HEAD `7cd3e9923145c7cb9e20068f0370079001fc2bca` and confirmed the repository test command in `package.json` is `npm test` → `node --test tests/*.test.js`.
- GitHub Actions run `53026481394` for commit `ee9a6b1` completed successfully: `engine-tests` and `remotion-render` both passed.
- Retrieved the real candidate artwork artifact `18355186840` and candidate pose artifact `18354079369`; opened the artwork PNG and all six pose frames.

### Visual findings
- Male candidate: stronger adult full-body proportion and clearer tailored clothing; still requires better continuous joint deformation and a full turnaround/detail sheet.
- Female candidate: identity is distinguishable through hair, clothing and palette, but its full-body silhouette remains substantially shorter and more compact than the male. The broad upper torso/skirt and rigid narrow legs weaken anatomical balance.
- Both candidates: the shoulder-cap overlay does not solve continuous shoulder anatomy. The pose suite visibly exercises arm and torso transforms, but whole-leg swing rotates one rigid leg target; it does not demonstrate knee flexion or a walk cycle. Reach and elbow-flex still need improved limb continuity and hand spacing.

### Engineering decision
- Do not treat the green CI result as an art or deformation pass. It verifies the corrected automated tests and render pipeline only.
- Do not add more decorative shoulder patches. The current rig/SVG representation needs a genuine deformable or segmented limb model.
- Preserve current candidate SVGs and rig manifests as comparison baselines. Build the next leg/knee experiment as isolated candidate assets with explicit thigh → calf/knee → foot hierarchy; add rendered knee-flexion, planted-foot and weight-transfer tests before considering replacement.
- No production asset was replaced in this audit. Phase A and the two-character quality gate remain NOT PASSED.
