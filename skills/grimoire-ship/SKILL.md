---
name: grimoire-ship
description: Use when explicitly invoked to prepare existing working-tree or branch changes for commit, PR, or merge with diff-scoped cleanup, test verification, joint QA, knowledge drift check, and an evidence-backed summary. Not for implementing new work from scratch (use grimoire-loop) or read-only review alone (use grimoire-review).
disable-model-invocation: true
---

Coordinate pre-merge and pre-PR readiness for existing changes through `grimoire-simplify`, `grimoire-test`, `grimoire-review`, `grimoire-check`, authorized `grimoire-implement` (for blocker fixes), authorized `grimoire-record`, and optional `commit`. Own change-set scoping, diff-only cleanup discipline, evidence freshness, and ship-readiness status while specialists own their methods; never nest `grimoire-loop` or introduce a parallel evidence ledger.

## Execution contract

Hard boundaries:
- **Diff-scoped changes only:** Limit cleanup and fixes strictly to the target change set (working tree including relevant untracked files, or requested commit range). Forbid opportunistic refactoring of unrelated code, behavior-changing rewrites during cleanup, and sweeping unrelated untracked files into scope. Preserve unrelated user edits.
- **Specialist loading & exclusions:** Resolve and load each selected specialist by exact name before executing its stage; disclose unavailable skills and never claim an unavailable skill ran. Pass read-only, write, persistence, and exclusion limits through, and never restore disabled stages via specialist defaults.
- **Evidence-backed handoff only:** Refresh affected enabled tests and QA after any cleanup or repair write before declaring ready. Never fabricate PR summaries, claim unrun checks passed, or hide skipped/unavailable checks and baseline failures.
- **No unauthorized Git, remote, or knowledge side effects:** Never auto-stage, repartition the index, auto-commit, amend, rebase, force-push, open/merge PRs, push to remotes, initialize `.grimoire/`, or edit `.grimoire/` knowledge files without explicit authorization.

## Workflow

1. **Inventory change set:** Inspect `git status` and the complete target diff (staged, unstaged, and relevant untracked files, or requested base range such as `base...HEAD`) plus original task intent, spec, or ticket when provided. Stop if the change set is empty or a merge/conflict is in progress.
2. **Diff-scoped cleanup (`grimoire-simplify`):** When writes and cleanup are enabled, simplify only within touched files/hunks—trimming redundant logic, dead defensive branches, context-swallowing catches, and comments that merely restate *what* (retaining non-obvious *why* and invariants) without changing behavior or public contracts. Skip on read-only runs.
3. **Test coverage & verification (`grimoire-test`):** When enabled, check changed paths and affected callers for missing behavior or regression coverage (authoring only when writes are authorized) and run affected checks; distinguish change-induced failures from baseline failures and unavailable tooling.
4. **Joint QA (`grimoire-review`, `grimoire-check`):** Inspect the final diff (including deletions and untracked files) against original intent—defaulting to one inline pass sharing source evidence while keeping code-risk (`review`) and intent/scope (`check`, flagging `extra` edits) findings distinct. If authorized blocker fixes are applied via `grimoire-implement`, refresh affected enabled tests and QA over the updated diff.
5. **Knowledge drift check (`grimoire-record`):** Skip with zero overhead when no files changed, the run is read-only, or `.grimoire/adr/INDEX.md` and `.grimoire/spec/` do not exist or match. When touched paths intersect an Active ADR or living spec, invoke `grimoire-record` only with explicit recording authorization; otherwise report 1–3 concise candidates without modifying `.grimoire/`.
6. **Package summary (optional `commit`):** Produce a concise PR/change summary grounded in the actual diff and executed checks (what changed and why, exact commands and results, known risks/unverified gaps, and rollback note when relevant). Invoke `commit` only if the user explicitly asks to commit staged changes.

## Completion

Briefly report target change set, cleanup/fix edits, executed checks and results, QA findings, knowledge drift candidates, and PR/handoff summary. End with one status:
- **ready to ship:** diff-scoped cleanup/checks and enabled QA pass on the final change set without blockers.
- **needs fixes:** unresolved defects, scope/intent gaps, or failing change-induced checks remain.
- **unverified:** review or cleanup completed, but required tests or QA evidence are disabled or unavailable.
- **blocked / waiting for user:** empty diff, conflict/merge in progress, missing authority, or paused before an explicit commit/action.
