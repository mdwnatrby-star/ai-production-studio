# Rendered character QA — 2026-12-11

## Revision inspected
- Branch: `main`
- HEAD inspected: `d7d675bd96be4f673e0628f0ab7a9c2df99169ed`
- Recent implementation commits: `ebd9249` (male neutral-eye SVG) and `0f3b804` (neutral expression metadata).
- Inspected male and female SVGs, male neutral-expression JSON, male rig JSON, regression test, and package scripts.

## CI evidence
Workflow run: https://github.com/mdwnatrby-star/ai-production-studio/actions/runs/48625082446
- `engine-tests`: success; `npm test` completed successfully.
- `remotion-render`: success; asset sync, MP4 render, non-empty output verification, and six-frame QA extraction all completed.
- QA artifact: `two-character-visual-qa-frames`, artifact ID `16443018414`.
- Video artifact: `two-character-demo-mp4`, artifact ID `16443282873`.

Downloaded and visually inspected frame 000 and frame 060 from the QA artifact (1080x1920).

## Visual findings
### Frame 000 — neutral presentation
- The male neutral eyes are visibly open, with sclera, irises, pupils and highlights. This confirms the specific neutral-eye correction in the rendered output, not just in source SVG.
- The male and female still share a near-circular head silhouette and very similar head-to-body construction.
- The male's bald, minimally differentiated head and the female's ponytail remain the dominant identity distinction; the underlying face construction remains close.
- Bodies are broad, simplified garment masses over narrow necks and short geometric limbs.
- Hands remain mitten-like with no articulated finger silhouette.

### Frame 060 — greeting pose
- The neutral-eye correction is not regressed: both characters close their eyes as part of the happy expression.
- Raised arms expose abrupt angular transitions around the elbow/forearm. The arm components read as separate cut-out pieces rather than a continuous, weighted limb.
- The greeting is legible, but the hands do not communicate a specific gesture through finger construction.
- The characters' matching closed-eye smile treatment reinforces their similar facial language.

## Technical compatibility observations
- The male rig's target IDs and pivots are explicit in `characters/male/rig/rig.json`.
- SVG groups for head, torso, neck, upper arms, forearms and legs remain present in the male artwork.
- The neutral-eye edit changed face artwork and expression metadata without changing rig target IDs or pivots.
- The regression test checks the neutral eye artwork and metadata; it does not validate aesthetic quality or limb continuity.

## Decision
The neutral-eye fix is visually verified in a rendered frame. It is a narrow correction only. The character-art gate remains failed.

The next experiment should not be another facial micro-detail pass. It should be a reversible character redesign candidate that changes:
1. Head silhouette and facial proportion language independently for each lead.
2. Shoulder-to-elbow-to-wrist contour continuity and hand silhouette.
3. Costume construction and shape language, beyond color differentiation.

Preserve the current SVGs and rig as the baseline. Any candidate must retain or explicitly adapt rig targets, then render neutral full-body, close-up, three-quarter and greeting poses before visual comparison. Do not promote a candidate based on source inspection or passing tests alone.

## Scope boundary
No artwork or rig was changed in this QA pass. The available connected workflow can render the repository on GitHub Actions, but no local Remotion authoring environment was available in this run to develop and iterate a candidate safely. No claim of full redesign or overall character-quality improvement is made.
