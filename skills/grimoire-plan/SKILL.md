---
name: grimoire-plan
description: Use when asked to plan how to implement a change or revise an existing implementation approach, including steps, affected code, dependencies, and verification. For required behavior and acceptance criteria, use grimoire-spec; for multi-ticket decomposition, use grimoire-slice.
---

Plan the implementation approach; do not implement production code or treat a saved plan as implementation authorization.

## Invocation and permissions

Under orchestration, the caller's execution contract takes precedence over this skill's standalone defaults.

Standalone, return the plan in conversation by default. Write plan files only when the user explicitly requests a saved plan or the caller's execution contract authorizes persistence. Otherwise, do not create directories, files, or a viewer.

## Source and destination

Accept conversation, spec, ticket, selected slice tickets plus their relationship README, or an existing plan. Preserve source paths or a concise intent/acceptance/constraints contract. User intent and acceptance criteria outrank incidental plan details.

Reuse an adequate existing plan; when persistence is authorized, revise the same file for the same goal. Keep unrelated goals separate. For a new persisted plan, use `.grimoire/plans/NNNN-title.md`, with a short kebab-case title and one more than the highest existing plan number (or `0001`), ignoring `viewer.html`.

Persistence needs only `.grimoire/plans/`: create missing parent directories when authorized. Do not require grimoire-init or change registration, knowledge files, or Git configuration. A path/type conflict or denied write is a blocker to persistence, not permission to replace existing content.

## Plan content

Read relevant repository code, integration surfaces, available domain knowledge, `.grimoire/adr/INDEX.md` (when present), and applicable ADRs. Scan the index or metadata before expanding unrelated history; missing optional knowledge files are not prerequisites.

Describe:
- Source intent, material acceptance criteria, constraints, and scope.
- State and invariants (only when the task introduces or changes non-trivial state, lifecycle transitions, or shared mutable data): data shape, single authoritative state owner, legal transitions, and invariants that steps must preserve.
- Coherent implementation steps ordered by real dependencies, each with an observable outcome or verification method. Name files/symbols when known, otherwise the discovery point.
- Material boundary changes: responsibility, location, dependencies, rationale, and meaningful alternatives. Predicted types/files are hypotheses, not acceptance criteria.
- Credible edge cases, expected behavior, and their owning step or check.
- Verification appropriate to behavior and risk. Distinguish proposed methods from authorized execution and unavailable/excluded evidence.
- When static reading cannot settle a high-uncertainty design choice, include a Spike / Compare section: compare 2–3 concrete options with explicit decision criteria, and if a disposable probe is needed, keep it isolated from production code, respect current write/execution restrictions (in read-only planning, schedule it as a gated pre-implementation check), and state its discard/cleanup boundary.

Keep detail proportional. Coupled changes may land atomically; do not force type-by-type sequencing. Use pseudocode only for non-trivial logic and diagrams only for non-obvious relationships. For a consequential boundary decision, consult [design-principles.md](./references/design-principles.md); for uncertain edge-case selection, [edge-case-guide.md](./references/edge-case-guide.md).

## Handoff

For persisted plans, adapt [markdown-template.md](./references/markdown-template.md), omit irrelevant sections, save and read back. For conversation-only plans, return the same essential content without a file. Record material revisions with the prior approach, reason, and evidence; revisions cannot erase acceptance criteria.

Complete when every material criterion has an owning step/check or an explicit unresolved limitation, and the selected deliverable is available. Return path or conversation context, assumptions, and blockers when reporting is enabled. Never claim a failed save succeeded.

Only on an explicit preview request, follow [preview.md](./references/preview.md). A preview request alone does not authorize saving a plan or creating/updating viewer files. Before any preview-related file writes, confirm explicit user authorization or permission from the caller's execution contract; if authorization is absent or persistence is disabled, resolve the conflict before writing.
