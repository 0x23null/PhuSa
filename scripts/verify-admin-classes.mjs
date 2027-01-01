import test from 'node:test';
import assert from 'node:assert/strict';
import schedule from '../apps/mobile/src/data/schedule.json' with { type: 'json' };
import { roster } from '../src/screens/admin/attendance.js';
import { classCounts, deskDay, featuredClass, weeklyBookings } from '../src/screens/admin/groupClasses.js';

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

test('Weekly composition counts booked seats across formats with contiguous arc boundaries', () => {
  const week = slots.map((s) => ({ ...s, full: s.key === '3-1' }));
  const enrolled = new Set(['3-2']);
  const mix = () => weeklyBookings(week, enrolled, new Set());
  assert.deepEqual(mix(), {
    total: 159,
    groups: [
      { name: 'Yoga', count: 71, start: 0 },
      { name: 'Zumba', count: 40, start: 71 },
      { name: 'Pilates', count: 48, start: 111 },
    ],
  });
  enrolled.add('3-1'); // Another person in the queue cannot consume a seat.
  assert.equal(mix().total, 159);
  enrolled.add('1-2');
  assert.equal(mix().total, 160);
  assert.equal(mix().groups[0].count, 72);
  const cancelled = weeklyBookings(week, enrolled, new Set(['1-2', '3-1']));
  assert.equal(cancelled.total, 140);
  assert.deepEqual(
    cancelled.groups.map((g) => g.count),
    [64, 40, 36],
  );
  assert.deepEqual(
    cancelled.groups.map((g) => g.start),
    [0, 64, 104],
  );
});

test('Empty week, zero seats, a single discipline and cancellations preserve meaningful filters', () => {
  const empty = new Set();
  assert.deepEqual(weeklyBookings([], empty, empty), { total: 0, groups: [] });
  const allCancelled = weeklyBookings(slots, empty, new Set(slots.map((s) => s.key)));
  assert.equal(allCancelled.total, 0);
  assert.equal(allCancelled.groups.length, 3);
  assert.ok(allCancelled.groups.every((g) => g.start === 0 && g.count === 0));
  const single = weeklyBookings(
    [
      { ...slots[0], spotsLeft: slots[0].capacity },
      { ...slots[1], category: 'Mobility' },
    ],
    empty,
    empty,
  );
  assert.deepEqual(single, {
    total: 7,
    groups: [
      { name: 'Yoga', count: 0, start: 0 },
      { name: 'Mobility', count: 7, start: 0 },
    ],
  });
});
