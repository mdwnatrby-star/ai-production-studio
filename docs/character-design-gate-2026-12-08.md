# Character design gate — 2026-12-08

## Revision checked
- Branch: `main`
- HEAD: `6f22ffa8deab389af57372761132fcce5e2254c8`
- Previous review read: `docs/rendered-character-review-2026-12-07.md`
- Current CI run: [47898866055](https://github.com/mdwnatrby-star/ai-production-studio/actions/runs/47898866055)
- `engine-tests`: success.
- `remotion-render`: success; MP4 non-empty verification and six-frame extraction succeeded.
- Latest QA artifact: `two-character-visual-qa-frames`, ID `16094862722`, generated 2026-12-07 19:12 UTC.
- Downloaded and visually inspected `frame-000.png`, `frame-060.png`, and `frame-090.png` at 1080×1920.

## Fresh visual findings
The newly downloaded artifact reproduces the weaknesses recorded in the previous review; it does not show a new character-art iteration.

1. In frame 000 the male neutral face has fully closed/downturned eyelids. This is not merely a fleeting blink: the source `characters/male/expressions/neutral.json` explicitly describes its eyes as `closed-soft`, and the SVG neutral eye selector draws closed arcs. The opening pose therefore begins without eye contact.
2. In frames 060 and 090 both characters use closed-eye smiles. The emotional signal is legible but repetitive; neither character establishes a distinct eye-led performance.
3. The raised arms reveal a cut-out assembly: the upper-arm and forearm contours meet as separate angular pieces, and the mitten-like hand silhouette is visually blunt. In frame 060 the female forearm/hand silhouette is especially awkward where it meets the sleeve.
4. The two heads retain nearly identical round construction and similar facial feature placement. Hair and costume distinguish the female, while the male remains visually generic.
5. Clothing is readable by color, but its shape language and construction remain generic. Camera scale, stage lighting and background are not the limiting factors.

## Source and rig check
Inspected the current male SVG, male neutral expression metadata, male rig JSON, package scripts, CI workflow and animation-engine notes. The male SVG uses a 600×900 viewBox and the rig targets named body-part groups with fixed pivots. The neutral eye artwork is embedded under the head's `face-eyes` selector. Any eye redesign must update the SVG selector artwork and the canonical expression definition coherently; changing metadata alone would not alter the rendered artwork. Existing target IDs, head-local selector names, viewBox and pivots must remain stable unless a tested adapter is introduced.

## Decision
The design gate remains failed. The next art task is not another render review or camera adjustment. It is a reversible, original candidate redesign for both leads, with:
- independent silhouette and head/face construction;
- a genuinely open, alert male neutral eye design, with closed eyes retained as a separate blink/happy state;
- more deliberate shoulder–elbow–forearm–hand outer contours that read as continuous appealing poses;
- costume shapes that identify each character through cut and proportion rather than palette alone.

Candidate assets must remain separate from the current baseline until the SVG selectors and rig contract pass tests and actual renders are visually compared in neutral full-body, face close-up, three-quarter and greeting poses.

## Work completed
- Rechecked current branch HEAD and recent commit history.
- Read prior visual reviews and current source/configuration files.
- Verified both jobs in the latest CI run.
- Downloaded the newest six-frame artifact and visually inspected three frames.
- Recorded the evidence and the source-level cause of the male neutral-eye issue.

## Not completed
No artwork, rig, renderer or test source was changed. The available GitHub connection provides repository and CI access but not a checked-out working tree with installed Remotion dependencies and a local authoring/render loop. Therefore no candidate redesign could be rendered and visually verified in this run. No improvement is claimed.

A passing CI render remains technical validation, not an art-quality pass.
