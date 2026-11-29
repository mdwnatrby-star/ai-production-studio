# Studio Benchmark Protocol

**Status:** Acceptance-test design; execution results are not yet available.  
**Purpose:** Select architecture based on delivered work and recovery evidence, not framework marketing.

## 1. Representative projects

Run the same two briefs through each candidate architecture with equivalent model/provider access, tool budgets and time limits.

### Project A — Episodic narrative development
Create a short series package with:
- premise and audience;
- series format and season arc;
- pilot episode outline and one developed scene;
- character motivations and relationships;
- a compact production bible;
- continuity constraints and unresolved story threads.

Test whether the studio can distinguish series-level decisions from episode-level decisions, preserve canon, challenge weak creative choices, and revise a scene without silently breaking continuity.

### Project B — Factual/educational audiovisual work
Create a self-contained factual programme or film segment on a bounded topic:
- define audience and learning objective;
- research claims and preserve source provenance;
- distinguish verified facts, interpretation and uncertainty;
- select a visual language appropriate to the material;
- produce a timed script/storyboard and one rendered or otherwise inspectable sample segment;
- review factual accuracy, clarity, pacing and visual/audio fit.

Use a topic for which reviewers can independently verify claims. Do not let a narrative-story schema dictate this project's structure.

## 2. Candidate implementations

At minimum compare:
1. A small custom Python state machine with explicit persistence.
2. LangGraph with a persistent checkpointer.
3. Pydantic AI with explicit domain persistence; test durable integration separately if needed.
4. CrewAI Flow as a higher-level flow/crew comparison.

Temporal is a second-stage durability comparison if the lighter candidates cannot satisfy recovery requirements. Do not run every candidate simultaneously on a constrained host.

## 3. Required fault-injection scenarios

For each candidate:
- terminate the process after a completed task but before the next task;
- terminate during a tool call;
- simulate a transient provider/tool failure;
- resume the project from persisted records;
- verify completed non-idempotent external actions are not duplicated;
- verify the run can be paused, cancelled and resumed;
- verify a human review/decision can be recorded without losing prior state.

A successful resume must reconstruct the same project identity, completed artifacts, outstanding work, decision history and provenance. Merely restarting from the beginning does not pass.

## 4. Collaboration experiment

For both projects, compare:
- single-agent/director baseline;
- multi-perspective review with at least two genuinely distinct critiques;
- revision informed by accepted critiques.

Record each proposal, critique, disagreement, decision, reason, and before/after artifact. Reviewers must determine whether the collaboration improved the work or decision quality. More messages, roles, or tokens do not count as improvement.

## 5. Measurements

| Dimension | Evidence / measurement |
|---|---|
| Brief understanding | Required constraints identified; ambiguity and missing facts surfaced |
| Creative quality | Blind rubric review by independent reviewers; rationale and disagreement retained |
| Factual reliability | Claim-to-source coverage; unsupported/incorrect claim count |
| Collaboration value | Before/after quality delta; useful critique rate; added cost |
| Continuity | Deliberate change in one episode/section; detect downstream conflicts |
| Execution | Tasks completed; failure categories; retry count; duplicate side effects |
| Recovery | State/artifact equivalence after each injected failure |
| Provenance | Ability to trace every important claim/asset/decision to source or producing step |
| Portability | Export project and records; import/run under a second compatible host without schema rewrite |
| Performance | Wall time, cold start, CPU/RAM/GPU/disk peaks, concurrency behavior |
| Cost | Tokens, API/tool spend if any, and human review time |
| Maintainability | Lines of adapter/glue code, dependency footprint, setup burden, testability |

Do not collapse these into one arbitrary score. Publish raw measurements, rubric definitions, and trade-offs.

## 6. Pass/fail gates

A candidate cannot pass if it:
- loses accepted project decisions or artifact references after restart;
- duplicates an external side effect after recovery;
- cannot reconstruct provenance for material claims/assets;
- forces both project briefs into the same content/story template;
- claims collaboration or learning without a measurable before/after comparison;
- exceeds the inspected host's safe resource budget;
- requires a paid service or license incompatible with the project's constraints without explicit approval.

A candidate may pass one dimension and fail another. Report partial results honestly.

## 7. Reproducibility packet

Each run must preserve:
- benchmark brief and version;
- code commit and dependency lockfile;
- framework and model/provider versions;
- configuration with secrets redacted;
- machine inventory and resource sampling method;
- task/event/trace records;
- generated artifacts and hashes;
- review rubric, reviewer notes and scores;
- fault-injection timeline and recovery result;
- cost and duration summary;
- final decision with limitations.

## 8. Completion rule

Architecture selection occurs only after both project types and all mandatory fault scenarios have been run for each finalist. If the target machine cannot be inspected or a candidate cannot be executed, mark the result **not tested**; do not substitute assumptions or desk research for runtime evidence.
