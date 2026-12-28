import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = path => readFileSync(resolve(root, path), 'utf8').replace(/\r\n/g, '\n');
const path = 'skills/grimoire-ship/SKILL.md';
const source = read(path);

// Static authoring checks only; these do not prove an agent's runtime compliance.
test('static: ship supports auto-invocation, is registered, and within byte budget', () => {
  const metadata = source.match(/^---\n([\s\S]*?)\n---/);
  assert.ok(metadata, 'frontmatter missing');
  assert.match(metadata[1], /^name: grimoire-ship$/m);
  assert.match(metadata[1], /^description: .+/m);
  assert.doesNotMatch(metadata[1], /^disable-model-invocation:/m);
  assert.ok(Buffer.byteLength(source, 'utf8') <= 5200, `grimoire-ship SKILL.md bytes: ${Buffer.byteLength(source, 'utf8')}`);

  const registryEntries = JSON.parse(read('skills.sh.json')).groupings.flatMap(group => group.skills);
  assert.equal(registryEntries.filter(name => name === 'grimoire-ship').length, 1);

  const marketplaceEntries = JSON.parse(read('.claude-plugin/marketplace.json')).plugins.flatMap(plugin => plugin.skills ?? []);
  assert.equal(marketplaceEntries.filter(entry => entry === './skills/grimoire-ship').length, 1);

  for (const doc of ['README.md', 'README_zh.md']) {
    assert.ok(read(doc).includes(`./${path}`), `${doc} missing link to ${path}`);
  }
});

test('static: ship local references resolve', () => {
  for (const [, target] of source.matchAll(/\[[^\]]*\]\(([^\s)]+)\)/g)) {
    if (/^(?:[a-z]+:|#)/i.test(target)) continue;
    assert.ok(existsSync(resolve(root, dirname(path), target.split('#')[0])), `${path} -> ${target}`);
  }
});

test('static: ship enforces diff-scoped cleanup, evidence freshness, and safe handoff without nesting loop', () => {
  assert.match(source, /Hard boundaries:/);
  assert.match(source, /never nest `grimoire-loop`/i);
  assert.match(source, /parallel evidence ledger/i);
  assert.match(source, /Forbid opportunistic refactoring of unrelated code/i);
  assert.match(source, /comments that merely restate \*what\*/i);
  assert.match(source, /dead defensive branches/i);
  assert.match(source, /never restore disabled stages/i);
  assert.match(source, /Refresh affected enabled tests and QA after any cleanup or repair write/i);
  assert.match(source, /Never fabricate PR summaries/i);
  assert.match(source, /Never auto-stage, repartition the index, auto-commit, amend, rebase, force-push, open\/merge PRs, push to remotes/i);
  assert.match(source, /Skip with zero overhead when no files changed/);
  assert.match(source, /invoke `grimoire-record` only with explicit recording authorization/);
  assert.match(source, /\*\*ready to ship:\*\*/);
  assert.match(source, /\*\*needs fixes:\*\*/);
  assert.match(source, /\*\*unverified:\*\*/);

  for (const specialist of ['simplify', 'test', 'review', 'check', 'implement', 'record']) {
    assert.ok(source.includes(`\`grimoire-${specialist}\``), `missing grimoire-${specialist}`);
  }
  assert.ok(source.includes('`commit`'), 'missing commit');
});
