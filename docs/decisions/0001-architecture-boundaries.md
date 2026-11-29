# ADR 0001: Keep the studio domain independent from agent and workflow frameworks

- **Status:** Accepted as a boundary; implementation choices remain open.
- **Date:** 2026-11-29

## Context

The studio must support diverse media projects, dynamically composed expertise, substantive collaboration, durable project memory, evidence-based improvement, and replaceable production engines. It must also be portable across agent hosts.

A framework-first design risks allowing one framework's agent, memory, and workflow abstractions to become the studio's permanent domain model. That would make migration, interoperability, and project portability harder.

## Decision

Define the studio's own domain concepts and artifact contracts independently from any selected orchestration framework or model provider.

Frameworks may implement coordination, agent execution, memory retrieval, or durable workflows behind adapters. They do not own the canonical project history, decisions, production artifacts, or evaluation record.

No specific framework or database is selected by this ADR.

## Consequences

### Positive
- The studio can change orchestration frameworks without rewriting project history.
- Agent-host portability becomes an architectural property rather than a future migration project.
- Production tools and agents can be integrated through explicit capability contracts.
- Decisions and outcomes remain inspectable outside conversational transcripts.

### Costs and risks
- The project must define and maintain its own domain contracts.
- Adapters add engineering work.
- Premature abstraction is a risk; contracts must emerge from tested use cases rather than speculative generality.

## Rejected shortcuts

- Making agent chat transcripts the system of record.
- Treating a fixed list of named agents as the studio architecture.
- Selecting a renderer as the universal production engine.
- Calling scheduled loops or repair counters "learning" without measured outcome improvement.
