import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const names = ['refine', 'clarify', 'record', 'spec', 'slice'];
const read = path => readFileSync(join(root, path), 'utf8');
const skill = name => read(`skills/grimoire-${name}/SKILL.md`);
const files = directory => readdirSync(join(root, directory), { withFileTypes: true })
  .flatMap(entry => entry.isDirectory() ? files(`${directory}/${entry.name}`) : [`${directory}/${entry.name}`]);

// Static authoring checks, not proof of agent behavior in a live workflow.
test('refinement skill identities and invocation modes remain intact', () => {
  for (const name of names) {
    const metadata = skill(name).match(/^---\r?\n([\s\S]*?)\r?\n---/)[1];
    assert.match(metadata, new RegExp(`^name: grimoire-${name}$`, 'm'));
    assert.match(metadata, /^description: .+/m);
    assert.equal(/^disable-model-invocation: true$/m.test(metadata), name === 'refine');
    if (['spec', 'slice'].includes(name)) assert.match(metadata, /^disable-model-invocation: false$/m);
  }
});

test('refinement instructions have no broken local references', () => {
  for (const path of names.flatMap(name => files(`skills/grimoire-${name}`))) {
    // Template links in code examples describe future project files, not skill dependencies.
    const prose = read(path).replace(/```[^\n]*\n[\s\S]*?```/g, '').replace(/`[^`\n]+`/g, '');
    for (const [, target] of prose.matchAll(/\[[^\]]*\]\(([^\s)]+)\)/g)) {
      if (/^(?:[a-z]+:|#)/i.test(target)) continue;
      assert.ok(existsSync(resolve(root, dirname(path), target.split('#')[0])), `${path} -> ${target}`);
    }
  }
  for (const reference of ['relationship-file-template.md', 'vertical-slice-template.md']) {
    assert.ok(skill('slice').includes(`./references/${reference}`), `slice must identify ${reference}`);
  }
});

test('post-implementation recording, slim CONTEXT/ADR rules, and artifact boundaries remain explicit', () => {
  const refine = skill('refine');
  const record = skill('record');
  const adrTemplate = read('skills/grimoire-record/references/adr-template.md');
  const contextTemplate = read('skills/grimoire-record/references/context-template.md');
  assert.match(refine, /By default, do \*\*not\*\* invoke `grimoire-record` during refine/);
  assert.match(refine, /carry candidate glossary terms and cross-module decisions in the handoff for post-implementation distillation after `grimoire-loop`/);
  assert.match(refine, /Invoke `grimoire-record` during refine only when the user explicitly asks to persist durable knowledge now/);
  assert.match(refine, /Delegate deduplication, `CONTEXT\.md` index maintenance, and `adr\/INDEX\.md` \/ ADR consistency checks to `record`/);
  assert.match(refine, /retain blocked or unverified items as Pending/);
  assert.match(record, /Skip code-derivable module relationships \(owned by source code and `grimoire-map`\)/);
  assert.match(record, /Default to recording ADRs once the decision has landed in code \(`Active`\) or when explicitly requested/);
  assert.match(record, /every ADR requires `\*\*Applies to:\*\*`, `\*\*Enforced by:\*\*`, and `\*\*Revisit when:\*\*`/);
  assert.match(record, /keep `adr\/INDEX\.md` synced to `Active` ADRs only/);
  assert.match(adrTemplate, /body metadata, not YAML frontmatter/);
  assert.match(adrTemplate, /Do not track implementation progress \(`Proposed`, `Implementing`, `Testing`, `Completed`\) in ADR status/);
  assert.match(contextTemplate, /Do not record code-derivable module structure or dependency graphs/);
  assert.match(skill('clarify'), /Never present an assumption as a confirmed fact/);
  assert.match(skill('clarify'), /return settled decisions, candidate glossary\/ADR items, and separately labeled assumptions/);
  assert.match(record, /Skip[^\n]*unconfirmed assumptions/);
  assert.match(refine, /No downstream invention followed by retrospective recording/i);
  for (const name of ['spec', 'slice']) {
    assert.match(skill(name), /require and follow its supplied knowledge boundary, permissions, and endpoint/);
  }
  assert.match(refine, /recommend user invocation of `grimoire-loop`; do not start it/);
});

test('knowledge recording requires user authorization rather than settled facts', () => {
  const record = skill('record');
  assert.match(record, /A user request to record or update knowledge authorizes writes for that requested scope, subject to write restrictions/);
  assert.match(record, /do not ask for redundant confirmation/);
  assert.match(record, /A settled fact, a correction in conversation, or a candidate batch from `grimoire-refine`, `grimoire-loop`, or `grimoire-refactor` is not write authorization/);
  assert.match(record, /A coordinator must pass through the user's recording authorization and scope/);
  assert.match(record, /Without that authorization, return qualifying candidates as unpersisted, pending approval/);
  assert.match(record, /Do not create or modify knowledge-store files/);
});

test('refine keeps recording permission separate from workflow and artifact selection', () => {
  const refine = skill('refine');
  assert.match(refine, /Invoking refine or selecting spec\/ticket output does not authorize CONTEXT\/ADR writes/);
  assert.match(refine, /An explicit user request to record knowledge authorizes that scope without another confirmation/);
  assert.match(refine, /Track recording authorization separately from artifact permissions/);
  assert.match(refine, /apply the immediate-recording gate only if explicitly requested/);
  assert.doesNotMatch(refine, /Refinement authorizes automatic knowledge recording unless restricted/);
});

test('standalone artifact skills do not require the refinement coordinator', () => {
  for (const name of ['spec', 'slice']) {
    assert.match(skill(name), /Standalone invocation does not require refine or its handoff/, name);
    assert.match(skill(name), /Under `grimoire-refine`, require and follow/, name);
  }
});

test('refine loads the selected specialist method instead of merely naming it', () => {
  const source = skill('refine');
  assert.match(source, /exact name through the host's registry or discovery mechanism/);
  assert.match(source, /Load their full instructions and required references from the reported paths; inline execution is sufficient/);
  assert.match(source, /Never guess an installation path or treat naming a skill as execution/);
  assert.match(source, /If unavailable or invocation requires user action, report the blocked stage/);
  assert.match(source, /Load `clarify` for discussion, `record` only when explicitly authorized for immediate recording, and artifact skills only when selected/);
  assert.match(source, /Run selected specialists and read their outputs/);
});

test('spec and slice create only authorized artifact paths without initialization', () => {
  for (const [name, request, directory] of [
    ['spec', 'a requested spec', 'spec'], ['slice', 'requested tickets', 'ticket/NNNN-title'],
  ]) {
    const source = skill(name);
    assert.ok(source.includes(`When saving ${request}, create \`.grimoire/${directory}/\` and missing parents unless writes are restricted; no separate initialization approval is needed`), name);
    assert.match(source, /Do not require `grimoire-init` or create unrelated directories or knowledge files/, name);
    assert.match(source, /use init only when establishing the CONTEXT\/ADR system is requested/, name);
    assert.match(source, /A path\/type conflict or denied write blocks persistence, not permission to replace existing content/, name);
    assert.match(source, /Missing optional knowledge files are not prerequisites/, name);
    assert.match(source, /unused.*(?:names|folder)/, name);
    assert.doesNotMatch(source, /otherwise stop and request `grimoire-init`/, name);
  }
  assert.match(skill('spec'), /capability- or domain-named living specs/);
  assert.doesNotMatch(read('skills/grimoire-spec/references/spec-template.md'), /\*\*Status:\*\* Draft/);
});

test('artifact creation leaves Git policy, registration, and commits separately authorized', () => {
  for (const name of ['spec', 'slice']) {
    const source = skill(name);
    assert.match(source, /Leave Git configuration \(including ignore rules\) and agent registration unchanged without separate explicit authorization/, name);
  }
  assert.match(skill('spec'), /existing Git allowlist permits Markdown/);
  assert.match(skill('spec'), /Report conflicting ignore rules rather than bypassing them/);
  assert.match(skill('spec'), /neither installs that policy nor authorizes staging or committing/);
  assert.match(skill('slice'), /excludes `\.grimoire\/ticket\/` from Git as local ephemeral scaffolding/);
  assert.match(skill('slice'), /Do not modify ignore rules, stage, or commit tickets unless explicitly requested/);
});

test('refinement distinguishes missing artifact directories from pending knowledge initialization', () => {
  const refine = skill('refine');
  assert.match(refine, /Missing initialization or recording permission does not block selected spec\/ticket work/);
  assert.match(refine, /if absent, report that `grimoire-init` is needed and do not initialize it without authorization/);
  assert.match(refine, /Only when the user or caller explicitly requires knowledge persistence do blocked or unverified qualifying record updates prevent overall completion/);
  assert.match(skill('record'), /Before qualifying writes/);
  assert.match(skill('record'), /an artifact-only `\.grimoire\/` is not initialization/);
  assert.match(skill('record'), /`grimoire-init` is needed to establish CONTEXT\/ADR/);
  assert.match(skill('init'), /Write nothing until the user explicitly approves the plan/);
});