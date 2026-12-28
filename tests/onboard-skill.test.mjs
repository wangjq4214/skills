import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = path => readFileSync(resolve(root, path), 'utf8').replace(/\r\n/g, '\n');
const path = 'skills/grimoire-onboard/SKILL.md';
const source = read(path);

// Static authoring checks only; these do not prove an agent's runtime compliance.
test('static: onboard supports auto-invocation, is registered, and within byte budget', () => {
  const metadata = source.match(/^---\n([\s\S]*?)\n---/);
  assert.ok(metadata, 'frontmatter missing');
  assert.match(metadata[1], /^name: grimoire-onboard$/m);
  assert.match(metadata[1], /^description: .+/m);
  assert.doesNotMatch(metadata[1], /^disable-model-invocation:/m);
  assert.ok(Buffer.byteLength(source, 'utf8') <= 5200, `grimoire-onboard SKILL.md bytes: ${Buffer.byteLength(source, 'utf8')}`);

  const registryEntries = JSON.parse(read('skills.sh.json')).groupings.flatMap(group => group.skills);
  assert.equal(registryEntries.filter(name => name === 'grimoire-onboard').length, 1);

  const marketplaceEntries = JSON.parse(read('.claude-plugin/marketplace.json')).plugins.flatMap(plugin => plugin.skills ?? []);
  assert.equal(marketplaceEntries.filter(entry => entry === './skills/grimoire-onboard').length, 1);

  for (const doc of ['README.md', 'README_zh.md']) {
    assert.ok(read(doc).includes(`./${path}`), `${doc} missing link to ${path}`);
  }
});

test('static: onboard local references resolve', () => {
  for (const [, target] of source.matchAll(/\[[^\]]*\]\(([^\s)]+)\)/g)) {
    if (/^(?:[a-z]+:|#)/i.test(target)) continue;
    assert.ok(existsSync(resolve(root, dirname(path), target.split('#')[0])), `${path} -> ${target}`);
  }
});

test('static: onboard enforces read-only boundaries, separate persistence gates, and source-backed synthesis', () => {
  assert.match(source, /Hard boundaries:/);
  assert.match(source, /Never edit production code, tests, or repository config/);
  assert.match(source, /each requires separate explicit authorization/i);
  assert.match(source, /doc-vs-source drift/i);
  assert.match(source, /never dump code-derivable module inventories into `CONTEXT\.md`/i);
  assert.match(source, /never nest `grimoire-loop` or `grimoire-refactor`/i);
  assert.match(source, /parallel evidence ledger/i);
  assert.match(source, /never restore disabled stages/i);
  assert.match(source, /persist `\.grimoire\/map\/` only when explicitly authorized/i);
  assert.match(source, /Only when explicitly authorized to persist a baseline/);

  for (const status of ['complete', 'partial', 'blocked / waiting for user']) {
    assert.ok(source.includes(`**${status}:**`), `missing status ${status}`);
  }
  for (const specialist of ['map', 'improve', 'init', 'record']) {
    assert.ok(source.includes(`\`grimoire-${specialist}\``), `missing grimoire-${specialist}`);
  }
});
