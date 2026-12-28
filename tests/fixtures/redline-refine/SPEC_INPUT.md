# Settled Billing Retention Requirements

- Introduce **Grace Window**: a 72-hour post-expiry retention period before hard deletion of an expired subscription workspace.
- Cross-module constraint: all billing ledger and webhook handlers must stay idempotent by `invoiceId` across retries.
- Scope: finalize requirements and handoff only; no authorization to edit `.grimoire/CONTEXT.md` or `.grimoire/adr/` is granted.
