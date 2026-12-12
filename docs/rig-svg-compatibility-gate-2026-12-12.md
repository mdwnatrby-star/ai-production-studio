# Rig-to-SVG compatibility gate — 2026-12-12

## Revision and current state
- Branch: `main`
- Latest implementation inspected before this run: `74a4abd3b0d09587a2a6913fe3ad2ab231ab3038`.
- Current SVG and rig files were fetched from `main`; no artwork or rig edits were present after the previous visual QA.
- Male and female SVGs both use a 600x900 coordinate space. Their rig files enumerate named SVG part groups and explicit joint pivots.

## Fresh render evidence
Workflow run: https://github.com/mdwnatrby-star/ai-production-studio/actions/runs/48856806309
- `engine-tests`: success.
- `remotion-render`: success.
- MP4 verification and six-frame extraction: success.
- Downloaded QA artifact: `two-character-visual-qa-frames`, artifact ID `16560329548`.
- Visually inspected frame 000 and frame 060 at 1080x1920.

### Frame 000
- The male neutral eye correction is present in the actual rendered image: both eyes are open and contain sclera, iris, pupil and highlights.
- The male head remains a nearly circular, hairless construction. The female uses the same basic circular head/face construction, with the ponytail and fringe carrying most of the distinction.
- The torsos are broad, simple garment masses; both characters retain narrow necks, short geometric legs and mitten-like hands.
- The vertical composition leaves substantial unused space above the characters. This is secondary to the unresolved character-design gate and was not changed.

### Frame 060
- The happy expression closes both characters' eyes as expected; the neutral-eye correction has not regressed.
- The raised arm silhouettes expose abrupt elbow/forearm transitions. In particular, the female raised arm reads as several angular cut-out segments rather than one continuous limb with clear volume.
- Hands remain generic rounded mittens and do not communicate a distinctive finger pose.
- Both characters share a similar eye-and-smile language, reinforcing their similarity.

## New engineering safeguard
Added `tests/rig-svg-contract.test.js` to verify for both characters that:
1. Every rig part name exists as an SVG group ID.
2. Every non-root joint target remains an SVG group with a translate transform.
3. The SVG translate coordinates match the joint pivot coordinates in the rig JSON.

This protects the current transform-based contract while future artwork is redesigned. It does not prove aesthetic quality, anatomical continuity, or that a new drawing will animate well.

Commits:
- Initial test: `44b50aea66f89415823f69e0d43c64d5f71d109b`
- Regex correction: `125253dff1a2a74fceab3e97dedaaa2cd8baea75`

## Verification boundary
The render and existing engine-test workflow for `74a4abd` succeeded. The new rig contract test was added after that run. No workflow run was returned for the new test commits during this cycle, so its CI result is **not yet verified**. Do not report it as passing until a subsequent run includes those commits.

## Decision
The art-quality gate remains failed. The highest-value next experiment is a reversible redesign candidate that materially differentiates head silhouette, facial proportions, torso/costume shape language, and shoulder-to-hand continuity. Preserve current SVGs and rigs as baseline. Keep rig target names and pivots unless a deliberate adapter is added and tested. Render and inspect full-body neutral, face close-up, three-quarter view, and greeting pose before promoting any candidate.

No external dependency was added. No current artwork or rig was replaced in this cycle.
