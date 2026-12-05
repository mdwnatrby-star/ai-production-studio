# Capability investigation: external vector-art authoring and rigging tools — 2026-12-05

## Why this was investigated

The current lead-character artwork remains below the visual acceptance bar recorded in `docs/visual-character-audit-2026-12-05.md`. The next meaningful step is original character redesign, not another camera or motion pass. This investigation checks whether an external authoring tool could materially improve drawing quality without breaking the repository's SVG/rig contract.

## Candidates inspected

### Fanimate — https://github.com/toonittmedia/fanimate

- The repository identifies itself as a free/open-source 2D character animation application.
- Its README describes editable vector drawing, bone rigs, IK, Smart Bones, frame-by-frame animation, SVG import, and headless render/validate commands.
- The repository declares dual Apache-2.0 / MIT licensing.
- The README explicitly labels the project **public alpha** and warns users to expect rough edges.
- The repository page showed 4 stars and 136 commits when inspected on 2026-12-05. These are repository activity signals, not proof of production reliability.
- Crucial compatibility unknown: the inspected documentation does not establish lossless round-trip preservation of this project's SVG group IDs, nested transforms, expression/viseme selectors, rig pivots, or deterministic frame evaluation.

Decision: **do not add it as a runtime dependency or migrate the character assets now**. It is the strongest candidate for a disposable authoring-tool trial because it supports drawing and SVG import, but its alpha status and unverified round-trip behavior make a production migration unjustified. A future isolated test must import a copy of each current SVG, make a small edit, export, and compare IDs, viewBox, paths, transforms, and rendering before any adoption.

### Synfig Studio — https://github.com/synfig/synfig

- The official repository describes a vector/bitmap 2D animation application and declares GPL-3.0.
- The project website also states GPL v3 and describes vector tweening.
- It is an established desktop application, but it is a separate animation authoring environment rather than a drop-in SVG editing library for this Remotion pipeline.
- No evidence was established in this investigation that Synfig can preserve this repository's exact SVG rig selectors and transform contract on round-trip.

Decision: **do not integrate**. GPL-3.0 is not itself a prohibition on commercial use, but redistribution/linking obligations and the absence of a demonstrated compatible export path make it a poor immediate dependency choice.

## Engineering conclusion

Neither candidate has yet demonstrated the property that matters here: producing more appealing, distinctive character artwork while preserving the existing rig interface. Do not install or integrate either tool merely because it has bone/IK features. Fanimate merits a later isolated authoring experiment; Synfig remains a possible external art-production tool, not a runtime component.

## Next experiment

Create a genuinely new art direction for both lead characters in an isolated, reversible asset variant. Before accepting it:
1. preserve the existing rig target IDs, expression and viseme selectors, viewBox, and pivot assumptions;
2. render neutral full-body, three-quarter, expressive close-up, and waving poses;
3. inspect actual rendered frames at phone size;
4. compare silhouette, proportion, facial appeal, character differentiation, costume design, and pose readability against the current baseline;
5. run the rig and render tests; and
6. retain the old assets unless the new version is visibly and technically superior.

No tool was installed, no dependency was added, and no existing artwork was replaced during this investigation.

## Sources checked

- Fanimate repository and README: https://github.com/toonittmedia/fanimate
- Synfig official repository and README: https://github.com/synfig/synfig
- Synfig official website: https://www.synfig.org/
