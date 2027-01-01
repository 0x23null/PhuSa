import { demoAfter } from '#exercise-demo';
import {
  catalog,
  credit,
  attribution,
  includesExercise,
  muscleOptions,
  equipmentOptions,
  searchCatalog,
  target,
} from '../../apps/mobile/src/data/exerciseCatalog';
import './exercisePicker.css';

export const picker = `
<div id="picker-sheet" hidden class="sheet-scrim absolute inset-0 z-40 flex items-end justify-center bg-charcoal/45">
  <div class="sheet-panel" role="dialog" aria-modal="true" aria-labelledby="picker-heading">
    <header>
      <button type="button" id="picker-back" aria-label="Quay lại danh sách" hidden><span class="material-symbols-outlined">arrow_back</span></button>
      <h2 id="picker-heading" class="font-display">Chọn bài tập</h2>
      <button type="button" id="close-picker-btn" aria-label="Đóng"><span class="material-symbols-outlined">close</span></button>
    </header>
    <div id="picker-browser">
      <input id="picker-search" type="search" aria-label="Tìm bài tập" placeholder="Tìm tên tiếng Việt hoặc tiếng Anh">
      <div class="catalog-filters">
        <select id="picker-muscle" aria-label="Nhóm cơ"><option value="">Nhóm cơ</option></select>
        <select id="picker-gear" aria-label="Dụng cụ"><option value="">Dụng cụ</option></select>
      </div>
      <div class="catalog-summary"><span role="status" id="picker-total"></span><button id="picker-clear">Xóa bộ lọc</button></div>
      <div id="picker-list"></div>
      <button type="button" id="picker-credit">${credit}</button>
    </div>
    <div id="picker-info" hidden></div>
  </div>
</div>`;

export function mountPicker(root, current, add) {
  const get = (id) => root.querySelector('#' + id);
  const sheet = get('picker-sheet'),
    open = get('open-picker-btn'),
    back = get('picker-back');
  const list = get('picker-list'),
    browser = get('picker-browser'),
    info = get('picker-info');
  const search = get('picker-search'),
    muscle = get('picker-muscle'),
    gear = get('picker-gear');
  const heading = get('picker-heading'),
    clear = get('picker-clear');
  const neighbors = [...sheet.parentElement.children].filter((node) => node !== sheet && !node.inert);
  let anchor, scroll;
  for (const label of muscleOptions) muscle.add(new Option(label));
  for (const label of equipmentOptions) gear.add(new Option(label));

  function render() {
    const result = searchCatalog(search.value, muscle.value, gear.value);
    get('picker-total').textContent = result.length + ' bài tập';
    clear.hidden = !(search.value || muscle.value || gear.value);
    list.scrollTop = 0;
    list.replaceChildren();
    if (!result.length) list.innerHTML = '<p>Không tìm thấy bài tập.<br>Thử tên khác hoặc xóa bộ lọc.</p>';
    result.forEach((item) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.id = item.id;
      const included = includesExercise(current(), item);
      button.innerHTML = `<span><strong>${item.name}</strong><small>${item.muscles[0]} · ${item.gear[0]}</small></span>
        ${included ? '<small class="in-plan">Đã có</small>' : ''}
        <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>`;
      list.append(button);
    });
  }
  function reset() {
    search.value = muscle.value = gear.value = '';
    render();
    const touch = matchMedia('(pointer: coarse)').matches;
    (touch ? get('close-picker-btn') : search).focus({ preventScroll: true });
  }
  function showBrowser() {
    info.hidden = back.hidden = true;
    heading.textContent = 'Chọn bài tập';
    browser.hidden = false;
    if (anchor) {
      list.scrollTop = scroll;
      anchor.focus({ preventScroll: true });
      anchor = null;
    }
  }
  function close(focus = open) {
    sheet.hidden = true;
    neighbors.forEach((el) => (el.inert = false));
    focus.focus({ preventScroll: true });
  }
  function details(button, item) {
    anchor = button;
    scroll = list.scrollTop;
    browser.hidden = true;
    info.hidden = back.hidden = false;
    heading.textContent = item ? 'Chi tiết bài tập' : 'Nguồn dữ liệu';
    back.focus({ preventScroll: true });
    info.scrollTop = 0;
    if (!item) {
      info.innerHTML = `<h3>${credit}</h3><p class="catalog-source">${attribution}</p>`;
      return;
    }
    const included = includesExercise(current(), item);
    info.innerHTML = `<h3 class="font-display">${item.name}</h3><p>${item.english}</p>
      <dl>${[
        ['Nhóm cơ', item.muscle],
        ['Dụng cụ', item.gear.join(', ')],
        ['Chuyển động', item.movement],
        ['Độ khó', item.difficulty],
      ]
        .map(([term, value]) => `<div><dt>${term}</dt><dd>${value}</dd></div>`)
        .join('')}</dl>
      ${
        included
          ? '<p class="in-plan">Đã có trong giáo án</p>'
          : `<form>
        <div class="catalog-fields"><label>Hiệp<input name="sets" inputmode="numeric" value="3"></label>
        <label>Lần<input name="reps" value="10"></label><label>kg<input name="weight" inputmode="decimal" value="0"></label></div>
        <p role="alert"></p><button>Thêm vào giáo án</button></form>`
      }`;
    demoAfter(info.querySelector('p'), item);
    info.querySelector('form')?.addEventListener('submit', (event) => {
      event.preventDefault();
      if (sheet.hidden || includesExercise(current(), item)) return;
      const data = new FormData(event.currentTarget);
      const values = target(data.get('sets'), data.get('reps'), data.get('weight'));
      if (!values) {
        info.querySelector('[role=alert]').textContent = 'Nhập 1–10 hiệp, số lần (VD 8–12) và kg từ 0.';
        return;
      }
      const row = add({ id: item.id, name: item.name, muscle: item.muscle, ...values });
      row.tabIndex = -1;
      close(row);
      row.scrollIntoView({ block: 'nearest' });
    });
  }
  list.onclick = (event) => {
    const button = event.target.closest('[data-id]');
    if (button)
      details(
        button,
        catalog.find((item) => item.id === button.dataset.id),
      );
  };
  get('picker-credit').onclick = (event) => details(event.currentTarget);
  back.onclick = showBrowser;
  open.onclick = () => {
    anchor = null;
    showBrowser();
    neighbors.forEach((el) => (el.inert = true));
    sheet.hidden = sheet.inert = false;
    reset();
  };
  get('close-picker-btn').onclick = () => close();
  sheet.onclick = (event) => {
    if (event.target === sheet) close();
  };
  sheet.onkeydown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      if (!info.hidden) showBrowser();
      else close();
    }
    if (event.key === 'Tab') {
      const controls = [...sheet.querySelectorAll('button,input,select')].filter(
        (el) => el.getClientRects().length,
      );
      const edge = event.shiftKey ? controls[0] : controls.at(-1);
      if (document.activeElement === edge) {
        event.preventDefault();
        (event.shiftKey ? controls.at(-1) : controls[0]).focus();
      }
    }
  };
  clear.onclick = reset;
  search.oninput = muscle.onchange = gear.onchange = render;
}
