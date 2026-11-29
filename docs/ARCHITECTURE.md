# Architecture: Initial Shape and Open Decisions

**Status:** exploratory architecture baseline. This document intentionally does not select an agent framework, database, message bus, or rendering stack.

## 1. Core architectural separation

The system should separate five concerns:

### A. Studio domain
Owns projects, briefs, constraints, deliverables, capabilities, assignments, decisions, reviews, assets, versions, and production status. This is the durable meaning of the work and must not depend on a particular agent framework.

### B. Coordination runtime
Turns a project into executable work. It supports adaptive plans, parallel work where useful, review loops, retries, pause/resume, cancellation, and recovery. It may use an agent framework or a durable workflow engine behind an adapter.

### C. Expertise and collaboration
Exposes capabilities with explicit contracts: purpose, inputs, outputs, tools, permissions, cost/resource profile, evaluation method, and limitations. A capability may be implemented by an agent, a human, a local model, an external model, a script, or a production application.

### D. Production toolchain
Contains replaceable adapters for creative and technical tools: research, writing, image, audio, 2D/3D, animation, editing, compositing, rendering, and delivery. The studio chooses per project; no single engine is mandatory.

### E. Evidence, memory, and evaluation
Stores provenance, event history, decisions, reviews, measurements, and validated lessons. It supports both project recall and cross-project learning without confusing raw logs with knowledge.

## 2. Architectural constraints

- Domain objects and production artifacts must remain portable and exportable.
- Agent messages are not the system of record; structured decisions and artifacts are.
- External actions must be permission-scoped and auditable.
- Long-running work must survive process restarts and transient tool failures.
- Every task must have explicit completion criteria and an observable result.
- Tool adapters must expose capability and constraints before selection.
- Resource scheduling must account for RAM, CPU, GPU, disk, and model residency; concurrency is not automatically beneficial.
- Evaluation must inspect rendered artifacts where possible, not only intermediate JSON or success exit codes.

## 3. Candidate runtime patterns to evaluate

These are patterns to benchmark, not commitments:

1. **Graph/state-machine orchestration:** useful for explicit state, branching, loops, persistence, and mixed deterministic/agentic steps.
2. **Collaborative agent teams:** useful for role-based discussion and delegation, but must prove that debate improves artifacts rather than adding token cost.
3. **Durable workflow execution:** useful for long-running jobs, retries, event history, and recovery across machine/process failure.
4. **Protocol-first interoperability:** useful for allowing independent agent hosts and tools to participate through stable contracts.

A hybrid may be justified, but every additional runtime increases operational complexity. The minimum viable combination should be selected only after a comparative spike against representative studio tasks.

## 4. Required architecture experiments

Before choosing a framework, compare candidate approaches on the same small benchmark:
- interpret one ambiguous creative brief and identify uncertainty;
- assemble a project-specific team/capability set;
- produce and critique two materially different creative directions;
- execute a small production task through a replaceable tool adapter;
- persist state and resume after a simulated process failure;
- record provenance and reconstruct why a decision was made;
- evaluate an actual output and create a revision;
- run within the target machine's resource limits.

Measure output quality, recovery correctness, traceability, latency, token/tool cost, resource peak, implementation burden, and portability.

## 5. Open decisions

The following remain undecided until evidence is collected:
- primary language and runtime;
- agent orchestration framework;
- durable workflow engine;
- database and asset storage;
- event/logging model;
- model/provider abstraction;
- capability discovery and plugin contract;
- sandboxing and permissions;
- deployment and scheduling model;
- production tool adapters to migrate from the existing video factory.

## 6. Decision rule

Choose the smallest architecture that passes the benchmark while preserving the required extension points. Do not choose a framework because it advertises multi-agent support, memory, or production readiness. Verify current maintenance status, license, compatibility, deployment requirements, and actual behavior.
