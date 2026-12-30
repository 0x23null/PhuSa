import { frameRect } from '../animations/frame.js';
import './trainerSlots.css';

const days = ['T5 · 31/12', 'T6 · 01/01', 'T7 · 02/01', 'CN · 03/01'];
const times = ['07:00', '09:00', '10:30', '14:00', '17:00', '18:30'];
const trainers = [
  ['Trần Quốc Anh', 'QA', '4.9', 'Sức mạnh & kỹ thuật Squat', '650.000đ', 2, '09:00'],
  ['Nguyễn Mai Linh', 'ML', '4.8', 'Cơ lõi & phục hồi tư thế', '600.000đ', 1, '17:00'],
  ['Lê Đức Thắng', 'ĐT', '4.9', 'Tăng cơ & sức bền', '650.000đ', 3, '10:00'],
];

export const trainerSlots = trainers.map(([name, initials, stars, focus, price, day, time], index) => `
  <div class="trainer">
    <button type="button" class="pt-card" aria-expanded="${!index}" aria-controls="slots-${index}" data-pt="${name}">
      <span class="pt-initials">${initials}</span>
      <span>
        <strong class="font-section">${name} <small>${stars} ★</small></strong>
        <span>${focus}</span>
        <span>${price}/buổi · ${days[day].split(' ')[0]} lúc ${time}</span>
      </span>
      <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
    </button>
    <div class="pt-drawer" id="slots-${index}" ${index ? 'inert' : ''}>
      <div>
        <section class="pt-options" aria-label="Chọn khung giờ PT">
          <h3>Lịch trống <span>60 phút/buổi</span></h3>
          <div class="pt-days">${days.map((d,i) => `<button class="pt-day-btn" aria-pressed="${i === day}">${d}</button>`).join('')}</div>
          <div class="pt-times">${times.map((t,i) => {
            const slot = index === 2 && i === 2 ? '10:00' : t;
            return `<button class="pt-slot-btn" data-slot="${slot}" aria-pressed="${slot === time}" ${i === 0 || i === 3 ? 'disabled' : ''}>${slot}</button>`;
          }).join('')}</div>
          <button class="pt-confirm">Đặt buổi PT</button>
        </section>
      </div>
    </div>
  </div>`).join('');

export function mountTrainerSlots(viewport, bookings, remaining) {
  const cards = [...viewport.querySelectorAll('.pt-card')];
  const note = viewport.querySelector('#pt-booked-note');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const scroll = viewport.querySelector('.app-scroll-area');
  function reveal(drawer) {
    if (drawer.inert) return;
    const scroller = frameRect(scroll);
    const pill = document.getElementById('global-workout-pill');
    const limit = pill.hidden ? scroller.bottom - 100 : frameRect(pill).top;
    const bottom = frameRect(drawer).bottom;
    if (bottom + 12 > limit) {
      scroll.scrollBy({ top: bottom + 12 - limit, behavior: reduced.matches ? 'instant' : 'smooth' });
    }
  }
  function expand(selected) {
    cards.forEach(card => {
      const open = card === selected;
      const drawer = card.nextElementSibling;
      card.setAttribute('aria-expanded', String(open));
      drawer.inert = !open;
      drawer.querySelector('.pt-confirm').id = open ? 'pt-book-btn' : '';
    });
  }
  expand(cards[0]);
  for (const card of cards) {
    const drawer = card.nextElementSibling;
    const confirm = drawer.querySelector('.pt-confirm');
    function selection() {
      const day = drawer.querySelector('.pt-day-btn[aria-pressed=true]').textContent;
      const time = drawer.querySelector('.pt-slot-btn[aria-pressed=true]').textContent;
      return `${time}, ${day} với ${card.dataset.pt}`;
    }
    function sync() {
      const booked = bookings.has(selection());
      confirm.disabled = booked || remaining() <= 0;
      confirm.textContent = booked ? 'Đã đặt buổi PT' : remaining() <= 0 ? 'Đã dùng hết gói PT' : 'Đặt buổi PT';
    }
    sync();
    card.onclick = () => {
      expand(drawer.inert ? card : null);
      sync();
      if (reduced.matches) reveal(drawer);
    };
    drawer.ontransitionend = e => {
      if (e.propertyName === 'grid-template-rows') reveal(drawer);
    };
    drawer.onclick = e => {
      const button = e.target.closest('button');
      if (!button) return;
      if (button === confirm) {
        bookings.add(selection());
        note.textContent = `Đã đặt ${selection()}.`;
        note.hidden = false;
        viewport.querySelector('#pt-package-count').textContent = `Còn ${remaining()} buổi PT`;
        drawer.querySelector('section').append(note);
        reveal(drawer);
      } else {
        note.hidden = true;
        for (const option of button.parentElement.children) option.setAttribute('aria-pressed', String(option === button));
      }
      sync();
    };
  }
}
