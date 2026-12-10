# Render verification and neutral-eye regression — 2026-12-10

## Repository state
- Branch: `main`
- Starting HEAD for this run: `099b7181eb1dc52b1f9c83e1b475636709eb6bb9`
- This included the male neutral SVG eye redraw, the `open-alert` neutral expression metadata, and the previous QA-boundary record.
- Inspected both character SVGs, both rig JSON files, the male neutral expression JSON, the rig validation test, and package scripts.

## Post-change CI evidence
For commit `099b7181eb1dc52b1f9c83e1b475636709eb6bb9`, GitHub Actions run `48385625731` completed successfully:
- `engine-tests`: success.
- `remotion-render`: success.
- Remotion generated the MP4, verified it was non-empty, extracted six QA frames, and uploaded both the MP4 and frame artifacts.
- QA artifact: `16325473215` (`two-character-visual-qa-frames`).
- MP4 artifact: `16326632377` (`two-character-demo-mp4`).

Downloaded and visually inspected the actual rendered frames `frame-000.png` and `frame-060.png` at 1080x1920.

## Visual findings
- Frame 000 now visibly shows the male character's neutral eyes open, with sclera, irises, pupils and highlights. The previously documented closed-neutral-eye defect is corrected in the rendered output.
- Frame 060 shows both characters with closed smiling eyes during the happy greeting pose. This is a separate happy expression and is not evidence that the neutral-eye correction failed.
- The male and female heads still share a similar round base silhouette and comparable facial placement.
- The male character remains bald and the female character's hair/ponytail carries much of her silhouette distinction.
- The arm/hand construction still reads as separated cut-out components in the greeting pose; the raised hand shape is blunt and the wrist/forearm transition is visually abrupt.
- The costume distinction is currently carried mostly by color and garment category. It is not yet a sufficiently strong, coherent character-design language.
- Large unused upper-frame space remains, but was not addressed because character identity and anatomy remain the higher-priority art gate.

## Regression protection added
Added `tests/neutral-eye-regression.test.js` to assert that:
- the male neutral SVG eye group contains visible sclera and iris artwork;
- the neutral expression metadata declares `open-alert`.

This prevents the exact source-level regression from silently returning. It does not prove overall character-design quality.

## Honest status
- The male neutral-eye fix is now verified in an actual post-change render.
- The engine tests and Remotion render both passed for the rendered commit.
- The additional regression test was added after that completed run; its own CI result must be checked on the new commit before calling that test verified.
- No full character redesign was performed in this cycle. Both existing rigs and the female SVG were left unchanged.
- No camera, lighting or sound work was prioritized over character design.

## Next high-value experiment
Build reversible side-by-side redesign candidates for both leads, starting with genuinely different head/face silhouettes and a continuous shoulder-to-hand construction. Give each costume a distinct shape language. Preserve the existing rig IDs and pivots in the first candidate; if a new topology requires different pivots, test it through an adapter rather than silently changing the production rig. Render full-body, face close-up, three-quarter and greeting poses before considering promotion.
