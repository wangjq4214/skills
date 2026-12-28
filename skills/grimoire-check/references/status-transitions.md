# Artifact status transitions

Read before proposing or writing status changes. The main skill governs write permission and coordinator ownership. Status describes the whole artifact, not only the inspected work unit.

## Evidence and precedence

Do not infer a negative result from unavailable evidence. If evidence needed for a transition is insufficient, leave status unchanged and report needs-verification. Partial implementation counts as unmet for completion; a defensible design alternative meeting the requirements counts as satisfied.

For an ADR, evaluate explicit supersession or approved retirement before compliance checks. Preserve an existing `Superseded` or `Deprecated` status unless an explicit approved lifecycle decision changes it. Old code still present, or absent, cannot reactivate a retired decision. Set `Superseded` only with a referenced replacement ADR; set `Deprecated` only with approved retirement evidence.

For active tickets or legacy numbered specs with a status field, allow a backward implementation-status transition only when current evidence demonstrates a regression or approved scope change. Report the reason; missing runtime access, a partial audit, or unavailable tests is not a reason to downgrade status.

## Tickets and specs

Living capability specs use `**Updated:**` rather than a progress `Status` field; keep requirements current rather than toggling workflow phases. Evaluate every acceptance criterion/requirement, including necessary seams, before updating any ticket or legacy numbered spec status. No criteria, partial coverage, or unresolved required evidence means no status update.

| Verified state | Ticket | Legacy Spec |
| --- | --- | --- |
| All requirements satisfied with required evidence | `Done` | `Implemented` |
| Some satisfied, others demonstrably unmet | `In Progress` | `In Progress` |
| None satisfied, all demonstrably unmet | `Todo` | `Draft` |

A partially satisfied criterion is unmet, not a partial pass. Do not promote from a local result while other required checks or human evidence remain pending.

## ADRs

ADRs use three lifecycle statuses—`Active`, `Superseded`, and `Deprecated`—and do not track implementation progress (`Proposed`, `Implementing`, `Testing`, `Completed`).

| Status | Meaning |
| --- | --- |
| `Active` | Decision governs its `Applies to` scope; evaluate compliance across implementation, `Enforced by` checks, and configuration |
| `Superseded` | Replaced by another ADR (with bidirectional links and removed from `adr/INDEX.md`) |
| `Deprecated` | No longer applicable (with approved retirement evidence and removed from `adr/INDEX.md`) |

An empty keyword search does not prove compliance with a constraint ADR. Report violated Active ADRs as blocking findings or gaps; when an authorized change intentionally replaces an Active ADR, report a supersession candidate rather than changing ADR status without recording authorization.

Examples:
- Existing `Superseded` ADR, old implementation still present → keep `Superseded`.
- Existing `Active` ADR, runtime inaccessible and no demonstrated violation → unchanged, needs-verification.
- Authorized change intentionally replaces an `Active` ADR → report supersession candidate (or update only with recording authorization).

## Writing

Update only loaded artifacts within authorized scope. Replace only the exact current `**Status:**` field using the host's targeted editing tool; preserve all non-status content, whitespace, and formatting. Skip unchanged statuses.

Read back each change and report old/new status and evidence. Independent artifact updates need not be atomic together. If a field is missing, ambiguous, concurrently changed, or an edit fails, report the mismatch rather than rewriting the artifact or guessing. Do not scan unrelated artifacts to find more statuses to update.