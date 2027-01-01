import './adminSchedule.css';
import { moveRoster } from '../animations/deskMotion.js';

import scheduleData from '../../apps/mobile/src/data/schedule.json';
import { classes as slots, enrolled, cancelled } from './bookingState.js';
import { byId } from './admin/records.js';
import { coaches, roster } from './admin/attendance.js';
import { esc } from './admin/ui.js';
import { mountDesk } from './admin/desk.js';
import { STAFF_DEMO_TIME as now } from './staffMetrics.js';
import { bookingMix } from './admin/bookingMix.js';
import { classCounts, deskDay, discipline } from './admin/groupClasses.js';

const todayIndex = deskDay(scheduleData.days);
const today = scheduleData.days[todayIndex];
const classes = scheduleData.days.map((date, i) => ({
  date,
  day: i === todayIndex ? 'Hôm nay' : ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'][i],
  sessions: slots.filter((c) => c.date === i),
}));

function dayBlock({ date, day, sessions }, index, db, staff) {
  return `<section class="agenda-day" aria-label="${day} ${date}">
    <h3 ${date === today ? 'aria-current="date"' : ''}><span>${day}</span>${date}</h3>
    <div>
      ${sessions
        .map((slot) => {
          const { time, title, room, capacity: total, key } = slot;
          const instructor = byId(staff, coaches[slot.id])?.name || slot.instructor;
          const [start, end] = time.split(' – ');
          const { booked, waiting, present } = classCounts(slot, enrolled, db.attendance);
          return `
        <button type="button" class="agenda-row" data-status="${waiting ? 'wait' : booked >= total ? 'full' : slot.hoursWarning ? 'restricted' : 'open'}"
          data-subject="${esc(discipline(slot))}"
          data-slot="${key}" data-date="${date}" data-booked="${booked}" aria-haspopup="dialog"
          ${index < todayIndex || (date === today && start < now) ? 'data-past' : ''}>
          <span class="agenda-time">${start}<span> – </span>${end}</span>
          <span class="agenda-title"><strong>${title}</strong><small>${esc(instructor)} · ${room}${db.attendance[key] ? ' · ' + present + ' đến' : ''}</small>
            ${slot.hoursWarning ? `<span class="agenda-hours">${esc(slot.hoursWarning)}</span>` : ''}
          </span>
          <span class="agenda-capacity">
            <span><span class="sr-only">Đã đặt </span>${booked}/${total}</span>
            ${waiting ? `<span>${waiting} chờ</span>` : ''}
            <i style="--booked:${(100 * booked) / total}%"></i>
          </span>
          <span class="cancelled-label" hidden>Đã huỷ</span>
          <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
        </button>`;
        })
        .join('')}
    </div>
  </section>`;
}

export const schedule = `
  <main class="schedule">
    <header>
      <h1 class="font-display">Lịch lớp &amp; PT</h1>
      <button class="op-btn op-jump" type="button">PT 1:1 ↓</button><div class="schedule-week"><span aria-hidden="true" class="material-symbols-outlined">calendar_month</span>28/12/2026 – 03/01/2027</div>
    </header>
    <div class="schedule-columns">
      <section class="agenda">
        <div class="agenda-tools">
          <h2 class="font-section">Lớp nhóm</h2>
          <div role="group" aria-label="Lọc lớp">
            <button type="button" aria-pressed="true" data-show="all">Tất cả</button>
            <button type="button" aria-pressed="false" data-show="open">Còn chỗ</button>
            <button type="button" aria-pressed="false" data-show="wait">Có người chờ</button>
          </div>
        </div>
        <div class="booking-mix"></div>
        <span class="sr-only mix-results" role="status"></span>
        <div class="week-rows" id="week-rows"></div>
        <p class="agenda-empty" hidden>Không có lớp phù hợp.</p>
      </section>
      <section class="pt-agenda" id="admin-pt"></section>
    </div>

    <p id="admin-notify-toast" role="status"></p>
    <dialog class="class-dialog" aria-labelledby="class-name">
      <form method="dialog">
        <button class="dismiss-class" aria-label="Đóng"><span class="material-symbols-outlined" aria-hidden="true">close</span></button>
        <h2 class="font-section" id="class-name"></h2>
        <p id="class-when"></p>
        <p id="class-coach"></p>
        <p class="agenda-hours" hidden></p>
        <p id="class-members"></p>
        <div class="op-roll"></div>
        <p role="alert"></p>
        <button type="button" id="save-attendance">Lưu điểm danh</button>
        <button type="button" id="admin-cancel-class-btn"></button>
      </form>
    </dialog>
  </main>`;

export function mountSchedule(viewport, ctx) {
  let current, db, feedback, record;
  const dialog = viewport.querySelector('.class-dialog');
  const action = dialog.querySelector('#admin-cancel-class-btn');
  const save = dialog.querySelector('#save-attendance');
  const alert = dialog.querySelector('[role=alert]');
  viewport.querySelector('.op-jump').onclick = () => {
    const pt = viewport.querySelector('.pt-agenda');
    pt.scrollIntoView({ block: 'start' });
    pt.querySelector('select')?.focus({ preventScroll: true });
  };
  const filters = viewport.querySelectorAll('[data-show]');
  const mix = viewport.querySelector('.booking-mix');
  const week = classes.flatMap((day) => day.sessions);
  let subject = '';
  let availability = 'all';
  function drawMix() {
    mix.innerHTML = bookingMix(week, enrolled, cancelled);
  }
  mix.onclick = (event) => {
    const item = event.target.closest('[data-discipline]');
    if (!item) return;
    const name = item.dataset.discipline;
    filter('all', name === subject ? '' : name);
    // SVG slices and the native keyboard buttons share a single focus target per discipline.
    const button = [...mix.querySelectorAll('button')].find((b) => b.dataset.discipline === name);
    button.focus({ preventScroll: true });
  };
  const toast = viewport.querySelector('#admin-notify-toast');
  function setCancelled(row, cancel) {
    if (cancel) row.dataset.beforeCancel = row.dataset.status;
    row.dataset.status = cancel ? 'cancelled' : row.dataset.beforeCancel;
    row.querySelector('.agenda-capacity').hidden = cancel;
    row.querySelector('.cancelled-label').hidden = !cancel;
  }
  function draw(snapshot, staff, submitAttendance) {
    record = submitAttendance;
    db = snapshot;
    viewport.querySelector('.week-rows').innerHTML = classes
      .map((day, i) => dayBlock(day, i, db, staff))
      .join('');
    viewport.querySelectorAll('.agenda-row').forEach((row) => {
      if (cancelled.has(row.dataset.slot)) setCancelled(row, true);
    });
    filter(availability, subject);
  }
  function filter(show, name = '') {
    availability = show;
    subject = name;
    let visible = 0;
    mix.querySelectorAll('button').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.discipline === name));
    });
    mix.querySelectorAll('circle[data-discipline]').forEach((arc) => {
      arc.classList.toggle('mix-muted', !!name && arc.dataset.discipline !== name);
    });
    const days = viewport.querySelectorAll('.agenda-day');
    filters.forEach((button) =>
      button.setAttribute('aria-pressed', String(!name && button.dataset.show === show)),
    );
    for (const day of days) {
      const rows = [...day.querySelectorAll('.agenda-row')];
      rows.forEach((row) => {
        row.hidden = name ? row.dataset.subject !== name : show !== 'all' && row.dataset.status !== show;
        if (!row.hidden) visible++;
      });
      day.hidden = rows.every((row) => row.hidden);
    }
    viewport.querySelector('.agenda-empty').hidden = visible > 0;
    viewport.querySelector('.mix-results').textContent = visible + ' buổi' + (name ? ' ' + name : '');
  }
  filters.forEach((button) => button.addEventListener('click', () => filter(button.dataset.show)));

  const fromTile = ctx.previous === 'admin-dashboard' && new URLSearchParams(ctx.search).has('slot');
  viewport.querySelector('.week-rows').onclick = (event) => {
    const row = event.target.closest('.agenda-row');
    if (!row) return;
    if (fromTile) moveRoster(viewport, row, dialog, false, () => openRoster(row));
    else openRoster(row);
  };
  if (fromTile) {
    dialog.style.animation = 'none';
    const dismiss = (event) => {
      event.preventDefault();
      moveRoster(viewport, current, dialog, true, () => dialog.close());
    };
    dialog.addEventListener('cancel', dismiss);
    dialog.querySelector('.dismiss-class').onclick = dismiss;
  }
  function openRoster(row) {
    if (!row) return;
    current = row;
    dialog.dataset.roster = row.dataset.slot;
    const { date, booked, status } = row.dataset;
    const time = row.querySelector('.agenda-time').textContent;
    dialog.querySelector('#class-name').textContent = row.querySelector('strong').textContent;
    dialog.querySelector('#class-when').textContent = date + ' · ' + time;
    dialog.querySelector('#class-coach').textContent = row.querySelector('small').textContent;
    dialog.querySelector('#class-members').textContent =
      status === 'cancelled' ? 'Đã huỷ' : booked + ' hội viên đã đặt';
    const slot = slots.find((s) => s.key === row.dataset.slot);
    const notice = dialog.querySelector('.agenda-hours');
    notice.hidden = !slot.hoursWarning || status === 'cancelled';
    notice.textContent = notice.hidden ? '' : slot.hoursWarning;
    const { booked: ids, waiting } = roster(slot, enrolled);
    save.hidden = slot.date > todayIndex || status === 'cancelled';
    action.hidden =
      row.hasAttribute('data-past') ||
      Object.values(db.attendance[slot.key] || {}).some((v) => v !== 'pending');
    alert.textContent = '';
    const list = dialog.querySelector('.op-roll');
    list.innerHTML =
      status === 'cancelled'
        ? ''
        : [...ids, ...waiting]
            .map((id) => {
              const m = byId(db.members, id);
              const selected = db.attendance[slot.key]?.[id] || 'pending';
              const control = waiting.includes(id)
                ? '<span>Chờ</span>'
                : save.hidden
                  ? '<span>Đã đặt</span>'
                  : `<select data-attend="${id}" aria-label="Điểm danh ${esc(m.name)}">${[
                      ['pending', 'Chưa ghi'],
                      ['present', 'Có mặt'],
                      ['absent', 'Vắng'],
                    ]
                      .map(
                        ([v, name]) =>
                          `<option value="${v}" ${selected === v ? 'selected' : ''}>${name}</option>`,
                      )
                      .join('')}</select>`;
              return `<label>${esc(m.name)}${control}</label>`;
            })
            .join('');
    list.scrollTop = 0;
    action.textContent = status === 'cancelled' ? 'Khôi phục lớp' : 'Huỷ lớp';
    dialog.showModal();
  }
  drawMix();
  const cleanup = mountDesk(viewport, { ...ctx, drawClasses: draw }, 'schedule');
  save.onclick = () => {
    const slot = slots.find((s) => s.key === current.dataset.slot);
    const values = Object.fromEntries(
      [...dialog.querySelectorAll('[data-attend]')].map((el) => [el.dataset.attend, el.value]),
    );
    try {
      record(slot, enrolled, values);
      dialog.close();

      viewport.querySelector('[data-slot="' + slot.key + '"]').focus({ preventScroll: true });
      notify('Đã lưu điểm danh');
    } catch (error) {
      alert.textContent = error.message;
    }
  };

  action.addEventListener('click', () => {
    const cancel = current.dataset.status !== 'cancelled';
    const key = current.dataset.slot;
    if (cancel) cancelled.add(key);
    else cancelled.delete(key);
    setCancelled(current, cancel);
    dialog.close();
    drawMix();
    filter('all', subject);
    notify(cancel ? 'Đã huỷ lớp' : 'Đã khôi phục lớp');
  });
  const target = new URLSearchParams(ctx.search).get('slot');
  const header = viewport.querySelector('.schedule header');
  if (header && target !== null && ctx.previous === 'admin-dashboard' && ctx.back && !viewport.inert) {
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'op-btn';
    back.textContent = '← Tổng quan';
    back.onclick = ctx.back;
    header.prepend(back);
    const row = [...viewport.querySelectorAll('.agenda-row')].find((r) => r.dataset.slot === target);
    if (row) {
      // Keep the dashboard return path near the selected roster on shorter screens.
      filter('all', row.dataset.subject);
      row.focus({ preventScroll: true });
      row.scrollIntoView({ block: 'nearest' });
      openRoster(row);
    } else back.focus();
  }
  function notify(message) {
    toast.textContent = message;
    feedback?.cancel();
    feedback = toast.animate([{ opacity: 1 }, { opacity: 0 }], {
      delay: 2800,
      duration: 160,
      fill: 'forwards',
    });
    feedback.onfinish = () => {
      toast.textContent = '';
    };
  }
  return () => {
    feedback?.cancel();
    cleanup();
  };
}
