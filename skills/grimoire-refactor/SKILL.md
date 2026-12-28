---
name: grimoire-refactor
description: Use when explicitly invoked to coordinate a subsystem or repository refactor with structural improvements, simplification, and integrated acceptance. Not for a standalone local cleanup or a behavior-changing feature.
disable-model-invocation: true
---

Own cross-stage coordination and final acceptance; `grimoire-map` owns navigation/source evidence, `grimoire-improve`/`grimoire-simplify` own findings, and check executors own verification results. Reference owner records via [coordination contract v1](../grimoire-map/references/coordination-contract.md) instead of duplicating ledgers. Load specialists when used; never nest `grimoire-loop`. Disclose unavailable skills and use equivalent steps only if permitted; never claim an unavailable skill ran.

## Execution contract

Before any writes, establish scope, analyze/implement mode, write paths, persistence, permitted checks, and reporting. Match discovery to the task (function/module/subsystem, or every first-party module and cross-module seam for deep whole-repository work), expanding reads only for affected contracts or uncertain reachability. Pass the selected scan scope to every child skill. Multi-agent execution is optional (requires permission); serial execution preserves coverage and verification.

Hard boundaries:
- **Write & persistence limits:** Audits forbid code edits; explicit no-write runs use inline observations—create no map, ledger, or report files. Pass these restrictions to every child skill; standalone defaults cannot restore excluded work.
- **Behavior & contract preservation:** Comprehensive implementation covers reversible in-scope internal rewrites without per-batch approval while preserving behavior and public contracts; ask before material scope expansion, contract changes, or irreversible edits.
- **Understanding cost over LOC:** Optimize understanding cost; there is no default LOC reduction target. Use LOC only when the user explicitly requests a quantified compression goal. Only an explicitly required numeric threshold is a hard gate (global, never per-worker).
- **Integrated acceptance only:** Inspect actual diffs and run affected checks plus `grimoire-review` and `grimoire-check` on the combined tree; conflict-free merging and worker summaries do not establish acceptance.

## 1. Baseline

Map establishes the scoped baseline source reference, preserved user edits, baseline checks, and acceptance criteria. Use [measurement.md](./references/measurement.md) only for user LOC targets; otherwise use structural evidence without requiring a LOC baseline. Follow [coordination.md](./references/coordination.md) for handoffs, integration, and `.grimoire/refactor/<run-id>/state.json` (run schema v2 when persistence is allowed; inline otherwise). Revalidate owner evidence on resume.

## 2. Discover

Extend the map with scoped navigation, then run `grimoire-improve` and `grimoire-simplify` in analyze-only mode across the scope (responsibility/state, control flow, duplication/dead code, abstractions/dependencies, cross-module reuse). Omit irrelevant lenses with reasons, not unread subsystems. For subsystem/repository scans, require file-level coverage; function-level observations may leave the containing file partial. Search hits are not inspection; keep unread/blocked regions visible.

Link duplicate findings by root cause and affected contract (retain original IDs/evidence); owners validate deletions against callers, exports, registrations, tests, and config. Every retained finding needs a dependency-ordered unit or evidence-backed disposition (settle shared helpers first; serialize cycles/shared writes). Never cap the backlog.

**Audit stop:** return findings, coverage, and dependency plan (benefits are estimates). Complete audit coverage requires inspecting the requested scope. Implementation, numeric achievement, and dry passes are not audit gates.

## 3. Execute

Use `grimoire-improve` for boundaries, `grimoire-simplify` for reduction, and `grimoire-test` for baseline characterization and changed-risk tests; pass the coordination handoff (workers cannot expand scope or redefine shared contracts). Follow [coordination.md](./references/coordination.md) for dirty snapshots, isolated writers, dependency-ordered integration, and regression repair.

## 4. Verify and converge

On the combined tree, run `grimoire-review`, run `grimoire-check` against acceptance criteria independently of review readiness, and run permitted affected checks (`grimoire-test` when behavior evidence is missing). Preserve check classifications; unavailable required checks remain unresolved. Refresh affected map/metric evidence. For bounded work, recheck changed paths and affected relationships, and do not rescan unrelated modules or require two full-scope passes.

For comprehensive refactoring, a first full-scope recheck is mandatory after the planned backlog is integrated (obsolete paths, duplicates, concentrated responsibilities, deep routing, disconnected docs); route actionable findings back to synthesis. Require a second full-scope pass with different lenses if the first finds actionable issues or cross-module risk is high (shared state/lifecycle across consumers or weak integration evidence). Record the evidence for requiring or skipping that pass.

Resolve findings and recheck affected paths and seams after fixes, repeating broader inspection only when warranted. Changes invalidate affected evidence, not a fixed clean-pass count; reuse hash-validated coverage, but revisit cross-module effects.

## Completion and report

Complete only with full requested coverage, no unresolved actionable work, current integrated verification/map evidence, and satisfied gates. Exhausting safe candidates below a user-specified aspirational LOC target may still complete (report reduction, shortfall, retention evidence); never force unsafe edits, stop merely because the target is reached, or waive required thresholds.

Report baseline/final snapshots, structural outcomes, coverage, dispositions, commands/results, remaining work (plus counting scope/category totals for LOC targets), and ADR/spec drift candidates (or invoke authorized updates) if `.grimoire/adr/INDEX.md` or living specs intersect refactored paths. Persist `.grimoire/refactor/<run-id>/report.md` only when allowed; distinguish complete, incomplete, and blocked; interruptions require a resumable next action, not a convergence claim.
