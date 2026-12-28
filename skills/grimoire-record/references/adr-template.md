# ADR format and lifecycle

Use body metadata, not YAML frontmatter:

```markdown
# Decision title

**Status:** Active
**Date:** YYYY-MM-DD
**Applies to:** `path/or/module/`
**Enforced by:** `path/to/test-or-lint` (or `review guardrail`)
**Revisit when:** Concrete condition that invalidates this choice.

## Context

Situation, material constraints, and meaningful rejected alternatives.

## Decision

What was chosen and why.

## Consequences

- What this enables.
- What it constrains or requires.
```

| Status | Meaning |
| --- | --- |
| Active | Currently governs the `Applies to` scope |
| Superseded | Replaced by another decision |
| Deprecated | No longer applicable |

Do not track implementation progress (`Proposed`, `Implementing`, `Testing`, `Completed`) in ADR status.

Supersession links belong in both records:
- Old: `**Superseded by:** [NNNN-title](./NNNN-title.md)`
- New: `**Supersedes:** [NNNN-title](./NNNN-title.md)`

## Active ADR index (`.grimoire/adr/INDEX.md`)

List only `Active` ADRs, one row per record; remove `Superseded` and `Deprecated` entries from the index while preserving their files:

```markdown
# Active ADRs

| ID | Applies to | Rule |
| --- | --- | --- |
| [0001](./0001-tenant-storage-isolation.md) | `src/storage/`, `infra/` | Isolate tenant data per store; never share customer buckets or tables. |
```

Prefer encoding enforceable constraints in tests, types, or linters (`Enforced by`) rather than relying on prose alone. Do not invent alternatives when a binding constraint leaves only one viable option.