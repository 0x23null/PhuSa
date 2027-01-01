import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initial, key } from '../src/screens/admin/staffDirectory.js';
import { scope, rolesFor, snapshot, classInfo } from '../apps/mobile/src/staff/scope.js';
import schedule from '../apps/mobile/src/data/schedule.json' with { type: 'json' };
import { scheduleSlots } from '../apps/mobile/src/staff/slots.js';
const classes = scheduleSlots(schedule),
  enrolled = new Set(['3-2']),
  cancelled = new Set();

function setup() {
  const data = new Map();
  const storage = {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
    removeItem: (k) => data.delete(k),
  };
  const load = () => snapshot(storage, 'Hải');
  return { storage, load };
}
test('Only explicit stored sales grants open billing, expiry and suspension override grants', () => {
  const { load, storage } = setup();
  assert.deepEqual(rolesFor(initial[5]), ['reception']);
  assert.throws(() => scope(load(), 6, 'sales'));
  assert.throws(() => scope(load(), 7, 'pt'));
  const staff = initial.map((r) => ({ ...r, access: ['sales'], paused: r.id === 3 }));
  storage.setItem(key, JSON.stringify(staff));
  assert.equal(scope(load(), 6, 'sales').actor.id, 6);
  for (const id of [3, 7, 44]) assert.throws(() => scope(load(), id, 'sales'));
});
test('Tuesday yoga stays assigned by ID through rename and separates coverage from current shift', () => {
  const { load, storage } = setup();
  storage.setItem(key, JSON.stringify(initial.map((r) => ({ ...r, name: 'Cùng tên' }))));
  const s = load();
  const info = classes
    .filter((c) => c.date === 1)
    .map((c) => [c.key, classInfo(c, s.staff, s.db, { enrolled, cancelled })])
    .filter(([, i]) => i.coach.id === 5);
  assert.deepEqual(
    info.map(([k, i]) => [k, i.covered]),
    [
      ['1-0', false],
      ['1-2', true],
    ],
  );
  assert.equal(scope(s, 5, 'class').shift, 'on');
  assert.notDeepEqual(info[0][1].booked, info[1][1].booked);
});

import { execute } from '../apps/mobile/src/staff/operations.js';
import { storeKey, byId } from '../src/screens/admin/records.js';
const env = { classes, enrolled, cancelled, name: 'Hải' };
function workplace() {
  const { load, storage } = setup();
  const act = (id, role, cmd, data, revision = load().revision) =>
    execute(storage, env, { id, role, revision }, cmd, data);
  return { load, storage, act };
}
test('Reception shares actual locker, visit and appointments but cannot collect or complete', () => {
  const { load, act } = workplace();
  act(6, 'reception', 'assign', { member: '0842', locker: 'A01' });
  assert.equal(load().db.lockers[0].member, '0842');
  act(6, 'reception', 'release', { member: '0842', locker: 'A01' });
  act(6, 'reception', 'visit', { member: '0842' });
  assert.deepEqual(load().db.entries, ['0842']);
  assert.throws(() => act(6, 'reception', 'visit', { member: '0675' }));
  assert.throws(() => act(6, 'reception', 'pay', { order: 'HD-103', amount: 1, method: 'Thẻ' }));
  assert.throws(() => act(6, 'reception', 'complete', { session: '17:00' }));
  act(6, 'reception', 'book', { member: '0911', coach: 1, time: '19:30' });
  assert.ok(load().db.sessions.some((s) => s.member === '0911' && s.coach === 1));
});
test('Scoped PT notes, stale session, credit debit and manager settlement', () => {
  const { load, act } = workplace();
  const ref = { session: '18:30', text: 'Squat 50 kg' };
  const stale = load().revision;
  assert.throws(() => act(1, 'pt', 'note', ref));
  act(3, 'pt', 'note', ref);
  assert.throws(() => act(3, 'pt', 'arrive', ref, stale));
  act(3, 'pt', 'arrive', ref);
  act(3, 'pt', 'complete', ref);
  assert.throws(() => act(3, 'pt', 'complete', ref));
  assert.equal(byId(load().db.members, '0824').credits, 4);
  assert.equal(byId(load().db.sessions, '18:30').coachNote, ref.text);
  act(0, 'manager', 'settle', { coach: 3 });
  assert.throws(() => act(0, 'manager', 'settle', { coach: 3 }));
  assert.throws(() => act(0, 'manager', 'renew', { coach: 2 }));
  act(0, 'manager', 'renew', { coach: 1 });
  assert.equal(load().staff[0].agreements.length, 1);
  assert.throws(() => act(0, 'manager', 'renew', { coach: 1 }));
});
test('Sale provisioning is explicit, persisted and revocable', () => {
  const { load, act, storage } = workplace();
  assert.throws(() => act(6, 'reception', 'saleSeat'));
  act(0, 'manager', 'saleSeat');
  const staff = load().staff;
  const sale = staff.at(-1);
  const pay = () => act(sale.id, 'sales', 'pay', { order: 'HD-103', amount: 50000, method: 'Thẻ' });
  pay();
  assert.equal(JSON.parse(storage.getItem(storeKey)).receipts[0].amount, 50000);
  sale.access = [];
  storage.setItem(key, JSON.stringify(staff));
  assert.throws(pay);
});
test('Group attendance cannot cross coaches or edit cancelled or future sessions', () => {
  const { load, act } = workplace();
  for (const slot of classes.filter((c) => ['1-0', '1-2'].includes(c.key))) {
    const info = classInfo(slot, load().staff, load().db, env);
    const payload = { slot: slot.key, marks: Object.fromEntries(info.booked.map((k) => [k, 'present'])) };
    assert.throws(() => act(4, 'class', 'roll', payload));
    assert.throws(() => act(9, 'class', 'roll', payload));
    cancelled.add(slot.key);
    assert.throws(() => act(5, 'class', 'roll', payload));
    cancelled.delete(slot.key);
    act(5, 'class', 'roll', payload);
    assert.deepEqual(load().db.attendance[slot.key], payload.marks);
  }
  assert.throws(() => act(4, 'class', 'roll', { slot: '3-1' }));
});

import { workspace } from '../apps/mobile/src/staff/workspace.js';
function launch(extra = {}) {
  const { load, storage } = setup();
  const app = workspace(storage, { ...env, days: schedule.days, ...extra });
  app.view();
  return { ...app, load, storage };
}
const content = (page) => JSON.stringify(page.blocks);
test('Only visible destinations are callable, switching invalidates handlers and forged routes cannot select an actor', () => {
  const { run, view } = launch({ deepLink: true });
  assert.ok(view().issue);
  assert.match(content(run('as:class:5')), /Ngoài giờ đã khai báo/);
  assert.ok(run('roster:1-1').issue);
  assert.ok(run('roster:0-3').issue);
  assert.match(content(run('roster:1-0')), /07:00/);
  run('switch');
  assert.ok(run('do:roll').issue);
  assert.doesNotMatch(content(run('as:reception:6')), /Ghi nhận thu|Công nợ/);
  assert.ok(run('payment:HD-103').issue);
  run('switch');
  assert.match(content(run('as:class:4')), /3 chờ/);
  assert.match(content(run('roster:3-1')), /Danh sách chờ/);
});
test('Changing staff grants or pausing a coach leaves no usable controls or client data', () => {
  const { run, storage, load } = launch();
  run('as:pt:3');
  assert.ok(run('session:17:00').issue);
  run('session:18:30');
  const staff = load().staff;
  staff[2].paused = true;
  storage.setItem(key, JSON.stringify(staff));
  const denied = run('do:arrive');
  assert.ok(denied.issue);
  assert.deepEqual(denied.blocks, []);
  assert.equal(byId(load().db.sessions, '18:30').state, 'Đã đặt');
});
test('Workspace confirmation resets only desk storage and initial fixtures are unchanged', () => {
  const { run, storage, load } = launch();
  storage.setItem('phusa_mobile_demo_state_v1', 'member');
  run('as:manager:0');
  run('saleSeat:');
  run('do:saleSeat');
  assert.equal(load().staff.length, 10);
  run('switch');
  run('reset:');
  run('confirm-reset');
  assert.equal(load().staff.length, 9);
  assert.equal(storage.getItem('phusa_mobile_demo_state_v1'), 'member');
  assert.deepEqual(launch({ restricted: () => true }).view().blocks, []);
});

test('Reception follows the selected free locker and loses directory access on grant change', () => {
  const { run, load, storage, view } = launch();
  run('as:reception:6');
  run('lockers:');
  run('members:A07');
  const detail = run('member:0842');
  assert.equal(detail.blocks.find((b) => b.name === 'locker').value, 'A07');
  const rows = load().staff;
  rows[5].access = ['schedule'];
  storage.setItem(key, JSON.stringify(rows));
  assert.deepEqual(view().blocks, []);
  assert.ok(run('do:assign', { locker: 'A07' }).issue);
  assert.equal(load().db.lockers[6].member, '');
  assert.equal(run('back').title, 'Chọn ca demo');
});
test('Cancellation is visible, excludes today count and never exposes attendance', () => {
  const { run } = launch({ cancelled: new Set(['1-2']) });
  const home = run('as:class:5');
  assert.match(content(home), /1 lớp hôm nay/);
  const roster = run('roster:1-2');
  assert.match(content(roster), /Đã huỷ/);
  assert.doesNotMatch(content(roster), /do:roll/);
  assert.ok(run('do:roll').issue);
});
