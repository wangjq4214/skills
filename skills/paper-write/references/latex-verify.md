# LaTeX Compilation, Layout, and Bibliography Verification

Read this reference when editing LaTeX/BibTeX source files or checking page/column budgets.

## Build and diff checks

1. Finish all file edits before launching compilation (never edit and compile in the same parallel tool batch).
2. Compile with bibliography (copy/keep `.bbl` in the output directory and run two passes) so real citation widths apply. If the main `.pdf`/`.log` is locked by a viewer or read-only (common on Windows), compile into a temporary directory with `pdflatex -interaction=nonstopmode -output-directory=<tmp>` after copying `.bbl` there. Force a rebuild (`latexmk -g`) when `\input` files or standalone PDF figures change.
3. Check the diff for authorized scope, consistent terminology, intact citations/placeholders, and abstract/introduction/conclusion consistency (flag drift in out-of-scope files rather than editing them without permission).
4. Run [../scripts/paper_check.py](../scripts/paper_check.py) (`prose`, `refs`, and `log` use stdlib Python; `layout` uses `pdftotext` and optional `pymupdf`):
   - `python <skill-dir>/scripts/paper_check.py prose <tex-or-dir>`
   - `python <skill-dir>/scripts/paper_check.py refs <paper-dir> [--forbid <regex>]` (checks TBD counts, duplicate/undefined `\label`/`\ref`, `\cite` vs `.bib` keys, `fig/` exclamation marks, and `.bib` hygiene)
   - `python <skill-dir>/scripts/paper_check.py log <main.log> [--overfull-pt 2.0]` (flags `Overfull \hbox`, undefined refs/citations, multiply-defined labels, and rerun notices)
   - `python <skill-dir>/scripts/paper_check.py layout <pdf> [--max-body-pages N] [--single-column]` (defaults to two-column left/right blank-column detection)

## Layout, orphan lines, and page budgets

- Never infer column fit from word count alone.
- Inspect the rendered text of every edited section with `pdftotext -raw` (not default `pdftotext`, which merges hyphenated wraps) to catch:
  - single-word, two-word, or hyphenated orphan tail lines in body paragraphs, headings, and captions;
  - column or margin overflows.
- When checking a body page budget $N$ (excluding references), inspect the first lines of page $N{+}1$ directly rather than grepping only for section headings.
- Reclaim overflow within the same float-bounded page region rather than cutting text ahead of a page-anchoring double-column float (`figure*[t]`).
- Place a double-column `figure*[t]` ahead of its target subsection's page break when needed so it lands on the same page as its discussion.

## Bibliography and precedent audit

- When adding or editing bibliography entries, verify complete author lists (avoid `and others` truncation unless venue style requires it), published venue/pages over stale preprints, exact author-title-venue alignment (catch real titles paired with wrong authors or venues), and clean formatting (remove redundant auto-scraped brace escapes such as `{{Full Title}}` or `{In-Network}` while preserving braces needed to protect acronyms/proper nouns like `{RDMA}` or `{TACCL}`, and unify venue/proceedings abbreviations across entries).
- When citing third-party systems as precedents, verify identity and mechanism from the primary source; distinguish a related example from a direct precedent.
- If `pdflatex`/`pdftotext` is unavailable, report compilation or layout checks as `unverified`. If primary sources for references or precedents are unreachable (no network or local source), mark them `unverified` rather than confirming from memory.

Report what was actually compiled and checked; never treat an unrun check as passed.
