import { ptWarning } from '../../apps/mobile/src/data/ptHours.ts';
import { deskSlots } from '../../apps/mobile/src/staff/deskSlots.ts';
const enrolled = new Set(['3-2']);
const pt = new Set(['09:00, T7 · 02/01 với Trần Quốc Anh']);
let ptCredits = 7;
const remaining = () => ptCredits - pt.size;
export function ptKey(name, day, time) {
  return `${time}, ${day} với ${name}`;
}

export function addPtBooking(name, day, time) {
  if (ptWarning(name, day, time) || remaining() <= 0) return false;
  const key = ptKey(name, day, time);
  if (pt.has(key)) return false;
  pt.add(key);
  return true;
}

export function creditPtSessions(count) {
  if (Number.isInteger(count) && count > 0) ptCredits += count;
}
const classes = deskSlots();
export const cancelled = new Set();
export { classes, enrolled, pt, remaining };
