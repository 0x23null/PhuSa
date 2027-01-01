// Durable, CPU-only tests of the real preview demo version policy.
// Uses root Vite's preinstalled compiler, with no native runtime or OTA request.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';

const require = createRequire(import.meta.url);
const {build} = createRequire(require.resolve('vite/package.json'))('esbuild');
const {outputFiles: [compiled]} = await build({
  entryPoints: [fileURLToPath(new URL('../apps/mobile/src/state/demoRevision.ts', import.meta.url))],
  bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent',
});
const {DEMO_STATE_KEY, DEMO_STAFF_KEY, DEMO_REVISION_KEY, demoRevision, readDemoState} =
  await import('data:text/javascript;base64,' + Buffer.from(compiled.contents).toString('base64'));

const feedbackA = 'phusa_feedback_v1_PS-2026-0842';
const feedbackB = 'phusa_feedback_v1_PS-OTHER';
const retained = [
  ['phusa_feedback_v10_other', 'different schema'],
  ['phusa_feedback_v1', 'not a member receipt key'],
  ['different_phusa_feedback_v1_PS-OTHER', 'different namespace'],
  ['unrelated_user_preferences', 'leave these intact'],
];
const state = JSON.stringify({hasOnboarded:true, isSignedIn:true, ptRemaining:14});
const oldState = JSON.stringify({hasOnboarded:true, isSignedIn:true, ptRemaining:3});
const preview = {
  channel:'preview', updateId:'a7a1137f-8dc8-402b-93bf-706a11cad611',
  runtimeVersion:'1.0.0', nativeBuild:'42', emergency:false,
};
const revisionA = demoRevision(preview);
const revisionB = demoRevision({...preview, updateId:'9e4fa21d-c2ce-493f-9164-33a555c3bc36'});

function inMemory(entries = [], {failCleanup = false, failMarker = false} = {}) {
  const values = new Map(entries);
  const log = [];
  const remove = keys => {
    log.push(['remove', ...keys]);
    if (failCleanup) throw new Error('injected cleanup failure');
    keys.forEach(key => values.delete(key));
  };
  const storage = {
    async getItem(key) {
      log.push(['read', key]);
      return values.get(key) ?? null;
    },
    async getAllKeys() {
      log.push(['keys']);
      return [...values.keys()];
    },
    async multiGet(keys) {
      log.push(['multiGet', ...keys]);
      return keys.map(key=>[key, values.get(key) ?? null]);
    },
    async removeItem(key) { remove([key]); },
    async multiRemove(keys) { remove(keys); },
    async setItem(key, value) {
      log.push(['write', key, value]);
      if (failMarker && key === DEMO_REVISION_KEY) throw new Error('injected marker write failure');
      values.set(key, value);
    },
    async clear() {
      log.push(['clear']);
      throw Error('demo reset must not clear unrelated AsyncStorage');
    },
  };
  return {storage, values, log};
}

function assertRetained(values) {
  for (const [key, value] of retained) assert.equal(values.get(key), value, key);
}

test('only stable nonempty preview revision identities opt into reset', () => {
  assert.equal(DEMO_STATE_KEY, 'phusa_mobile_demo_state_v1', 'do not orphan data written by existing APKs');
  assert.notEqual(DEMO_STATE_KEY, DEMO_REVISION_KEY, 'marker must be independent of member state');
  assert.equal(typeof revisionA, 'string');
  assert.ok(revisionA.length > 0);
  assert.equal(demoRevision({...preview}), revisionA);
  assert.notEqual(revisionA, revisionB);
  assert.notEqual(demoRevision({...preview, runtimeVersion:'1.0.1'}), revisionA);
  assert.notEqual(demoRevision({...preview, nativeBuild:'43'}), revisionA);
  assert.equal(demoRevision({...preview, channel:'production'}), null);
  assert.equal(demoRevision({...preview, channel:'development'}), null);
  assert.equal(demoRevision({...preview, channel:null}), null);
  assert.equal(demoRevision({...preview, emergency:true}), null);
  assert.equal(demoRevision({...preview, updateId:null}), null);
  assert.equal(demoRevision({...preview, updateId:''}), null);
  assert.equal(demoRevision({...preview, updateId:'   '}), null);
});

test('first preview launch removes old demo state/receipts and marks new revision', async () => {
  const {storage, values, log} = inMemory([
    [DEMO_STATE_KEY, oldState], [feedbackA, '["demo A"]'], [feedbackB, '["demo B"]'],
    ...retained,
  ]);
  assert.deepEqual(await readDemoState(storage, revisionA), {raw:null, reset:true});
  assert.equal(values.has(DEMO_STATE_KEY), false);
  assert.equal(values.has(feedbackA), false);
  assert.equal(values.has(feedbackB), false);
  assert.equal(values.get(DEMO_REVISION_KEY), revisionA);
  assertRetained(values);
  const writeAt = log.findIndex(entry=>entry[0] === 'write' && entry[1] === DEMO_REVISION_KEY);
  const deletionAt = log.findLastIndex(entry=>entry[0] === 'remove');
  assert.ok(deletionAt >= 0 && writeAt > deletionAt, 'mark revision only after cleaning');
  assert.ok(!log.some(entry=>entry[0] === 'clear'));
});

test('fresh first install also commits marker, then keeps new state on second launch', async () => {
  const {storage, values, log} = inMemory(retained);
  assert.deepEqual(await readDemoState(storage, revisionA), {raw:null, reset:true});
  assert.equal(values.get(DEMO_REVISION_KEY), revisionA);
  values.set(DEMO_STATE_KEY, state);
  values.set(feedbackA, '["new feedback"]');
  const checkpoint = log.length;
  assert.deepEqual(await readDemoState(storage, revisionA), {raw:state, reset:false});
  assert.equal(values.get(feedbackA), '["new feedback"]');
  assert.equal(values.get(DEMO_STATE_KEY), state);
  assertRetained(values);
  assert.ok(!log.slice(checkpoint).some(entry=>['write','remove','clear'].includes(entry[0])),
    'same revision should do no cleanup or rewrite');
});

test('new OTA and native build identities reset once, preserve changes afterward', async () => {
  const {storage, values} = inMemory([
    [DEMO_REVISION_KEY, revisionA], [DEMO_STATE_KEY, state], [feedbackA, '["existing receipt"]'],
    ...retained,
  ]);
  for (const revision of [
    revisionB, demoRevision({...preview, updateId:'9e4fa21d-c2ce-493f-9164-33a555c3bc36', nativeBuild:'43'}),
  ]) {
    assert.deepEqual(await readDemoState(storage, revision), {raw:null, reset:true});
    assert.equal(values.get(DEMO_REVISION_KEY), revision);
    assert.equal(values.has(DEMO_STATE_KEY), false);
    assert.equal(values.has(feedbackA), false);
    assert.equal(values.has(feedbackB), false);
    assertRetained(values);
    values.set(DEMO_STATE_KEY, state);
    values.set(feedbackB, '["fresh receipt"]');
    assert.deepEqual(await readDemoState(storage, revision), {raw:state, reset:false});
    assert.equal(values.get(feedbackB), '["fresh receipt"]');
  }
});

test('null revision does not erase data or mark a production, dev or emergency launch', async () => {
  const entries = [[DEMO_STATE_KEY, state], [DEMO_REVISION_KEY, revisionA], [feedbackA, '["receipt"]'], ...retained];
  const {storage, values, log} = inMemory(entries);
  assert.deepEqual(await readDemoState(storage, null), {raw:state, reset:false});
  assert.deepEqual([...values.entries()], entries);
  assert.ok(!log.some(entry=>['write','remove','clear'].includes(entry[0])));
  const empty = inMemory();
  assert.deepEqual(await readDemoState(empty.storage, null), {raw:null, reset:false});
  assert.equal(empty.values.size, 0);
});

test('failed cleanup cannot commit revision; retry latest version on next launch', async () => {
  const entries = [[DEMO_REVISION_KEY, revisionA], [DEMO_STATE_KEY, state], [feedbackA, '["receipt"]']];
  const failed = inMemory(entries, {failCleanup:true});
  // Storage failure may reject or be reported as a safe fallback by the helper;
  // either way it must not mark an unsuccessful reset as complete.
  await readDemoState(failed.storage, revisionB).catch(()=>{});
  assert.equal(failed.values.get(DEMO_REVISION_KEY), revisionA);
  assert.ok(!failed.log.some(entry=>entry[0] === 'write' && entry[1] === DEMO_REVISION_KEY));
  const healthy = inMemory([...failed.values.entries()]);
  assert.deepEqual(await readDemoState(healthy.storage, revisionB), {raw:null, reset:true});
  assert.equal(healthy.values.get(DEMO_REVISION_KEY), revisionB);
  assert.equal(healthy.values.has(DEMO_STATE_KEY), false);
  assert.equal(healthy.values.has(feedbackA), false);
});

test('marker write waits for async cleanup and failed marker write is retryable', async () => {
  const entries = [[DEMO_REVISION_KEY, revisionA], [DEMO_STATE_KEY, state], [feedbackA, '["receipt"]']];
  const pending = inMemory(entries);
  let unblock;
  const gate = new Promise(resolve=>{unblock = resolve;});
  let started;
  const cleanupStarted = new Promise(resolve=>{started = resolve;});
  for (const operation of ['removeItem','multiRemove']) {
    const original = pending.storage[operation];
    pending.storage[operation] = async (...args) => {
      started();
      await gate;
      return original(...args);
    };
  }
  const updating = readDemoState(pending.storage, revisionB);
  await cleanupStarted;
  // Allow the Promise turn to settle, but keep the storage delete unresolved.
  await Promise.resolve();
  assert.equal(pending.values.get(DEMO_REVISION_KEY), revisionA);
  assert.ok(!pending.log.some(entry=>entry[0] === 'write' && entry[1] === DEMO_REVISION_KEY));
  unblock();
  assert.deepEqual(await updating, {raw:null, reset:true});
  assert.equal(pending.values.get(DEMO_REVISION_KEY), revisionB);

  const failed = inMemory(entries, {failMarker:true});
  await readDemoState(failed.storage, revisionB).catch(()=>{});
  assert.equal(failed.values.get(DEMO_REVISION_KEY), revisionA);
  const healthy = inMemory([...failed.values.entries()]);
  assert.deepEqual(await readDemoState(healthy.storage, revisionB), {raw:null, reset:true});
  assert.equal(healthy.values.get(DEMO_REVISION_KEY), revisionB);
});

test('preview removes the staff workspace once per revision', async () => {
  const {storage} = inMemory([[DEMO_STAFF_KEY, 'previous']]);
  await readDemoState(storage, revisionA);
  assert.equal(await storage.getItem(DEMO_STAFF_KEY), null);
  await storage.setItem(DEMO_STAFF_KEY, 'new');
  await readDemoState(storage, revisionA);
  assert.equal(await storage.getItem(DEMO_STAFF_KEY), 'new');
});
