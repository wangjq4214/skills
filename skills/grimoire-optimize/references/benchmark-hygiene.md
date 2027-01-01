# Benchmark Hygiene & Keep-or-Revert Guide

Load this reference before designing or interpreting baseline measurements and before deciding whether to keep or revert a candidate optimization.

## Measurement anti-patterns

| Anti-pattern | Failure mode | Guardrail |
| --- | --- | --- |
| **Amdahl trap** | Optimizing code that accounts for a tiny fraction of total runtime/cost. | Profile first; estimate upper-bound impact from actual share of the target metric. |
| **Unrepresentative build/runner** | Measuring debug/unoptimized builds or unit-test runner overhead instead of runtime cost. | Match production build flags, compiler optimizations, and runtime mode. |
| **Cold-cache / missing warmup** | Mixing JIT compilation, lazy init, or OS page-cache fills into steady-state timings (or measuring hot cache for a cold-start target). | Warm up for steady-state targets; explicitly reset or isolate state for cold-start targets. |
| **Dead-code elimination (DCE)** | Compiler or runtime optimizes away work whose output is unused. | Consume or sink computed results and verify the benchmark executes the intended path. |
| **Single-run / mean-only stats** | Treating noise as speedup or hiding tail regressions (p95/p99) behind averages. | Run repeated samples; report median plus spread (IQR/min–max) or p95/p99 tails. |
| **Multi-variable edits** | Combining algorithm, cache, and concurrency changes in one patch. | Change one attributable hypothesis per iteration so failures isolate cleanly. |
| **Whack-a-mole regressions** | Winning a headline metric via unbounded memory, worse tail latency, or unreadable code. | Check secondary budgets and added complexity on every kept iteration. |

## Comparable before/after checklist

Keep these constant across baseline and candidate runs:

1. **Build & flags:** same build profile, optimization flags, runtime version, and GC/allocator settings.
2. **Workload & seed:** same representative input size, distribution, concurrency level, and deterministic seed where controllable.
3. **Environment:** comparable hardware, background load, thermal/CPU throttling state, and network/storage locality.
4. **Warmup & repetitions:** fixed warmup phase (unless measuring cold start) and enough repeated samples to observe the noise floor.
5. **Reported stats:** exact command, metric unit, sample count, central tendency (median), and spread or tail percentiles (p95/p99).

## Keep-or-revert gate

Keep a candidate only when all four hold:

- **Clears noise:** observed improvement exceeds baseline variance under comparable conditions.
- **Worth the complexity:** speedup/savings justify the maintenance and readability cost.
- **Contracts intact:** affected correctness tests pass and public/edge-case behavior is unchanged.
- **Secondary budgets hold:** tail latency, memory growth, throughput, CPU, and I/O remain within guardrails.

If any condition fails, revert the candidate cleanly and record why it was rejected before testing the next hypothesis.
