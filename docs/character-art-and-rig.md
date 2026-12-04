# Character art and rig contract

## Phase 1 — character assets
The two source drawings are original layered SVGs, not generated images. Their visible identity is defined by the SVG paths and palette in `characters/{male,female}/design/character.svg`. Every moving body segment has a stable DOM id. The drawings are transparent, 600 × 900, and share the same outline language.

## Rig convention
- Each rig file lists its SVG targets, parent relationship, pivot and angular limits.
- The SVG group transform origin is the joint pivot in the global 600 × 900 canvas.
- Angles are degrees; positive values rotate clockwise in SVG coordinates.
- Joint names are semantic and stable; character-specific geometry remains in the SVG.
- Do not redraw a character to make one pose work. Adjust the rig/pose, then preserve the canonical silhouette.

## Important current boundary
The supplied expression JSON files are expression specifications, not yet alternate face drawings. The canonical SVG currently contains the baseline facial drawing. The next implementation phase must turn these specifications and pose data into a deterministic animation/player, then add expression layer variants and visual QA.
