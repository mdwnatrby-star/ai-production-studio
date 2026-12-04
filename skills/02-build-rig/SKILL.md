---
name: 02-build-rig
description: Build a hierarchical cut-out rig for an existing SVG character.
---
## Input
Canonical SVG and character profile.

## Steps
1. Inspect the SVG IDs and their local coordinate origins.
2. Define semantic joints, pivots, parent relationships and safe rotation limits in rig.json.
3. Ensure child pivots follow parent rotations in the frame evaluator.
4. Verify all targets and parent references exist.
5. Test idle and one extreme pose without disconnected limbs.

## Done when
Every rig target exists, every parent resolves, and the character moves without parts detaching.
