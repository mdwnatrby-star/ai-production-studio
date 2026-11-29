# Architecture: Initial Shape and Open Decisions

**Status:** exploratory architecture baseline. This document intentionally does not select an agent framework, database, message bus, or rendering stack.

## 1. Product boundary

The studio is specialized in the discipline of audiovisual production, not in one content niche. Films and series are its central ambition, while documentaries, educational works, factual programmes, explainers, experimental work, and other audiovisual deliverables remain in scope.

The data model must keep separate, composable dimensions for:
- **work form** (film, series, episode, short, programme, etc.);
- **subject/treatment** (narrative, factual, educational, historical, scientific, fictional, etc.);
- **creative language** (live-action, 2D, 3D, animation, motion graphics, hybrid, etc.).

Do not encode these as one mutually exclusive category or hard-wire the system around a single genre or template. A project may combine multiple values and evolve as development proceeds.

## 2. Core architectural separation

The system should separate five concerns:

### A. Studio domain
Owns projects, briefs, work forms, subject treatments, creative approaches, constraints, deliverables, capabilities, assignments, decisions, reviews, assets, versions, and production status. This is the durable meaning of the work and must not depend on a particular agent framework.

### B. Development and direction
Translates the brief into a creative concept, format, treatment, scope, production strategy, and project-specific criteria. It must be able to handle feature-length, episodic, short-form, factual, educational, and hybrid projects without imposing one universal story schema.

For series and other long-form works, it should support optional series/season/episode hierarchy, production bibles, continuity records, canon or factual reference tracking, and cross-episode dependencies. These are project capabilities, not mandatory fields for every deliverable.

### C. Coordination runtime
Turns a project into executable work. It supports adaptive plans, parallel work where useful, review loops, retries, pause/resume, cancellation, and recovery. It may use an agent framework or a durable workflow engine behind an adapter.

### D. Expertise, collaboration, and production tools
Exposes capabilities with explicit contracts: purpose, inputs, outputs, tools, permissions, cost/resource profile, evaluation method, and limitations. Capabilities may be agents, people, local or external models, scripts, or production applications. Replaceable tool adapters cover research, writing, image, audio, live-action workflows, 2D/3D, animation, editing, compositing, rendering, and delivery.

### E. Evidence, memory, and evaluation
Stores provenance, event history, decisions, reviews, measurements, and validated lessons. It supports project recall and cross-project learning without confusing raw logs with knowledge. It must support project-specific continuity where needed.

## 3. Architectural constraints

- Domain objects and production artifacts must remain portable and exportable.
- Agent messages are not the system of record; structured decisions and artifacts are.
- External actions must be permission-scoped and auditable.
- Long-running work must survive process restarts and transient tool failures.
- Every task must have explicit completion criteria and an observable result.
- Tool adapters must expose capability and constraints before selection.
- Resource scheduling must account for RAM, CPU, GPU, disk, and model residency; concurrency is not automatically beneficial.
- Evaluation must inspect rendered artifacts where possible, not only intermediate JSON or success exit codes.
- No single project form, story schema, renderer, or agent framework may become a universal assumption without benchmark evidence.

## 4. Candidate runtime patterns to evaluate

These are patterns to benchmark, not commitments:
1. **Graph/state-machine orchestration:** explicit state, branching, loops, persistence, and mixed deterministic/agentic steps.
2. **Collaborative agent teams:** role-based discussion and delegation, provided debate demonstrably improves artifacts rather than merely adding token cost.
3. **Durable workflow execution:** long-running jobs, retries, event history, and recovery across machine/process failure.
4. **Protocol-first interoperability:** independent agent hosts and tools participating through stable contracts.

A hybrid may be justified, but every additional runtime increases operational complexity. Select the minimum viable combination only after comparative experiments on representative projects.

## 5. Required architecture experiments

Compare candidate approaches on at least two materially different project briefs—for example, a narrative episodic concept and a factual/educational film or programme. The benchmark should test:
- interpreting the brief and identifying uncertainty;
- selecting work form, treatment, creative language, and expertise;
- producing and critiquing distinct creative directions;
- maintaining long-form continuity where applicable;
- executing a production task through a replaceable tool adapter;
- persisting and resuming after simulated process failure;
- recording provenance and reconstructing decisions;
- evaluating an actual output and producing a revision;
- operating within the target machine's resource limits.

Measure creative and deliverable quality, recovery correctness, traceability, latency, token/tool cost, resource peak, implementation burden, and portability.

## 6. Open decisions

Primary language/runtime, agent orchestration, durable workflow engine, database and asset storage, event model, model/provider abstraction, capability discovery, sandboxing, permissions, deployment, scheduling, and production tool adapters remain undecided until evidence is collected.

## 7. Decision rule

Choose the smallest architecture that passes the benchmark while preserving required extension points. Do not choose a framework because it advertises multi-agent support, memory, or production readiness. Verify current maintenance status, license, compatibility, deployment requirements, and actual behavior.
