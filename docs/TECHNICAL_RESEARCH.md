# Technical Research Register — Initial Candidate Screen

**Date:** 2026-11-29  
**Status:** Preliminary desk research; not an implementation decision.

This register narrows the first benchmark candidates. It does not claim that any framework has passed on the studio's actual workload. Versions, transitive dependencies, host requirements, and licenses must be rechecked at implementation time.

## 1. Agent orchestration candidates

| Candidate | Evidence-backed strengths | Costs / risks to test | Current disposition |
|---|---|---|---|
| **LangGraph** | Explicit graph/state control; checkpoint persistence; pending-write recovery; separate checkpointer and cross-thread store abstractions. MIT license is visible in its repository. | More explicit engineering and state design; checkpoint serialization/security; persistence backend choice; determine whether its abstractions leak into studio domain. | **Primary benchmark candidate** for controlled multi-stage production workflows. |
| **Pydantic AI** | Typed Python agent interface; provider flexibility; documented durable-execution integrations including Temporal, DBOS, Prefect and Restate; MIT-licensed packages. | Its broad capability surface must be separated from canonical studio records; evaluate framework maturity and integration burden on actual host. | **Primary benchmark candidate** for typed, portable capability/agent execution. |
| **CrewAI Flows** | Flow-first orchestration; documented state persistence and memory; MIT license stated in repository. | Built-in memory and agent/task abstractions may encourage framework-owned semantics; measure overhead and whether role-based collaboration improves work. | **Comparison candidate**, not presumed default. |
| **Custom Python state machine** | Minimal dependencies, transparent domain ownership, potentially lowest runtime overhead. | More bespoke reliability, retries, recovery, observability and maintenance become our responsibility. | **Required control baseline**; compare before adopting a framework. |

Sources:
- LangGraph persistence and recovery: https://docs.langchain.com/oss/python/langgraph/persistence and https://github.com/langchain-ai/langgraph
- Pydantic AI capabilities, durable execution and license: https://pydantic.dev/docs/ai/ and https://pydantic.dev/docs/ai/production/
- CrewAI Flows and license: https://docs.crewai.com/ and https://github.com/crewAIInc/crewAI

## 2. Durable execution

**Temporal** is a serious candidate where workflows must survive process or machine interruption, long waits, retries and deployments. Its Python SDK is documented, and a local development server can run without external dependencies. The trade-off is operational weight: a Temporal service and worker lifecycle are additional components, and Temporal does not host the worker application code.

Do not introduce Temporal automatically. First establish whether a lighter persisted state machine/checkpoint approach meets the benchmark's recovery requirements. If not, test Temporal against the same failure scenarios.

Sources:
- https://docs.temporal.io/develop/python
- https://docs.temporal.io/self-hosted-guide
- https://learn.temporal.io/tutorials/python/background-check/project-setup/

## 3. Persistence and canonical records

Initial design hypothesis, pending workload benchmark:

- **SQLite** is the first local-storage candidate for the studio's canonical structured records and event history: single-file, transactional, zero-configuration, and public-domain. It is appropriate to test on a single-host prototype, not to assume it is sufficient for concurrent multi-host operation.
- Keep binary media assets in a filesystem/object-store abstraction; store stable asset IDs, hashes, metadata, provenance and paths in the database. Avoid storing large media blobs in the event log.
- Keep workflow checkpoints separate from domain truth. A framework checkpoint is runtime recovery state; it is not a replacement for project decisions, artifact versions, rights records, or evaluation evidence.
- Evaluate PostgreSQL only if concurrency, multi-host access, or operational needs justify its added service and resource cost.
- Do not add a vector database before a retrieval benchmark demonstrates a need. Start with explicit structured queries and searchable metadata; test embeddings only for a measured retrieval use case.

Source: https://sqlite.org/about.html

## 4. Interoperability and capability contracts

The studio should define its own versioned capability contract before choosing a protocol. A capability description must include:
- stable capability ID and contract version;
- purpose, input/output schema and artifact types;
- required tools, model/provider constraints and network needs;
- permission scopes and secret references (never secret values);
- estimated CPU/RAM/GPU/disk profile and concurrency class;
- licensing/rights constraints;
- timeout, retry and idempotency behavior;
- validation and evaluation method;
- provenance emitted by execution.

Then compare direct Python adapters with MCP-compatible adapters. Protocol support is useful for tool interoperability, but does not itself provide authorization, sandboxing, durable state, or trustworthy provenance. The host must enforce those boundaries.

## 5. Observability and evaluation

Use OpenTelemetry-compatible traces and metrics as the portability baseline. Record structured domain events independently of telemetry. Traces are diagnostic evidence, not the canonical project history.

Track at minimum:
- task/run IDs, parent-child relationship, capability and version;
- model/provider and model identifier where available;
- input/output artifact hashes and provenance;
- start/end time, retries, failure category;
- token and monetary cost when available;
- CPU/RAM/GPU/disk peak and elapsed time;
- review findings and benchmark outcome.

Sources:
- https://opentelemetry.io/docs/languages/python/
- https://opentelemetry.io/docs/languages/python/instrumentation/

## 6. Current recommendation

Do not lock the stack yet. Benchmark:
1. custom Python control baseline;
2. LangGraph;
3. Pydantic AI;
4. CrewAI Flow as a comparison;
5. Temporal only as a durability escalation candidate if checkpoint-based recovery fails the acceptance criteria.

Keep studio domain models, artifacts, events and decisions framework-neutral. Start with SQLite as a measured local prototype candidate, not a permanent scale decision. Use OpenTelemetry-compatible instrumentation from the beginning. Defer vector storage and distributed infrastructure until evidence requires them.

## 7. Unknowns that block final selection

- Actual Muse.ai agent machine CPU, RAM, GPU, OS, disk and browser/runtime access have **not** been inspected in this session.
- No install/build/runtime benchmark has been executed.
- Dependency size, cold-start time, peak memory, provider compatibility and license compatibility of complete dependency trees remain unverified.
- No framework has yet demonstrated substantive creative collaboration or improved audiovisual output on this studio's benchmark briefs.
