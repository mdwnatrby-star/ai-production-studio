---
name: 02-build-rig
description: Use when turning a finished design into a movable rig.
---

## Input
design/design.md parts list

## Steps
1. Name joints from the parts list. Use the same joint names for both characters so clips can transfer.
2. Set parent-child hierarchy and pivot points.
3. Set rotation limits per joint in rig/rig.md.
4. Move every joint through its range and look for parts tearing or detaching.

## Output
characters/<id>/rig/

## Done when
Every joint moves through its limits without breaking; joint names match the other character.
