import {
  areas,
  branch,
  canSend,
  changeArea,
  feedbackKey,
  kinds,
  labels,
  newDraft,
  readReceipts,
  status,
  submitFeedback,
  toggleTag,
} from '../../apps/mobile/src/data/feedback.ts';
import { cameraIcon, feedbackArt } from '../../apps/mobile/src/components/feedbackArt.ts';
import photo from '../../apps/mobile/assets/images/abcgym_strength_workout.webp';
import './feedback.css';

const icon = (name) => `<span aria-hidden="true" class="material-symbols-outlined">${name}</span>`;
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export const feedback = `<div class="app-shell fb">
  <header>
    <a href="#profile-tab" class="fb-back" aria-label="Về Cá nhân">${icon('arrow_back')}</a>
    <span>${branch}</span>
    <button id="fb-history"></button>
  </header>
  <main class="fb-body">
    <h1 tabindex="-1"></h1>
    <form id="fb-form">
      <div class="fb-kinds" role="group" aria-label="Loại phản hồi">
        ${kinds
          .map(
            (kind) => `<button type="button" data-kind="${kind}">
          <span aria-hidden="true">${feedbackArt[kind]}</span>${labels[kind]}
        </button>`,
          )
          .join('')}
      </div>
      <div id="fb-inputs">
        <div class="fb-fields">
          <button type="button" data-pick="area" aria-haspopup="dialog"><span></span><b></b>${icon('expand_more')}</button>
          <div id="fb-machine">
            <input maxlength="60" aria-label="Tên hoặc mã máy" placeholder="Tên hoặc mã máy">
            <button type="button" data-pick="machine" aria-haspopup="dialog">Chọn máy</button>
          </div>
        </div>
        <h2></h2><div id="fb-tags"></div>
        <div class="fb-note">
          <textarea aria-label="Mô tả" rows="3" maxlength="600"></textarea>
          <button type="button" id="fb-photo"></button>
        </div>
        <button type="button" id="fb-notify" role="switch"><span></span><i></i></button>
      </div>
    </form>
    <div id="fb-list" hidden></div>
    <div id="fb-result" hidden></div>
  </main>
  <footer>
    <div role="alert" hidden></div>
    <button id="fb-action" type="submit" form="fb-form"></button>
  </footer>
  <div class="sheet-scrim fb-scrim" hidden>
    <div class="sheet-panel" role="dialog" aria-modal="true" aria-labelledby="fb-picker-title">
      <h2 id="fb-picker-title"></h2>
      <div id="fb-options"></div>
      <button type="button" id="fb-close">Đóng</button>
    </div>
  </div>
</div>`;

export function mountFeedback(viewport) {
  const root = viewport.querySelector('.fb');
  const get = (selector) => root.querySelector(selector);
  const form = get('#fb-form'),
    body = get('main'),
    history = get('#fb-history'),
    list = get('#fb-list');
  const button = get('#fb-action'),
    result = get('#fb-result'),
    alert = get('[role=alert]');
  const sheet = get('.fb-scrim'),
    machine = get('input'),
    note = get('textarea');
  const draft = { equipment: newDraft('equipment'), general: newDraft('general') };
  let current = draft.equipment,
    page = 'form',
    picker,
    receipts = readReceipts(null);
  try {
    receipts = readReceipts(localStorage.getItem(feedbackKey()));
  } catch {
    /* private mode */
  }
  function appear(node) {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.animate(
        [
          { opacity: 0.35, transform: 'translateY(9px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 320, easing: 'cubic-bezier(.2,.85,.25,1)' },
      );
    }
  }
  function tags() {
    const values = areas[current.kind][current.area].tags;
    get('#fb-tags').innerHTML = values
      .map(
        (tag, i) =>
          `<button type="button" data-tag="${i}" aria-pressed="${current.tags.includes(tag)}">${tag}</button>`,
      )
      .join('');
  }
  function drawPhoto() {
    get('#fb-photo').innerHTML = current.photo
      ? `<img src="${photo}" alt="">Bỏ ảnh mẫu ${icon('close')}`
      : `${cameraIcon} Thêm ảnh mẫu`;
  }
  function drawForm() {
    const equipment = current.kind === 'equipment';
    root
      .querySelectorAll('[data-kind]')
      .forEach((el) => el.setAttribute('aria-pressed', el.dataset.kind === current.kind));
    get('[data-pick=area] span').textContent = equipment ? 'Khu vực' : 'Chủ đề';
    get('[data-pick=area] b').textContent = areas[current.kind][current.area].name;
    get('#fb-machine').hidden = !equipment;
    machine.value = current.machine;
    get('form h2').textContent = equipment ? 'Máy gặp vấn đề gì?' : 'Bạn muốn góp ý điều gì?';
    tags();
    note.placeholder = equipment ? 'Mô tả sự cố…' : 'Viết góp ý của bạn…';
    note.value = current.note;
    drawPhoto();
    get('#fb-notify span').textContent = equipment ? 'Báo tôi khi đã sửa xong' : 'Báo tôi khi có trả lời';
    get('#fb-notify').setAttribute('aria-checked', current.notify);
    button.innerHTML = (equipment ? 'Gửi báo hỏng' : 'Gửi góp ý') + icon('arrow_forward');
  }
  function drawList() {
    list.innerHTML = receipts
      .map(
        (r) => `<details>
      <summary>
        <span class="fb-meta"><b data-stage="${r.stage}">${status[r.stage]}</b>PS-FB-${r.code}</span>
        <strong>${escape(r.machine || r.area)}${icon('expand_more')}</strong>
        <span>${escape(r.date)}</span>
      </summary>
      <div class="fb-detail">
        <b>${labels[r.kind]}${r.machine ? ' · ' + escape(r.area) : ''}</b>
        ${r.tags.length ? `<p>${escape(r.tags.join(' · '))}</p>` : ''}
        ${r.note ? `<p>${escape(r.note)}</p>` : ''}
        ${r.photo ? `<img src="${photo}" alt="Ảnh mẫu">` : ''}
        <small>Thông báo ${r.notify ? 'đã bật' : 'đã tắt'}</small>
      </div>
    </details>`,
      )
      .join('');
  }
  function show(next, initial = false) {
    page = next;
    const editing = page === 'form';
    form.hidden = !editing;
    list.hidden = page !== 'history';
    result.hidden = page !== 'success';
    const heading = get('h1');
    heading.textContent = editing
      ? 'Góp ý & báo lỗi'
      : page === 'history'
        ? 'Phản hồi đã gửi'
        : 'Cảm ơn bạn';
    history.hidden = !editing;
    history.innerHTML = `Đã gửi <b>${receipts.length}</b>`;
    alert.hidden = true;
    if (editing) drawForm();
    if (page === 'history') {
      drawList();
      button.innerHTML =
        (canSend(current) || current.photo || current.machine ? 'Viết tiếp' : 'Viết phản hồi') + icon('add');
    }
    if (page === 'success') {
      const r = receipts[0];
      result.innerHTML = `<div class="fb-ticket"><div>${icon('check')}</div><strong>PS-FB-${r.code}</strong><b>${escape(r.machine || r.area)}</b><span>${escape(r.date)}</span></div>
        <p>Bản demo chỉ lưu phản hồi trên thiết bị này.</p>
        <a href="#profile-tab">Về Cá nhân</a>`;
      button.innerHTML = 'Xem phản hồi đã gửi ' + icon('arrow_forward');
    }
    body.scrollTop = 0;
    if (!initial) {
      heading.focus({ preventScroll: true });
      appear(body);
    }
  }
  function closeSheet() {
    sheet.hidden = true;
    for (const el of [body, get('header'), get('footer')]) el.inert = false;
    get('[data-pick=' + picker + ']').focus({ preventScroll: true });
  }
  function choices() {
    return picker === 'area'
      ? areas[current.kind].map((a) => a.name)
      : areas.equipment[current.area].machines;
  }
  function openSheet(type) {
    picker = type;
    const active = type === 'area' ? areas[current.kind][current.area].name : current.machine;
    get('#fb-picker-title').textContent =
      type === 'area' ? (current.kind === 'equipment' ? 'Khu vực' : 'Chủ đề') : 'Chọn máy';
    get('#fb-options').innerHTML = choices()
      .map(
        (item, i) =>
          `<button data-choice="${i}" aria-pressed="${item === active}">${item}${item === active ? icon('check') : ''}</button>`,
      )
      .join('');
    for (const el of [body, get('header'), get('footer')]) el.inert = true;
    sheet.inert = false;
    sheet.hidden = false;
    get('#fb-options button').focus({ preventScroll: true });
  }
  sheet.onkeydown = (e) => {
    if (e.key === 'Escape') closeSheet();
    if (e.key === 'Tab') {
      const first = get('#fb-options button'),
        last = get('#fb-close');
      if (e.shiftKey && e.target === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && e.target === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };
  root.onclick = (e) => {
    if (e.target === sheet) return closeSheet();
    const el = e.target.closest('button');
    if (!el) return;
    const { kind, tag, pick, choice } = el.dataset;
    if (el === history) show('history');
    if (kind && kind !== current.kind) {
      current = draft[kind];
      drawForm();
      alert.hidden = true;
      appear(get('#fb-inputs'));
    }
    if (pick) openSheet(pick);
    if (el.id === 'fb-close') closeSheet();
    if (choice !== undefined) {
      if (picker === 'area') Object.assign(current, changeArea(current, Number(choice)));
      else current.machine = choices()[Number(choice)];
      drawForm();
      closeSheet();
    }
    if (tag !== undefined) {
      const value = areas[current.kind][current.area].tags[Number(tag)];
      current.tags = toggleTag(current.tags, value);
      el.setAttribute('aria-pressed', current.tags.includes(value));
      alert.hidden = true;
    }
    if (el.id === 'fb-photo') {
      current.photo = !current.photo;
      drawPhoto();
    }
    if (el.id === 'fb-notify') {
      current.notify = !current.notify;
      el.setAttribute('aria-checked', current.notify);
    }
    if (el === button && page !== 'form') {
      e.preventDefault();
      show(page === 'success' ? 'history' : 'form');
    }
  };
  machine.oninput = () => {
    current.machine = machine.value;
  };
  note.oninput = () => {
    current.note = note.value;
    alert.hidden = true;
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    if (page !== 'form') return;
    if (!canSend(current)) {
      alert.textContent = 'Chọn một mục hoặc viết mô tả trước khi gửi.';
      alert.hidden = false;
      note.focus();
      return;
    }
    let next;
    try {
      // Another open demo tab may have just submitted a report.
      next = submitFeedback(current, readReceipts(localStorage.getItem(feedbackKey())));
      localStorage.setItem(feedbackKey(), JSON.stringify(next));
    } catch {
      alert.textContent = 'Không lưu được phản hồi. Vui lòng thử lại.';
      alert.hidden = false;
      return;
    }
    receipts = next;
    current = draft[current.kind] = newDraft(current.kind);
    show('success');
  };
  show('form', true);
}
