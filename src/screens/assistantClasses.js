import {
  findClasses,
  SEARCH_STEPS,
  SEARCH_STEP_MS,
} from '../../apps/mobile/src/components/assistantClasses.ts';
import { assistantSchedule, confirmAssistantClass } from './booking.js';

const icon = (name) => `<span class="material-symbols-outlined" aria-hidden="true">${name}</span>`;
const search = (query) => {
  const { slots, pt } = assistantSchedule();
  return findClasses(query, slots, pt);
};

export function showSearch(node, query, later) {
  const steps = search(query).steps;
  const list = document.createElement('div');
  list.className = 'tool-log';
  node.append(list);
  function run(i) {
    if (i) {
      const done = list.lastElementChild;
      done.innerHTML = icon('check') + steps[i - 1];
    }
    const item = document.createElement('div');
    item.innerHTML = `<i></i><span class="ai-glint">${SEARCH_STEPS[i]}</span>`;
    list.append(item);
    if (i + 1 < SEARCH_STEPS.length) later(() => run(i + 1), SEARCH_STEP_MS);
  }
  run(0);
}

export function showChoices(reply, query, reveal) {
  const { choices, intro, steps } = search(query);
  reply.innerHTML = `
    <details class="tool-history">
      <summary>${icon('check_circle')}Đã tra cứu · 3 bước ${icon('expand_more')}</summary>
      <div class="tool-log">${steps.map((s) => `<div>${icon('check')}${s}</div>`).join('')}</div>
    </details>
    <p>${intro}</p>
    ${choices.length ? '<section class="ai-picker"></section>' : '<a href="#class-schedule">Xem lịch lớp →</a>'}`;
  if (!choices.length) return;
  const picker = reply.querySelector('.ai-picker');
  picker.innerHTML = `
    <div class="ai-caption">${icon('calendar_month')}Chọn lớp <small>DEMO</small></div>
    <div role="radiogroup" aria-label="Lớp còn chỗ" class="ai-options">
      ${choices
        .map(
          (c) => `<button role="radio" type="button">
        <span><b>${c.title}</b><small>${c.dayLabel} · ${c.time.slice(0, 5)}</small></span><i></i>
      </button>`
        )
        .join('')}
    </div>
    <p class="ai-place" aria-live="polite"></p>
    <button type="button" class="ai-confirm">Xác nhận đặt lớp ${icon('arrow_forward')}</button>`;
  const options = [...picker.querySelectorAll('[role=radio]')];
  const confirm = picker.querySelector('.ai-confirm');
  let selected;
  function select(index) {
    selected = choices[index];
    options.forEach((btn, i) => btn.setAttribute('aria-checked', String(i === index)));
    picker.querySelector('.ai-place').textContent =
      `${selected.instructor} · ${selected.room} · Còn ${selected.spotsLeft} chỗ`;
    confirm.setAttribute(
      'aria-label',
      `Xác nhận đặt ${selected.title} ${selected.dayLabel} ${selected.time}`
    );
  }
  options.forEach((btn, i) => {
    btn.onclick = () => select(i);
    btn.onkeydown = (e) => {
      if (!['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      const next =
        (i + options.length + (['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : -1)) % options.length;
      select(next);
      options[next].focus();
    };
  });
  select(0);
  confirm.onclick = () => {
    if (confirm.disabled) return;
    confirm.disabled = true;
    const fresh = search(query).choices.some((c) => c.id === selected.id);
    const booked = fresh && confirmAssistantClass(selected.id);
    reply.querySelector('p').remove();
    picker.classList.add('ai-ticket');
    picker.innerHTML = `<div class="ai-caption">${icon(booked ? 'check_circle' : 'calendar_month')}${booked ? 'Đã đặt lớp' : 'Lịch đã thay đổi'}<small>DEMO</small></div>
      <strong>${selected.title}</strong>
      <p>${selected.dayLabel} · ${selected.time}</p>
      <p>${selected.room} · ${selected.instructor}</p>
      <a href="#my-bookings">Xem lịch của tôi ${icon('arrow_forward')}</a>`;
    picker.querySelector('a').focus({ preventScroll: true });
    reveal();
  };
}
