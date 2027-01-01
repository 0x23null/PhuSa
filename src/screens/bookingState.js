import { scheduleSlots } from '../../apps/mobile/src/staff/slots.js';
import schedule from '../../apps/mobile/src/data/schedule.json';
const enrolled = new Set(['3-2']);
const pt = new Set(['09:00, T7 · 02/01 với Trần Quốc Anh']);
let ptCredits = 7;
const remaining = () => ptCredits - pt.size;
export function creditPtSessions(count) {
  if (Number.isInteger(count) && count > 0) ptCredits += count;
}
const classes = scheduleSlots(schedule);
export const cancelled = new Set();
export { classes, enrolled, pt, remaining };
