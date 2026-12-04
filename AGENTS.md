# AGENTS.md

Purpose: take two characters (male, female) from design to a rendered vertical 9:16 clip, by following the path below.

## Path
| # | Stage | Skill | Work folder |
|---|---|---|---|
| 1 | Design | skills/01-design-character | characters/<id>/design |
| 2 | Rig | skills/02-build-rig | characters/<id>/rig |
| 3 | Expressions + poses | skills/03-expressions-poses | characters/<id>/expressions, poses |
| 4 | Animate | skills/04-animate-clip | animation |
| 5 | Interact | skills/05-two-character-interaction | interactions |
| 6 | Physics (only if needed) | skills/06-add-physics | physics |
| 7 | Scene + camera | skills/07-scene-camera | scenes, camera |
| 8 | Render | skills/08-render | rendering, outputs |
| 9 | Review | skills/09-review | outputs/<scene>/review.md |
| 10 | Export | skills/10-export-platforms | outputs/<scene>/export |

## Rules
1. Work on one stage at a time. Read only that stage's skill and its folder README.
2. Each skill ends with "Done when". Do not move on until it is true.
3. Never invent facts (names, personalities, dialogue language, platform limits). If missing, ask the owner or leave a `TODO(owner)` line.
4. A problem found in review is fixed in the stage that caused it, not patched later.
5. Tech stack is not chosen yet. First coding task: choose it with the owner and record it in `docs/stack.md`.
