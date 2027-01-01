import { grants } from './admin/access.js';
import { coaches, roster } from './admin/attendance.js';
import { readRows } from './admin/staffDirectory.js';
import { readDesk, byId } from './admin/records.js';
import { contractStatus, shiftStatus } from './staffMetrics.js';

// The desk's unrestricted demo operator is separate from editable directory IDs.
export const operator = {
  id: 0,
  role: 5,
  name: 'Quản lý Riverside',
  start: '05:30',
  end: '22:00',
  note: 'Điều hành cơ sở',
};
export const rolesFor = (actor) => {
  const access = grants(actor);
  const scopes = [];
  if (actor?.role === 5 && access.includes('staff')) scopes.push('manager');
  if (actor?.role === 3 && access.some((a) => ['members', 'qr-scanner', 'schedule'].includes(a)))
    scopes.push('reception');
  if (access.includes('schedule')) {
    if ([0, 1].includes(actor.role)) scopes.push('pt');
    if (actor.role === 2) scopes.push('class');
  }
  // A separate billing surface requires an explicit persisted grant.
  if (access.includes('sales') && actor.access?.includes('sales')) scopes.push('sales');
  return scopes;
};
export function snapshot(storage, memberName) {
  const staff = readRows(storage);
  const db = readDesk(storage, memberName);
  return { staff, db, revision: JSON.stringify([staff, db.version]) };
}
export function scope(snapshot, id, role) {
  const actor = id === 0 ? operator : byId(snapshot.staff, id);
  if (!rolesFor(actor).includes(role)) throw Error('Không có quyền truy cập.');
  return { actor, access: grants(actor), shift: shiftStatus(actor), status: contractStatus(actor) };
}
export function classInfo(slot, staff, db, { cancelled, enrolled }) {
  const coach = byId(staff, coaches[slot.id]);
  const [start, end] = slot.time.split(' – ');
  const covered = coach?.role === 2 && shiftStatus(coach, undefined, start) === 'on' && end <= coach.end;
  const { booked, waiting } = roster(slot, enrolled);
  const marks = db.attendance[slot.key] || {};
  return {
    coach,
    covered,
    booked,
    waiting,
    marks,
    cancelled: cancelled.has(slot.key),
    present: booked.filter((id) => marks[id] === 'present').length,
  };
}
