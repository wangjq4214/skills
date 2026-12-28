---
name: grimoire-loop
description: Use to coordinate implementation and quality checks, including custom stage order, omitted stages, or human checkpoints. Not for a plain request to write code.
---

Coordinate selected work; specialists own their methods. Run when coordinated implementation/QA is requested or routed via grimoire-help, not automatically escalated from a specialist or a plain coding request.

## 1. Path & contract

Choose the smallest useful path; these are defaults, not mandatory stage bundles:
- **Direct:** for clear, bounded, reversible work with no recovery, handoff, or reusable planning need, default to **implement → targeted verification → report**. Do not invoke plan or create a Plan file, plan directory, or viewer merely because loop was selected. Explicitly requested planning or artifacts still apply.
- **Structured:** when sequencing or consequential approach decisions make a plan useful, default to **plan → implement → test → review + check → assess → affected fixes/checks → final integrated verification → format → report**. Risk sets check depth, not a compulsory doc.
- **Orchestrated:** when checkpoints, delegated/parallel work, or recovery need coordination, adapt Direct or Structured. Coordination alone does not require a plan, subagents, or all references; load only the active branch.

Derive scope, stage order, write permissions, human gates, and required evidence from the request (record special ownership or fix/repetition limits when relevant). Natural language suffices; no contract artifact is required. Later instructions revise remaining work. Accept conversation, plan, ticket, spec, slice set, or diff (read ticket dependencies and complete diffs with untracked files when relevant); optional artifacts are not prerequisites. Keep source intent and the contract across stages; ask only on unresolved target, authority, or consequential conflicts.

Hard boundaries:
- **Independent stages:** Every stage/substage is independently selectable, reorderable, or human-owned—including planning/persistence, test design/authoring/execution, fixes, checks, formatting, and reporting. Users may add stages/checkpoints. Apply defaults only to unspecified choices. “Only review” excludes other work stages. Disabling a parent stage disables its substages unless explicitly retained; exclusions never grant writes.
- **Never restore disabled work:** Do not restore a disabled stage through a specialist's defaults, risk recommendation, automatic fix, or renamed check. This applies inline and to delegates. Never mark omitted work as passed; surface conflicting requirements rather than bypass exclusions.
- **Scope & authority:** Fixes require fix and write permission; honor single-pass/user limits. Risk does not authorize delegation or excluded work; higher-priority safety/authority rules apply.
- **Human gates:** Honor required human gates: stop before gated work, set **waiting for user**, and end the turn. Automated success is not human approval; checkpoints never expand permissions. Add discretionary checkpoints only when authorized; pause on missing authority, material ambiguity, required human evidence, or unsafe/irreversible choices.

## 2. Execute selected stages

Load each selected skill before its work (inline or delegated); disclose unavailable skills/fallbacks, and give added stages an owner, scope, and evidence:
- `grimoire-plan` (approach/revisions) | `grimoire-implement` (production/fixes) | `grimoire-test` (tests/diagnosis) | `grimoire-review` (code risks) | `grimoire-check` (intent/acceptance) | `grimoire-record` (authorized post-change ADR/glossary).

For selected planning, reuse adequate plans. Persist before production edits by default only on this route (create only `.grimoire/plans/`, never init, registration, or Git changes). If persistence is disabled, pass the approach in conversation; if planning is disabled, use the original source. Revisions preserve acceptance criteria; report failed required saves.

For local reversible work, implement may perform targeted verification without a separate QA stage or report. Match deeper enabled checks to risk. When both `grimoire-review` and `grimoire-check` are enabled for the same change and the contract permits grouping, default to one inline pass sharing source evidence while keeping code-risk and intent-check findings distinct. Run final integrated verification only within its enabled scope. Format only after behavior stabilizes, when enabled and authorized; verification-only formatting uses non-writing checks.

Read references only for the selected situation:
- **Combined review + check:** [joint-qa.md](./references/joint-qa.md), when both axes run on one change and grouping is permitted.
- **Human checkpoint preparation or resumption:** [checkpoints.md](./references/checkpoints.md), before reaching or releasing the gate.
- **Delegation or handoffs:** [handoffs.md](./references/handoffs.md), before dispatch or resumption (links QA prompts).
- **Failures or recovery:** [recovery.md](./references/recovery.md), before classifying failures or retrying.
- **Formatting unclear:** [format-detection.md](./references/format-detection.md), before choosing a command.
- **Unusual stage combinations:** [composition-examples.md](./references/composition-examples.md) (walkthroughs only).

## 3. Completion

Each enabled gate returns results or evidence gaps, separating blockers, advisory findings, praise, and **needs-verification**. Blocking findings require demonstrated incorrect behavior, security exposure, data loss, regression, violated criteria, or architectural breakage. A failed command alone does not prove a product defect: distinguish baseline failures, missing prerequisites, and change-induced failures.

Reuse evidence only while source, dependencies, and environment remain applicable; after any writes, refresh affected enabled checks over the combined result or disclose uncertainty (never rerun unaffected checks or enable excluded ones).

**Knowledge drift check:** before closing, skip with zero overhead when no files changed, the run is read-only/review-only, the check is excluded, or `.grimoire/adr/INDEX.md` and relevant living specs in `.grimoire/spec/` do not exist or match. When changed paths touch an Active ADR's `Applies to` scope or a capability spec contract—or a landed cross-module decision/glossary term needs recording—invoke `grimoire-record` (passing through the user's recording authorization and scope) or update the living spec only when write and recording permissions authorize it; otherwise report 1–3 concise candidates without modifying `.grimoire/` knowledge files (omit non-blocking candidates when reporting is disabled).

End when authorized work finishes or a stop reason holds. When reporting is enabled, briefly state path/planning choice, plan path/context if any, completed/omitted stages, evidence, findings, and remaining work/risks:
- **clean:** enabled work done, selected gates pass without blockers, and all required evidence is available (never acceptance of disabled checks).
- **blocked:** unmet prerequisite; **issues remaining:** unresolved findings; **unverified:** work done, but no quality gates establish a clean result; **waiting for user:** paused.

Never claim overall acceptance without required evidence. If reporting is disabled, omit routine summaries, not necessary questions, checkpoints, or blockers.
