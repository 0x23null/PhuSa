import { STAFF_DEMO_DATE, STAFF_DEMO_TIME } from '../staffMetrics.js';
import { roster } from './attendance.js';

// The booking keys use offsets into the shared Monday–Sunday schedule.
export const deskDay = (days) => days.indexOf(STAFF_DEMO_DATE.slice(5).split('-').reverse().join('/'));

export function classCounts(slot, enrolled, attendance) {
  const { booked, waiting } = roster(slot, enrolled);
  const marks = attendance[slot.key] || {};
  const present = booked.filter((id) => marks[id] === 'present').length;
  return { booked: booked.length, waiting: waiting.length, present };
}

export function featuredClass(slots, day, cancelled, now = STAFF_DEMO_TIME) {
  const today = slots.filter((s) => s.date === day).sort((a, b) => a.time.localeCompare(b.time));
  const remaining = today.filter((s) => s.time.split(' – ')[1] > now);
  const active = (slot) => !cancelled.has(slot.key);
  // Keep a cancelled slot reachable for restoration if nothing else is coming up.
  return remaining.find(active) ?? remaining[0] ?? today.findLast(active) ?? today.at(-1);
}
