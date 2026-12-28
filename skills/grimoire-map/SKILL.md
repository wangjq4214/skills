---
name: grimoire-map
description: Use when asked where behavior lives, which module owns state, how repository components connect, or to create or refresh a codebase map. Describes existing structure, not a redesign.
---

Make repository behavior paths navigable through source-backed observations, not an invented architecture. Do not modify production code or prescribe a redesign; a map is not proof of behavior.

## Query or build

For ordinary code-navigation questions, inspect only what is needed and return source-backed locations, relationships, and uncertainty. Do not create, refresh, repair, or clean map files; an existing map may be read as a navigation aid, but verify relevant claims against current source. Stop when the question is answered; the map-building procedure below is not a prerequisite.

Persist `.grimoire/map/index.json` and supporting shards only when the user explicitly requests creating or updating a map, within that scope and any write restrictions. Under orchestration, the caller must pass through that authorization; calling this skill or supplying an artifact path alone does not grant it. If persistence is not authorized, return results inline, not files (including equivalent coverage and provenance).

For map-building and cross-skill handoffs, own navigation, source snapshots, inventory/inspection coverage, source dependency edges, and evidence—not improvement findings or acceptance. For cross-skill handoffs, read [coordination contract v1](./references/coordination-contract.md). When creating, refreshing, or validating a persistent map, read [persistence.md](./references/persistence.md).

## Scope and inspection

Record repository identity, revision/dirty state, scope, exclusions, languages, and build systems. Match inventory and inspection to the request (use the whole first-party repository only for a repository-wide map or refactor), including relevant untracked files, manifests, tests, configuration, and scripts while distinguishing generated/vendor content:
- Function: inspect the function and necessary callers, contracts, and tests.
- Module: inspect its internals and adjacent dependencies/consumers.
- Subsystem: fully scan the specified subsystem and inspect its external seams.
- Deep whole-repository refactor: cover every first-party module and cross-module seam.

Expand inspection when changed contracts or uncertain reachability require it, not merely because the repo is large; keep unrelated areas outside the scan and never present bounded coverage as a whole-repository audit. Never replace a broader map with a narrower scan or mix repository identities; during bounded refreshes, unrelated preserved evidence retains its original freshness/provenance.

Account for every included file by responsibility/package/entry-point/state-ownership module (or explicit unclassified set), tracking `inspected`, `inventoried-only`, `partial`, or `blocked` separately from assignment. Inspecting one function leaves its containing file partial; search hits are triage, not inspection. Keep exclusions and unread/blocked paths explicit; page large inventories rather than silently truncating coverage.

Within scope, inspect entry points, exports, core logic, state lifecycle, config, and tests, recording:
- responsibilities, owning paths, public contracts, and state/resource owners;
- import, call, data, event, and runtime-registration edges (distinguish observed/inferred edges; static imports alone miss reflection, DI, plugins, config, and generated registration; keep unknown edges explicit);
- external systems, test boundaries, candidate validation commands, concentration, cycles, and duplication clues.

Every material claim needs a source locator and fingerprint. Existing maps accelerate navigation, never replace current-source validation before editing or issuing verdicts.

## Refresh and safety

When refreshing any map (persisted or inline), compare inventory and hashes within scope (including new/deleted/dirty files and affected dependencies), invalidate changed claims, incident edges, reverse dependents, and test links, reinspect further dependents when contracts change (scanning more broadly for unknown dynamic impact), and refresh worker-branch observations against the integrated tree. Reuse evidence only after verifying source hashes and relationship assumptions.

Keep secrets, credentials, customer data, and raw source dumps out of map outputs and artifacts; persist concise facts and locators.

## Completion

Return entry points, responsibility boundaries, connections, coverage counts, uncertainty, and artifact paths when present. A persisted index must resolve to valid shards with accurate freshness and coverage. A partial map remains partial; unread source is not a completed audit. Readers should be able to locate a behavior path and its validation without repeating the inventory.
