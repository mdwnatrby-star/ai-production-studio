---
name: 10-export-platforms
description: Use when a reviewed (PASS) render must go to TikTok and Facebook.
---

## Input
approved render, config/platforms.md

## Steps
1. If config/platforms.md is empty, read the official TikTok and Meta docs and write the limits in it once, with the source link. Do not use memory.
2. Export one file per platform from the master render.
3. Name files <scene>-tiktok and <scene>-facebook.

## Output
outputs/<scene>/export/

## Done when
One file per platform exists and matches the limits written in platforms.md.
