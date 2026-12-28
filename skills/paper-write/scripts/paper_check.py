#!/usr/bin/env python3
"""Deterministic lint, log, cross-reference, and layout checks for LaTeX papers.

Subcommands:
  layout <pdf>        Check orphan/widow lines, page-N+1 spillover, and blank whitespace.
  log    <log_file>   Check Overfull \\hbox, undefined refs/citations, and duplicate labels.
  prose  <tex_or_dir> Check sentence-length rhythm, AI words, chained semicolons, and templates.
  refs   <paper_dir>  Check TBD counts, \\ref/\\label, \\cite/.bib integrity, and fig/ hygiene.
"""

from __future__ import annotations

import argparse
import re
import shutil
import statistics
import subprocess
import sys
from pathlib import Path

BANNED_WORDS = [
    "utilize", "utilizes", "utilized", "utilizing",
    "leverage", "leverages", "leveraged", "leveraging",
    "facilitate", "facilitates", "facilitated", "facilitating",
    "empower", "empowers", "empowered", "empowering",
    "ameliorate", "alleviate", "mitigate", "mitigates", "mitigated", "mitigating",
    "exacerbate", "exacerbates", "exacerbated", "exacerbating",
    "elucidate", "delineate", "necessitate", "necessitates", "necessitated",
    "paradigm", "multifaceted", "overarching", "holistic", "delve", "seamless",
]
BANNED_RE = re.compile(r"\b(" + "|".join(BANNED_WORDS) + r")\b", re.IGNORECASE)
TAIL_MARKER_RE = re.compile(
    r"^(Therefore|Thus|Hence|As a result|Consequently|Moreover),", re.IGNORECASE
)
ANTITHESIS_RE = re.compile(r"\b(rather than|not\s+[^.,;]{2,40},\s*but)\b", re.IGNORECASE)
SIMULATOR_RE = re.compile(r"\b(simulat(?:or|ion|ed|ing)|emulat(?:or|ion|ed))\b", re.IGNORECASE)

NON_PROSE_ENVS = (
    "equation", "align", "gather", "multline", "eqnarray",
    "figure", "table", "tabular", "algorithm", "algorithm2e",
    "lstlisting", "minted", "verbatim", "tikzpicture",
)
NON_PROSE_ENV_PATTERN = "|".join(re.escape(e) for e in NON_PROSE_ENVS)
NON_PROSE_BLOCK_RE = re.compile(
    rf"\\begin\{{((?:{NON_PROSE_ENV_PATTERN})\*?)\}}.*?\\end\{{\1\}}", re.S
)
NON_PROSE_BEGIN_RE = re.compile(rf"\\begin\{{((?:{NON_PROSE_ENV_PATTERN})\*?)\}}")
NON_PROSE_END_RE = re.compile(rf"\\end\{{((?:{NON_PROSE_ENV_PATTERN})\*?)\}}")

REF_LIKE_CMD_RE = re.compile(
    r"\\(?:label|cite[tp]?|ref|eqref|figref|tabref|secref|cref|Cref|autoref|includegraphics|url|href)\*?(?:\[[^\]]*\])?\{[^}]*\}"
)
HEADING_CMD_RE = re.compile(
    r"\\(?:section|subsection|subsubsection|title|author)\*?(?:\[[^\]]*\])?\{(?:[^{}]|\{[^{}]*\})*\}"
)
PARAGRAPH_CMD_RE = re.compile(
    r"\\paragraph\*?(?:\[[^\]]*\])?\{((?:[^{}]|\{[^{}]*\})*)\}"
)
FORMAT_MACRO_RE = re.compile(
    r"\\(?:emph|textbf|textit|texttt|underline|textsc|textsf|textrm)\{([^}]*)\}"
)
PY_PLOT_TEXT_RE = re.compile(
    r"(?:\b(?:set_title|set_xlabel|set_ylabel|suptitle|title|xlabel|ylabel|text|annotate)\s*\([^#\n]*?|\blabel\s*=\s*[fFrRuUbB]*)(['\"])((?:\\.|(?!\1).)*)\1"
)
REF_USAGE_RE = re.compile(
    r"\\(?:ref|eqref|cref|Cref|autoref|figref|Figref|tabref|Tabref|secref|Secref|algref|Algref|fref|vref|subref)\{([^}]+)\}"
)
CITE_USAGE_RE = re.compile(
    r"\\(?:cite|citep|citet|citeauthor|citeyear|autocite|textcite|parencite)\*?(?:\[[^\]]*\]){0,2}\{([^}]*)\}"
)
BIB_ENTRY_RE = re.compile(r"^\s*@([A-Za-z]+)\s*[{(]\s*([^,\s}]+)\s*,", re.M)
SKIP_DIR_PARTS = {"tmp", ".git", "__pycache__"}
ESCAPED_DOLLAR_TOKEN = "\x00DOLLAR\x00"


def _strip_tex_comments(text: str) -> str:
    return re.sub(r"(?<!\\)%.*", "", text)


def _strip_math_preserving_escaped_dollars(text: str, flags: int = 0) -> str:
    text = re.sub(r"(?<!\\)\\\$", ESCAPED_DOLLAR_TOKEN, text)
    text = re.sub(r"\$\$.*?\$\$", " MATH ", text, flags=flags)
    text = re.sub(r"\$[^$\n]+\$", " MATH ", text)
    text = re.sub(r"\\\(.*?\\\)", " MATH ", text, flags=flags)
    return text.replace(ESCAPED_DOLLAR_TOKEN, "$")


def _strip_inline_non_prose(code: str) -> str:
    code = REF_LIKE_CMD_RE.sub(" ", code)
    code = HEADING_CMD_RE.sub(" ", code)
    code = PARAGRAPH_CMD_RE.sub(r"\1. ", code)
    code = _strip_math_preserving_escaped_dollars(code)
    code = code.replace(r"\;", " ")
    return code


def _clean_tex_for_prose(text: str) -> str:
    text = _strip_tex_comments(text)
    text = NON_PROSE_BLOCK_RE.sub(" ", text)
    text = HEADING_CMD_RE.sub(" ", text)
    text = PARAGRAPH_CMD_RE.sub(r"\1. ", text)
    text = _strip_math_preserving_escaped_dollars(text, flags=re.S)
    text = REF_LIKE_CMD_RE.sub("", text)
    for _ in range(2):
        text = FORMAT_MACRO_RE.sub(r"\1", text)
    text = text.replace(r"\;", " ")
    text = re.sub(r"\\[a-zA-Z]+\*?(?:\[[^\]]*\])?", " ", text)
    text = re.sub(r"[{}~]", " ", text)
    return text


def _split_sentences(clean_text: str) -> list[str]:
    protected = re.sub(r"\b(Fig|Tab|Sec|Eq|Alg|Ref|vs|e\.g|i\.e|et al)\.", r"\1<DOT>", clean_text)
    raw = re.split(r"(?<=[.!?])\s+", protected)
    out = []
    for s in raw:
        s = s.replace("<DOT>", ".").strip()
        words = re.findall(r"[A-Za-z0-9][A-Za-z0-9'-]*", s)
        if len(words) >= 4:
            out.append(s)
    return out


def _prose_line_mask(lines: list[str]) -> list[str]:
    """Return comment-stripped prose text per line, blanking out non-prose environments."""
    env_stack: list[str] = []
    out: list[str] = []
    for line in lines:
        code = _strip_tex_comments(line)
        code = NON_PROSE_BLOCK_RE.sub(" ", code)
        if env_stack:
            for m in NON_PROSE_BEGIN_RE.finditer(code):
                env_stack.append(m.group(1))
            for m in NON_PROSE_END_RE.finditer(code):
                if env_stack and env_stack[-1] == m.group(1):
                    env_stack.pop()
                elif m.group(1) in env_stack:
                    idx = len(env_stack) - 1 - env_stack[::-1].index(m.group(1))
                    del env_stack[idx]
            out.append("")
            continue
        begins = [m.group(1) for m in NON_PROSE_BEGIN_RE.finditer(code)]
        if begins:
            env_stack.extend(begins)
            for m in NON_PROSE_END_RE.finditer(code):
                if m.group(1) in env_stack:
                    idx = len(env_stack) - 1 - env_stack[::-1].index(m.group(1))
                    del env_stack[idx]
            out.append("")
            continue
        out.append(_strip_inline_non_prose(code))
    return out


def _find_orphan_lines(pages: list[str], max_body_pages: int = 0) -> list[tuple[int, str, str]]:
    orphans: list[tuple[int, str, str]] = []
    for pno, ptxt in enumerate(pages, 1):
        if max_body_pages and pno > max_body_pages:
            break
        lines = [l.strip() for l in ptxt.splitlines()]
        for i in range(1, len(lines)):
            cur = lines[i]
            prev = lines[i - 1]
            if not cur or not prev:
                continue
            cur_no_cite = re.sub(r"\s*\[[\d,\s–-]+\]", "", cur).strip()
            words = cur_no_cite.split()
            if cur_no_cite and 1 <= len(words) <= 2 and len(cur) <= 26 and cur[-1] in ".?!)" and len(prev) >= 35:
                if not re.match(r"^(\d+[\.\)]?|Fig\.|Figure|Table|Algorithm|\[\d+\])", cur):
                    orphans.append((pno, cur, prev[-45:]))
    return orphans


def _compute_page_blank_ratio(
    page_width: float,
    page_height: float,
    bboxes: list[tuple[float, float, float, float]],
    two_column: bool = True,
    blank_threshold: float = 0.45,
) -> tuple[float, str | None]:
    y_top_limit = page_height * 0.08
    y_bot_limit = page_height * 0.92
    body_h = y_bot_limit - y_top_limit
    if body_h <= 0:
        return (0.0, None)

    body_boxes = [
        (x0, y0, x1, y1)
        for (x0, y0, x1, y1) in bboxes
        if x1 > x0 and y1 > y0 and y1 > y_top_limit and y0 < y_bot_limit
    ]
    if not body_boxes:
        return (1.0, "completely blank")

    if not two_column:
        body_y1 = max(min(y1, y_bot_limit) for (_, _, _, y1) in body_boxes)
        blank_ratio = 1.0 - max(0.0, (body_y1 - y_top_limit) / body_h)
        if blank_ratio >= blank_threshold:
            return (blank_ratio, f"bottom ~{blank_ratio * 100:.0f}% blank")
        return (blank_ratio, None)

    left_y1 = y_top_limit
    right_y1 = y_top_limit
    for x0, _, x1, y1 in body_boxes:
        clamped_y1 = min(y1, y_bot_limit)
        if (x1 - x0) >= 0.55 * page_width:
            left_y1 = max(left_y1, clamped_y1)
            right_y1 = max(right_y1, clamped_y1)
        elif (x0 + x1) / 2.0 < page_width / 2.0:
            left_y1 = max(left_y1, clamped_y1)
        else:
            right_y1 = max(right_y1, clamped_y1)

    left_blank = 1.0 - max(0.0, (left_y1 - y_top_limit) / body_h)
    right_blank = 1.0 - max(0.0, (right_y1 - y_top_limit) / body_h)
    if left_blank >= blank_threshold and right_blank >= blank_threshold:
        both_blank = min(left_blank, right_blank)
        return (both_blank, f"bottom ~{both_blank * 100:.0f}% blank")
    if right_blank >= blank_threshold:
        return (right_blank, f"right column ~{right_blank * 100:.0f}% blank")
    if left_blank >= blank_threshold:
        return (left_blank, f"left column ~{left_blank * 100:.0f}% blank")
    return (min(left_blank, right_blank), None)


def cmd_prose(args: argparse.Namespace) -> int:
    target = Path(args.path)
    if target.is_file():
        files = [target]
    elif target.is_dir():
        files = [
            f for f in sorted(target.rglob("*.tex"))
            if not any(part in {"fig"} | SKIP_DIR_PARTS for part in f.relative_to(target).parts)
        ]
    else:
        files = []
    if not files:
        print(f"No .tex files found under {target}", file=sys.stderr)
        return 1

    print("=== Prose Rhythm & Style Check ===")
    print(f"{'File':36s} {'Sent':>4s} {'Mean':>5s} {'Std':>5s} {'<=12':>5s} {'13-25':>6s} {'>=26':>5s} {'MaxRun':>6s}")
    total_issues = 0

    for f in files:
        raw = f.read_text(encoding="utf-8", errors="replace")
        clean = _clean_tex_for_prose(raw)
        sents = _split_sentences(clean)
        if not sents:
            continue
        lens = [len(re.findall(r"[A-Za-z0-9][A-Za-z0-9'-]*", s)) for s in sents]
        mean = statistics.mean(lens)
        std = statistics.pstdev(lens) if len(lens) > 1 else 0.0
        short_pct = 100.0 * sum(1 for x in lens if x <= 12) / len(lens)
        mid_pct = 100.0 * sum(1 for x in lens if 13 <= x <= 25) / len(lens)
        long_pct = 100.0 * sum(1 for x in lens if x >= 26) / len(lens)
        max_run, cur_run = 0, 0
        for x in lens:
            if 13 <= x <= 25:
                cur_run += 1
                max_run = max(max_run, cur_run)
            else:
                cur_run = 0
        rel = str(f.relative_to(target.parent if target.is_file() else target))
        print(f"{rel:36s} {len(lens):4d} {mean:5.1f} {std:5.1f} {short_pct:4.0f}% {mid_pct:5.0f}% {long_pct:4.0f}% {max_run:6d}")

        lines = raw.splitlines()
        prose_lines = _prose_line_mask(lines)
        banned_hits = []
        semi_line_hits = []
        anti_hits = []
        bullet_hits = []
        for idx, (raw_line, prose_line) in enumerate(zip(lines, prose_lines), 1):
            raw_code = _strip_tex_comments(raw_line)
            if re.search(r"\\begin\{(itemize|enumerate)\}", raw_code):
                bullet_hits.append(idx)
            if not prose_line.strip():
                continue
            for m in BANNED_RE.finditer(prose_line):
                banned_hits.append((idx, m.group(0)))
            if prose_line.count(";") >= 2:
                semi_line_hits.append(idx)
            for m in ANTITHESIS_RE.finditer(prose_line):
                anti_hits.append((idx, m.group(0)))

        chained_sent_semis = sum(1 for s in sents if s.count(";") >= 2)

        non_comment_lines = [
            _strip_tex_comments(line)
            for line in lines
            if not line.lstrip().startswith("%")
        ]
        paras = [p.strip() for p in re.split(r"\n\s*\n", "\n".join(non_comment_lines)) if p.strip()]
        consec_tail = 0
        tail_runs = 0
        for p in paras:
            psents = _split_sentences(_clean_tex_for_prose(p))
            if psents and TAIL_MARKER_RE.match(psents[-1]):
                consec_tail += 1
                if consec_tail >= 2:
                    tail_runs += 1
            else:
                consec_tail = 0

        if banned_hits:
            total_issues += len(banned_hits)
            sample = ", ".join(f"L{ln}:{w}" for ln, w in banned_hits[:8])
            print(f"  [AI-WORD] {rel}: {len(banned_hits)} hits ({sample})")
        if semi_line_hits or chained_sent_semis:
            semi_count = max(len(semi_line_hits), chained_sent_semis)
            total_issues += semi_count
            loc_str = ", ".join(f"L{x}" for x in semi_line_hits[:8]) if semi_line_hits else f"{chained_sent_semis} sentence(s)"
            print(f"  [SEMICOLON] {rel}: {semi_count} chained-semicolon hit(s) ({loc_str})")
        if tail_runs:
            total_issues += tail_runs
            print(f"  [TAIL-MARKER] {rel}: {tail_runs} consecutive paragraph-ending Therefore/Thus/As-a-result run(s)")
        if len(anti_hits) >= 4:
            print(f"  [ANTITHESIS] {rel}: {len(anti_hits)} 'rather than / not X, but Y' occurrences")
        if max_run >= 6:
            print(f"  [FLAT-RHYTHM] {rel}: {max_run} consecutive 13-25w sentences (consider length variation)")
        if bullet_hits:
            print(f"  [BULLET-LIST] {rel}: {len(bullet_hits)} list(s) ({', '.join(f'L{x}' for x in bullet_hits[:8])}); prefer continuous prose outside Contributions")

    print(f"\nProse check complete. Flagged items: {total_issues}")
    return 0


def cmd_refs(args: argparse.Namespace) -> int:
    root = Path(args.paper_dir)
    if not root.exists():
        print(f"Path not found: {root}", file=sys.stderr)
        return 1

    print(f"=== Cross-Artifact & Bib Check: {root} ===")
    all_files = [
        f for f in sorted(root.rglob("*"))
        if f.is_file()
        and f.suffix in {".tex", ".tikz", ".py"}
        and not any(part in SKIP_DIR_PARTS for part in f.relative_to(root).parts)
    ]
    fig_tex_tikz = [
        f for f in all_files
        if f.suffix in {".tex", ".tikz"} and "fig" in f.relative_to(root).parts
    ]
    fig_py = [
        f for f in all_files
        if f.suffix == ".py" and "fig" in f.relative_to(root).parts
    ]

    tbd_count = 0
    sim_hits = []
    forbid_patterns = [re.compile(p) for p in (args.forbid or [])]
    forbid_hits = []
    defined_labels: dict[str, list[tuple[str, int]]] = {}
    ref_usages: list[tuple[str, str, int]] = []
    referenced_labels: set[str] = set()
    cite_usages: dict[str, list[tuple[str, int]]] = {}

    for f in all_files:
        rel = str(f.relative_to(root))
        lines = f.read_text(encoding="utf-8", errors="replace").splitlines()
        for idx, line in enumerate(lines, 1):
            code = _strip_tex_comments(line) if f.suffix in {".tex", ".tikz"} else line
            for pat in forbid_patterns:
                if pat.search(code):
                    forbid_hits.append((rel, idx, pat.pattern, code.strip()[:90]))
            if f.suffix != ".tex":
                continue
            tbd_count += len(re.findall(r"\\tbd\{|\bTBD\b|\bTODO\b|\bFIXME\b", code))
            if SIMULATOR_RE.search(code):
                sim_hits.append((rel, idx, code.strip()[:90]))
            for m in re.finditer(r"\\label\{([^}]+)\}", code):
                lbl = m.group(1).strip()
                if lbl:
                    defined_labels.setdefault(lbl, []).append((rel, idx))
            for m in REF_USAGE_RE.finditer(code):
                for lbl in m.group(1).split(","):
                    lbl = lbl.strip()
                    if lbl:
                        referenced_labels.add(lbl)
                        ref_usages.append((lbl, rel, idx))
            for m in CITE_USAGE_RE.finditer(code):
                for key in m.group(1).split(","):
                    key = key.strip()
                    if key:
                        cite_usages.setdefault(key, []).append((rel, idx))

    # Figure-specific checks: exclamation marks in TikZ/figure .tex/.tikz and .py plot labels
    fig_bangs = []
    for f in fig_tex_tikz:
        rel = str(f.relative_to(root))
        for idx, line in enumerate(f.read_text(encoding="utf-8", errors="replace").splitlines(), 1):
            code = _strip_tex_comments(line)
            cleaned = re.sub(r"[A-Za-z]+!\d+(?:![A-Za-z0-9]+)*|\\!", "", code)
            cleaned = re.sub(r"\([^()]*\)![^!\n]+!\([^()]*\)", "", cleaned)
            if "!" in cleaned and not re.search(r"\\resizebox|!=", cleaned):
                fig_bangs.append((rel, idx, code.strip()[:90]))
    for f in fig_py:
        rel = str(f.relative_to(root))
        for idx, line in enumerate(f.read_text(encoding="utf-8", errors="replace").splitlines(), 1):
            for m in PY_PLOT_TEXT_RE.finditer(line):
                text_val = m.group(2).replace("!=", "")
                if "!" in text_val:
                    fig_bangs.append((rel, idx, line.strip()[:90]))

    dup_labels = [(lbl, locs) for lbl, locs in defined_labels.items() if len(locs) > 1]
    undef_refs = [(rel, idx, lbl) for lbl, rel, idx in ref_usages if lbl not in defined_labels]
    unref_artifacts = [
        (locs[0][0], locs[0][1], lbl)
        for lbl, locs in defined_labels.items()
        if lbl.startswith(("fig:", "tab:", "alg:")) and lbl not in referenced_labels
    ]

    print(f"TBD/TODO markers: {tbd_count}")
    if sim_hits:
        print(f"Simulation/emulation mentions (verify claims match setup, {len(sim_hits)} hits):")
        for rel, idx, snippet in sim_hits[:10]:
            print(f"  {rel}:L{idx}: {snippet}")
    if fig_bangs:
        print(f"Possible exclamation marks in figure sources ({len(fig_bangs)} hits):")
        for rel, idx, snippet in fig_bangs[:10]:
            print(f"  {rel}:L{idx}: {snippet}")
    if forbid_hits:
        print(f"Forbidden/stale label hits ({len(forbid_hits)} hits):")
        for rel, idx, pat, snippet in forbid_hits[:15]:
            print(f"  [{pat}] {rel}:L{idx}: {snippet}")
    if dup_labels:
        print(f"Duplicate labels ({len(dup_labels)}):")
        for lbl, locs in dup_labels[:15]:
            loc_str = ", ".join(f"{r}:L{ln}" for r, ln in locs)
            print(f"  {lbl}: {loc_str}")
    if undef_refs:
        print(f"Undefined \\ref targets ({len(undef_refs)}):")
        for rel, idx, lbl in undef_refs[:15]:
            print(f"  {rel}:L{idx}: {lbl}")
    if unref_artifacts:
        print(f"Unreferenced fig/tab/alg labels ({len(unref_artifacts)}):")
        for rel, idx, lbl in unref_artifacts[:15]:
            print(f"  {rel}:L{idx}: {lbl}")

    # BibTeX hygiene & key integrity
    bib_files = [
        bf for bf in sorted(root.rglob("*.bib"))
        if not any(part in SKIP_DIR_PARTS for part in bf.relative_to(root).parts)
    ]
    bib_keys: dict[str, list[tuple[str, int]]] = {}
    for bf in bib_files:
        rel = str(bf.relative_to(root))
        text = bf.read_text(encoding="utf-8", errors="replace")
        for m in BIB_ENTRY_RE.finditer(text):
            etype = m.group(1).lower()
            if etype in {"string", "preamble", "comment"}:
                continue
            key = m.group(2).strip()
            line_no = text[:m.start()].count("\n") + 1
            bib_keys.setdefault(key, []).append((rel, line_no))

        brace_hits = []
        and_others = []
        proc_long = 0
        proc_short = 0
        for idx, line in enumerate(text.splitlines(), 1):
            if re.search(r"^\s*title\s*=\s*\{\{[^}]+\}\}\s*,?\s*$", line, re.I):
                brace_hits.append((idx, line.strip()[:90]))
            elif re.search(r"^\s*title\s*=\s*\{.*\{[A-Z][a-z]+-[A-Z][a-z]+\}", line):
                brace_hits.append((idx, line.strip()[:90]))
            if re.search(r"\band\s+others\b", line, re.I):
                and_others.append(idx)
            if re.search(r"^\s*booktitle\s*=", line, re.I):
                if re.search(r"Proceedings of|Proc\.", line, re.I):
                    proc_long += 1
                else:
                    proc_short += 1
        print(f"\nBibTeX ({rel}): long-venue={proc_long}, short-venue={proc_short}, 'and others'={len(and_others)}, inner-brace-titles={len(brace_hits)}")
        if proc_long > 0 and proc_short > 0:
            print("  [WARN] Mixed booktitle styles (both 'Proceedings of...' and short venue names).")
        for idx, snippet in brace_hits[:8]:
            print(f"  [BIB-BRACE] {rel}:L{idx}: {snippet}")
        if and_others:
            print(f"  [BIB-AUTHORS] 'and others' at lines: {', '.join(f'L{x}' for x in and_others[:10])}")

    if bib_files:
        dup_bib = [(k, locs) for k, locs in bib_keys.items() if len(locs) > 1]
        missing_cites = [(k, locs[0]) for k, locs in cite_usages.items() if k not in bib_keys]
        if dup_bib:
            print(f"Duplicate BibTeX keys ({len(dup_bib)}):")
            for k, locs in dup_bib[:15]:
                print(f"  {k}: {', '.join(f'{r}:L{ln}' for r, ln in locs)}")
        if missing_cites:
            print(f"Missing citation keys vs .bib ({len(missing_cites)}):")
            for k, (rel, idx) in missing_cites[:15]:
                print(f"  {rel}:L{idx}: {k}")

    return 0


LOG_RECORD_START_RE = re.compile(
    r"^(?:Overfull \\hbox|Underfull \\hbox|LaTeX Warning:|Package \S+ Warning:|! |l\.\d+)"
)
LOG_PKG_CONT_RE = re.compile(r"^\([A-Za-z0-9_-]+\)\s+(.*)")


def _unwrap_latex_log(text: str) -> list[str]:
    """Rejoin pdflatex 79-char wrapped lines and package-warning continuation lines."""
    merged: list[str] = []
    prev_raw_len = 0
    for line in text.replace("\r\n", "\n").splitlines():
        if not line:
            merged.append("")
            prev_raw_len = 0
            continue
        if merged and not LOG_RECORD_START_RE.match(line):
            if re.match(r"^Package \S+ Warning:", merged[-1]):
                m_pkg = LOG_PKG_CONT_RE.match(line)
                if m_pkg:
                    merged[-1] += " " + m_pkg.group(1)
                    prev_raw_len = len(line)
                    continue
            if prev_raw_len >= 78:
                merged[-1] += line
                prev_raw_len = len(line)
                continue
            if re.match(r"^(?:LaTeX|Package \S+) Warning:", merged[-1]) and line[0].isspace():
                merged[-1] += " " + line.strip()
                prev_raw_len = len(line)
                continue
        merged.append(line)
        prev_raw_len = len(line)
    return merged


def _find_sparse_pages(
    page_specs: list[tuple[int, float, float, list[tuple[float, float, float, float]]]],
    two_column: bool = True,
    blank_threshold: float = 0.45,
    max_body_pages: int = 0,
) -> list[tuple[int, str]]:
    sparse_pages: list[tuple[int, str]] = []
    for pno, width, height, bboxes in page_specs:
        if max_body_pages and pno > max_body_pages:
            break
        _, note = _compute_page_blank_ratio(
            width,
            height,
            bboxes,
            two_column=two_column,
            blank_threshold=blank_threshold,
        )
        if note:
            sparse_pages.append((pno, note))
    return sparse_pages


def cmd_log(args: argparse.Namespace) -> int:
    log_path = Path(args.log_file)
    if not log_path.exists():
        print(f"Log file not found: {log_path}", file=sys.stderr)
        return 1

    text = log_path.read_text(encoding="utf-8", errors="replace")
    print(f"=== LaTeX Log Check: {log_path} ===")

    overfull: list[tuple[float, str]] = []
    undef_refs: list[str] = []
    undef_cites: list[str] = []
    mult_labels: list[str] = []
    rerun_needed = False
    has_undef_ref_summary = False
    has_undef_cite_summary = False
    has_mult_label_summary = False

    for line in _unwrap_latex_log(text):
        m_over = re.match(r"^Overfull \\hbox \((\d+(?:\.\d+)?)pt too wide\)(.*)", line)
        if m_over:
            pt = float(m_over.group(1))
            if pt >= args.overfull_pt:
                overfull.append((pt, m_over.group(2).strip()))
            continue
        m_ref = re.search(r"LaTeX Warning: Reference `([^']+)' on page \S+ undefined", line)
        if m_ref:
            undef_refs.append(m_ref.group(1))
            continue
        m_cite = re.search(r"(?:LaTeX|Package \S+) Warning: Citation `([^']+)'[^\n]*undefined", line)
        if m_cite:
            undef_cites.append(m_cite.group(1))
            continue
        m_mult = re.search(r"LaTeX Warning: Label `([^']+)' multiply defined", line)
        if m_mult:
            mult_labels.append(m_mult.group(1))
            continue
        if re.search(r"LaTeX Warning: There were undefined references\.", line):
            has_undef_ref_summary = True
        if re.search(r"(?:LaTeX|Package \S+) Warning: There were undefined citations\.", line):
            has_undef_cite_summary = True
        if re.search(r"LaTeX Warning: There were multiply-defined labels\.", line):
            has_mult_label_summary = True
        if re.search(r"Label\(s\) may have changed|Rerun to get cross-references right", line):
            rerun_needed = True

    overfull.sort(key=lambda item: item[0], reverse=True)
    print(f"Overfull \\hbox (>= {args.overfull_pt:.1f}pt): {len(overfull)}")
    for pt, ctx in overfull[:20]:
        print(f"  {pt:6.2f}pt {ctx}")
    print(f"Undefined references: {len(undef_refs)}")
    for r in undef_refs[:15]:
        print(f"  {r}")
    if has_undef_ref_summary and not undef_refs:
        print("  Summary notice: LaTeX reported undefined references (inspect log).")
    print(f"Undefined citations: {len(undef_cites)}")
    for c in undef_cites[:15]:
        print(f"  {c}")
    if has_undef_cite_summary and not undef_cites:
        print("  Summary notice: LaTeX reported undefined citations (inspect log).")
    print(f"Multiply-defined labels: {len(mult_labels)}")
    for l in mult_labels[:15]:
        print(f"  {l}")
    if has_mult_label_summary and not mult_labels:
        print("  Summary notice: LaTeX reported multiply-defined labels (inspect log).")
    if rerun_needed:
        print("Rerun notice: LaTeX reported labels/cross-references changed; run another pass.")
    return 0


def cmd_layout(args: argparse.Namespace) -> int:
    pdf = Path(args.pdf)
    if not pdf.exists():
        print(f"PDF not found: {pdf}", file=sys.stderr)
        return 1

    print(f"=== PDF Layout Check: {pdf} ===")

    # 1. Orphan/widow and page-N+1 spillover via pdftotext -raw
    pdftotext = shutil.which("pdftotext")
    if pdftotext:
        res = subprocess.run([pdftotext, "-raw", str(pdf), "-"], capture_output=True, text=True, encoding="utf-8", errors="replace")
        pages = res.stdout.split("\x0c")
        if pages and not pages[-1].strip():
            pages = pages[:-1]
        print(f"Pages (pdftotext -raw): {len(pages)}")

        if args.max_body_pages and len(pages) > args.max_body_pages:
            p_next = pages[args.max_body_pages].splitlines()
            non_empty = [l.strip() for l in p_next if l.strip()][:8]
            print(f"\nFirst lines of page {args.max_body_pages + 1} (body budget = {args.max_body_pages}):")
            for l in non_empty:
                print(f"  | {l}")

        if args.orphans:
            orphans = _find_orphan_lines(pages, max_body_pages=args.max_body_pages)
            print(f"\nCandidate orphan tail lines (1-2 words, body): {len(orphans)}")
            for pno, cur, prev_tail in orphans[:25]:
                print(f"  p.{pno:2d}: ...{prev_tail}  ==>  [{cur}]")
    else:
        print("Note: pdftotext not found in PATH; skipping -raw orphan check.")

    # 2. Blank / sparse page & column audit via PyMuPDF (fitz)
    try:
        import pymupdf as fitz  # type: ignore
    except ImportError:
        print("Note: pymupdf not installed; skipping blank-page coverage checks (install pymupdf to enable).")
        return 0

    doc = fitz.open(str(pdf))
    page_specs: list[tuple[int, float, float, list[tuple[float, float, float, float]]]] = []
    two_col = not args.single_column
    for i, page in enumerate(doc, 1):
        if args.max_body_pages and i > args.max_body_pages:
            break
        bboxes: list[tuple[float, float, float, float]] = []
        for b in page.get_text("blocks"):
            bboxes.append((b[0], b[1], b[2], b[3]))
        for d in page.get_drawings():
            r = d.get("rect")
            if r:
                bboxes.append((r.x0, r.y0, r.x1, r.y1))
        if hasattr(page, "get_image_info"):
            for info in page.get_image_info():
                bbox = info.get("bbox")
                if bbox and len(bbox) >= 4:
                    bboxes.append((bbox[0], bbox[1], bbox[2], bbox[3]))
        page_specs.append((i, page.rect.width, page.rect.height, bboxes))

    sparse_pages = _find_sparse_pages(
        page_specs,
        two_column=two_col,
        blank_threshold=args.blank_threshold,
        max_body_pages=args.max_body_pages,
    )

    mode_label = "two-column" if two_col else "single-column"
    print(f"\nSparse/blank pages ({mode_label}, >= {args.blank_threshold*100:.0f}% blank): {len(sparse_pages)}")
    for pno, note in sparse_pages[:25]:
        print(f"  p.{pno:3d}: {note}")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Deterministic lint, log, ref, & layout checker for LaTeX papers.")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_layout = sub.add_parser("layout", help="Check PDF orphans, page budget, and blank pages/columns.")
    p_layout.add_argument("pdf", help="Path to compiled PDF.")
    p_layout.add_argument("--max-body-pages", type=int, default=0, help="Body page limit (excluding references).")
    p_layout.add_argument("--orphans", action="store_true", default=True, help="Check 1-2 word orphan lines.")
    p_layout.add_argument("--no-orphans", action="store_false", dest="orphans")
    p_layout.add_argument("--blank-threshold", type=float, default=0.45, help="Flag pages/columns with >= this bottom blank ratio (default 0.45).")
    p_layout.add_argument("--single-column", action="store_true", default=False, help="Disable two-column left/right column blank detection.")
    p_layout.set_defaults(func=cmd_layout)

    p_log = sub.add_parser("log", help="Check LaTeX .log for Overfull \\hbox, undefined refs/cites, and duplicate labels.")
    p_log.add_argument("log_file", help="Path to main .log file.")
    p_log.add_argument("--overfull-pt", type=float, default=2.0, help="Minimum Overfull \\hbox width in pt to report (default 2.0).")
    p_log.set_defaults(func=cmd_log)

    p_prose = sub.add_parser("prose", help="Check sentence-length rhythm and AI/style patterns in .tex files.")
    p_prose.add_argument("path", help="Path to a .tex file or paper section directory.")
    p_prose.set_defaults(func=cmd_prose)

    p_refs = sub.add_parser("refs", help="Check TBD counts, \\ref/\\label, \\cite/.bib integrity, and fig/ hygiene.")
    p_refs.add_argument("paper_dir", help="Root directory of a LaTeX paper.")
    p_refs.add_argument("--forbid", action="append", default=[], help="Regex to flag across .tex, .tikz, and .py files (repeatable).")
    p_refs.set_defaults(func=cmd_refs)

    args = parser.parse_args()
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
