import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initial, key } from '../src/screens/admin/staffDirectory.js';
import { scope, rolesFor, snapshot, classInfo } from '../apps/mobile/src/staff/scope.js';
import schedule from '../apps/mobile/src/data/schedule.json' with {type:'json'};
import {scheduleSlots} from '../apps/mobile/src/staff/slots.js';
const classes=scheduleSlots(schedule), enrolled=new Set(['3-2']), cancelled=new Set();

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
