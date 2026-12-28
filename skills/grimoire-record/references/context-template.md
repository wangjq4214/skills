# Context glossary and constraint format

Keep `CONTEXT.md` to project-specific terminology and non-obvious domain or external constraints that cannot be derived from reading code.

Initial scaffold for a new `CONTEXT.md`:

```markdown
# Project Context

## Concepts
```

Minimal glossary entry:

```markdown
### LineItem
- **Definition:** One product SKU and quantity within an Order.
```

With synonyms and non-obvious constraints:

```markdown
### Order
- **Definition:** A confirmed customer purchase request containing line items.
- **Synonyms:** Purchase
- **Constraints:** Cannot reopen after settlement; refunds create a separate CreditNote.
```

Do not record code-derivable module structure or dependency graphs (`depends on`, `implements`, `extends`, `communicates with`); source code and `grimoire-map` own structural relationships.

When splitting domains, keep inline entries under `## Concepts` and index moved entries without duplicating them:

```markdown
## Domain Index

| Domain | File | Entry Count |
| --- | --- | --- |
| Billing | [CONTEXT-billing.md](./CONTEXT-billing.md) | 23 |
```

Separate entries only when independently useful; do not fragment a complete definition merely to shorten it.