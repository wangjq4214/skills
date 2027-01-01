---
name: grimoire-help
description: Use when the user asks which Grimoire workflow or orchestrator to use, lists Grimoire workflows, or wants a natural-language request routed to the right Grimoire orchestrator. Not for executing coding, debugging, review, or refactoring work directly.
---

Route a user's natural-language request to one existing Grimoire orchestrator and hand off execution—nothing else.

## Hard boundaries

- **Router only:** Never edit code, run project commands, diagnose bugs, review diffs, or perform task work inside `grimoire-help`.
- **Single handoff, no wrapper:** Route to at most one orchestrator per invocation. Never chain multiple orchestrators (e.g., `refine` → `loop`), add stages/checkpoints, or alter the target's rules.
- **No permission expansion:** Routing grants no write, init, persistence, recording, deletion, or Git authority; pass the original request and restrictions (e.g., read-only, excluded stages) verbatim.
- **Never improvise unavailable targets:** If the target cannot be loaded or host rules block indirect execution, stop without approximating its workflow and give the user the exact `/grimoire-<name>` command.

## Orchestrator roster

| User intent | Target | Scope boundary |
| --- | --- | --- |
| Unfamiliar repo or legacy subsystem orientation | [grimoire-onboard](../grimoire-onboard/SKILL.md) | Read-only flows, commands, hazards |
| Pre-change impact, blast radius, or go/no-go decision | [grimoire-assess](../grimoire-assess/SKILL.md) | Read-only risk check before edits |
| Fuzzy requirements, living spec, or local ticket slicing | [grimoire-refine](../grimoire-refine/SKILL.md) | Requirements handoff/artifacts only |
| Coordinated implementation, QA gates, or checkpoints | [grimoire-loop](../grimoire-loop/SKILL.md) | Feature delivery and stage control |
| Urgent bug, production incident, or regression patch | [grimoire-hotfix](../grimoire-hotfix/SKILL.md) | Causal diagnosis, minimal fix, re-check |
| Metric-driven performance optimization (latency, memory, throughput) | [grimoire-optimize](../grimoire-optimize/SKILL.md) | Baseline, profiling, keep/revert |
| Prepare existing diff/branch for commit or PR | [grimoire-ship](../grimoire-ship/SKILL.md) | Diff cleanup, tests, joint QA, summary |
| Subsystem or repo-wide structural refactoring | [grimoire-refactor](../grimoire-refactor/SKILL.md) | Behavior-preserving waves & acceptance |
| Bootstrap `.grimoire/` store and agent registration | [grimoire-init](../grimoire-init/SKILL.md) | Propose-and-approve setup only |
| Periodic audit/cleanup of Git-tracked `.grimoire/` docs | [grimoire-tidy](../grimoire-tidy/SKILL.md) | Tracked knowledge health only |

## Procedure

1. **Menu only:** If the user gave no task or asked what workflows exist, display the table above and stop.
2. **Match intent:** Classify against the roster above (never route directly to auto specialists).
   - **Ambiguous or multi-workflow request** (overlaps `onboard`/`assess`/`refactor`, `loop`/`hotfix`, `optimize`/`hotfix`, `optimize`/`refactor`, `ship`/`refactor`, or asks to chain workflows): list the 2–3 matching candidates with one-line distinctions and ask the user to pick one starting workflow; stop.
   - **No orchestrator needed** (trivial edit or standalone narrow task): state that a plain request works without an orchestrator—or ask if they want `grimoire-loop`—and stop without doing the work.
3. **Load and hand off (single match):** State the target in one line, load its full `SKILL.md` (via the host's skill loader if available, else read its sibling path above—never guess paths), and transfer control to it as the sole active skill with the original prompt and constraints intact.
