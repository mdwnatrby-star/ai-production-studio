# Video Factory

A modular, evidence-driven system for producing and improving short-form videos.

## Design premise

A video is not a fixed template. It is a composition of interchangeable creative and technical capabilities: research, narrative, voice, visual engines, sound design, rendering, quality control, publishing adapters, and outcome analysis.

The system separates:
- **Content intent** — what the viewer should understand or feel.
- **Timeline composition** — ordered scenes with explicit timing and assets.
- **Capabilities** — replaceable providers for voice, visuals, rendering, and platform operations.
- **Evaluation** — deterministic technical checks plus evidence-backed editorial review.
- **Learning** — experiments tied to measured outcomes, not self-congratulation or unverified claims.

## Current status

This repository is an initial architecture foundation, not a finished autonomous production factory. The core contracts and orchestration primitives are being built first. Platform publishing, external model integrations, and analytics ingestion are not implemented yet.

## Principles

1. Multiple visual languages must coexist; no single character style or renderer owns the factory.
2. Capabilities are registered behind explicit contracts and can be replaced independently.
3. A production run is reproducible: inputs, capability versions, decisions, outputs, and checks are recorded.
4. Quality gates must distinguish hard failures from editorial warnings.
5. Performance claims require actual platform data and a defined measurement window.
6. Learning is experimental: propose a change, isolate it, measure it, retain or revert it.
7. No paid service is assumed. Each integration must declare availability, license, commercial-use terms, and resource requirements before adoption.

## Quick start

Python 3.11+:

```bash
python -m pip install -e ".[test]"
pytest
```

The initial CLI and real provider integrations will be added in subsequent increments.
