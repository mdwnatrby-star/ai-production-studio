# Rendered character review — 2026-12-07

## Revision and evidence
- Branch: `main`
- HEAD inspected: `7c5e4866bdd6b54994bef3c18f6a6b4a15369e62`
- Previous design review: `docs/character-art-review-2026-12-06.md`
- Previous tool investigation: `docs/capability-investigation-vector-authoring-2026-12-05.md`
- GitHub Actions run: [47693430388](https://github.com/mdwnatrby-star/ai-production-studio/actions/runs/47693430388)
- `engine-tests`: success.
- `remotion-render`: success; MP4 existence/non-empty check and six QA-frame extraction succeeded.
- Downloaded and visually inspected frames: `frame-000.png`, `frame-060.png`, `frame-090.png` from artifact `two-character-visual-qa-frames` (ID `16006465393`), 1080×1920.

## What the rendered evidence shows
The render is clean and legible at phone resolution. Both figures are fully visible, outlines remain readable, and the greeting gesture is understandable. The female's ponytail and costume silhouette provide a stronger immediate identifier than the male's design.

The central design weaknesses remain unresolved:
1. **Shared construction:** both leads still have near-circular heads, similarly pale face masses, narrow necks, broad short torso masses and short simplified limbs. Their visual distinction is still mostly hair, skirt/trousers and palette.
2. **Male neutral identity:** in frame 000 the male's eyes are closed/downturned even before the greeting gesture. This is a default-state design/readability issue. It makes the character appear sleepy and removes direct eye contact at the opening.
3. **Expression range:** frames 060 and 090 show both characters with closed eyes. The smile is readable, but the performance has little eye-led nuance and repeats the same closed-eye emotional signal.
4. **Hands and arm construction:** the raised arms read as separate rigid cut-out pieces ending in mitten-like hands. The gesture communicates, but the elbow/forearm/hand silhouette exposes the mechanical assembly.
5. **Costume design:** shirt and skirt/trousers are still broad color fields with seam-like decorative strokes. These details do not yet establish material, tailoring, occupation, temperament or a memorable design motif.
6. **Composition is not the bottleneck:** the large upper negative space is visible, but changing camera scale or background would not solve the lead-design weaknesses.

## Decision
The previous redesign decision is reaffirmed by a fresh render, not merely copied from the earlier report: the current assets remain useful as the technical baseline but should not be treated as approved final lead designs.

The next experiment should be a **paired character-design exploration**, not a detail polish:
- Give each lead a different primary silhouette grammar and head/face construction; do not differentiate them only by hair and color.
- Build the male's neutral face around open, alert eyes with readable pupils and lids; preserve separate closed-eye variants for blinks and expressions.
- Design hands and forearms as appealing continuous pose silhouettes even though the underlying rig remains cut-out.
- Make clothing shape language carry character identity through cut, proportion and purposeful construction, not extra seam marks.
- Keep all current SVGs untouched as baseline assets. Create reversible candidate files and compare them side by side in neutral full-body, face close-up, three-quarter and greeting poses.

## Rig compatibility contract
The source-level contract recorded in the 2026-12-06 review remains binding: preserve rig target IDs, head-local expression and viseme selectors, viewBox and pivot assumptions unless an explicit adapter and tests prove a safe migration. Check the full nested selector structure, not only outer SVG group IDs.

## Work completed in this cycle
- Rechecked current `main`, latest commit history, previous reviews, SVG/rig paths and package scripts.
- Verified the latest Actions run and both successful jobs.
- Downloaded the latest visual QA artifact and inspected three actual rendered frames.
- Recorded the new evidence and the resulting art-direction decision here.

## Not completed / limitation
No character SVG, rig, engine source or tests were changed in this cycle. The available GitHub connection allowed repository inspection and CI artifact retrieval, but did not provide a checked-out working tree with the Remotion dependencies and local render environment needed to author candidate drawings, run the full suite and inspect a new candidate render. No visual improvement is claimed. Do not replace the baseline artwork until a candidate has passed the render, rig and visual-comparison gates.

## Next measurable acceptance gate
A candidate pair is accepted only if:
- every required rig target, expression selector and viseme selector remains functional;
- candidate renders exist for the four comparison poses/views listed above;
- at phone-size output, each silhouette is identifiable independently of palette and hair;
- the male neutral state has direct, alert eye contact;
- hand/arm poses read as intentional shapes rather than disconnected parts;
- reviewers can identify a meaningful improvement over the baseline in silhouette, face appeal, differentiation and costume construction.

A passing build alone is not an art-quality pass.
