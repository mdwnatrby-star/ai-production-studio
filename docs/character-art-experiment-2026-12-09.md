# Character art experiment — 2026-12-09

## Revision and evidence
- Branch: `main`
- Previous HEAD: `b1569a71eebcf6f34f07c345bb16f90c828c88ed`
- Latest verified commits in this experiment:
  - `ebd9249af1e868121282fb1acab377acb8976610` — redraw male neutral eye artwork.
  - `0f3b804b2cff3655e594dea28718e9c0b6098338` — align male neutral expression metadata.
- The latest completed CI run before these changes was run `48139192759` on `b1569a7`; both `engine-tests` and `remotion-render` succeeded.
- Downloaded its QA artifact `16203108349` and visually inspected the six-frame contact sheet (frames 000, 030, 060, 090, 120, 147) at 1080x1920.

## Fresh visual review
The six frames show:
- Male lead's neutral face remains closed-eyed in the baseline render, including opening and idle frames.
- Female lead's neutral eyes are open and have iris/pupil detail; the two leads therefore do not share the same neutral gaze state in the actual artwork.
- Both heads still share a nearly circular construction and close proportions.
- The arm/hand shapes still read as detached cut-out pieces in the greeting pose; the hand silhouette remains blunt.
- The composition leaves substantial unused upper space, but this is deliberately not treated as the priority while character design remains weak.

## Source-level cause
Inspected:
- `characters/male/design/character.svg`
- `characters/female/design/character.svg`
- `characters/male/expressions/neutral.json`
- `characters/male/rig/rig.json`
- `tests/rig-validation.test.js`
- `package.json` and `AGENTS.md`

The male neutral selector contained two downturned closed-eye arcs. The neutral JSON also declared `eyes: "closed-soft"`. This directly explains the closed neutral gaze visible in the rendered baseline; it was not merely a transient animation blink.

## Implemented correction
- Replaced only the male SVG's neutral eye artwork with open sclera, irises, pupils, highlights and a calm upper contour.
- Changed the canonical neutral metadata to `eyes: "open-alert"` and clarified that closed eyes belong to blink/happy states.
- Preserved SVG viewBox, rig target IDs, joint pivots, limb geometry, all non-neutral expression groups and viseme groups.
- Female artwork and both rigs were not modified.

This is a narrowly scoped facial-state correction, not a full character redesign. It addresses a concrete source defect but does not solve the shared round-head construction, generic body proportions, cut-out arm/hand silhouette or weak overall character identity.

## Verification status
- The previous baseline CI run passed both jobs.
- The workflow run list did not yet expose a run for the two new commits at the time of this record.
- Therefore the changed SVG/JSON have been committed, but their post-change Remotion render, engine test result and visual QA are **not yet verified**.
- No claim is made that the new eyes look correct in a rendered frame until the new artifact is inspected.

## Next engineering/art direction
The next high-value experiment remains a reversible, side-by-side redesign candidate for both characters:
1. Establish genuinely different head silhouettes and facial proportions.
2. Rework shoulder-to-hand contour continuity and hand construction.
3. Give each costume a distinct shape language, not merely a different color.
4. Preserve rig target IDs and pivots unless an adapter is tested.
5. Render full-body, face close-up, three-quarter and greeting poses; compare at phone size before promoting a candidate.

Do not proceed to camera, lighting or sound polish as a substitute for this art gate.
