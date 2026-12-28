import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { normalizeLabel } from './fixtures/loop-lightweight/normalize-label.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const skill = name => read(`skills/grimoire-${name}/SKILL.md`);
const reference = (name, file) => read(`skills/grimoire-${name}/references/${file}.md`);

// Static authoring regression checks, not execution of an agent or a policy engine.
// These protect explicit boundary rules without prescribing heading counts/order.
test('loop selects a lightweight default without losing explicit planning', () => {
  const source = skill('loop');
  assert.match(source, /no recovery, handoff, or reusable planning need/);
  assert.match(source, /default to \*\*implement → targeted verification → report\*\*/);
  assert.match(source, /Do not invoke plan or create a Plan file, plan directory, or viewer merely because loop was selected/);
  assert.match(source, /Explicitly requested planning or artifacts still apply/);
  assert.match(source, /when sequencing or consequential approach decisions make a plan useful/);
  assert.match(source, /Persist before production edits by default only on this route/);
  assert.match(source, /implement may perform targeted verification without a separate QA stage or report/);
  assert.doesNotMatch(source, /^Default: \*\*plan/m);
});

test('loop Eval fixture retains the seeded normalization defect', () => {
  assert.equal(normalizeLabel('  HeLLo  '), '  HeLLo  ');
  assert.equal(normalizeLabel('   '), '   ');
});

test('every loop specialist states the coordinated permission boundary', () => {
  for (const name of ['plan', 'implement', 'test', 'review', 'check']) {
    assert.match(skill(name), /Under orchestration, the caller's execution contract takes precedence over this skill's standalone defaults/, name);
  }
});

test('planning supports conversation-only work and minimal directory creation', () => {
  const source = skill('plan');
  assert.match(source, /Standalone, return the plan in conversation by default/);
  assert.match(source, /Write plan files only when the user explicitly requests a saved plan or the caller's execution contract authorizes persistence/);
  assert.match(source, /Otherwise, do not create directories, files, or a viewer/);
  assert.match(source, /A preview request alone does not authorize saving a plan or creating\/updating viewer files/);
  assert.match(source, /if authorization is absent or persistence is disabled, resolve the conflict before writing/);
  assert.match(source, /create missing parent directories when authorized/);
  assert.match(source, /Do not require grimoire-init or change registration, knowledge files, or Git configuration/);
  assert.doesNotMatch(source, /If not, stop|tell the user to run grimoire-init/);
  assert.match(skill('implement'), /a persisted plan is not required/);
});

test('implementation and test defaults cannot restore excluded verification or writes', () => {
  assert.match(skill('implement'), /When verification is enabled/);
  assert.match(skill('implement'), /Unavailable or disabled checks cannot establish verified success; do not silently run them/);
  assert.match(skill('test'), /Standalone, design, write, and run relevant tests unless the request narrows that scope/);
  assert.match(skill('test'), /When execution is enabled/);
  assert.match(skill('test'), /Fix test defects only within write permissions/);
  assert.match(skill('test'), /Unrun tests are authored, not passing/);
  assert.match(skill('loop'), /Every stage\/substage is independently selectable[^\n]*test design\/authoring\/execution/);
  assert.match(skill('loop'), /Do not restore a disabled stage through a specialist's defaults/);
});

test('missing evidence and command failures do not establish product defects', () => {
  assert.match(skill('check'), /\*\*gap\*\* — evidence demonstrates/);
  assert.match(skill('check'), /Absence of evidence is not evidence of missing behavior/);
  assert.match(skill('check'), /exceeds the authorized scope, not merely an omitted plan detail/);
  for (const name of ['loop', 'review']) {
    assert.match(skill(name), /A failed command alone does not prove a product defect/);
    assert.match(skill(name), /baseline failures/);
  }
});

test('artifact transitions preserve history and distinguish pending verification', () => {
  const source = reference('check', 'status-transitions');
  assert.match(source, /supersession or approved retirement before compliance checks/);
  assert.match(source, /cannot reactivate a retired decision/);
  assert.match(source, /backward implementation-status transition only when current evidence demonstrates a regression or approved scope change/);
  assert.match(source, /ADRs use three lifecycle statuses—`Active`, `Superseded`, and `Deprecated`—and do not track implementation progress/);
  assert.match(source, /Existing `Superseded` ADR, old implementation still present → keep `Superseded`/);
  assert.match(source, /Existing `Active` ADR, runtime inaccessible and no demonstrated violation → unchanged, needs-verification/);
  assert.match(skill('check'), /Standalone, remain read-only: report findings without changing Spec, Ticket, or other artifact statuses/);
  assert.match(skill('check'), /Update statuses only with explicit user authorization or permission from the caller's execution contract/);
  assert.match(skill('check'), /evidence alone is not write permission/);
  assert.match(skill('check'), /Change only authorized status fields supported by evidence/);
});

test('loop runs a lightweight post-implementation knowledge drift check within authorization', () => {
  const source = skill('loop');
  assert.match(source, /\*\*Knowledge drift check:\*\* before closing/);
  assert.match(source, /\.grimoire\/adr\/INDEX\.md/);
  assert.match(source, /skip with zero overhead when no files changed, the run is read-only\/review-only, the check is excluded, or `\.grimoire\/adr\/INDEX\.md` and relevant living specs in `\.grimoire\/spec\/` do not exist or match/);
  assert.match(source, /invoke `grimoire-record` \(passing through the user's recording authorization and scope\) or update the living spec only when write and recording permissions authorize it/);
  assert.match(source, /report 1–3 concise candidates without modifying `\.grimoire\/` knowledge files/);
});

test('human checkpoint authority stays in the main skill; resumption details are reachable', () => {
  const source = skill('loop');
  assert.match(source, /stop before gated work/);
  assert.match(source, /end the turn/);
  assert.match(source, /Automated success is not human approval/);
  assert.match(source, /Add discretionary checkpoints only when authorized/);
  assert.match(source, /\(\.\/references\/checkpoints\.md\), before reaching or releasing the gate/);
  const checkpoints = reference('loop', 'checkpoints');
  assert.match(checkpoints, /Do not substitute automated approval/);
  assert.match(checkpoints, /launch downstream work/);
  assert.match(checkpoints, /Independent work during a pause requires explicit user permission/);
  assert.match(checkpoints, /partial or ambiguous feedback leaves unresolved checkpoint work paused/);
  assert.match(checkpoints, /Invalidate affected evidence if files changed while waiting/);
});

test('conditional batch evidence remains reachable without fixing document structure', () => {
  for (const name of ['test', 'review', 'check']) {
    assert.match(skill(name), /\(\.\/references\/batch-context\.md\)/, name);
    assert.match(reference(name, 'batch-context'), /snapshot|fingerprint/, name);
  }
  assert.match(reference('test', 'batch-context'), /collisions/);
  assert.match(reference('review', 'batch-context'), /cross-unit seams/);
  assert.match(reference('check', 'batch-context'), /same scope, counter, filters, and formatting/);
  assert.match(reference('loop', 'composition-examples'), /not additional rules or evidence of runtime compliance/);
});

test('loop composition retains exclusions, revisions, and no-work boundaries', () => {
  const source = skill('loop');
  assert.match(source, /Apply defaults only to unspecified choices/);
  assert.match(source, /Only review.*excludes other work stages/);
  assert.match(source, /Disabling a parent stage disables its substages unless explicitly retained/);
  assert.match(source, /Later instructions revise remaining work/);
  assert.match(source, /If persistence is disabled, pass the approach in conversation/);
  assert.match(source, /if planning is disabled, use the original source/);
  assert.match(source, /Risk does not authorize delegation or excluded work/);
});

test('loop finalization keeps evidence freshness and acceptance separate from task completion', () => {
  const source = skill('loop');
  assert.match(source, /source, dependencies, and environment remain applicable/);
  assert.match(source, /refresh affected enabled checks over the combined result/);
  assert.match(source, /honor single-pass\/user limits/);
  assert.match(source, /verification-only formatting uses non-writing checks/);
  assert.match(source, /all required evidence is available/);
  assert.match(source, /Never claim overall acceptance without required evidence/);
  assert.match(source, /If reporting is disabled, omit routine summaries, not necessary questions, checkpoints, or blockers/);
});

test('automatic implementation selection cannot implicitly start loop', () => {
  const metadata = name => skill(name).match(/^---\r?\n([\s\S]*?)\r?\n---/)[1];
  assert.doesNotMatch(metadata('implement'), /^disable-model-invocation: true$/m);
  assert.match(metadata('loop'), /^disable-model-invocation: true$/m);
  assert.match(skill('implement'), /do not start `grimoire-loop`; it requires explicit user invocation/);
  assert.match(skill('loop'), /only on explicit user invocation, not automatically from a specialist/);
});

test('disabled tests stay excluded inline, in delegates, and during finalization', () => {
  const source = skill('loop');
  assert.match(source, /Disabling a parent stage disables its substages unless explicitly retained/);
  assert.match(source, /specialist's defaults, risk recommendation, automatic fix, or renamed check/);
  assert.match(source, /This applies inline and to delegates/);
  assert.match(source, /Run final integrated verification only within its enabled scope/);
  assert.match(reference('loop', 'agent-prompts'), /Apply specialist methods within this contract, including its exclusions/);
});

test('read-only review prohibits direct and command-induced file changes', () => {
  const source = skill('review');
  assert.match(source, /Standalone review is read-only unless the user separately authorizes fixes/);
  assert.match(source, /For read-only work, do not write reports or status, apply fixes, or run commands that may generate files/);
  assert.match(source, /test caches, snapshots, and build output/);
  assert.match(source, /Use existing evidence and report verification gaps instead/);
  assert.match(skill('loop'), /Only review.*excludes other work stages/);
});

test('loop paths keep orchestration and conditional references optional', () => {
  const source = skill('loop');
  for (const path of ['Direct', 'Structured', 'Orchestrated']) {
    assert.ok(source.includes(`**${path}:**`), path);
  }
  assert.match(source, /defaults, not mandatory stage bundles/);
  assert.match(source, /Coordination alone does not require a plan, subagents, or all references/);
  assert.match(source, /no contract artifact is required/);
  assert.match(source, /Read references only for the selected situation/);
  assert.match(source, /\(\.\/references\/handoffs\.md\), before dispatch or resumption/);
  assert.match(source, /\(\.\/references\/recovery\.md\), before classifying failures or retrying/);
});

test('handoff and recovery references preserve coordination and stopping boundaries', () => {
  const handoffs = reference('loop', 'handoffs');
  assert.match(handoffs, /Handoffs do not authorize delegation, planning, persistence, or additional writes/);
  assert.match(handoffs, /\(\.\/agent-prompts\.md\)/);
  assert.match(handoffs, /Coordinate write ownership and sequence dependent assignments/);
  assert.match(handoffs, /refresh affected enabled checks over the combined result/);
  assert.match(handoffs, /A child's clean result establishes only its assigned scope/);
  const recovery = reference('loop', 'recovery');
  assert.match(recovery, /recovery never restores disabled work/);
  assert.match(recovery, /Fix only with both fix and corresponding write permission/);
  assert.match(recovery, /Resolve uncertainty only with authorized checks/);
  assert.match(recovery, /honor single-pass\/user limits/);
  assert.match(recovery, /Stop with a reason on nonconvergence/);
  assert.match(recovery, /do not blindly replay writes or commands with side effects/);
});
