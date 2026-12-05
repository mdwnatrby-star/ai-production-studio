# Visual character audit — 2026-12-05

## Scope and evidence

Reviewed the current `main` branch at commit `92c42b152024deacbe0468a42279368f6865dd03`.

The GitHub Actions run for that commit (`47514139683`) completed successfully:
- `npm test`: passed.
- Remotion render: passed.
- MP4 non-empty check: passed.
- Six visual QA frames were extracted and downloaded from the `two-character-visual-qa-frames` artifact.
- Frames 000, 060 and 090 were visually inspected.

This confirms that the current project renders. It does not establish that the character art is successful.

## Findings from the rendered frames

The two characters remain visually weak as lead cartoon characters, despite the latest scale and stage-depth pass.

1. **Silhouette and proportion**
   - Both characters use very large, nearly circular heads, narrow necks, broad block-like torsos and short, simple limbs.
   - The male character reads as a generic bald figure. The female character has a more identifiable hair silhouette, but the body construction remains similarly generic.
   - The head-to-body ratio and simplified hands/feet make both designs read closer to basic mascot/placeholder art than a distinctive animation property.

2. **Face and acting**
   - The male face has very limited identity cues: minimal nose, small mouth and sparse eye design.
   - The female face has more detail (eyes, lashes, blush and earrings), but those additions do not create a coherent shared design language or a sufficiently distinctive character identity.
   - The happy expression switches to closed-eye arcs. In the inspected greeting frames this leaves both characters with closed eyes for extended portions, reducing visual connection with the audience.
   - The expression changes are currently mostly component swaps rather than nuanced facial acting.

3. **Costume and construction**
   - The male shirt and female top/skirt are broad, simple color masses. Decorative seam marks do not materially improve tailoring, material definition or character identity.
   - The arms and legs are cut-out shapes with visibly simplified joints. The current waving poses expose the mechanical construction rather than concealing it through appealing posing and shape design.

4. **Composition**
   - The latest camera scale and stage treatment make the characters larger, but the composition still leaves a large amount of empty upper-frame space.
   - Better staging cannot compensate for weak character design; stage effects must remain secondary until the character artwork is redesigned.

## Decision

The next art-development priority is a genuine character-design pass, not another camera, lighting, shadow or decorative-detail pass.

Do not treat the current SVGs as approved final designs. Preserve the existing rig interface while evaluating a new visual direction:
- keep the required rigged group IDs and their pivot/coordinate assumptions stable where possible;
- establish two distinct, memorable silhouettes and complementary but individual personalities;
- improve head shape, facial construction, eye design, nose/mouth placement, hair and costume tailoring as one coherent design system;
- improve torso/limb proportions and hand/foot shapes so poses read cleanly;
- design neutral, happy, surprised and sad expressions with open-eye and closed-eye variants where needed, rather than relying on one closed-eye happy face;
- test the designs in neutral standing, three-quarter view, wave, and expressive close-up before replacing the current art.

## Verification gate for the redesign

A redesign is not accepted because SVG syntax, unit tests or Remotion bundling pass. It must:
1. render successfully through the existing Remotion pipeline;
2. preserve all required rig targets, expression selectors and viseme selectors;
3. produce inspectable full-body and close-up frames for both characters;
4. be visually reviewed at actual output size in neutral and acting poses;
5. demonstrate a clear improvement in silhouette, proportion, facial appeal, differentiation and pose readability.

If those gates are not met, keep the previous art intact and record the failure. Do not claim visual improvement without reviewing the rendered frames.
