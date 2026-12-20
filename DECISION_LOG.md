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

