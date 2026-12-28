---
name: grimoire-simplify
description: Use when asked to simplify code, remove redundant state or branches, eliminate duplication or dead paths, or reduce valueless indirection without changing behavior. For responsibility or dependency redesign, use grimoire-improve.
---

Reduce the concepts, states, branches, indirections, and maintained code needed to explain existing behavior. Cosmetic movement is not simplification.

Under orchestration, the caller's execution contract takes precedence over this skill's standalone defaults.

## Authorization and baseline

Hard boundaries:
- **Behavior & structural boundary:** Explicit simplification authorizes behavior-preserving internal rewrites and file reorganization within established boundaries; analyze-only requests produce candidates without changing tests or production code. Ask before changing public contracts, expanding architectural scope, or irreversible actions. Structural redesign belongs to `grimoire-improve` when selected; otherwise report it outside this skill's boundary and continue safe work.
- **Understanding cost over LOC:** There is no default LOC reduction target; use LOC as a target only when the user explicitly requests a quantified compression goal. Only an explicitly required numeric threshold is a hard gate; under orchestration, user targets are global, never per-worker quotas. Never count minification, comment removal, deleted useful tests, or transferred complexity as savings.
- **Verified reachability:** Search hits are not inspection. Inspect relevant registrations/configuration before removing private-looking paths, expanding reads only for affected contracts or uncertain reachability.
- **Minimal overhead:** No map or other skill is required; persistence remains permission-gated; small standalone tasks need no ledger.

Revalidate supplied map evidence used for the task against source. Match inspection to scope: a function and necessary callers/contracts/tests; a module's internals and adjacent dependencies/consumers; every module and seam in a specified subsystem; or the full first-party repository for deep whole-repository work. Record source revision/dirty state, contracts, boundaries, validation commands, and baseline results. Before risky poorly tested rewrites, add characterization coverage when authorized.

Own simplification findings, recommendations, retention reasons, and analysis coverage; map owns reusable source evidence and navigation. For broad work, account for every in-scope first-party module and cross-module seam; reference the map inventory and source relationships rather than maintaining a competing ledger.

For structured handoffs or resumable persistence, read the shared [coordination contract v1](../grimoire-map/references/coordination-contract.md). Publish owner analysis and check records; refactor owns scheduling and final acceptance, not these findings. Standalone work can supply source evidence inline in the same format.

Only for a user-specified LOC target, fix the baseline inventory, counter/version, command, formatting, and filters before edits. Count nonblank/noncomment first-party production LOC; report tests/config/docs/generated/vendor separately. Include new/moved implementations and reconcile scope changes without resetting the denominator. Compute `100 * (baseline - final) / baseline` on the combined tree; zero is not applicable, and non-code targets need an agreed metric. Otherwise do not require a LOC baseline.

## Select transformations

Trace entry → policy → state → effects. Find dead/duplicate paths, repeated policy, redundant state/conversions, routing, and forwarding chains. Use [candidate-guide.md](./references/candidate-guide.md) for retention and hidden contracts. Read [examples.md](./references/examples.md) when comparison would clarify a choice; use [large-scale-patterns.md](./references/large-scale-patterns.md) for broad refactoring.

Subtract before adding: try deletion, equivalent-state consolidation, or inlining valueless indirection before introducing a helper, option, or layer. Rewrite a bounded private path when incremental edits preserve a confusing shape.

Favor deep modules: a small, coherent interface should encapsulate substantial implementation detail so callers need fewer concepts, configuration choices, or sequencing rules. Keep meaningful domain operations and necessary boundaries even with one caller/implementation. Remove pass-through layers only when they preserve no policy, invariant, or necessary boundary. Reject helpers that merely rename steps callers must still understand; fewer helpers are not inherently better.

Deduplicate by root cause. Each unit includes affected callers/tests, owned scope, dependencies, preserved contracts, and expected complexity reduction. Set shared contracts before migrations; no display limit truncates the backlog.

**Analyze-only stop:** return candidates, evidence, coverage, proposed units, and verification needs. Proposed reduction is not achieved reduction.

## Implement and verify

Replace obsolete private paths completely, including unreachable adapters, state, registrations, imports, and dependencies. Retain externally required compatibility. Execute dependency-ready units; permitted parallel writers require isolation and nonconflicting ownership. Preserve user work, inspect actual diffs, and validate the combined tree.

Run permitted baseline/changed-risk checks, consumers, and integration paths. Inspect guarantees tests may miss: authorization, error precedence, ordering, cleanup, transactions, concurrency, ownership, and sensitive performance. Repair or selectively undo regressions; unavailable checks remain unresolved, not passes.

Compare before/after explanations: which concepts, independent states, or caller obligations no longer need to be understood? Support this with relevant structural evidence: duplicate implementations, nesting, cycles, and call/file hops. Retain changes only when they reduce understanding cost across callers and implementation, not merely relocate complexity. LOC may stay flat or grow; fewer lines or files alone prove nothing.

## Rescan and finish

Continue only while actionable in-scope candidates offer a concrete reduction in understanding cost, not merely more deletions. For comprehensive work, revisit all in-scope modules and cross-module seams after integration; bounded work rechecks changed paths and affected relationships, not unrelated modules. Reuse only hash-validated inspection. Decline stylistic/equivalent-complexity swaps, speculative generalization, or contract-breaking candidates with concrete retention reasons. Update navigation and refresh affected evidence in an existing map or flag it stale.

Completion requires full requested coverage, no unresolved actionable candidates, behavior evidence, and all required gates. Safe candidates exhausted below a user-specified aspirational LOC target may still complete: disclose the shortfall and retention evidence. An explicitly required threshold remains binding. Do not stop merely at a target or force unsafe changes to reach it. Blocked checks or interruption require incomplete status and a next action.

Return changed paths, preserved contracts, snapshot, commands/results, actual metrics, coverage, and remaining work; include unit ID and base/head or fingerprints under orchestration.
