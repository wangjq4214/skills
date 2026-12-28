---
name: grimoire-improve
description: Use when asked to assess architecture or improve responsibility boundaries, dependency direction, or tangled state ownership in a module or across modules while preserving behavior. For redundant code within existing boundaries, use grimoire-simplify.
---

Improve ownership, dependency direction, and how directly a reader can explain behavior—not merely file size.

Under orchestration, the caller's execution contract takes precedence over this skill's standalone defaults.

## Scope and discovery

Hard boundaries:
- **Audit default & contract preservation:** Default to audit mode; implement only when authorized (comprehensive implementation covers in-scope internal restructuring without per-finding approval). Preserve observable behavior and public contracts; ask before material scope expansion, contract changes, or irreversible actions.
- **Hotspots prioritize, never prove:** When no scope is specified, start discovery with recent Git change hotspots; otherwise keep history analysis within the requested scope. Combine user-reported pain points with scoped Git history (repeated edits, fixes, and modules changed together over a stated revision/time window; inspect representative diffs), discounting generated, formatting-only, and bulk-migration churn; use hotspots to order investigation, not as proof of defects or a substitute for requested coverage. If history is absent or shallow, state the limitation and prioritize user pain and source-level coupling.
- **Minimal overhead & single source:** For structured handoffs or resumable persistence, reference `grimoire-map` inventory/relationships via [coordination contract v1](../grimoire-map/references/coordination-contract.md) instead of copying them into a ledger. Small tasks need no ledger; persistence remains permission-gated.

Read hotspot code, callers, configuration, state ownership, and tests, then expand through affected dependencies and remaining scope. For broad work, account for every in-scope first-party module. Record scope, source revision/dirty state, contracts, and baseline checks when implementing; verify optional map data against source. Search hits are not inspection; expose unread, excluded, and blocked regions. Only for a user-specified LOC target, follow [measurement.md](../grimoire-refactor/references/measurement.md) before edits; if unavailable, keep a fixed counter/scope including additions and moved code.

Publish owner analysis and check records (`grimoire-refactor` references them rather than taking ownership); standalone work may inline source evidence. Use [dimensions.md](./references/dimensions.md) to examine within- and cross-module relationships, capturing root cause, affected contract, impact, confidence, cost, and consumers with source evidence. Names, size, or implementation counts alone are not findings.

## Design and execution

Deduplicate root causes; prioritize impact, confidence, change frequency, blast-radius reduction, and effort. Every retained finding needs a coherent unit or evidence-backed disposition. Units include callers, tests, prerequisites, owned paths, and preserved contracts. Set shared-helper semantics before consumer migrations.

Split by cohesive responsibility, invariant, lifecycle, or change driver. Reject mechanical file splitting, universal context objects, cycles, and forwarding layers that merely relocate complexity. Show a short before/after behavior path and ownership change.

In audit mode, return recommendations and coverage without implementation; proposed benefits remain estimates. In implementation mode, execute dependency-ready units. Parallel writers require permission and isolation; shared writes must be serialized. Inspect actual diffs and verify the combined tree, not just branches. Remove obsolete private paths, registrations, imports, and dependencies; update affected navigation.

## Verification and completion

Run permitted affected checks and inspect contracts, lifecycle, errors, dependencies, and consumers. Distinguish baseline/new failures and unavailable checks. Confirm responsibility concentration and understanding cost improved, not just file sizes.

For comprehensive implementation, rescan all modules and cross-module seams until no actionable structural work remains. Record retained/out-of-scope/blocked reasons. Refresh an existing map or flag affected data stale. Interruptions retain a next action and incomplete status.

Report source snapshot, coverage, findings/dispositions, actual changes, checks/results, and remaining work in concise text or Markdown. Audit completion is separate from implementation acceptance; unread requested scope remains partial. Report user-specified LOC baseline/final/category totals and separate aspirational shortfalls from unmet required gates.

Persist a report only when requested or supplied by the execution contract. For explicitly requested HTML, read [report-template.md](./references/report-template.md); read [mermaid-conventions.md](./references/mermaid-conventions.md) only when a diagram clarifies the finding.
