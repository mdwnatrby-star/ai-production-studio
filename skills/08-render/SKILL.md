---
name: 08-render
description: Use when producing a video from a scene file.
---

## Input
scenes/<name>, config/render.json

## Steps
1. Render a low-resolution preview first and check it.
2. Render the final in 9:16 from config/render.json.
3. Write the seed or settings used next to the output.
4. Save to outputs/<scene>/.

## Output
outputs/<scene>/

## Done when
The file plays, ratio is 9:16, and the same scene with the same settings gives the same video.
