# Male character redesign v2 — 2026-12-18

## Scope
Rebuilt the male candidate artwork in `characters/male/candidates/character-redesign-v1.svg`. The production design and rig files were not replaced.

## Changes
- Reconstructed the head and jaw silhouette; added separate ear forms, layered hair mass/highlight, shaped eyelids, iris/pupil highlights, brows, a modeled nose bridge/tip, and lip shape.
- Reworked neck-to-shoulder transition and torso silhouette.
- Added garment construction cues: collar, front opening, seams, hem, shoulder and waist folds.
- Rebuilt arm, forearm, thigh, knee, calf and shoe silhouettes with fold/seam cues.
- Added distinct finger contours to the hand shapes.
- Preserved all nine rig part IDs and the declared transform pivot translations for the nine rig-controlled groups.

## Validation
- Candidate SVG was rasterized to a 900 × 1350 PNG and visually inspected in this cycle.
- Visual inspection confirms a clearer human-cartoon read than v1: visible ears, articulated-looking face, shaped limbs, garment seams and shoes.
- Remaining visible weaknesses: hands still read as simplified three-pronged cartoon hands rather than fully articulated five-digit hands; face is highly graphic and needs softer mouth/nose transitions; front-only artwork does not establish side or three-quarter anatomy.
- Structural compatibility is covered by `tests/character-redesign-candidates.test.js`; this check validates part IDs and pivot translations only. It does not prove deformation quality.
- Animation deformation and alternate-view tests remain outstanding.

## Decision
Keep v2 as a reversible candidate. Do not replace the production artwork or declare the character approved until hand construction, side/three-quarter views, facial-expression variants and bent-limb deformation are rendered and visually reviewed.
