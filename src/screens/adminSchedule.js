import './adminSchedule.css';

// Demo week. "Today" matches the dashboard clock (Tuesday 29 December).
const today = '29/12';
const now = '18:02';
const classes = [
  { date: '28/12', day: 'Thứ Hai', sessions: [
    ['07:00', '08:00', 'Yoga sáng', 'Minh Anh', 1, 9, 12],
    ['19:45', '20:45', 'Zumba', 'Bảo Ngọc', 2, 11, 16],
  ] },
  { date: today, day: 'Hôm nay', sessions: [
    ['12:00', '13:00', 'Pilates thảm', 'Thảo Vy', 2, 12, 12, 3],
    ['18:30', '19:30', 'Yoga phục hồi', 'Minh Anh', 1, 10, 12],
  ] },
  { date: '31/12', day: 'Thứ Năm', sessions: [
    ['12:00', '13:00', 'Pilates thảm', 'Thảo Vy', 2, 12, 12, 3],
    ['18:30', '19:30', 'Yoga phục hồi', 'Minh Anh', 1, 8, 12],
  ] },
  { date: '02/01', day: 'Thứ Bảy', sessions: [
    ['08:00', '09:00', 'Yoga sáng', 'Minh Anh', 1, 7, 12],
    ['17:30', '18:30', 'Zumba', 'Bảo Ngọc', 2, 10, 16],
  ] },
];
const appointments = [
  ['09:00', 'Nguyễn Minh Hải', 'Trần Quốc Anh', 'Đã xác nhận'],
  ['10:30', 'Lê Thu Hà', 'Nguyễn Mai Linh', 'Đã check-in'],
  ['17:00', 'Trần Quốc Bảo', 'Lê Đức Thắng', 'Chờ đến'],
  ['18:30', 'Phạm Gia Huy', 'Trần Quốc Anh', 'Chờ đến'],
];

function dayBlock({ date, day, sessions }, index) {
  const todayIndex = classes.findIndex(entry => entry.date === today);
  return `<section class="agenda-day" aria-label="${day} ${date}">
    <h3 ${date === today ? 'aria-current="date"' : ''}><span>${day}</span>${date}</h3>
    <div>
      ${sessions.map(([start, end, title, coach, studio, booked, total, waiting]) => `
        <button type="button" class="agenda-row" data-status="${waiting ? 'wait' : 'open'}"
          data-date="${date}" data-booked="${booked}" aria-haspopup="dialog"
          ${index < todayIndex || (date === today && start < now) ? 'data-past' : ''}>
          <span class="agenda-time">${start}<span> – </span>${end}</span>
          <span class="agenda-title"><strong>${title}</strong><small>${coach} · Studio ${studio}</small></span>
          <span class="agenda-capacity">
            <span><span class="sr-only">Đã đặt </span>${booked}/${total}</span>
            ${waiting ? `<span>${waiting} chờ</span>` : ''}
            <i style="--booked:${100 * booked / total}%"></i>
          </span>
          <span class="cancelled-label" hidden>Đã huỷ</span>
          <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
        </button>`).join('')}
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
        ${classes.map(dayBlock).join('')}
        <p class="agenda-empty" hidden>Không có lớp phù hợp.</p>
      </section>
      <section class="pt-agenda">
        <h2 class="font-section">PT hôm nay</h2>
        ${appointments.map(([time, member, coach, state]) => `
          <div class="pt-appointment">
            <time>${time}</time>
            <div><strong>${member}</strong><small>HLV ${coach}</small></div>
            <span class="pt-state" data-pending="${state === 'Chờ đến'}">${state}</span>
          </div>`).join('')}
      </section>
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

export function mountSchedule(viewport) {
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
    if (cancel) current.dataset.beforeCancel = current.dataset.status;
    current.dataset.status = cancel ? 'cancelled' : current.dataset.beforeCancel;
    current.querySelector('.agenda-capacity').hidden = cancel;
    current.querySelector('.cancelled-label').hidden = !cancel;
    dialog.close();
    filter('all');
    toast.textContent = cancel ? `Đã huỷ lớp và báo ${current.dataset.booked} hội viên (demo).` : 'Đã khôi phục lớp.';
    feedback?.cancel();
    feedback = toast.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 2800, duration: 160, fill: 'forwards' });
    feedback.onfinish = () => { toast.textContent = ''; };
  });
}
