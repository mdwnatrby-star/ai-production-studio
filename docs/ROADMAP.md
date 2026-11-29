# Roadmap

This roadmap is outcome-based. A phase is complete only when its exit evidence exists.

## Phase 0 — Product foundation and discovery
- [x] Establish product identity: a production-specialist studio, not a single content niche.
- [x] Define films and series as the central ambition without excluding other audiovisual forms.
- [x] Separate work form, subject/treatment, and creative language in the product model.
- [x] Establish architecture boundaries.
- [ ] Inspect target execution environment and constraints.
- [ ] Complete the legacy factory audit (initial partial audit recorded in docs/REUSE_AUDIT.md; full source/dependency/license review remains open).
- [x] Define representative benchmark projects and acceptance criteria (docs/BENCHMARK_PROTOCOL.md).
- [x] Complete an initial documented candidate screen (docs/TECHNICAL_RESEARCH.md); runtime comparison remains pending.

**Exit:** an evidence-backed architecture decision with measured trade-offs and no unverified framework commitment.

## Phase 1 — Minimal studio kernel
- [x] Project and brief model with independent work-form, treatment, and creative-language dimensions plus open metadata.
- [x] Versioned capability description, input contract, discovery registry, and invocation boundary.
- [x] Durable project records and append-style production events, persisted as portable JSON.
- [x] Content-addressed artifact ingestion with checksum verification and parent-artifact lineage metadata.
- [ ] Basic coordinator with automatic pause/resume and failure recovery. Synchronous runs and fail-closed interrupted-run records exist; automatic recovery is not implemented.

**Exit:** a project can be created, planned, executed through a mock or real adapter, interrupted, resumed, and reconstructed from its records. Current evidence covers project reconstruction, mock capability execution, idempotency, interruption detection, and artifact ingestion; automatic resume remains outstanding.

## Phase 2 — Development, direction, and collaboration
- [x] Director-led reference production blueprint with development, production, post-production, and release phases.
- [x] Explicit work-unit dependencies, including parallel pre-production branches.
- [x] Formal approval gates with named director-role sign-off, recorded decisions, and phase unlocking.
- [x] Post-release feedback route back to the next idea/research cycle.
- [ ] Project-specific creative-direction records and dynamic expertise selection.
- [ ] Proposal, critique, disagreement, and revision records.
- [ ] Comparative creative-direction evaluation.
- [ ] Optional long-form series/season/episode structure and continuity records.

**Exit:** benchmark evidence shows that critique and revision improve the delivered work or decision quality, and that the project model does not force unrelated formats into a single template.

## Phase 3 — Production capabilities
- [ ] Integrate selected research, writing, audio, visual, live-action, 2D/3D, animation, editing, and rendering capabilities as justified by benchmarks.
- [ ] Add resource-aware scheduling and isolation.
- [ ] Validate end-to-end artifact inspection and delivery.

**Exit:** at least two materially different project types can be produced without forcing them through one creative template.

## Phase 4 — Memory and validated improvement
- [ ] Project-scoped recall with provenance.
- [ ] Continuity and production-bible support where appropriate.
- [ ] Cross-project lessons with confidence and scope.
- [ ] Experiment tracking and outcome comparisons.
- [ ] Regression checks for previously validated capabilities.

**Exit:** a repeatable experiment shows a retained improvement without unacceptable regression.

## Phase 5 — Operational maturity
- [ ] Portable host integration.
- [ ] Permission and secret boundaries.
- [ ] Recovery, observability, and cost/resource reporting.
- [ ] Documentation and reproducible deployment.

**Exit:** a different compatible agent host can operate the studio without losing project records or requiring a redesign.
