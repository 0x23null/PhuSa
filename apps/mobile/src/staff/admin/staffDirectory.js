import { permissionsValid } from './access.js';
import { validShift } from '../staffMetrics.js';
const key = 'phusa_staff_riverside_v1';
const roles = ['PT tự do', 'PT nội bộ', 'Huấn luyện viên lớp', 'Lễ tân', 'Kỹ thuật', 'Quản lý', 'Vệ sinh', 'Sale'];
// Same demo clock and people as the reception and schedule views.
const initial = [
  ['Lê Đức Thắng', 0, '14:00', '21:30', '2027-01-04', 'Sức mạnh · PT 1:1'],
  ['Nguyễn Mai Linh', 1, '07:00', '15:00', '', 'Phục hồi · PT 1:1'],
  ['Trần Quốc Anh', 0, '09:00', '20:00', '2027-03-31', 'Kỹ thuật squat · PT 1:1'],
  ['Phạm Thảo Vy', 2, '08:00', '16:00', '', 'Pilates'],
  ['Nguyễn Minh Anh', 2, '14:00', '21:30', '', 'Yoga'],
  ['Vũ Khánh An', 3, '14:00', '22:00', '', 'Quầy lễ tân'],
  ['Phan Tuấn Kiệt', 0, '07:00', '12:00', '2026-12-20', 'Thể lực · PT 1:1'],
  ['Trần Hoàng Nam', 4, '12:00', '20:00', '', 'Bảo trì thiết bị'],
  ['Lý Bảo Ngọc', 2, '16:00', '21:00', '', 'Zumba'],
].map(([name, role, start, end, expiry, note], i) => ({
  id: i + 1,
  name,
  role,
  start,
  end,
  expiry,
  note,
  phone: '09000000' + (10 + i),
  paused: false,
}));
function readRows(storage = localStorage) {
  const raw = storage.getItem(key);
  if (raw === null) return initial.map(row => ({ ...row }));
  const parsed = JSON.parse(raw);
  if (
    !Array.isArray(parsed) ||
    !parsed.length ||
    !parsed.every(
      (r) =>
        r &&
        Number.isSafeInteger(r.id) &&
        r.id > 0 &&
        (r.access === undefined || permissionsValid(r.access)) &&
        Number.isInteger(r.role) &&
        roles[r.role] &&
        typeof r.name === 'string' &&
        r.name.trim() &&
        typeof r.phone === 'string' &&
        typeof r.expiry === 'string' &&
        typeof r.note === 'string' &&
        typeof r.paused === 'boolean' &&
        validShift(r.start, r.end),
    ) ||
    new Set(parsed.map((r) => r.id)).size !== parsed.length
  ) {
    throw new Error('Invalid saved staff data');
  }
  return parsed;
}
export { initial, key, roles, readRows };
