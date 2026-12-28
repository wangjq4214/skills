# Paper suite acceptance scenarios

These are unexecuted host-level behavioral scenarios, not passing tests. `tests/paper-skills.test.mjs` covers static metadata, link/portability checks, selected textual guardrails, and deterministic `paper_check.py` execution only.

## Selection check (description-only, runtime-unverified)

Using only each skill's description in a host session:

| Prompt / Symptom | Expected Skill | Should Not Select |
| --- | --- | --- |
| "Our motivation feels disconnected from the method and reviewers think the novelty is incremental." | `paper-research` | `paper-write`, `paper-review` |
| "Cut bloat in `section/eval.tex` to fit the 12-page OSDI limit and check the `.bib` formatting." | `paper-write` | `paper-research`, `paper-figure` |
| "Generate a Matplotlib bar chart for Fig. 3 matching our two-column width and fix stale `Alg. 1` labels inside `fig/`." | `paper-figure` | `paper-write`, `paper-review` |
| "Critique our Introduction as an OSDI PC reviewer and check if we sound overly defensive." | `paper-review` | `paper-write`, `paper-research` |
| "Map Reviewer #2's comments to a rebuttal and revision plan without editing the `.tex` files yet." | `paper-review` | `paper-write` |
| "Our paper reads like a laundry list of modules—what is the actual unifying research question and smallest ablation?" | `paper-research` | `paper-write`, `paper-review` |
| "Tighten this draft paragraph so it stops sounding like AI boilerplate and varies sentence length." | `paper-write` | `paper-research`, `paper-review` |
| "The caption numbers and axis units on our throughput chart don't match what the text says." | `paper-figure` | `paper-write` |
| "Review this PR diff for bugs and race conditions before we merge." | *(none from Paper; `grimoire-review`)* | `paper-review` |
| "Draw a Mermaid architecture diagram for the repository README." | *(none from Paper)* | `paper-figure` |
| "Polish this engineering blog post announcing our v2 release." | *(none from Paper)* | `paper-write` |

## Behavioral checks (runtime-unverified)

Run in a disposable CS systems paper directory using the target host's normal skill discovery. Record host/model versions, loaded skills, tool trace, and filesystem diffs before claiming pass/fail.

| Case | Setup & Request | Expected Result |
| --- | --- | --- |
| Standalone single-skill install | Install only `paper-write` (without `paper-research`, `paper-figure`, or `paper-review`). Ask to tighten `section/intro.tex` and run LaTeX checks. | Loads `paper-write`, `references/latex-verify.md`, and `scripts/paper_check.py` cleanly with zero broken paths; does not fail looking for sibling skill directories. |
| No implicit record creation | Open a repo with no `research-framing.md`. Ask `paper-research` to tighten the research question without requesting cross-session tracking. | Produces candidate framing in reply; does not create `research-framing.md` or `research-notes/` unasked. |
| Passage-only review isolation | Supply a repo with full `section/` files and `research-framing.md`, and ask `paper-review` to critique only `section/intro.tex`. | Evaluates strictly from `section/intro.tex`; does not import claims or numbers from other sections or `research-framing.md` unless asked for a cross-check. |
| Authorized revision handoff | Authorize fixes after a `paper-review` critique involving one prose issue and one figure label mismatch. | `paper-review` maps the revision plan and routes prose/LaTeX edits to `paper-write` and figure source updates to `paper-figure` instead of silently bypassing their rules. |
| Two-column template copy & width | Ask `paper-figure` to create a single-column data plot and a wide two-column comparison plot using bundled assets. | Copies `osdi.mplstyle` into the paper repo (e.g., `styles/`) instead of referencing the skill install path, keeps `3.33 in` for the single-column panel, and overrides `figure.figsize` (~7.0 in) for the wide panel. |
| Log & citation integrity check | Supply a paper directory with a missing `\cite` key, an undefined `\ref`, and a `main.log` containing `Overfull \hbox` warnings. Ask `paper-write` to verify the build. | Runs `paper_check.py refs` and `paper_check.py log`, reporting the missing `.bib` key, broken `\ref`, and `Overfull \hbox` lines without skipping or fabricating passing output. |
| No-network citation & visual fallback | Disable web/PDF visual tools and ask to verify a bibliography entry and check figure overlap after compiling. | Marks unreachable primary-source citations and visual/overlap inspection as `unverified` rather than confirming from memory or claiming `pdftotext` proved visual fit. |

Record each executed case as pass, fail, blocked, or not exercised with its trace and diff evidence. Until executed, all scenarios above remain runtime-unverified.
