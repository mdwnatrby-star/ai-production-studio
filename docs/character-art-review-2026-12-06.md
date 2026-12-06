# Character-art review and redesign decision — 2026-12-06

## Revision and verification reviewed

- Branch: `main`
- HEAD reviewed: `4c24e062b29a90a642c15ad89f5add2eaa2d04ee`
- The previous investigation and visual audit were read before this review.
- Current SVG assets and both rig JSON files were fetched from this exact revision.
- Workflow run: [47558682535](https://github.com/mdwnatrby-star/ai-production-studio/actions/runs/47558682535)
- Both jobs completed successfully: `engine-tests` and `remotion-render`.
- The render job ran the MP4 non-empty check and extracted six QA frames.
- Artifact reviewed: `two-character-visual-qa-frames`, artifact ID `15949126101`.
- Frame `frame-000.png` was downloaded and visually inspected at 1080×1920.

## Visual review

The current render is more finished than a primitive placeholder: the female has a readable high ponytail, lashes, colored irises, earrings and a coral/dark costume; both designs have clean outlines, gradients and shoe details. The male has a blue costume and a bald head with minimal facial identity cues.

The main art-direction weakness remains structural:

1. Both characters still share nearly the same circular, pale head construction and very similar head-to-body proportions. Their differentiation relies heavily on hair and palette rather than distinct silhouette language.
2. The male's neutral eyes are drawn as downward closed arcs. In the inspected opening frame he reads as sleepy or disengaged, not alert. This is an observable facial-design issue, not a camera issue.
3. The female's eye construction is more developed, but the large circular head, narrow neck and simplified limb masses still make the pair feel like variants of one base mascot.
4. Clothing reads as large color blocks with a few decorative strokes. There is little tailored shape language or material distinction.
5. Hands remain mitten-like and feet are simple shoe blocks. The current cut-out construction is legible, but not yet expressive enough for close acting.

This review confirms the previous decision: the art is usable as a render/rig test asset, but it is not yet a convincing final lead-character design. The frame does not prove that the character design has improved since the previous visual audit.

## Source-level rig contract checked

Both SVGs expose the expected top-level targets, including `head`, `neck`, `torso`, upper arms, forearms and legs. The female additionally exposes `ponytail` and `skirt`. The rig JSON files bind these targets to fixed pivots in a 600×900 coordinate space.

Face selectors are embedded inside the `head` group as `data-expression` and `data-viseme` groups. A redesign must preserve those selector names and keep the head-local coordinate assumptions coherent. Merely preserving the outer group IDs is insufficient if internal face selectors or transforms are broken.

## Engineering decision

Do not perform another cosmetic detail pass. The next art experiment should test a different design grammar for each lead:
- different head silhouette and head-to-body ratio for each character;
- distinct jaw/cheek/forehead construction rather than two circles;
- male open neutral eyes with readable pupils and lids, not default closed arcs;
- facial feature placement designed as a coherent expression system;
- more deliberate shoulder, torso, hand and shoe silhouettes;
- costume shapes with recognizable construction rather than added seam marks.

Keep the current SVGs intact as the baseline. Build the next art direction as reversible candidate assets. Before acceptance, compare baseline and candidate in neutral full-body, face close-up, three-quarter, and wave poses. Test every required rig target, expression and viseme selector, then render and inspect the actual output frames.

## Limitation in this run

The GitHub connector can inspect and update repository files and trigger CI, but this run did not have a checked-out local working tree with the full Remotion authoring/render environment. Therefore no character SVG was altered, no new art direction was rendered, and no visual improvement is claimed. The only rendered evidence inspected here is the existing CI frame artifact.

## Next action

Create a reversible, original pair of candidate character drawings. Do not replace the current assets until candidate rendering, rig compatibility and visual comparison all pass. Prioritize design authorship over camera, lighting, sound or additional dependencies.
