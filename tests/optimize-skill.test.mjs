import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = path => readFileSync(resolve(root, path), 'utf8').replace(/\r\n/g, '\n');
const path = 'skills/grimoire-optimize/SKILL.md';
const source = read(path);

// Static authoring checks only; these do not prove an agent's runtime compliance.
test('static: optimize supports auto-invocation, is registered, and within byte budget', () => {
  const metadata = source.match(/^---\n([\s\S]*?)\n---/);
  assert.ok(metadata, 'frontmatter missing');
  assert.match(metadata[1], /^name: grimoire-optimize$/m);
  assert.match(metadata[1], /^description: .+/m);
  assert.doesNotMatch(metadata[1], /^disable-model-invocation:/m);
  assert.ok(Buffer.byteLength(source, 'utf8') <= 5200, `grimoire-optimize SKILL.md bytes: ${Buffer.byteLength(source, 'utf8')}`);

  const registryEntries = JSON.parse(read('skills.sh.json')).groupings.flatMap(group => group.skills);
  assert.equal(registryEntries.filter(name => name === 'grimoire-optimize').length, 1);

  const marketplaceEntries = JSON.parse(read('.claude-plugin/marketplace.json')).plugins.flatMap(plugin => plugin.skills ?? []);
  assert.equal(marketplaceEntries.filter(entry => entry === './skills/grimoire-optimize').length, 1);

  for (const doc of ['README.md', 'README_zh.md']) {
    assert.ok(read(doc).includes(`./${path}`), `${doc} missing link to ${path}`);
  }
});

test('static: optimize local references resolve across SKILL.md and references/', () => {
  for (const mdPath of [
    path,
    'skills/grimoire-optimize/references/benchmark-hygiene.md',
    'skills/grimoire-optimize/references/bottleneck-patterns.md'
  ]) {
    const content = read(mdPath);
    for (const [, target] of content.matchAll(/\[[^\]]*\]\(([^\s)]+)\)/g)) {
      if (/^(?:[a-z]+:|#)/i.test(target)) continue;
      assert.ok(existsSync(resolve(root, dirname(mdPath), target.split('#')[0])), `${mdPath} -> ${target}`);
    }
  }
});

test('static: optimize enforces hard boundaries and orchestrates specialists without nesting loop', () => {
  assert.match(source, /Hard boundaries:/);
  assert.match(source, /never nest `grimoire-loop`/i);
  assert.match(source, /parallel evidence ledger/i);
  assert.match(source, /Measure before edits:/);
  assert.match(source, /Single-variable keep-or-revert:/);
  assert.match(source, /never restore disabled stages/i);
  assert.match(source, /No unauthorized side effects:/);
  assert.match(source, /Skip with zero overhead when no files changed/);
  assert.match(source, /invoke `grimoire-record` only with explicit recording authorization/);
  assert.match(source, /\*\*improved:\*\*/);
  assert.match(source, /\*\*no-viable-gain:\*\*/);
  assert.match(source, /\*\*unverified:\*\*/);
  assert.ok(source.includes('./references/benchmark-hygiene.md'));
  assert.ok(source.includes('./references/bottleneck-patterns.md'));

  for (const specialist of ['implement', 'test', 'review', 'check', 'debug', 'record']) {
    assert.ok(source.includes(`\`grimoire-${specialist}\``), `missing grimoire-${specialist}`);
  }
});
