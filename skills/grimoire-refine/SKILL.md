---
name: grimoire-refine
description: Use when explicitly invoked to work through requirements and choose a handoff, spec, or ticket set. Not for implementation planning or code execution.
disable-model-invocation: true
---

# Coordination

Use `grimoire-clarify` for discussion, `grimoire-record` only when immediate knowledge recording is explicitly requested, and `grimoire-spec` / `grimoire-slice` for selected artifacts. Refine owns routing and verification, not specialist methods. It does not generate implementation plans or start implementation/QA.

Resolve specialists by exact name through the host's registry or discovery mechanism. Load their full instructions and required references from the reported paths; inline execution is sufficient. Never guess an installation path or treat naming a skill as execution. If unavailable or invocation requires user action, report the blocked stage rather than substitute your own method. Load `clarify` for discussion, `record` only when explicitly authorized for immediate recording, and artifact skills only when selected.

User restrictions override the default workflow. Pass every specialist the scope, write permissions, selected endpoint, and relevant handoff. Specialists return to refine, not their own downstream workflows.

# Discussion and candidate knowledge

Check sources, permissions, `.grimoire/adr/INDEX.md` (when present), and available project knowledge. Invoking refine or selecting spec/ticket output does not authorize CONTEXT/ADR writes. An explicit user request to record knowledge authorizes that scope without another confirmation. Track recording authorization separately from artifact permissions.

Keep a compact handoff: intent, constraints, acceptance criteria, settled decisions, candidate durable glossary/ADR items, separately labeled assumptions, source paths, record results (if any), unresolved questions, permissions, and route.

Run `clarify`. By default, do **not** invoke `grimoire-record` during refine: avoid writing speculative pre-code ADRs before implementation lands. Instead, carry candidate glossary terms and cross-module decisions in the handoff for post-implementation distillation after `grimoire-loop`.

Invoke `grimoire-record` during refine only when the user explicitly asks to persist durable knowledge now (e.g., settled glossary terms or external constraints) and a `.grimoire/` knowledge store exists; if absent, report that `grimoire-init` is needed and do not initialize it without authorization. Missing initialization or recording permission does not block selected spec/ticket work, whose specialists may create only their required directories within permission.

When invoking `record`, pass the qualifying batch, sources, relevant prior reads, and the user's recording authorization, scope, and write restrictions. Delegate deduplication, `CONTEXT.md` index maintenance, and `adr/INDEX.md` / ADR consistency checks to `record`, and retain blocked or unverified items as Pending. Explicitly read-only discussion ends with the handoff and unpersisted candidates, without artifact writes.

# Choose the endpoint

Recommend the smallest useful route based on independent outcomes, shared contracts, coordination, risk, and existing artifacts:

| Need | Route |
| --- | --- |
| One bounded outcome; artifacts add no value | Settled handoff |
| A requirements contract has continuing value | Living spec |
| Multiple outcomes need execution coordination or handoff | Spec → slice when both add value |
| An adequate current contract already exists | Slice directly when useful |

Explain omitted stages. A recommendation does not authorize spec/slice: obtain selection unless the user already chose the route. Honor discussion-only and spec-only endpoints. Reuse or update living specs only after checking them against current intent.

# Artifact knowledge boundary

Pass this section's instructions, not merely a link, to spec/slice together with the handoff and verified sources:

- Consume settled requirements and established solution choices. Organize, express, decompose, and sequence them, but do not invent or revise domain facts, requirements, constraints, acceptance semantics, architecture, or unconfirmed assumptions.
- Trace meaningful assertions and choices to the handoff or sources. Formatting and execution ordering do not authorize filling semantic gaps.
- Suspend on a needed new fact or decision and return the gap to refine. Resolve it through `clarify` (and apply the immediate-recording gate only if explicitly requested) before resuming. No downstream invention followed by retrospective recording.
- These constraints override standalone decision, assumption, and downstream-routing permissions. Return results to refine at the selected endpoint.

Run selected specialists and read their outputs: specs in `.grimoire/spec/`; relationship README and tickets in `.grimoire/ticket/`. Apply their completion checks and compare claims to sources. Unsupported claims keep the stage incomplete. After new discussion, recheck the route and affected artifacts.

# Close

Completion requires the selected endpoint's verified outputs and no blocking knowledge gaps. Unrequested candidate glossary/ADR items carried forward for post-`grimoire-loop` distillation stay in the handoff as deferred candidates. When immediate recording was explicitly requested, blocked or unverified persistence alone does not prevent delivering a completed Spec or other selected output: report it as Pending with the unpersisted items, blockers, and resumption point. Only when the user or caller explicitly requires knowledge persistence do blocked or unverified qualifying record updates prevent overall completion; permission to record alone is not such a requirement.

Report route, context/ADR updates or deferred candidates, artifact paths, explicit assumptions/limitations, and the handoff. For execution-ready work, recommend user invocation of `grimoire-loop`; do not start it or invoke a separate plan stage.