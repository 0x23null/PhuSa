// Exercise the bundled web workout save callback and shared progress model
// without Chromium or mobile dependencies. Run with the root npm lockfile.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {createContext, runInContext} from 'node:vm';

const require = createRequire(import.meta.url);
const viteRequire = createRequire(require.resolve('vite/package.json'));
const {buildSync} = viteRequire('esbuild');
const {parseAst} = viteRequire('rollup/parseAst');
const memory = new Map();
const key = 'phusa_demo_completed_sessions';
const storage = {
  getItem: name => memory.get(name) ?? null,
  setItem: (name, value) => memory.set(name, value),
  removeItem: name => memory.delete(name),
};
const context = createContext({
  localStorage: storage,
  window: {location: {}},
  // GSAP is imported by the screen registry; no animations run in this test.
  setTimeout: () => 1,
  clearTimeout: () => {},
});

function loadModule(relative) {
  const {outputFiles: [file]} = buildSync({
    entryPoints: [fileURLToPath(new URL(relative, import.meta.url))],
    bundle: true, write: false, format: 'cjs', platform: 'node',
    loader: {'.css': 'empty', '.webp': 'empty', '.png': 'empty', '.svg': 'text'},
    logLevel: 'silent',
  });
  context.module = {exports: {}};
  context.exports = context.module.exports;
  runInContext(file.text, context);
  return context.module.exports;
}

function findSaveCallback(script) {
  let handler;
  function walk(node) {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'CallExpression' && node.callee.type === 'MemberExpression' &&
        node.callee.property.name === 'addEventListener' && node.arguments[0]?.value === 'click' &&
        node.callee.object.type === 'CallExpression' &&
        node.callee.object.callee.property?.name === 'getElementById' &&
        node.callee.object.arguments[0]?.value === 'save-session-btn') {
      assert.equal(handler, undefined, 'one save handler');
      const callback = node.arguments[1];
      assert.equal(callback.type, 'ArrowFunctionExpression');
      handler = script.slice(callback.start, callback.end);
    }
    for (const value of Object.values(node)) {
      if (Array.isArray(value)) value.forEach(walk);
      else if (value && typeof value === 'object') walk(value);
    }
  }
  walk(parseAst(script));
  assert.ok(handler, 'registered workout save handler found');
  return runInContext('(' + handler + ')', context);
}

test('web workout history and progress keep growing beyond ten newly logged sessions', () => {
  const {screens} = loadModule('../src/screens/member.js');
  const {readProgress, duration} = loadModule('../src/screens/progress.js');
  const {weeklyMetrics} = loadModule('../apps/mobile/src/data/progressMetrics.ts');
  const save = findSaveCallback(screens['active-workout'].script);

  const baseCount = readProgress().completed;
  assert.equal(baseCount, 3);
  context.timerEl = {textContent: '20:00'};
  context.exercises = [{name: 'QA lift', sets: [{done: true, weight: 100, reps: 5}]}];
  for (let i = 1; i <= 12; i++) {
    context.sessionTitle = 'QA workout ' + i;
    storage.setItem('phusa_demo_active_session', '{}');
    save();
    assert.equal(storage.getItem('phusa_demo_active_session'), null, 'finish clears active workout');
    const saved = JSON.parse(storage.getItem(key));
    assert.equal(saved.length, i, 'history must retain every session');
    assert.equal(saved.at(0).title, 'QA workout ' + i, 'newest session first');
    assert.equal(saved.at(-1).title, 'QA workout 1', 'oldest existing session retained');
    const {sessions, completed, goal} = readProgress();
    const kg = sessions.reduce((sum, item) => sum + item.volume, 0);
    const minutes = sessions.reduce((sum, item) => sum + duration(item), 0);
    assert.equal(completed, baseCount + i);
    assert.equal(kg, i * 500);
    assert.equal(minutes, i * 20);
    const metrics = weeklyMetrics(completed, goal, kg, minutes);
    assert.equal(metrics.rings[0].value, baseCount + i, 'numeric totals can exceed ring goal');
    assert.equal(metrics.rings[1].value, 14.8 + i * .5);
    assert.equal(metrics.rings[2].value, 145 + i * 20);
    assert.equal(metrics.monthCount, 16 + i);
  }
  // The existing link to progress and detail data are unchanged.
  assert.equal(context.window.location.href, '../progress-tab/ProgressTab.html');
  assert.equal(readProgress().sessions.at(-1).exercises[0].sets[0].weight, 100);
});
