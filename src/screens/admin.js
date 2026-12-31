import { brand } from '../brand/index.js';
import { SCREENS } from './registry.js';
import { reception, mountReception } from './reception.js';
import { schedule, mountSchedule } from './adminSchedule.js';
import { staff, mountStaff } from './adminStaff.js';
import { mountDesk } from './admin/desk.js';
import './admin/desk.css';
import { withPermissions } from './admin/preview.js';

const links = [
  ['dashboard', 'dashboard', 'Tổng quan'],
  ['members', 'group', 'Hội viên'],
  ['sales', 'receipt_long', 'Kinh doanh'],
  ['schedule', 'calendar_month', 'Lịch lớp & PT'],
  ['staff', 'fitness_center', 'Nhân sự'],
  ['qr-scanner', 'qr_code_scanner', 'Quét QR'],
];

function sidebar(active) {
  return `<aside class="w-52 shrink-0 min-h-full bg-light-surface-dark text-light-on-surface-dark flex flex-col justify-between p-5">
      <div class="flex flex-col gap-8">
        <div class="flex flex-col gap-0.5">
          ${brand}
          <span class="text-xs font-medium text-soft-sand/80">Quản trị phòng tập</span>
        </div>
        <nav aria-label="Điều hướng quản trị" class="flex flex-col gap-1.5">
          ${links
            .map(
              ([id, icon, label]) => `
            <a href="#admin-${id}" ${active === id ? 'aria-current="page"' : ''} class="min-h-11 px-3.5 rounded-lg text-sm flex items-center gap-2.5 ${active === id ? 'bg-light-surface text-light-surface-dark font-semibold' : 'text-soft-sand hover:bg-light-surface-soil font-medium'}">
              <span class="material-symbols-outlined text-xl" aria-hidden="true">${icon}</span>
              <span>${label}</span>
            </a>`,
            )
            .join('')}
        </nav>
      </div>
      <div class="pt-6 border-t border-light-surface-soil flex flex-col gap-1 text-xs text-soft-sand/80">
        <span class="font-semibold text-light-on-surface-dark">Phù Sa Riverside</span>
        <span class="tabular-nums">05:30 – 22:00</span>
        <span>Ca chiều</span>
      </div>
    </aside>`;
}

function route(id, active = id, content = '<main class="desk-page"></main>', mount) {
  return {
    ...SCREENS['admin-' + id],
    html: `<div class="min-h-full flex bg-light-surface">${sidebar(active)}${content}</div>`,
    mount: withPermissions(id, mount || ((viewport, ctx) => mountDesk(viewport, ctx, id))),
  };
}

export const screens = {
  'admin-dashboard': route('dashboard'),
  'admin-members': route('members'),
  'admin-member-detail': route('member-detail', 'members'),
  'admin-lockers': route('lockers', 'members'),
  'admin-sales': route('sales'),
  'admin-staff': route('staff', 'staff', staff, mountStaff),
  'admin-schedule': route('schedule', 'schedule', schedule, mountSchedule),
  'admin-qr-scanner': {
    ...SCREENS['admin-qr-scanner'],
    html: reception,
    mount: withPermissions('qr-scanner', mountReception),
  },
};
