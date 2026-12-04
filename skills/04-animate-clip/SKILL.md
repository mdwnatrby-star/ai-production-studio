---
name: 04-animate-clip
description: Use when making one character perform one action.
---

## Input
poses, rig, templates/clip.template.json

## Steps
1. Write the action in one line at the top of the clip (what happens, how long).
2. Key the main poses: start, peak, end.
3. Add in-betweens and easing.
4. For loops, make the last frame equal the first.
5. Render a preview of the clip alone and watch it.

## Output
animation/<character>-<action>

## Done when
The action reads clearly in the preview; no snapping at start or end.
