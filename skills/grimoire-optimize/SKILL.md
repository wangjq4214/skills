---
name: grimoire-optimize
description: Use to improve latency, throughput, memory, CPU, I/O, startup time, or bundle size through measured baselines, profiling, and single-variable keep-or-revert iterations. Not for diagnosing an unexpected slowdown or bug (use grimoire-debug), urgent production incident patches (use grimoire-hotfix), or structural readability refactoring (use grimoire-refactor).
---

Coordinate metric-driven optimization through `grimoire-implement`, `grimoire-test`, `grimoire-review`, `grimoire-check`, on-demand `grimoire-debug`, and authorized `grimoire-record`. Own measurement discipline, keep-or-revert iteration, secondary-metric guardrails, and completion status while specialists own their methods; never nest `grimoire-loop` or `grimoire-refactor`, and never introduce a parallel evidence ledger.

## Execution contract

Hard boundaries:
- **Measure before edits:** Capture a comparable baseline (metric, workload, environment, repetitions/distribution) and profiling evidence on a real hotspot before editing code. Skip speculative micro-optimizations. If benchmarking is unavailable or the user authorizes a static pass, disclose the gap and report `unverified`.
- **Single-variable keep-or-revert:** Test one hypothesis per edit and re-measure under equivalent conditions. Revert gains within noise, disproportionate to complexity, or regressing correctness/secondary budgets. Pause (`waiting for user`) if bottlenecks require cross-module redesign (suggest `grimoire-assess` or `grimoire-refactor`) or after exhausting candidates.
- **Preserve behavior & secondary budgets:** Never trade correctness, safety, contracts, or unbounded resource growth for a headline metric without explicit user approval.
- **Specialist loading & exclusions:** Load each selected specialist by exact name before its stage; disclose unavailable skills and never claim they ran. Pass write, persistence, and exclusion limits through; never restore disabled stages via specialist defaults.
- **No unauthorized side effects:** Never auto-commit, push, deploy, touch production, initialize `.grimoire/`, or persist benchmark/knowledge files without authorization. Remove temporary scaffolding unless durable regression coverage is authorized.

## Workflow

1. **Scope target & constraints:** Confirm target metric, workload/environment, secondary-metric guardrails, contract boundaries, and analyze-only vs. implement mode. Ask only blocking questions; otherwise state bounded assumptions.
2. **Baseline & profiling:** Read [benchmark-hygiene.md](./references/benchmark-hygiene.md) before measuring. Capture a comparable baseline and profile the hot path. Load `grimoire-debug` only for unexpected regressions, unexplained spikes, or suspected performance bugs. Stop here on analyze-only requests with the baseline, hotspots, and ranked candidates.
3. **Iterate (`grimoire-implement`, `grimoire-test`):** Read [bottleneck-patterns.md](./references/bottleneck-patterns.md) only to generate hypotheses for an already-attributed bottleneck class—never as an unprofiled checklist. Implement one isolated change via `grimoire-implement`, run affected behavior tests via `grimoire-test`, and re-run the baseline benchmark. Keep only verified, worthwhile gains with intact secondary metrics; revert and log rejected hypotheses. Add regression benchmarks via `grimoire-test` only when enabled and warranted.
4. **Joint QA (`grimoire-review`, `grimoire-check`):** On the final kept diff, run one inline pass sharing evidence while keeping code-risk (concurrency, memory bounds, cache invalidation, complexity-vs-gain) and contract/scope findings distinct. Refresh affected checks and benchmarks after any repair write.
5. **Knowledge drift check (`grimoire-record`):** Skip with zero overhead when no files changed, the run is read-only, or `.grimoire/adr/INDEX.md` and `.grimoire/spec/` do not exist or match. When kept changes add non-obvious invariants or touch an Active ADR/spec, invoke `grimoire-record` only with explicit recording authorization; otherwise list 1–3 concise candidates without editing `.grimoire/`.

## Completion

Report target and constraints, baseline vs. final numbers (workload, environment, repetitions/distribution), kept/reverted hypotheses, checks, QA findings, and drift candidates. End with one status:
- **improved:** verified gain achieved under comparable conditions, enabled checks/QA pass, and secondary metrics/contracts hold.
- **no-viable-gain:** candidates evaluated and reverted as negligible or unsafe; tree remains clean.
- **unverified:** static/heuristic edits applied, or comparable benchmark/QA evidence unavailable or disabled.
- **issues remaining / blocked / waiting for user:** unresolved blockers, missing benchmark environment, or awaiting tradeoff/architecture approval.
