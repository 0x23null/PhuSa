import test from 'node:test';
import assert from 'node:assert/strict';
import schedule from '../apps/mobile/src/data/schedule.json' with { type: 'json' };
import { roster } from '../src/screens/admin/attendance.js';
import { classCounts, deskDay, featuredClass } from '../src/screens/admin/groupClasses.js';

const day = deskDay(schedule.days);
const slots = schedule.week.flatMap((ids, date) =>
  ids.map((i) => ({ ...schedule.classes[i], date, key: date + '-' + i })),
);
const pick = (now, cancelled = []) => featuredClass(slots.toReversed(), day, new Set(cancelled), now);

test('Desk clock selects today’s current or next group class even in an unsorted week', () => {
  assert.equal(day, 1);
  assert.equal(pick().key, '1-2');
  assert.equal(pick('07:30').key, '1-0');
  assert.equal(pick('08:00').key, '1-1');
  assert.equal(pick('19:30').key, '1-2');
  assert.equal(featuredClass(slots, deskDay([]), new Set()), undefined);
  assert.equal(featuredClass([], day, new Set()), undefined);
});

test('Skip a cancelled class for the next active one, retain the final cancellation for restoration', () => {
  assert.equal(pick('07:05', ['1-0']).key, '1-1');
  assert.equal(pick('10:00', ['1-1']).key, '1-2');
  assert.equal(pick('18:02', ['1-2']).key, '1-2');
  assert.equal(pick('21:00', ['1-2']).key, '1-1');
  assert.equal(pick('21:00', ['1-0', '1-1', '1-2']).key, '1-2');
});

test('Only enrolled participants consume seats and count as present', () => {
  const slot = pick();
  const enrolled = new Set();
  const id = roster(slot, enrolled).booked[0];
  const marks = { [slot.key]: { [id]: 'present', '0842': 'present', unknown: 'present' } };
  const counts = (s) => classCounts(s, enrolled, marks);
  assert.deepEqual(counts(slot), { booked: 7, waiting: 0, present: 1 });
  enrolled.add(slot.key);
  assert.deepEqual(counts(slot), { booked: 8, waiting: 0, present: 2 });
  assert.deepEqual(counts({ ...slot, full: true }), { booked: 12, waiting: 4, present: 1 });
  assert.deepEqual(counts({ ...slot, spotsLeft: 1 }), { booked: 12, waiting: 0, present: 2 });
  enrolled.delete(slot.key);
  assert.deepEqual(counts({ ...slot, spotsLeft: slot.capacity }), { booked: 0, waiting: 0, present: 0 });
});
