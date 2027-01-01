import { frameRect } from '../animations/frame.js';
import './trainerSlots.css';

import { PT_DAYS as days, TRAINERS } from '../../apps/mobile/src/data/demoData.ts';
import { trainerTimes, ptWarning, ptHolidayHours, ptConfirmLabel } from '../../apps/mobile/src/data/ptHours.ts';
import { pt, remaining, ptKey, addPtBooking } from './bookingState.js';

export const trainerSlots = TRAINERS.map(({id, name, initials, rating: stars, focus, price, defaultDayIdx: day, defaultTime: time}, index) => `
  <div class="trainer">
    <button type="button" class="pt-card" aria-expanded="${!index}" aria-controls="slots-${index}" data-pt="${name}">
      <span class="pt-initials">${initials}</span>
      <span>
        <strong class="font-section">${name} <small>${stars} ★</small></strong>
        <span>${focus}</span>
        <span class="pt-summary">${price}/buổi · ${days[day].split(' ')[0]} lúc ${time}</span>
      </span>
      <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
    </button>
    <div class="pt-drawer" id="slots-${index}" ${index ? 'inert' : ''}>
      <div>
        <section class="pt-options" aria-label="Chọn khung giờ PT">
          <h3>Lịch trống <span>60 phút/buổi</span></h3>
          <div class="pt-days">${days.map((d,i) => `<button class="pt-day-btn" aria-pressed="${i === day}">${d}</button>`).join('')}</div>
          <div class="pt-times">${trainerTimes(id).map(slot => {
            return `<button class="pt-slot-btn" data-slot="${slot}" aria-pressed="${slot === time}" ${ptWarning(name, days[day], slot) ? 'disabled' : ''}>${slot}</button>`;
          }).join('')}</div>
          <button class="pt-confirm" aria-live="polite">Đặt buổi PT</button>
        </section>
      </div>
    </div>
  </div>`).join('');

export function mountTrainerSlots(viewport) {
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
  for (const [index, card] of cards.entries()) {
    const drawer = card.nextElementSibling;
    const confirm = drawer.querySelector('.pt-confirm');
    const trainer = TRAINERS[index];
    const times = trainerTimes(trainer.id);
    const dates = [...drawer.querySelectorAll('.pt-day-btn')];
    const slots = [...drawer.querySelectorAll('.pt-slot-btn')];
    const heading = drawer.querySelector('h3');
    let day = trainer.defaultDayIdx;
    let time = trainer.defaultTime;

    // Keep the selection independent of editable labels and aria attributes.
    function sync() {
      const label = days[day];
      card.querySelector('.pt-summary').textContent = `${trainer.price}/buổi · ${label.split(' ')[0]} lúc ${time}`;
      const hours = ptHolidayHours(label);
      const warning = ptWarning(trainer.name, label, time);
      const booked = pt.has(ptKey(trainer.name, label, time));
      heading.firstChild.textContent = hours ? 'Buổi PT · 60 phút ' : 'Lịch trống ';
      heading.lastElementChild.textContent = hours ? 'Mở cửa ' + hours : '60 phút/buổi';
      dates.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === day)));
      slots.forEach((btn, i) => {
        btn.disabled = !!ptWarning(trainer.name, label, times[i]);
        btn.setAttribute('aria-pressed', String(times[i] === time));
      });
      confirm.disabled = !!warning || booked || remaining() <= 0;
      confirm.textContent = ptConfirmLabel(warning, booked, remaining());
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
      if (!button || drawer.inert || !drawer.isConnected || card.getAttribute('aria-expanded') !== 'true') return;
      if (button === confirm) {
        const valid = card.dataset.pt === trainer.name &&
          dates.every((btn, i) => btn.textContent === days[i] && btn.getAttribute('aria-pressed') === String(i === day)) &&
          slots.every((btn, i) => btn.dataset.slot === times[i] && btn.textContent === times[i] &&
            btn.getAttribute('aria-pressed') === String(times[i] === time));
        if (!valid || confirm.disabled || !addPtBooking(trainer.name, days[day], time)) {
          sync();
          return;
        }
        note.textContent = `Đã đặt ${ptKey(trainer.name, days[day], time)}.`;
        note.hidden = false;
        viewport.querySelector('#pt-package-count').textContent = `Còn ${remaining()} buổi PT`;
        drawer.querySelector('section').append(note);
      } else {
        const di = dates.indexOf(button);
        const ti = slots.indexOf(button);
        if (di >= 0 && button.textContent === days[di]) day = di;
        else if (ti >= 0 && button.dataset.slot === times[ti] && button.textContent === times[ti] &&
          !ptWarning(trainer.name, days[day], times[ti])) time = times[ti];
        else return sync();
        note.hidden = true;
      }
      sync();
      reveal(drawer);
    };
  }
}
