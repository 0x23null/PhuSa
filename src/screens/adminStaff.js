import './adminStaff.css';
import {
  STAFF_DEMO_TIME, isFreelance as free, needsRenewal as issue, contractStatus as status,
  validShift, shiftStatus, shiftSummary,
} from './staffMetrics.js';

const key = 'phusa_staff_riverside_v1';
const roles = ['PT tự do', 'PT nội bộ', 'Huấn luyện viên lớp', 'Lễ tân', 'Kỹ thuật', 'Quản lý', 'Vệ sinh'];
// Same demo clock and people as the reception and schedule views.
const initial = [
  ['Lê Đức Thắng', 0, '14:00', '21:30', '2027-01-04', 'Sức mạnh · PT 1:1'],
  ['Nguyễn Mai Linh', 1, '07:00', '15:00', '', 'Phục hồi · PT 1:1'],
  ['Trần Quốc Anh', 0, '09:00', '20:00', '2027-03-31', 'Kỹ thuật squat · PT 1:1'],
  ['Phạm Thảo Vy', 2, '08:00', '16:00', '', 'Pilates'],
  ['Nguyễn Minh Anh', 2, '14:00', '21:30', '', 'Yoga'],
  ['Vũ Khánh An', 3, '14:00', '22:00', '', 'Quầy lễ tân'],
  ['Phan Tuấn Kiệt', 0, '07:00', '12:00', '2026-12-20', 'Thể lực · PT 1:1'],
  ['Trần Hoàng Nam', 4, '12:00', '20:00', '', 'Bảo trì thiết bị'],
  ['Lý Bảo Ngọc', 2, '16:00', '21:00', '', 'Zumba'],
].map(([name, role, start, end, expiry, note], i) => ({
  id: i + 1,
  name,
  role,
  start,
  end,
  expiry,
  note,
  phone: '09000000' + (10 + i),
  paused: false,
}));
const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const normalize = (s) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd');
const initials = (s) =>
  s
    .split(/\s+/)
    .slice(-2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
const code = (r) => 'PS-' + String(r.id).padStart(3, '0');
const filters = [
  ['Tất cả', () => true],
  ['PT tự do', free],
  ['Nhân viên', (r) => !free(r)],
  ['Cần gia hạn', (r) => issue(r)],
  ['Trong ca', (r) => shiftStatus(r) === 'on'],
  ['Ngoài ca', (r) => shiftStatus(r) === 'off'],
  ['Không xếp ca', (r) => shiftStatus(r) === 'unavailable'],
];
const icon = (n) => `<span aria-hidden="true" class="material-symbols-outlined">${n}</span>`;
const badge = (r) => `<span class="team-badge" data-state="${status(r)}">${status(r)}</span>`;
export const staff = `<main class="team">
<header><div><h1>Nhân sự</h1><p>Phù Sa Riverside · 29/12/2026</p></div>
<button class="team-primary" data-new>${icon('add')}Thêm nhân sự</button></header>
<section class="team-overview" aria-label="Tổng quan ca làm dự kiến">
  <div class="team-overview-heading">
    <span>CA LÀM HÔM NAY</span>
    <strong>${STAFF_DEMO_TIME} <small>· Theo lịch demo</small></strong>
  </div>
  <div class="team-overview-stats" role="group" aria-label="Lọc theo ca làm"></div>
</section>
<div class="team-grid">
<section class="team-directory">
  <input id="team-search" type="search" placeholder="Tìm tên, mã hoặc số điện thoại" aria-label="Tìm nhân sự">
  <div class="team-filters"></div>
  <div class="team-head"><span>Họ tên</span><span>Khung giờ</span><span>Trạng thái</span></div>
  <div id="team-list"></div>
</section>
<section class="team-detail" aria-label="Hồ sơ nhân sự"></section>
</div>
<div class="team-editor" hidden>
 <form role="dialog" aria-modal="true" aria-labelledby="team-editor-title">
  <h2 id="team-editor-title"></h2>
  <label>Họ tên<input required name="fullname" maxlength="55" autocomplete="off"></label>
  <label>Vị trí<select name="role">${roles.map((r, i) => `<option value="${i}">${r}</option>`).join('')}</select></label>
  <label>Điện thoại<input name="phone" type="tel" inputmode="tel" maxlength="16" required></label>
  <div class="team-time"><label>Bắt đầu<input name="start" type="time" min="05:30" max="22:00" required></label>
  <label>Kết thúc<input name="end" type="time" min="05:30" max="22:00" required></label></div>
  <label>Hạn hợp tác<input name="expiry" type="date" required></label>
  <label>Phụ trách<input name="note" maxlength="80" placeholder="Chuyên môn hoặc khu vực"></label>
  <p role="alert"></p>
  <footer><button type="button" data-cancel>Huỷ</button><button class="team-primary">Lưu hồ sơ</button></footer>
 </form>
</div>
<p role="status"></p>
</main>`;

export function mountStaff(viewport) {
  const root = viewport.querySelector('.team'),
    get = (s) => root.querySelector(s);
  const form = get('form'),
    field = (name) => form.elements.namedItem(name),
    editor = get('.team-editor');
  const search = get('#team-search'),
    detail = get('.team-detail'),
    message = get('[role=status]');
  let rows = initial,
    active = rows[0],
    filter = 0,
    editing,
    focus,
    timer;
  // Read on every mutation to avoid replacing newer changes made in another tab.
  function readRows() {
    const raw = localStorage.getItem(key);
    if (raw === null) return initial;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.length ||
        !parsed.every((r) => r && Number.isSafeInteger(r.id) && r.id > 0 &&
          Number.isInteger(r.role) && roles[r.role] &&
          typeof r.name === 'string' && r.name.trim() &&
          typeof r.phone === 'string' && typeof r.expiry === 'string' &&
          typeof r.note === 'string' && typeof r.paused === 'boolean' && validShift(r.start, r.end)) ||
        new Set(parsed.map((r) => r.id)).size !== parsed.length) {
      throw new Error('Invalid saved staff data');
    }
    return parsed;
  }
  function replaceRows(next) {
    const selectedId = active?.id;
    rows = next;
    active = rows.find((r) => r.id === selectedId) || rows[0];
  }
  let invalidStorage = false;
  try {
    replaceRows(readRows());
  } catch {
    invalidStorage = true;
  }
  function showMessage(text) {
    clearTimeout(timer);
    message.style.transform = `translateY(${viewport.scrollTop}px)`;
    message.textContent = text;
    timer = setTimeout(() => (message.textContent = ''), 2600);
  }
  function render() {
    const totals = shiftSummary(rows);
    const metrics = [
      ['on', 'Trong ca', 4], ['off', 'Ngoài ca', 5], ['unavailable', 'Không xếp ca', 6],
    ];
    get('.team-overview-stats').innerHTML = metrics.map(([state, label, index]) =>
      `<button type="button" data-shift-team="${index}" data-shift-state="${state}" aria-pressed="${filter === index}">
        <b>${totals[state]}</b><span>${label}</span></button>`).join('');
    get('.team-filters').innerHTML = filters
      .slice(0, 4)
      .map(
        ([label, test], i) =>
          `<button data-filter-team="${i}" aria-pressed="${i === filter}">${label} <b>${rows.filter(test).length}</b></button>`,
      )
      .join('');
    const q = normalize(search.value.trim());
    const shown = rows
      .filter(filters[filter][1])
      .filter((r) => normalize([r.name, code(r), r.phone, roles[r.role]].join(' ')).includes(q));
    if (!shown.includes(active)) active = shown[0];
    get('#team-list').innerHTML =
      shown
        .map(
          (r) => `<button class="team-row" data-staff="${r.id}" aria-pressed="${r === active}">
    <span class="team-person"><b data-tint="${r.id % 4}">${esc(initials(r.name))}</b>
    <span><strong>${esc(r.name)}</strong><small>${roles[r.role]}</small></span></span>
    <span>${esc(r.start)} – ${esc(r.end)}</span>${badge(r)}</button>`,
        )
        .join('') || '<p class="team-empty">Không tìm thấy nhân sự.</p>';
    detail.hidden = !active;
    if (!active) {
      detail.replaceChildren();
      return;
    }
    const r = active;
    detail.innerHTML = `<div class="team-pass">
     <div><span>${code(r)}</span>${badge(r)}</div>
     <h2>${esc(r.name)}</h2><span>${roles[r.role]}</span></div>
     <dl>
       <dt>Điện thoại</dt><dd>${esc(r.phone)}</dd>
       <dt>${free(r) ? 'Giờ huấn luyện' : 'Ca làm việc'}</dt><dd>${esc(r.start)} – ${esc(r.end)}</dd>
       <dt>Ca dự kiến · ${STAFF_DEMO_TIME}</dt><dd>${{on:'Trong ca',off:'Ngoài ca',unavailable:'Không xếp ca'}[shiftStatus(r)]}</dd>
       ${free(r) ? `<dt>Hạn hợp tác</dt><dd class="${issue(r) ? 'due' : ''}">${esc(r.expiry.split('-').reverse().join('/'))}</dd>` : ''}
       ${r.note ? `<dt>Phụ trách</dt><dd>${esc(r.note)}</dd>` : ''}
     </dl>
     <div class="team-actions"><button class="team-primary" data-edit>${icon('edit_note')}Sửa hồ sơ</button>
       <button data-pause>${r.paused ? 'Kích hoạt lại' : 'Tạm ngưng'}</button></div>`;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      detail.firstElementChild.animate(
        [
          { opacity: 0.6, transform: 'translateY(5px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 240, easing: 'ease-out' },
      );
  }
  function expiryField() {
    const f = field('expiry');
    f.disabled = field('role').value !== '0';
    f.parentElement.hidden = f.disabled;
  }
  function open(r) {
    editing = r;
    focus = document.activeElement;
    get('#team-editor-title').textContent = r ? 'Sửa hồ sơ' : 'Thêm nhân sự';
    field('fullname').value = r?.name || '';
    for (const name of ['role', 'phone', 'start', 'end', 'expiry', 'note'])
      field(name).value = r?.[name] ?? { role: 0, start: '06:00', end: '14:00' }[name] ?? '';
    expiryField();
    get('[role=alert]').textContent = '';
    // The entire dashboard scrolls inside the simulated browser window.
    viewport.style.overflowY = 'hidden';
    editor.style.transform = `translateY(${viewport.scrollTop}px)`;
    editor.hidden = false;
    for (const child of root.parentElement.children) if (child !== root) child.inert = true;
    get('header').inert = get('.team-grid').inert = get('.team-overview').inert = true;
    field('fullname').focus({ preventScroll: true });
  }
  function close() {
    editor.hidden = true;
    viewport.style.removeProperty('overflow-y');
    for (const child of root.parentElement.children) child.inert = false;
    get('header').inert = get('.team-grid').inert = get('.team-overview').inert = false;
    focus?.focus({ preventScroll: true });
  }
  const phoneKey = (phone) => phone.replace(/^\+84/, '0').replace(/[\s.-]/g, '');
  const equalRecord = (a, b) => a && b &&
    ['id', 'name', 'phone', 'role', 'start', 'end', 'expiry', 'note', 'paused'].every((k) => a[k] === b[k]);
  function reportError(text) {
    if (!editor.hidden) get('[role=alert]').textContent = text;
    else showMessage(text);
  }
  function save(record, expected) {
    let current;
    try {
      current = readRows();
    } catch {
      reportError('Dữ liệu đã lưu không hợp lệ. Chưa ghi đè.');
      return;
    }
    const existing = expected && current.find((item) => item.id === expected.id);
    // Keep the user's unsaved form, but do not overwrite a profile another tab edited.
    if (expected && !equalRecord(existing, expected)) {
      replaceRows(current);
      render();
      reportError('Hồ sơ đã được cập nhật ở tab khác. Mở lại hồ sơ rồi thử lại.');
      return;
    }
    const r = { ...record, id: expected?.id ?? Math.max(0, ...current.map((item) => item.id)) + 1 };
    if (current.some((item) => item.id !== r.id && phoneKey(item.phone) === phoneKey(r.phone))) {
      reportError('Số điện thoại đã có trong danh sách.');
      return;
    }
    const next = expected ? current.map((item) => item.id === r.id ? r : item) : [r, ...current];
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      reportError('Không lưu được hồ sơ.');
      return;
    }
    rows = next;
    active = r;
    if (!editor.hidden) {
      close();
      search.value = '';
      filter = 0;
    }
    render();
    showMessage('Đã cập nhật ' + r.name);
  }
  function syncRows(event) {
    if (event.key !== key && event.key !== null) return;
    try {
      replaceRows(readRows());
      render();
    } catch {
      reportError('Dữ liệu đã lưu không hợp lệ. Chưa ghi đè.');
    }
  }
  window.addEventListener('storage', syncRows);
  field('role').onchange = expiryField;
  search.oninput = render;
  editor.onkeydown = (e) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      close();
    }
    if (e.key === 'Tab') {
      const first = field('fullname'),
        last = get('form .team-primary');
      if (e.shiftKey && e.target === first) {
        e.preventDefault();
        last.focus();
      }
      if (!e.shiftKey && e.target === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };
  root.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-new')) open(null);
    if (b.hasAttribute('data-edit')) open(active);
    if (b.hasAttribute('data-cancel')) close();
    if (b.hasAttribute('data-pause')) save({ ...active, paused: !active.paused }, active);
    if (b.dataset.shiftTeam !== undefined) {
      const index = Number(b.dataset.shiftTeam);
      filter = filter === index ? 0 : index;
      render();
      get('[data-shift-team="' + index + '"]').focus({ preventScroll: true });
    }
    if (b.dataset.filterTeam !== undefined) {
      filter = Number(b.dataset.filterTeam);
      render();
      get('[data-filter-team="' + filter + '"]').focus({ preventScroll: true });
    }
    if (b.dataset.staff) {
      active = rows.find((r) => r.id === Number(b.dataset.staff));
      render();
      get('[data-staff="' + active.id + '"]').focus({ preventScroll: true });
    }
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('fullname').trim().replace(/\s+/g, ' '),
      phone = data.get('phone').replace(/[\s.-]/g, '');
    const start = data.get('start'),
      end = data.get('end');
    const error = get('[role=alert]');
    if (!name) {
      error.textContent = 'Nhập họ tên.';
      return;
    }
    if (!/^(0|\+84)\d{9}$/.test(phone)) {
      error.textContent = 'Kiểm tra số điện thoại.';
      return;
    }
    if (!validShift(start, end)) {
      error.textContent = 'Giờ kết thúc phải sau giờ bắt đầu, trong khung 05:30–22:00.';
      return;
    }
    save({
      name,
      phone,
      role: Number(data.get('role')),
      start,
      end,
      expiry: data.get('expiry') || '',
      note: data.get('note').trim(),
      paused: editing?.paused ?? false,
    }, editing);
  };
  render();
  if (invalidStorage) showMessage('Dữ liệu đã lưu không hợp lệ. Chưa ghi đè.');
  return () => {
    window.removeEventListener('storage', syncRows);
    clearTimeout(timer);
    viewport.style.removeProperty('overflow-y');
    for (const child of root.parentElement?.children ?? []) child.inert = false;
    if (!editor.hidden) get('header').inert = get('.team-grid').inert = get('.team-overview').inert = false;
  };
}
