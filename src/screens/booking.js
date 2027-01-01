import { ptWarning } from '../../apps/mobile/src/data/ptHours.ts';
import schedule from '../../apps/mobile/src/data/schedule.json';
import { trainerSlots, mountTrainerSlots } from './trainerSlots.js';
import './booking.css';

const tabs = [
  ['class-schedule', 'Lớp nhóm'],
  ['pt-booking', 'PT 1:1'],
  ['my-bookings', 'Lịch của tôi'],
];
const weekdays = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const categories = ['Tất cả', 'Yoga', 'Pilates', 'Nhảy'];
const icon = (name) => `<span aria-hidden="true" class="material-symbols-outlined">${name}</span>`;
const dateLabel = (i) => weekdays[i] + ' · ' + schedule.days[i];
let day = 3;
let category = 0;
import { classes, enrolled, pt, remaining, cancelled } from './bookingState.js';
export { creditPtSessions } from './bookingState.js';
const tone = (item) => {
  if (item.full) return 'full';
  if (enrolled.has(item.key)) return 'booked';
  return item.hoursWarning ? 'restricted' : 'open';
};
const status = (item) =>
  enrolled.has(item.key)
    ? item.full
      ? 'Đang chờ'
      : 'Đã đặt'
    : item.hoursWarning
      ? 'Ngưng đặt'
      : item.full
        ? 'Đã đầy'
        : `Còn ${item.spotsLeft} chỗ`;

const warningLine = (item) => item.hoursWarning
  ? `<span class="class-hours">${item.hoursWarning}</span>` : '';

const calendar = `
  <section class="book-calendar" aria-label="Lịch tuần">
    <div class="book-week"><span>${icon('calendar_month')}28/12 – 03/01</span><span>2026 / 27</span></div>
    <div class="book-days">
      <i aria-hidden="true"></i>
      ${weekdays.map((label, i) => `<button data-day="${i}" class="cs-day-btn" aria-label="${dateLabel(i)}">${label}<b>${schedule.days[i].slice(0, 2)}</b></button>`).join('')}
    </div>
  </section>
  <div class="book-filters" aria-label="Bộ môn">${categories.map((name, i) => `<button class="cs-cat-btn" data-category="${i}">${name}</button>`).join('')}</div>
  <section id="cs-class-list" aria-live="polite"></section>`;
const trainers = `
  <div class="book-package">
    <strong id="pt-package-count"></strong>
    <a href="#pt-packages">Mua thêm</a>
  </div>
  <section class="grid gap-3" aria-label="Huấn luyện viên">${trainerSlots}
    <p id="pt-booked-note" role="status" hidden class="text-xs font-semibold text-dark-olive"></p>
  </section>`;
const mine = `
  <h2 class="font-section">Sắp tới</h2><div id="upcoming" aria-live="polite"></div>
  <h2 class="font-section">Đã qua</h2>
  <div class="past"><b>Yoga sáng</b>22/12 · 07:00</div>
  <div class="past"><b>Pilates thảm</b>20/12 · 09:30</div>`;

// Center the mark under each label. Keep it shorter for the PT abbreviation.
const underline = index => `translateX(${index * 100}%) scaleX(${index === 1 ? 0.46 : 0.74})`;

export function booking(index) {
  return `<div class="app-shell flex flex-col booking">
    <header>
      <h1 class="font-display">Đặt lịch</h1>
      <nav class="booking-tabs" aria-label="Đặt lịch">
        <i style="transform:${underline(index)}" aria-hidden="true"></i>
        ${tabs.map(([route, label], i) => `<a href="#${route}" ${index === i ? 'aria-current="page"' : ''}>${label}</a>`).join('')}
      </nav>
    </header>
    <main class="app-main pb-nav-clearance">${[calendar, trainers, mine][index]}</main>
  </div>`;
}

export function mountBooking(viewport, { previous }) {
  const get = (selector) => viewport.querySelector(selector);
  const book = get('.booking');
  const selected = [...book.querySelectorAll('nav a')].findIndex((a) => a.hasAttribute('aria-current'));
  const old = tabs.findIndex(([id]) => id === previous);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const timing = { duration: 240, easing: 'cubic-bezier(.2,.82,.22,1)' };
  if (old >= 0 && old !== selected && !motion.matches) {
    get('nav i').animate(
      [{ transform: underline(old) }, { transform: underline(selected) }],
      timing
    );
    get('main').animate(
      [
        { opacity: 0.45, translate: `${Math.sign(selected - old) * 16}px 0` },
        { opacity: 1, translate: '0 0' },
      ],
      timing
    );
  }
  if (selected === 1) {
    get('#pt-package-count').textContent = 'Còn ' + remaining() + ' buổi PT';
    return mountTrainerSlots(viewport);
  }
  if (selected === 2) {
    const list = get('#upcoming');
    function render() {
      const rows = classes
        .filter((item) => !cancelled.has(item.key) && enrolled.has(item.key))
        .map((item) => ({
          title: item.title,
          time: dateLabel(item.date) + ' · ' + item.time,
          detail: item.room + ' · ' + item.instructor,
          label: status(item),
          hoursWarning: item.hoursWarning,
          cancel: () => enrolled.delete(item.key),
        }));
      pt.forEach((slot) => {
        const [time, name] = slot.split(' với ');
        const [start, day] = time.split(', ');
        rows.push({
          title: 'PT 1:1 · ' + name,
          time,
          detail: 'Khu tạ tự do',
          label: 'Đã đặt',
          hoursWarning: ptWarning(name, day, start),
          cancel: () => pt.delete(slot),
        });
      });
      list.innerHTML =
        rows
          .map(
            (item) => `<article class="mb-booking-card">
        <small>${item.time}</small><strong>${item.title}</strong><p>${item.detail}</p>${warningLine(item)}
        <div><b>${item.label}</b><button class="mb-cancel-btn">Hủy lịch</button></div>
      </article>`
          )
          .join('') || '<p class="book-empty">Bạn chưa có lịch sắp tới.</p>';
      list.querySelectorAll('button').forEach(
        (btn, i) =>
          (btn.onclick = () => {
            rows[i].cancel();
            render();
          })
      );
    }
    render();
    return;
  }
  function render(direction = 1) {
    get('.book-days i').style.transform = `translateX(${day * 100}%)`;
    book
      .querySelectorAll('[data-day]')
      .forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === day)));
    book
      .querySelectorAll('[data-category]')
      .forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === category)));
    const items = classes.filter(
      (c) => !cancelled.has(c.key) && c.date === day && (!category || c.category === categories[category])
    );
    const list = get('#cs-class-list');
    list.innerHTML =
      items
        .map(
          (item) => `
      <a class="cs-class-card" href="../class-detail/ClassDetail.html?slot=${item.key}">
        <time>${item.time.slice(0, 5)}<small>${item.time.slice(-5)}</small></time>
        <span class="class-name"><strong>${item.title}</strong><small>${item.instructor} · ${item.room}</small></span>
        <span class="class-status" data-tone="${tone(item)}">${status(item)}</span>
        ${icon('chevron_right')}
        ${warningLine(item)}
      </a>`
        )
        .join('') || '<p class="book-empty">Ngày này chưa có lớp ' + categories[category] + '.</p>';
    if (!motion.matches)
      [...list.children].forEach((el, i) =>
        el.animate(
          [
            { opacity: 0, translate: `${direction * 14}px 4px` },
            { opacity: 1, translate: '0 0' },
          ],
          { ...timing, delay: i * 35, fill: 'backwards' }
        )
      );
  }
  book.querySelectorAll('[data-day]').forEach(
    (btn, i) =>
      (btn.onclick = () => {
        if (day === i) return;
        const direction = Math.sign(i - day);
        day = i;
        render(direction);
      })
  );
  book.querySelectorAll('[data-category]').forEach(
    (btn, i) =>
      (btn.onclick = () => {
        if (i === category) return;
        category = i;
        render();
      })
  );
  render();
}

export function mountClass(viewport, { search }) {
  const slot = new URLSearchParams(search).get('slot');
  const item = classes.find((c) => c.key === (slot ?? '3-0'));
  const get = (selector) => viewport.querySelector(selector);
  if (!item) {
    get('main').innerHTML = '<p class="book-empty">Không tìm thấy lớp này</p><a href="#class-schedule">Trở về lịch lớp nhóm</a>';
    return;
  }
  day = item.date;
  const warning = !cancelled.has(item.key) && item.hoursWarning;
  if (warning) get('[data-class=time]').insertAdjacentHTML('afterend', warningLine(item));
  for (const field of ['title', 'category', 'instructor', 'room', 'level'])
    get('[data-class=' + field + ']').textContent = item[field];
  get('[data-class=time]').textContent = dateLabel(day) + ' · ' + item.time;
  function update() {
    const booked = !cancelled.has(item.key) && enrolled.has(item.key);
    get('#cd-confirmed-banner').hidden = get('#cd-my-bookings-link').hidden = !booked;
    get('#cd-book-btn').hidden = booked || cancelled.has(item.key) || !!warning;
    get('#cd-book-btn').disabled = get('#cd-book-btn').hidden;
    get('#cd-book-btn').textContent = item.full ? 'Vào danh sách chờ' : 'Đặt chỗ';
    get('[data-class=confirmed]').textContent = item.full ? 'Đang chờ chỗ' : 'Đã đặt chỗ';
    const spots = item.full ? 'Đã đầy' : `Còn ${item.spotsLeft - Number(booked)}/${item.capacity} chỗ`;
    get('#cd-spots-badge').textContent = cancelled.has(item.key)
      ? 'Đã huỷ lớp'
      : warning ? 'Ngưng nhận đặt chỗ' : spots;
  }
  get('#cd-book-btn').onclick = () => {
    if (!enrol(item.key, true)) return;
    update();
  };
  get('#cd-cancel-btn').onclick = () => {
    enrolled.delete(item.key);
    update();
  };
  update();
}

// Reuse the same in-memory bookings as class details and My bookings.
export function assistantSchedule() {
  return {
    slots: classes.filter(c => !cancelled.has(c.key)).map(c => ({
      ...c, id:c.key, dayIndex:c.date, dayLabel:dateLabel(c.date),
      isBooked:enrolled.has(c.key), isFull:c.full,
    })),
    pt:[...pt],
  };
}

export function confirmAssistantClass(id) {
  return enrol(id, false);
}

function enrol(id, allowWaitlist) {
  const slot = classes.find(c => c.key === id);
  if (!slot || slot.hoursWarning || cancelled.has(id) || enrolled.has(id)) return false;
  if (slot.full ? !allowWaitlist : !slot.spotsLeft) return false;
  enrolled.add(id);
  return true;
}
