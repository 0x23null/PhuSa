'use strict';
// React components and staff actions are real; use a minimal in-memory host renderer
// and mock AsyncStorage. The React reconciler is already a mobile dependency.
const path = require('path'),
  Module = require('module'),
  assert = require('assert/strict');
const dir = path.resolve(__dirname, '../apps/mobile'),
  npm = Module.createRequire(dir + '/package.json');
const react = npm('react'),
  Reconciler = npm('react-reconciler');
const e = react.createElement,
  noop = () => {};
const remove = (p, c) => {
  let i = p.children.indexOf(c);
  if (i >= 0) p.children.splice(i, 1);
};
const add = (p, c, b) => {
  remove(p, c);
  if (b) p.children.splice(p.children.indexOf(b), 0, c);
  else p.children.push(c);
};
const node = (type, props) => ({ type, props, children: [] });
const hostContext = {},
  constants = npm('react-reconciler/constants');
let priority = 0;
let commits = 0;
const r = Reconciler({
  supportsMutation: true,
  isPrimaryRenderer: true,
  getRootHostContext: () => hostContext,
  getChildHostContext: () => hostContext,
  getPublicInstance: (n) => ({ ...n, scrollTo: noop }),
  prepareForCommit: () => null,
  resetAfterCommit: () => { commits++; },
  createInstance: node,
  createTextInstance: (value) => ({ type: '#text', value }),
  appendInitialChild: add,
  finalizeInitialChildren: () => false,
  shouldSetTextContent: () => false,
  scheduleTimeout: setTimeout,
  cancelTimeout: clearTimeout,
  noTimeout: -1,
  appendChild: add,
  appendChildToContainer: add,
  removeChild: remove,
  removeChildFromContainer: remove,
  insertBefore: add,
  insertInContainerBefore: add,
  clearContainer: (n) => {
    n.children.length = 0;
  },
  commitUpdate: (n, type, old, p) => {
    n.props = p;
  },
  commitTextUpdate: (n, old, v) => {
    n.value = v;
  },
  detachDeletedInstance: noop,
  setCurrentUpdatePriority: (p) => (priority = p),
  getCurrentUpdatePriority: () => priority,
  resolveUpdatePriority: () => priority || constants.DefaultEventPriority,
  maySuspendCommit: () => false,
  preloadInstance: () => true,
  getInstanceFromNode: () => null,
  getInstanceFromScope: () => null,
  NotPendingTransition: null,
  HostTransitionContext: react.createContext(null),
  resetFormInstance: noop,
});
const rootHost = node('root', {});
const fail = (err) => {
  throw err;
};
const root = r.createContainer(rootHost, 1, null, false, null, '', fail, fail, fail, noop);
// Bundle the actual screen and native desk. Stub platform primitives, router and provider boundary.
const { buildSync } = require('esbuild');
const bundle = buildSync({
  entryPoints: [dir + '/app/staff-workspace.tsx'],
  bundle: true,
  write: false,
  platform: 'node',
  format: 'cjs',
  jsx: 'transform',
  loader: { '.webp': 'empty' },
  external: [
    'react',
    'react-native',
    '@react-native-async-storage/async-storage',
    'react-native-safe-area-context',
    'expo-router',
    '@/components/*',
    '@/state/AppStateContext',
    '@/theme/tokens',
  ],
}).outputFiles[0];
const staffKey = 'phusa_mobile_staff_v1',
  memberKey = 'phusa_mobile_demo_state_v1';
const data = new Map([[memberKey, 'member']]);
let query = { id: '3' },
  back,
  exits = 0,
  failWrite = false;
const storage = {
  getItem: async (k) => data.get(k) ?? null,
  setItem: async (k, v) => {
    if (failWrite) throw Error('quota');
    data.set(k, v);
  },
  removeItem: async (k) => data.delete(k),
};
const state = {
  hydrated: true,
  isSignedIn: true,
  member: { fullName: 'Hải' },
  classes: [{ id: 'yoga-phuc-hoi', dayIndex: 3, isBooked: true }],
};
const mocks = {
  react,
  'react-native': {
    BackHandler: {
      addEventListener: (_, fn) => {
        back = fn;
        return { remove: noop };
      },
    },
    Keyboard: { dismiss: noop },
    Platform: { OS: 'android' },
    StyleSheet: { create: (x) => x },
    ...Object.fromEntries(
      ['View', 'Text', 'TextInput', 'Image', 'ScrollView', 'KeyboardAvoidingView', 'Pressable'].map((k) => [
        k,
        k,
      ]),
    ),
  },
  '@react-native-async-storage/async-storage': storage,
  'react-native-safe-area-context': { SafeAreaView: 'SafeAreaView' },
  'expo-router': {
    useLocalSearchParams: () => query,
    useRouter: () => ({ back: () => exits++, canGoBack: () => true }),
  },
  '@/components/Icon': { Icon: 'Icon' },
  '@/components/PhusaLogo': { PhusaLogo: 'Logo' },
  '@/theme/tokens': { fonts: {} },
  '@/state/AppStateContext': { useAppState: () => state },
};
const mod = { exports: {} };
new Function('module', 'exports', 'require', bundle.text)(mod, mod.exports, (k) => mocks[k] ?? npm(k));
const Screen = mod.exports.default;
const walk = (n) => [n, ...(n.children || []).flatMap(walk)];
const nodes = () => walk(rootHost);
const text = () =>
  nodes()
    .map((n) => n.value || '')
    .join(' ');
const get = (id) => nodes().find((n) => n.props?.testID === id);
const waitFor = async (ready, description) => {
  const deadline = performance.now() + 3000;
  while (!ready()) {
    if (performance.now() >= deadline) assert.fail(`Timed out waiting for ${description} / ${text()}`);
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
};
const flush = async (fn, description = 'staff render') => {
  const previous = commits;
  const previousExits = exits;
  r.flushSyncFromReconciler(fn);
  // Actions read storage before updating React. Exit navigates without rendering.
  await waitFor(() => commits > previous || exits > previousExits, description);
};
const mount = async () => {
  r.flushSyncFromReconciler(() => r.updateContainer(e(Screen), root, null));
  // A denied screen also contains the picker. Wait for the new query's actual result.
  const denied = () => text().includes('Không có quyền');
  if (Object.keys(query).length) await waitFor(denied, 'query denial');
  else await waitFor(() => get('as:pt:3') && !denied(), 'role picker');
};
const click = async (...ids) => {
  for (const id of ids) {
    assert.ok(get(id), id + ' / ' + text());
    await flush(() => get(id).props.onPress(), id);
  }
};
const db = () => JSON.parse(JSON.parse(data.get(staffKey)).phusa_riverside_desk_v1);
(async () => {
  await mount();
  assert.match(text(), /Không có quyền/);
  assert.ok(!get('session:18:30'));
  query = {};
  await mount();
  assert.doesNotMatch(text(), /DEMO · 29\/12/);
  await click('deny:7');
  assert.match(text(), /Không có quyền/);
  await click('as:class:5');
  assert.ok(nodes().some((n) => n.value === 'Hôm nay · 29/12'));
  assert.ok(!get('roster:1-1'));
  assert.ok(get('roster:1-2'));
  const hoursWarning = 'Ngoài giờ mở cửa · 07:00 – 19:00';
  assert.equal(text().split(hoursWarning).length, 2);
  await click('roster:4-2');
  assert.ok(text().includes(hoursWarning));
  assert.doesNotMatch(text(), /Ngoài giờ đã khai báo/);
  assert.ok(!get('do:roll'));
  await click('back', 'roster:1-0');
  assert.match(text(), /Ngoài giờ đã khai báo/);
  await flush(() =>
    nodes()
      .find((n) => n.props?.accessibilityLabel?.endsWith('· Có mặt'))
      .props.onPress(),
  );
  await click('do:roll');
  assert.ok(Object.values(db().attendance['1-0']).includes('present'));
  await flush(() => back());
  await click('roster:1-2');
  assert.doesNotMatch(text(), /Ngoài giờ/);
  await click('back', 'roster:3-2');
  assert.match(text(), /Hải/);
  await click('switch', 'as:manager:0');
  assert.ok(nodes().some((n) => n.value === 'Phân công lớp'));
  assert.ok(text().includes('Yoga phục hồi · 01/01') && text().includes(hoursWarning));
  await click('person:5');
  assert.ok(text().includes(hoursWarning));
  await click('switch', 'as:reception:6');
  assert.ok(nodes().some((n) => n.value === 'Lịch PT'));
  assert.ok(!text().includes(hoursWarning));
  await click('members:', 'member:0842', 'do:visit', 'do:assign', 'do:book');
  assert.ok(db().entries.includes('0842'));
  assert.ok(db().lockers.some((l) => l.member === '0842'));
  assert.equal(db().sessions.length, 5);
  await click('switch', 'as:pt:3');
  assert.ok(nodes().some((n) => n.value === 'Khách của tôi'));
  assert.ok(!get('session:17:00'));
  await click('session:18:30', 'do:arrive', 'do:complete');
  assert.ok(!get('do:complete'));
  await flush(() =>
    nodes()
      .find((n) => n.type === 'TextInput')
      .props.onChangeText('Squat 45 kg'),
  );
  await click('do:note');
  assert.equal(db().sessions.find((s) => s.id === '18:30').coachNote, 'Squat 45 kg');
  await click(
    'switch',
    'as:manager:0',
    'person:1',
    'renew:1',
    'do:renew',
    'back',
    'person:3',
    'settle:3',
    'do:settle',
    'back',
    'saleSeat:',
    'do:saleSeat',
    'switch',
    'as:sales:10',
    'payment:HD-103',
    'do:pay',
  );
  assert.equal(db().receipts[0].order, 'HD-103');
  await click('exit');
  assert.equal(exits, 1);
  await flush(() => r.updateContainer(null, root, null));
  await mount();
  await click('as:pt:3', 'session:18:30');
  assert.equal(nodes().find((n) => n.type === 'TextInput').props.value, 'Squat 45 kg');
  await click('switch', 'reset:', 'confirm-reset');
  assert.ok(!data.has(staffKey));
  assert.equal(data.get(memberKey), 'member');
  failWrite = true;
  await click('as:manager:0', 'saleSeat:', 'do:saleSeat');
  assert.match(text(), /Không thể cập nhật/);
  assert.ok(!data.has(staffKey));
  console.log(
    'PASS mounted Expo staff roles, query denial, hardware back, local mutations, remount, reset, storage failure and isolation',
  );
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
