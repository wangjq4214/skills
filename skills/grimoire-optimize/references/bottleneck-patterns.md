# Bottleneck Patterns & Hidden-Contract Checks

> **Hypothesis generator only.** Load this reference only after profiling or measurement attributes cost to a bottleneck class. Never use it as a static scan checklist on unprofiled code.

## Common patterns

| Class | Common error patterns | Typical hypothesis | Hidden-contract checks |
| --- | --- | --- | --- |
| **Algorithms & data structures** | Hidden $O(N^2)$ in hot loops (linear scans, repeated sorting, repeated string/array concatenation), mismatched container choice. | Replace with hash/index lookup, pre-sort once, buffered builder, or asymptotic improvement. | Iteration order, sort stability, equality/hash semantics, numeric precision. |
| **Memory & allocation** | Hot-path temporary object/buffer churn, unnecessary deep copies, repeated parsing, serialization, or regex compilation. | Hoist invariants/compiled patterns, borrow or slice instead of copying, pre-size or pool buffers. | Buffer reset between uses, lifetime/ownership, aliasing, concurrency safety for pools. |
| **I/O & database** | N+1 queries or per-item round trips, unstreamed full-file/result loads, blocking I/O on hot threads. | Batch/join queries, stream or paginate results, pipeline or move blocking work off the hot path. | Transaction boundaries, partial-failure semantics, timeouts, ordering, backpressure. |
| **Concurrency & contention** | Coarse locks, holding locks across I/O, unbounded fan-out causing context-switch thrash or pool starvation. | Narrow critical sections, move I/O outside locks, shard state, bound concurrency with queues/pools. | Atomicity, memory visibility, lock ordering/deadlock freedom, cancellation propagation. |
| **Caching misuse** | Unbounded caches without eviction, thundering herd / cache stampede, low hit-rate keys adding net lookup overhead. | Bound size/TTL with eviction, coalesce in-flight fills (singleflight), drop ineffective caches. | Invalidation consistency, staleness bounds, negative-caching rules, memory cap. |
| **Startup & resource loading** | Eager top-level imports, synchronous cold-path initialization on startup, redundant assets/bundling. | Defer/lazy-load cold dependencies, tree-shake or split bundles, initialize asynchronously where safe. | Initialization side-effect ordering, first-call latency spike, error-reporting timing. |

## Before applying any pattern

1. Confirm profiling shows this class owns a material share of the target metric.
2. Verify the hidden-contract checks in actual callers, tests, and shared state before editing.
3. Isolate one hypothesis, test behavior, and re-measure under comparable conditions per [benchmark-hygiene.md](./benchmark-hygiene.md).
