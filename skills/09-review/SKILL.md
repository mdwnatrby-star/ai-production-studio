---
name: 09-review
description: Use after every render, before export. This is the single quality check.
---

## Input
the final render

## Steps
1. Watch it at phone size.
2. Answer: Are the first 2 seconds clear? Are both characters recognizable? Any snapping or overlap? Are faces in the safe area? Is sound in sync?
3. For each problem, name the stage that caused it (1-8).
4. Write outputs/<scene>/review.md: PASS, or the list of problems with the stage to redo.

## Output
outputs/<scene>/review.md

## Done when
review.md says PASS, or every problem points to a stage; redo only those stages.
