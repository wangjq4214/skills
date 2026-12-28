# Directory structure

The base layout separates Git-tracked durable knowledge from local ephemeral workspaces:

```text
.grimoire/
├── .gitignore
├── CONTEXT.md
├── adr/
└── spec/
```

- `CONTEXT.md`: project glossary and non-obvious domain or external constraints, maintained by `grimoire-record`. It may index `CONTEXT-[domain].md` files; preserve existing indexes. When creating a missing file, use only the initial scaffold from [the context template](../../grimoire-record/references/context-template.md), not its examples; do not invent project concepts.
- `adr/`: durable cross-module architecture decision records (`NNNN-title-with-dashes.md`) and active index `INDEX.md`, maintained by `grimoire-record`. `adr/INDEX.md` is created and maintained on demand by `grimoire-record` when recording `Active` ADRs, not pre-created empty by `grimoire-init`.
- `spec/`: living capability or domain requirements specifications, maintained in place as behavior evolves.
- Local ephemeral workspaces (`ticket/`, `plans/`, `map/`, `refactor/`): created on demand by specialist skills and ignored by Git by default.

Create missing base directories empty; do not generate sample records, specs, or plans.

## Git allowlist

Create `.grimoire/.gitignore` from [the allowlist template](../assets/grimoire.gitignore). It allows only itself, root `CONTEXT.md` / `CONTEXT-*.md`, and `.md` files recursively under `adr/` and `spec/`. Everything else—including `ticket/`, `plans/`, `map/`, and `refactor/`—stays local by default.

If an ignore file already exists, show its proposed diff and obtain approval rather than overwriting it silently. This configuration file is the exception to add-only initialization; preserve knowledge files. Check effective rules with `git check-ignore --no-index` when Git is available; parent or nested ignore rules may change the result. Report any mismatch rather than claiming the allowlist is enforced.

Ignore rules do not affect already tracked files. Inspect `git ls-files -- .grimoire` and report tracked paths outside the allowlist; do not delete or untrack them without separate approval. Without Git verification, report the policy as written but unverified.