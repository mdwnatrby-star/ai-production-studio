# R&D decision log

## 2026-12-19 — candidate/rig mismatch and visual-QA extraction

### Starting evidence
- Starting main HEAD inspected: `fe823c45372c33a95046a722c130bc46f5b65669`.
- `ROADMAP.md` and `DECISION_LOG.md` did not exist at that starting HEAD.
- `package.json` defines the test command as `node --test tests/*.test.js`; the suggested Python unittest command is not compatible with the Node test suite.
- The latest associated GitHub Actions run inspected was run 63 (`50384649180`).
- In its engine test job, the male candidate test failed with `torso transform missing`; the female candidate rig-contract test passed. The other engine tests shown in the run passed, but the overall suite failed.
- The male candidate SVG declares `viewBox="0 0 600 1150"`; the male rig declares a 600×900 coordinate space. Its candidate groups also lack the required rig-pivot transforms. The female candidate remains 600×900 and passes the existing ID/pivot test.
- The render job successfully generated a non-empty 975.2 kB MP4. QA frame extraction then failed at `command -v ffmpeg`: the runner image did not provide an ffmpeg executable. No QA PNGs were uploaded by that run.
- Production design SVGs and rig JSON files were read. No fresh rendered stills were opened in this cycle; no visual-quality claim is made.

### Decision
1. Keep both production character SVGs and rig JSON files unchanged. The male candidate is not safe to promote while its coordinate system and joint origins disagree with the rig.
2. Replace the CI frame-extraction dependency on system ffmpeg with Remotion's own frame-rendering CLI, already aligned with the installed Remotion 4 dependency. This directly removes a blocker to inspecting character output.
3. Keep Phase A as the only active phase. The male candidate/rig coordinate mismatch is the first design-integration blocker; no camera, lighting, background, effects or audio work is authorized by this roadmap.

### Verification status
- The failure diagnosis is supported by run 63 logs.
- The Remotion-native QA frame change is committed separately and awaits its new Actions run.
- The candidate rig mismatch remains unresolved.
- No new candidate render, turnaround sheet, motion deformation review or visual gate pass is claimed.
