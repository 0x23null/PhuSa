import { contractStatus } from '../staffMetrics.js';

// Only the demo's current tab changes identity. The staff record stores the grant.
export const areas = {
  members: 'Hội viên & tủ đồ',
  'qr-scanner': 'Quét QR',
  schedule: 'Lịch & điểm danh',
  sales: 'Hợp đồng, thu tiền & bán hàng',
  staff: 'Quản lý nhân sự',
};
export const previewKey = 'phusa_riverside_preview_staff';
export const allAreas = Object.keys(areas);
export function defaults(role) {
  if (role === 5) return allAreas;
  if (role === 3) return ['members', 'qr-scanner', 'schedule'];
  if (role <= 2) return ['schedule'];
  return [];
}
export function grants(row) {
  if (!row || ['Tạm ngưng', 'Hết hạn'].includes(contractStatus(row))) return [];
  return row.access ?? defaults(row.role);
}
export function permitted(rights, view) {
  if (view === 'dashboard') return rights.length === allAreas.length;
  if (['lockers', 'member-detail'].includes(view)) return rights.includes('members');
  return rights.includes(view);
}
export function permissionsValid(access) {
  return (
    Array.isArray(access) &&
    new Set(access).size === access.length &&
    access.every((id) => allAreas.includes(id))
  );
}
