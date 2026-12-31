import './adminSchedule.css';

import scheduleData from '../../apps/mobile/src/data/schedule.json';
import { classes as slots, enrolled, cancelled } from './bookingState.js';
import { mountDesk } from './admin/desk.js';
import { STAFF_DEMO_TIME as now } from './staffMetrics.js';
const today = scheduleData.days[1];
const classes = scheduleData.days.map((date, i) => ({
  date, day: ['Thứ Hai','Hôm nay','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'][i],
  sessions: slots.filter(c => c.date === i),
}));

function dayBlock({ date, day, sessions }, index) {
  const todayIndex = classes.findIndex(entry => entry.date === today);
  return `<section class="agenda-day" aria-label="${day} ${date}">
    <h3 ${date === today ? 'aria-current="date"' : ''}><span>${day}</span>${date}</h3>
    <div>
      ${sessions.map(({time, title, instructor, room, capacity:total, key, full, spotsLeft}) => {
        const [start,end] = time.split(' – ');
        const booked = full ? total : total - spotsLeft + Number(enrolled.has(key));
        const waiting = full ? 3 + Number(enrolled.has(key)) : 0;
        return `
        <button type="button" class="agenda-row" data-status="${waiting ? 'wait' : 'open'}"
          data-slot="${key}" data-date="${date}" data-booked="${booked}" aria-haspopup="dialog"
          ${index < todayIndex || (date === today && start < now) ? 'data-past' : ''}>
          <span class="agenda-time">${start}<span> – </span>${end}</span>
          <span class="agenda-title"><strong>${title}</strong><small>${instructor} · ${room}</small></span>
          <span class="agenda-capacity">
            <span><span class="sr-only">Đã đặt </span>${booked}/${total}</span>
            ${waiting ? `<span>${waiting} chờ</span>` : ''}
            <i style="--booked:${100 * booked / total}%"></i>
          </span>
          <span class="cancelled-label" hidden>Đã huỷ</span>
          <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
        </button>`}).join('')}
    </div>
  </section>`;
}

export const schedule = `
  <main class="schedule">
    <header>
      <h1 class="font-display">Lịch lớp &amp; PT</h1>
      <div class="schedule-week"><span aria-hidden="true" class="material-symbols-outlined">calendar_month</span>28/12/2026 – 03/01/2027</div>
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
        <div class="week-rows"></div>
        <p class="agenda-empty" hidden>Không có lớp phù hợp.</p>
      </section>
      <section class="pt-agenda">      </section>
    </div>

    <p id="admin-notify-toast" role="status"></p>
    <dialog class="class-dialog" aria-labelledby="class-name">
      <form method="dialog">
        <button class="dismiss-class" aria-label="Đóng"><span class="material-symbols-outlined" aria-hidden="true">close</span></button>
        <h2 class="font-section" id="class-name"></h2>
        <p id="class-when"></p>
        <p id="class-coach"></p>
        <p id="class-members"></p>
        <button type="button" id="admin-cancel-class-btn"></button>
      </form>
    </dialog>
  </main>`;

export function mountSchedule(viewport, ctx) {
  viewport.querySelector('.week-rows').innerHTML=classes.map(dayBlock).join('');
  const cleanup=mountDesk(viewport,ctx,'schedule');
  function setCancelled(row,cancel){
    if(cancel) row.dataset.beforeCancel=row.dataset.status;
    row.dataset.status=cancel?'cancelled':row.dataset.beforeCancel;
    row.querySelector('.agenda-capacity').hidden=cancel;
    row.querySelector('.cancelled-label').hidden=!cancel;
  }
  viewport.querySelectorAll('.agenda-row').forEach(row=>{
    if(cancelled.has(row.dataset.slot)) setCancelled(row,true);
  });
  const filters = viewport.querySelectorAll('[data-show]');
  const days = viewport.querySelectorAll('.agenda-day');
  const dialog = viewport.querySelector('.class-dialog');
  const action = dialog.querySelector('#admin-cancel-class-btn');
  const toast = viewport.querySelector('#admin-notify-toast');
  let current;
  let feedback;
  function filter(show) {
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.show === show)));
    for (const day of days) {
      const rows = [...day.querySelectorAll('.agenda-row')];
      rows.forEach(row => { row.hidden = show !== 'all' && row.dataset.status !== show; });
      day.hidden = rows.every(row => row.hidden);
    }
    viewport.querySelector('.agenda-empty').hidden = [...days].some(day => !day.hidden);
  }
  filters.forEach(button => button.addEventListener('click', () => filter(button.dataset.show)));

  viewport.querySelectorAll('.agenda-row').forEach(row => row.addEventListener('click', () => {
    current = row;
    const { date, booked, status } = row.dataset;
    const time = row.querySelector('.agenda-time').textContent;
    dialog.querySelector('#class-name').textContent = row.querySelector('strong').textContent;
    dialog.querySelector('#class-when').textContent = date + ' · ' + time;
    dialog.querySelector('#class-coach').textContent = row.querySelector('small').textContent;
    dialog.querySelector('#class-members').textContent = booked + ' hội viên đã đặt';
    action.hidden = row.hasAttribute('data-past');
    action.textContent = status === 'cancelled' ? 'Khôi phục lớp' : 'Huỷ lớp & báo hội viên';
    dialog.showModal();
  }));

  action.addEventListener('click', () => {
    const cancel = current.dataset.status !== 'cancelled';
    const key = current.dataset.slot;
    if (cancel) cancelled.add(key);
    else cancelled.delete(key);
    setCancelled(current,cancel);
    dialog.close();
    filter('all');
    toast.textContent = cancel ? `Đã huỷ lớp và báo ${current.dataset.booked} hội viên (demo).` : 'Đã khôi phục lớp.';
    feedback?.cancel();
    feedback = toast.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 2800, duration: 160, fill: 'forwards' });
    feedback.onfinish = () => { toast.textContent = ''; };
  });
  return () => {feedback?.cancel(); cleanup();};
}
