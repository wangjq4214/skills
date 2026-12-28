---
name: grimoire-simplify
description: Use when asked to simplify code, remove redundant state or branches, eliminate duplication or dead paths, or reduce valueless indirection without changing behavior. For responsibility or dependency redesign, use grimoire-improve.
---

Reduce the concepts, states, branches, indirections, and maintained code needed to explain existing behavior. Cosmetic movement is not simplification. Under orchestration, the caller's execution contract takes precedence over this skill's standalone defaults.

## Authorization and baseline

Hard boundaries:
- **Behavior & structural boundary:** Explicit simplification authorizes behavior-preserving internal rewrites and file reorganization within established boundaries; analyze-only requests output candidates without changing tests or production code. Ask before changing public contracts, expanding architectural scope, or irreversible actions; defer structural redesign to `grimoire-improve` when selected (otherwise report it and continue safe work).
- **Understanding cost over LOC:** There is no default LOC reduction target; use LOC only when the user explicitly requests a quantified compression goal. Only an explicitly required numeric threshold is a hard gate (global, never per-worker). Never count minification, comment removal, deleted useful tests, or transferred complexity as savings.
- **Verified reachability:** Search hits are not inspection. Inspect registrations/config before removing private-looking paths, expanding reads only for affected contracts or uncertain reachability.
- **Minimal overhead:** No map or other skill is required; persistence remains permission-gated; small standalone tasks need no ledger.

Revalidate supplied map evidence against source. Match inspection to scope: a function and necessary callers/contracts/tests; a module's internals and adjacent dependencies/consumers; every module and seam in a specified subsystem; or the full first-party repository for deep whole-repository work. Record source revision/dirty state, contracts, boundaries, and baseline checks; add characterization tests before risky poorly tested rewrites when authorized.

Own simplification findings, retention reasons, and analysis coverage (`grimoire-map` owns source evidence/navigation; reference it instead of keeping a competing ledger). For structured handoffs or resumable persistence, read [coordination contract v1](../grimoire-map/references/coordination-contract.md); standalone work may inline source evidence. Only for a user-specified LOC target, follow [measurement.md](../grimoire-refactor/references/measurement.md) before edits (if unavailable, keep a fixed global nonblank/noncomment production baseline—including additions/moved code, reporting non-production categories separately, and never resetting the denominator); otherwise do not require a LOC baseline.

## Select transformations

Trace entry → policy → state → effects to spot dead/duplicate paths, repeated policy, redundant state/conversions, and forwarding chains. Consult [candidate-guide.md](./references/candidate-guide.md) for retention/hidden contracts, [examples.md](./references/examples.md) when comparisons help, and [large-scale-patterns.md](./references/large-scale-patterns.md) for broad refactoring.

Subtract before adding: delete, consolidate equivalent state, or inline valueless indirection before introducing helpers or layers; rewrite a bounded private path if incremental edits preserve confusion.

Favor deep modules that hide complexity behind small coherent interfaces; keep meaningful domain boundaries even with one caller, and remove pass-through layers only when they guard no invariant or policy. Reject helpers that merely rename steps callers must still understand.

Deduplicate by root cause into dependency-ordered units (affected callers/tests, owned scope, preserved contracts, expected reduction); settle shared contracts before consumer migrations without truncating the backlog. **Analyze-only stop:** return candidates, evidence, coverage, units, and verification needs. Proposed reduction is not achieved reduction.

## Implement, verify, and rescan

Remove obsolete private paths completely (adapters, state, registrations, imports, dependencies) while preserving external compatibility. Execute dependency-ready units (isolating authorized parallel writers), preserve user work, inspect actual diffs, and run permitted baseline/changed-risk/integration checks; unavailable checks remain unresolved, not passes. Check guarantees tests miss: authorization, error precedence, ordering, cleanup, transactions, concurrency, ownership, and sensitive performance; undo or repair regressions.

Compare before/after explanations: which concepts, independent states, or caller obligations no longer need to be understood? Back this with structural evidence (duplicate implementations, nesting, cycles, call/file hops) and retain changes only when understanding cost drops across callers and implementation; LOC may stay flat or grow.

Continue only while actionable in-scope candidates reduce understanding cost. After integration, comprehensive work revisits all in-scope modules and cross-module seams; bounded work rechecks changed paths and affected relationships, not unrelated modules (reusing only hash-validated inspection). Decline stylistic swaps, speculative generalization, or contract-breaking edits with concrete retention reasons, and refresh or flag affected maps.

Completion requires full requested coverage, no unresolved actionable candidates, behavior evidence, and satisfied required gates. Safe candidates exhausted below a user-specified aspirational LOC target may still complete (disclose shortfall and retention evidence); required thresholds remain binding—never force unsafe edits or stop merely because a target is reached.

Blocked checks or interruption require an incomplete status and a next action. Return changed paths, preserved contracts, snapshot, commands/results, metrics, coverage, and remaining work (with unit ID and base/head or fingerprints under orchestration).
