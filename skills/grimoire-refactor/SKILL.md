---
name: grimoire-refactor
description: Use when explicitly invoked to coordinate a subsystem or repository refactor with structural improvements, simplification, and integrated acceptance. Not for a standalone local cleanup or a behavior-changing feature.
disable-model-invocation: true
---

Own only cross-stage coordination and final acceptance. Map owns navigation and source evidence; improve/simplify own their findings and recommendations; check executors own verification results. Reference those records rather than creating parallel stores. Use `grimoire-map`, `grimoire-improve`, `grimoire-simplify`, `grimoire-test`, `grimoire-review`, and `grimoire-check` for their respective responsibilities. Load each when used. Do not nest `grimoire-loop`. If a skill is unavailable, disclose it and use equivalent steps only when permitted; never claim it ran.

## Execution contract

Before any writes, establish scope, analyze/implement mode, allowed write paths, persistence, permitted checks, and reporting. Match discovery to the task: function plus necessary callers/contracts/tests; module internals plus adjacent dependencies/consumers; full specified subsystem plus external seams; or every first-party module and cross-module seam for deep whole-repository work. Expand reads for affected contracts or uncertain reachability, not unrelated cleanup. Pass the selected scan scope to every child skill. Multi-agent execution is optional (requiring host/user permission); serial execution retains the same coverage and verification.

Hard boundaries:
- **Write & persistence limits:** Audit requests do not authorize code changes; explicit no-write requests use in-memory observations and inline reports: create no map, ledger, or report files. Pass these restrictions to every child skill; standalone defaults cannot restore excluded work.
- **Behavior & contract preservation:** Comprehensive implementation authorization covers reversible in-scope internal rewrites without per-batch approval. Preserve observable behavior and public contracts; ask only for material scope expansion, contract changes, or irreversible actions.
- **Understanding cost over LOC:** Optimize understanding cost; there is no default LOC reduction target. Use LOC as a target only when the user explicitly requests a quantified compression goal. Only an explicitly required numeric threshold is a hard gate; targets are global, never per-worker quotas.
- **Integrated acceptance only:** Inspect actual diffs and run affected checks plus `grimoire-review` and `grimoire-check` on the combined tree; conflict-free merging and worker summaries do not establish acceptance.

## 1. Establish baseline

Use map to establish the scoped baseline source reference before publishing run state; record user changes to preserve, baseline check references, and acceptance criteria.

Use [measurement.md](./references/measurement.md) when evaluating a user-specified LOC target; otherwise use relevant structural evidence without requiring a LOC baseline. Separate user targets' aspirational/required status from behavior and structural gates.

Read the shared [coordination contract v1](../grimoire-map/references/coordination-contract.md) for owner records and references, and [coordination.md](./references/coordination.md) for handoffs and integration. When persistence is allowed, create `.grimoire/refactor/<run-id>/state.json` using run schema v2. Revalidate referenced owner evidence on resume; without persistence, use the same contract with inline artifacts.

## 2. Discover and synthesize

Extend the baseline map with scoped navigation, then use `grimoire-improve` and `grimoire-simplify` in analyze-only mode within the same scope. Have the analysis owners examine responsibility/state, control flow, duplication/dead code, abstractions/dependencies, and cross-module reuse where relevant. Omit irrelevant lenses with reasons, not unexamined in-scope subsystems. For subsystem/repository scans, require file-level coverage; function-level observations may leave the containing file partial. Search hits are not inspection. Keep unread/blocked regions visible and retain module results without loading the entire repository into one context.

Link duplicate owner findings by root cause and affected contract; retain their original IDs and evidence. Ask the responsible owner to validate deletions against callers, exports, registrations, tests, and configuration. Every retained finding needs a dependency-ordered work unit or owner-recorded evidence-backed disposition. Compose units from owner proposals; resolve shared-helper contracts before consumer migrations. Serialize cycles and shared writes or group them atomically. Report emphasis must not cap the backlog.

**Audit stop:** return findings, coverage, and a proposed dependency plan here. Complete audit coverage requires inspecting the requested scope; unread/blocked regions mean a partial audit. Benefits are estimates. Implementation, numeric achievement, and dry passes are not audit gates.

## 3. Execute and integrate

Use `grimoire-improve` for responsibility/boundary changes, `grimoire-simplify` for reduction, and `grimoire-test` for baseline characterization before risky rewrites and changed-risk tests. Pass the coordination handoff; workers cannot expand write scope or redefine shared contracts.

Follow the coordination reference for dirty-source snapshots, isolated writers, branch preservation, and dependency-ordered integration. Refresh dependent work against the integration base, and repair or selectively undo regressions without discarding user work.

## 4. Verify and converge

Run `grimoire-review` on the integrated diff and cross-module effects; run `grimoire-check` against acceptance criteria independently of review readiness. Run permitted affected build/type/lint/integration tests, using `grimoire-test` when behavior evidence is missing. Preserve their classifications; unavailable required checks remain unresolved.

Have map refresh affected source evidence and the analysis owners refresh relevant metrics and recheck findings. For bounded work, recheck changed paths and affected relationships for obsolete code and new complexity; do not rescan unrelated modules or require two full-scope passes.

For comprehensive refactoring, a first full-scope recheck is mandatory after the planned backlog is integrated: inspect obsolete paths, duplicate helpers, concentrated responsibilities, deep routing, and disconnected documentation. Route actionable findings back to synthesis. Require a second full-scope pass with different lenses if the first finds actionable issues or cross-module risk is high, such as shared state/lifecycle changes across several consumers or weak integration evidence. Record the evidence for requiring or skipping that pass. Resolve findings and recheck affected paths and seams after fixes; repeat broader inspection when new findings or unresolved cross-module risks warrant it. Changes invalidate affected evidence, not a fixed clean-pass count. Reuse hash-validated coverage but revisit cross-module effects.

## Completion and report

Complete only with full requested coverage, no unresolved actionable work, current integrated verification/map evidence, and all required gates satisfied. Exhausting safe candidates below a user-specified aspirational LOC target may still complete: report the actual reduction, shortfall, and retention evidence. Never force unsafe changes to reach it, stop merely because it is reached, or waive an explicitly required threshold.

Report baseline/final snapshots, structural outcomes, coverage, finding dispositions, commands/results, and remaining work; include counting scope and category totals when evaluating a user-specified LOC target. If `.grimoire/adr/INDEX.md` or relevant living specs exist and refactored paths hit their scope, note ADR/spec drift candidates (or invoke authorized updates). Persist `.grimoire/refactor/<run-id>/report.md` only when allowed. Distinguish complete, incomplete, and blocked; interruptions need a resumable next action, not a convergence claim.
