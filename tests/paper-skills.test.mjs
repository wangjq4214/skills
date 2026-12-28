import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = relPath => readFileSync(resolve(root, relPath), 'utf8').replace(/\r\n/g, '\n');

const PAPER_SKILLS = ['paper-research', 'paper-write', 'paper-figure', 'paper-review'];
const SCRIPT_PATH = resolve(root, 'skills/paper-write/scripts/paper_check.py');

function markdownFiles(dir) {
  return readdirSync(resolve(root, dir), { withFileTypes: true }).flatMap(entry => {
    const rel = `${dir}/${entry.name}`;
    return entry.isDirectory() ? markdownFiles(rel) : rel.endsWith('.md') ? [rel] : [];
  });
}

function findPython3() {
  for (const cmd of ['python3', 'python']) {
    const res = spawnSync(cmd, ['--version'], { encoding: 'utf8' });
    const out = `${res.stdout ?? ''}${res.stderr ?? ''}`;
    if (res.status === 0 && /Python 3\./.test(out)) {
      return cmd;
    }
  }
  return null;
}

function runChecker(pyCmd, args) {
  return spawnSync(pyCmd, ['-B', SCRIPT_PATH, ...args], { encoding: 'utf8' });
}

test('static: paper skills have valid metadata, auto-invocation, and registry/doc entries', () => {
  const registry = JSON.parse(read('skills.sh.json'));
  const marketplace = JSON.parse(read('.claude-plugin/marketplace.json'));
  const registryPaper = registry.groupings.find(g => g.title === 'Paper')?.skills ?? [];
  const marketplacePaper = (marketplace.plugins.find(p => p.name === 'paper')?.skills ?? [])
    .map(p => p.replace(/^\.\/skills\//, ''));
  const readmeEn = read('README.md');
  const readmeZh = read('README_zh.md');

  assert.deepEqual([...registryPaper].sort(), [...PAPER_SKILLS].sort());
  assert.deepEqual([...marketplacePaper].sort(), [...PAPER_SKILLS].sort());

  for (const name of PAPER_SKILLS) {
    const skillPath = `skills/${name}/SKILL.md`;
    const text = read(skillPath);
    const fm = text.match(/^---\n([\s\S]*?)\n---/);
    assert.ok(fm, `${name}: missing YAML frontmatter`);
    assert.match(fm[1], new RegExp(`^name: ${name}$`, 'm'));
    assert.doesNotMatch(fm[1], /^disable-model-invocation:/m, `${name}: expected auto-invocation`);
    const desc = fm[1].match(/^description: (.+)$/m)?.[1];
    assert.ok(desc && desc.length <= 1024, `${name}: invalid description length`);
    assert.ok(readmeEn.includes(`./${skillPath}`), `README.md missing ${name}`);
    assert.ok(readmeZh.includes(`./${skillPath}`), `README_zh.md missing ${name}`);
  }
});

test('static: paper skills are standalone-portable without cross-skill relative links', () => {
  for (const name of PAPER_SKILLS) {
    const skillRoot = resolve(root, `skills/${name}`);
    for (const mdPath of markdownFiles(`skills/${name}`)) {
      const text = read(mdPath);
      assert.doesNotMatch(text, /\.\.\/paper-/, `${mdPath} has cross-skill ../paper- link`);
      for (const [, target] of text.matchAll(/\[[^\]]*\]\(([^\s)]+)\)/g)) {
        if (/^(?:[a-z]+:|#)/i.test(target)) continue;
        const resolved = resolve(root, dirname(mdPath), decodeURIComponent(target.split('#')[0]));
        const relToSkill = relative(skillRoot, resolved);
        assert.ok(
          !relToSkill.startsWith('..') && existsSync(resolved),
          `${mdPath} -> ${target} must resolve inside skills/${name}`
        );
      }
    }
  }
});

test('static: bundled paper assets and scripts contain no private repository leftovers', () => {
  const files = [
    'skills/paper-figure/assets/osdi.mplstyle',
    'skills/paper-figure/assets/tikz-paper.tex',
    'skills/paper-write/scripts/paper_check.py',
  ];
  for (const file of files) {
    const text = read(file);
    assert.doesNotMatch(text, /reparto/i, `${file} leaked private repo name`);
    assert.doesNotMatch(text, /uv sync/, `${file} leaked repo-specific uv sync command`);
    assert.doesNotMatch(text, /\.\.\/\.\.\/\.\.\/styles\//, `${file} leaked relative styles path`);
  }
});

test('static: paper guardrails cover record authorization, verification fallbacks, and scope boundaries', () => {
  const record = read('skills/paper-research/references/paper-record.md');
  assert.match(record, /Never create a new `research-framing\.md` or `research-notes\/` directory unless/);

  const research = read('skills/paper-research/SKILL.md');
  const review = read('skills/paper-review/SKILL.md');
  assert.match(review, /read-only or review-only request suspends all file writes, including record updates/);
  const latexVerify = read('skills/paper-write/references/latex-verify.md');
  assert.match(latexVerify, /paper_check\.py log/);
  assert.match(latexVerify, /preserving braces needed to protect acronyms/);
  for (const [label, text] of [['paper-research', research], ['paper-review', review], ['latex-verify', latexVerify]]) {
    assert.match(text, /unverified/, `${label}: missing unverified fallback for unreachable sources`);
  }

  assert.doesNotMatch(read('skills/paper-figure/assets/tikz-paper.tex'), /^[^%\n]*\\usepackage[^\n]*roboto/m);

  const figure = read('skills/paper-figure/SKILL.md');
  assert.match(figure, /Copy needed template files into the paper repository/);
  assert.match(figure, /two-column systems-conference/);
  assert.match(figure, /3\.33 in/);
  assert.match(figure, /unverified/);
  assert.match(figure, /never rely on `pdftotext` alone/);

  const write = read('skills/paper-write/SKILL.md');
  assert.doesNotMatch(write, /\.typ|Typst/i);
  assert.match(write, /\*Abstract\*/);
  assert.match(write, /\*Related Work\*/);
  assert.match(write, /proceed directly when the user specifies target files or sections/);
  assert.match(read('skills/paper-write/scripts/paper_check.py'), /LaTeX papers/);
});

test('unit: paper_check.py prose handles tmp paths, exclusions, headings, macros, and chained semicolons', t => {
  const pyCmd = findPython3();
  if (!pyCmd) {
    t.fail('Python 3 executable is required for paper_check.py unit tests');
  }

  const sandbox = mkdtempSync(join(tmpdir(), 'paper-check-prose-'));
  t.after(() => rmSync(sandbox, { recursive: true, force: true }));

  const tmpSubdir = join(sandbox, 'tmp');
  const figSubdir = join(sandbox, 'fig');
  mkdirSync(tmpSubdir, { recursive: true });
  mkdirSync(figSubdir, { recursive: true });

  const explicitTmpTex = join(tmpSubdir, 'draft.tex');
  writeFileSync(
    explicitTmpTex,
    [
      '\\section{Overview of \\sys{Demo}}',
      '\\label{sec:seamless}',
      '\\paragraph{Key idea}',
      'We \\emph{utilize} a simple cache \\cite{paradigm2023}.',
      'The path is fast; it avoids copies.',
      'Step one runs; step two waits; step three finishes.',
      '\\begin{equation}',
      '  x = a \\; + \\; b % leverage inside equation',
      '\\end{equation}',
      'Inline math $x \\; + \\; y$ keeps pacing crisp.',
      '',
    ].join('\n'),
    'utf8'
  );

  // Explicit file under tmp/ must not be skipped
  const singleRes = runChecker(pyCmd, ['prose', explicitTmpTex]);
  assert.equal(singleRes.status, 0, singleRes.stderr);
  assert.match(singleRes.stdout, /draft\.tex\s+4\s+/);
  assert.match(singleRes.stdout, /\[AI-WORD\].*1 hits \(L4:utilize\)/);
  assert.match(singleRes.stdout, /\[SEMICOLON\].*1 chained-semicolon hit\(s\) \(L6\)/);
  assert.doesNotMatch(singleRes.stdout, /paradigm|seamless|leverage/);
  assert.match(singleRes.stdout, /Flagged items: 2/);

  // Directory mode must exclude nested tmp/ and fig/ while checking root .tex,
  // preserve prose between escaped \$ prices, and avoid splitting paragraphs on % comment lines
  writeFileSync(
    join(sandbox, 'main.tex'),
    [
      '\\section{Introduction}',
      'First sentence stays clean and concise.',
      'Second sentence uses a single semicolon; that stays allowed.',
      'Third sentence notes \\$5 per GPU; we utilize \\$10 per node.',
      '% inline comment that must not split the paragraph',
      'Therefore, the fourth sentence closes this single paragraph.',
      '',
      'Therefore, the next paragraph ends cleanly.',
      '',
    ].join('\n'),
    'utf8'
  );
  writeFileSync(join(figSubdir, 'diagram.tex'), 'We utilize a diagram sentence here.\n', 'utf8');

  const dirRes = runChecker(pyCmd, ['prose', sandbox]);
  assert.equal(dirRes.status, 0, dirRes.stderr);
  assert.match(dirRes.stdout, /main\.tex\s+5\s+/);
  assert.match(dirRes.stdout, /\[AI-WORD\].*1 hits \(L4:utilize\)/);
  assert.match(dirRes.stdout, /\[TAIL-MARKER\].*1 consecutive/);
  assert.doesNotMatch(dirRes.stdout, /draft\.tex|diagram\.tex/);
  assert.match(dirRes.stdout, /Flagged items: 2/);
});

test('unit: paper_check.py refs checks .tex/.tikz/.py forbid patterns, ref/label/cite/.bib integrity, bangs, and bib hygiene', t => {
  const pyCmd = findPython3();
  if (!pyCmd) {
    t.fail('Python 3 executable is required for paper_check.py unit tests');
  }

  const sandbox = mkdtempSync(join(tmpdir(), 'paper-check-refs-'));
  t.after(() => rmSync(sandbox, { recursive: true, force: true }));

  mkdirSync(join(sandbox, 'section'), { recursive: true });
  mkdirSync(join(sandbox, 'fig'), { recursive: true });

  writeFileSync(
    join(sandbox, 'section', 'eval.tex'),
    [
      'See Figure~\\ref{fig:used} and Section~\\ref{sec:missing} for details~\\cite{a2024,missing2025}.',
      '\\label{sec:dup}',
      '\\label{sec:dup}',
      '\\begin{table}\\label{tab:unused}\\end{table}',
      '\\begin{algorithm}\\label{alg:unused}\\end{algorithm}',
      'Our prototype runs in simulation here.',
      'Result placeholder: TBD.',
      '',
    ].join('\n'),
    'utf8'
  );
  writeFileSync(
    join(sandbox, 'fig', 'arch.tex'),
    [
      '\\begin{figure}',
      '\\node[fill=blue!20] at ($(a)!0.5!(b)$) {Fast!};',
      '\\draw ($(x.north)!0.25!(y.south)$) -- (z);',
      '\\label{fig:used}',
      '\\label{fig:orphan}',
      '\\end{figure}',
      '',
    ].join('\n'),
    'utf8'
  );
  writeFileSync(
    join(sandbox, 'fig', 'plot.py'),
    [
      'if mode != "baseline":',
      '    ax.set_title("Speedup over Alg. 1!")',
      '    ax.plot(xs, ys, label=f"Fast!")',
      '',
    ].join('\n'),
    'utf8'
  );
  writeFileSync(
    join(sandbox, 'refs.bib'),
    [
      '@inproceedings{a2024,',
      '  author = {Alice Smith and others},',
      '  title = {{A Whole Braced Title}},',
      '  booktitle = {Proceedings of OSDI},',
      '}',
      '@inproceedings{a2024,',
      '  author = {Bob Lee},',
      '  title = {Duplicate Key Paper},',
      '  booktitle = {SOSP},',
      '}',
      '',
    ].join('\n'),
    'utf8'
  );

  const res = runChecker(pyCmd, ['refs', sandbox, '--forbid', 'Alg\\. 1']);
  assert.equal(res.status, 0, res.stderr);
  assert.match(res.stdout, /TBD\/TODO markers: 1/);
  assert.match(res.stdout, /Simulation\/emulation mentions \(verify claims match setup, 1 hits\):/);
  assert.match(res.stdout, /Possible exclamation marks in figure sources \(3 hits\):/);
  assert.match(res.stdout, /fig[\\/]arch\.tex:L2:/);
  assert.doesNotMatch(res.stdout, /fig[\\/]arch\.tex:L3:/);
  assert.match(res.stdout, /fig[\\/]plot\.py:L2:/);
  assert.match(res.stdout, /fig[\\/]plot\.py:L3:/);
  assert.match(res.stdout, /Forbidden\/stale label hits \(1 hits\):/);
  assert.match(res.stdout, /\[Alg\\\. 1\] fig[\\/]plot\.py:L2:/);
  assert.match(res.stdout, /Duplicate labels \(1\):/);
  assert.match(res.stdout, /sec:dup:/);
  assert.match(res.stdout, /Undefined \\ref targets \(1\):/);
  assert.match(res.stdout, /sec:missing/);
  assert.match(res.stdout, /Unreferenced fig\/tab\/alg labels \(3\):/);
  assert.match(res.stdout, /tab:unused/);
  assert.match(res.stdout, /alg:unused/);
  assert.match(res.stdout, /fig[\\/]arch\.tex:L5: fig:orphan/);
  assert.match(res.stdout, /Duplicate BibTeX keys \(1\):/);
  assert.match(res.stdout, /a2024:/);
  assert.match(res.stdout, /Missing citation keys vs \.bib \(1\):/);
  assert.match(res.stdout, /missing2025/);
  assert.match(res.stdout, /Mixed booktitle styles/);
  assert.match(res.stdout, /\[BIB-BRACE\] refs\.bib:L3:/);
  assert.match(res.stdout, /\[BIB-AUTHORS\] 'and others' at lines: L2/);
});

test('unit: paper_check.py log parses Overfull hbox, wrapped warnings, summary notices, and rerun notice', t => {
  const pyCmd = findPython3();
  if (!pyCmd) {
    t.fail('Python 3 executable is required for paper_check.py unit tests');
  }

  const sandbox = mkdtempSync(join(tmpdir(), 'paper-check-log-'));
  t.after(() => rmSync(sandbox, { recursive: true, force: true }));

  const logFile = join(sandbox, 'main.log');
  const wrappedRef = "LaTeX Warning: Reference `sec:very_long_section_label_here' on page 12 undefine";
  assert.ok(wrappedRef.length >= 78, 'Expected 79-char wrapped ref fixture line');
  const wrappedCite = "Package natbib Warning: Citation `very_long_citation_key_2025' on page 8 undef";
  assert.ok(wrappedCite.length >= 78, 'Expected 79-char wrapped cite fixture line');

  writeFileSync(
    logFile,
    [
      'Overfull \\hbox (1.20pt too wide) in paragraph at lines 10--12',
      'Overfull \\hbox (4.50pt too wide) in paragraph at lines 22--25',
      'Overfull \\hbox (12.75pt too wide) detected at line 88',
      wrappedRef,
      'd on input line 40.',
      wrappedCite,
      'ined on input line 55.',
      "Package natbib Warning: Citation `unknown2025' on page 4",
      '(natbib)                undefined on input line 71.',
      "LaTeX Warning: Label `fig:dup' multiply defined.",
      'LaTeX Warning: Label(s) may have changed. Rerun to get cross-references right.',
      '',
    ].join('\n'),
    'utf8'
  );

  const res = runChecker(pyCmd, ['log', logFile, '--overfull-pt', '2.0']);
  assert.equal(res.status, 0, res.stderr);
  assert.match(res.stdout, /Overfull \\hbox \(>= 2\.0pt\): 2/);
  const idxLarge = res.stdout.indexOf('12.75pt');
  const idxSmall = res.stdout.indexOf('4.50pt');
  assert.ok(idxLarge !== -1 && idxSmall !== -1 && idxLarge < idxSmall, 'Expected descending Overfull sort');
  assert.doesNotMatch(res.stdout, /1\.20pt/);
  assert.match(res.stdout, /Undefined references: 1[\s\S]*sec:very_long_section_label_here/);
  assert.match(res.stdout, /Undefined citations: 2[\s\S]*very_long_citation_key_2025[\s\S]*unknown2025/);
  assert.match(res.stdout, /Multiply-defined labels: 1[\s\S]*fig:dup/);
  assert.match(res.stdout, /Rerun notice:/);

  const summaryLog = join(sandbox, 'summary.log');
  writeFileSync(
    summaryLog,
    [
      'LaTeX Warning: There were undefined references.',
      'LaTeX Warning: There were undefined citations.',
      'LaTeX Warning: There were multiply-defined labels.',
      '',
    ].join('\n'),
    'utf8'
  );
  const summaryRes = runChecker(pyCmd, ['log', summaryLog]);
  assert.equal(summaryRes.status, 0, summaryRes.stderr);
  assert.match(summaryRes.stdout, /Summary notice: LaTeX reported undefined references/);
  assert.match(summaryRes.stdout, /Summary notice: LaTeX reported undefined citations/);
  assert.match(summaryRes.stdout, /Summary notice: LaTeX reported multiply-defined labels/);
});

test('unit: paper_check.py layout helpers detect orphans, two-column blanks, spanning floats, raster images, and max_body_pages', t => {
  const pyCmd = findPython3();
  if (!pyCmd) {
    t.fail('Python 3 executable is required for paper_check.py unit tests');
  }

  const pyTest = [
    'import json, sys',
    `sys.path.insert(0, ${JSON.stringify(dirname(SCRIPT_PATH))})`,
    'import paper_check as pc',
    '',
    '# 1. Orphan tail-line detection',
    'pages = ["This is a long preceding line in a two-column systems paper paragraph.\\nword.\\nFig. 1.\\n"]',
    'orphans = pc._find_orphan_lines(pages)',
    'assert len(orphans) == 1 and orphans[0][1] == "word.", orphans',
    '',
    '# 2. Two-column: full left column + empty right column flagged as right column blank',
    'r_ratio, r_note = pc._compute_page_blank_ratio(612.0, 792.0, [(54.0, 70.0, 295.0, 700.0)], two_column=True, blank_threshold=0.45)',
    'assert r_note and "right column" in r_note, (r_ratio, r_note)',
    '',
    '# 3. Spanning top float + both columns full should not be flagged',
    'f_ratio, f_note = pc._compute_page_blank_ratio(612.0, 792.0, [(54.0, 70.0, 558.0, 220.0), (54.0, 230.0, 295.0, 710.0), (317.0, 230.0, 558.0, 700.0)], two_column=True, blank_threshold=0.45)',
    'assert f_note is None, (f_ratio, f_note)',
    '',
    '# 4. Bottom raster image bbox in right column prevents false blank report',
    'i_ratio, i_note = pc._compute_page_blank_ratio(612.0, 792.0, [(54.0, 70.0, 295.0, 700.0), (317.0, 500.0, 558.0, 710.0)], two_column=True, blank_threshold=0.45)',
    'assert i_note is None, (i_ratio, i_note)',
    '',
    '# 5. _find_sparse_pages respects max_body_pages',
    'specs = [',
    '    (1, 612.0, 792.0, [(54.0, 70.0, 295.0, 700.0), (317.0, 70.0, 558.0, 700.0)]),',
    '    (2, 612.0, 792.0, [(54.0, 70.0, 295.0, 200.0)]),',
    ']',
    'assert pc._find_sparse_pages(specs, max_body_pages=1) == []',
    'assert len(pc._find_sparse_pages(specs, max_body_pages=0)) == 1',
    'print("LAYOUT_HELPERS_OK")',
  ].join('\n');

  const res = spawnSync(pyCmd, ['-B', '-c', pyTest], { encoding: 'utf8' });
  assert.equal(res.status, 0, res.stderr);
  assert.match(res.stdout, /LAYOUT_HELPERS_OK/);
});
