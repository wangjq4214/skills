# Markdown Plan Template

Use for persisted plans at `.grimoire/plans/NNNN-title.md`. Conversation-only planning does not require this file template.

Adapt or omit sections that do not apply. Do not emit empty headings or placeholder text.

````markdown
# PLAN_TITLE

- **Input:** INPUT_SOURCE
- **Date:** YYYY-MM-DD
- **Status:** Proposed

## Summary

State the intended outcome, scope, and central implementation approach.

## Source intent and acceptance

Link source artifacts or summarize the conversation contract. State scope, constraints, and material acceptance criteria, with each criterion mapped to an implementation step or verification check.

## State & invariants

Include only when the task introduces or changes non-trivial state, lifecycle transitions, or shared mutable data.

- **Data shape & single owner:** Core representation and authoritative owner.
- **Legal transitions & invariants:** Allowed state changes and invariants steps must preserve.

## Design impact

### Boundary or symbol name

- **Action:** Create | Modify | Move | Remove
- **Location:** `path/to/file`
- **Responsibility:** Behavior or invariant affected.
- **Relationships:** Important dependencies or collaborators.
- **Rationale:** Why this boundary is appropriate and which meaningful alternatives were rejected.

### Design decisions

- Decision and rationale.
- Material uncertainty or assumption that implementation must verify.

## Spike / Compare

Include only for high-uncertainty choices that static reading cannot settle.

- **Options & decision criterion:** 2–3 concrete alternatives and what settles the choice.
- **Disposable check & boundary:** Isolated probe (scheduled as a gated pre-implementation check during read-only planning) and cleanup boundary.

## Relationship diagram

Include only when it clarifies multiple components or a non-obvious dependency change.

```mermaid
classDiagram
    ExistingType --> NewType : uses
```

## Implementation steps

### 1. ACTION_VERB + target

- **Files or discovery point:** `path/to/file`, `symbolName`
- **Change:** Concrete coherent change.
- **Outcome:** Observable result.
- **Verification:** Check that proves this step works.

Add pseudocode in a fenced language block only when non-trivial logic benefits from it.

## Edge cases

| Condition | Expected behavior | Owning step or verification |
| --- | --- | --- |
| Concrete input, state, or timing | Required system behavior | Step N / named check |

## Verification strategy

| Behavior or risk | Method | Evidence |
| --- | --- | --- |
| Material behavior | Unit, integration, end-to-end, static, manual, or performance check | Expected assertion or observable result |

## Affected files

| File | Action | Purpose |
| --- | --- | --- |
| `path/to/file` | Create / Modify / Move / Remove | Why it changes |

## Risks and open questions

- **Risk:** Mitigation or verification.
- **Open question:** Discovery point or authority needed to resolve it.

## Revision log

Include only when materially revising the approach; preserve prior entries.

| Revision | Changed approach | Reason and evidence |
| --- | --- | --- |
| 1 | Previous approach → current approach | Repository finding or verification result |
````

## Formatting rules

- Use standard Markdown tables, lists, headings, and fenced code blocks.
- Use fenced `mermaid` blocks for diagrams; follow [diagram-guide.md](./diagram-guide.md).
- Link repository paths with inline code unless a navigable Markdown link is more useful.
- Keep implementation steps dependency-ordered and independently verifiable where possible.
