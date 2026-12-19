# Character-first R&D roadmap

Status: Phase A is active. The two-character quality gate is NOT passed.

## Phase A — original character design and deformation readiness

- [ ] Reconcile the male v3 candidate's 600×1150 artwork space with the male rig's 600×900 coordinate space. Do not fake pivot compatibility by adding identity transforms; define and test real joint origins.
- [ ] Restore a verifiable male candidate-to-rig contract without changing the production male artwork until a reversible candidate passes.
- [ ] Render and visually inspect current production male/female designs and both latest candidates at full resolution. Record exact image/frame artifacts and review findings.
- [ ] Build a distinct female redesign candidate with anatomy, silhouette, face, hands, feet, clothing and identity that are not merely palette variants of the male.
- [ ] Produce per-character turnaround sheets: front, side, three-quarter, back, face close-up, hand close-up and foot close-up.
- [ ] Exercise both candidates through elbow bend, knee bend, raised arm, walk cycle and weight shift; inspect deformation and silhouette continuity.
- [ ] Pass the art gate only after visual review and motion tests establish coherent, distinctive, appealing human-cartoon characters without major deformation.

## Direct tooling blockers

- [ ] Ensure CI can render and publish visual QA frame artifacts without depending on an unprovided system ffmpeg binary.
- [ ] Add automated candidate checks for coordinate-space consistency, unique rig targets, valid joint origins and visible hand/foot geometry. These checks supplement, not replace, visual review.

## Gate rule

Camera, lighting, backgrounds, effects, audio and later roadmap work remain blocked until every Phase A gate item above is complete and the visual/motion gate is explicitly recorded as passed.
