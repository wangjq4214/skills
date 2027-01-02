---
name: grimoire-help
description: Use when asking which Grimoire workflow or orchestrator fits the current situation, what to run next, listing Grimoire workflows, or routing a request to the right orchestrator. Not for executing coding, debugging, review, or refactoring work directly.
---

Gather conversation and read-only workspace context to recommend—or route to—one Grimoire orchestrator.

## Hard boundaries

- **Advisor and router only (read-only):** Never edit files, run builds/tests/mutating commands, diagnose bugs deeply, review diffs, or do task work. Lightweight read-only checks (Git status/branch/diff stat, `.grimoire/`, files) are allowed only to pick a workflow.
- **Single handoff, no wrapper:** Route to at most one orchestrator per invocation. Never chain multiple orchestrators (e.g., `refine` → `loop`), add stages, or alter target rules.
- **No permission expansion:** Pass original request and limits verbatim; routing grants no write, init, record, delete, or Git authority.
- **Never improvise unavailable targets:** If unavailable or indirect execution is blocked, stop and give `/grimoire-<name>`.

## Orchestrator roster

| Intent | Target | Boundary |
| --- | --- | --- |
| Unfamiliar repo/module | [grimoire-onboard](../grimoire-onboard/SKILL.md) | Read-only tour |
| Pre-change risk/go-no-go | [grimoire-assess](../grimoire-assess/SKILL.md) | Blast radius |
| Fuzzy reqs, spec, slicing | [grimoire-refine](../grimoire-refine/SKILL.md) | Reqs/artifacts |
| Coordinated build & QA | [grimoire-loop](../grimoire-loop/SKILL.md) | Delivery/stages |
| Urgent bug/incident patch | [grimoire-hotfix](../grimoire-hotfix/SKILL.md) | Minimal fix |
| Metric perf optimization | [grimoire-optimize](../grimoire-optimize/SKILL.md) | Baseline/revert |
| Ready diff/branch to PR | [grimoire-ship](../grimoire-ship/SKILL.md) | Cleanup & QA |
| Subsystem/repo refactor | [grimoire-refactor](../grimoire-refactor/SKILL.md) | Safe waves |
| Bootstrap `.grimoire/` | [grimoire-init](../grimoire-init/SKILL.md) | Setup only |
| Audit tracked `.grimoire/` | [grimoire-tidy](../grimoire-tidy/SKILL.md) | Doc health |

## Procedure

1. **Menu only:** If asked only to list workflows, display the table and stop.
2. **Gather context before deciding (read-only):** Do not rely on prompt wording alone. Check signals, stopping once clear:
   - **Conversation:** prior task, errors/logs, specs/plans, constraints.
   - **Git / working tree:** branch, `git status`, `git diff --stat`, recent commits (dirty → `ship`; clean → `onboard`/`assess`/`refine`/`loop`).
   - **`.grimoire/` state:** existence, specs, tickets, contexts, stale/conflicting tracked docs (`init`/`refine`/`loop`/`tidy`).
   - **Paths / scope:** referenced files/modules and rough scope (small vs cross-module).
   - Note skipped signals (non-Git or restricted tools) instead of guessing.
3. **Recommend or route (never route directly to auto specialists):**
   - **Advice requested or ambiguous / multi-workflow fit** (asking what next, overlapping workflows, or chaining): cite the concrete signals observed, rank 1–3 candidates with one-line state-based distinctions, ask ≤2 questions only if needed, and ask which single workflow to start; stop.
   - **No orchestrator needed** (trivial or narrow task): explain from observed context that a plain request suffices—or ask if they want `grimoire-loop`—and stop.
   - **Clear single match:** State target and signal(s) in one line, load its full `SKILL.md` (loader or sibling path above), and hand off verbatim with a brief context summary and constraints.
