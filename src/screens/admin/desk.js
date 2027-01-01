import './deskMotion.css';
import { pt } from '../bookingState.js';
import { readDesk, commit, storeKey, byId } from './records.js';
import { key as staffKey, readRows } from './staffDirectory.js';
import { memberDetail, button, empty, icon } from './ui.js';
import { dashboard } from './dashboard.js';
import { directory, results } from './views.js';
import { formFor, bindTotals, cartData } from './forms.js';
import { renderSessions } from './sessions.js';

const success = {
  create: 'Đã thêm hội viên',
  remind: 'Đã lưu lời nhắc demo',
  edit: 'Đã lưu hồ sơ',
  reconcile: 'Đã đối soát',
  expense: 'Đã ghi chi',
  transfer: 'Đã chuyển quyền lợi',
  freeze: 'Đã cập nhật thẻ',
  contract: 'Đã tạo hợp đồng',
  pay: 'Đã ghi nhận thu',
  sell: 'Đã bán hàng',
  stock: 'Đã nhập hàng',
  assign: 'Đã cấp tủ',
  release: 'Đã trả tủ',
  repair: 'Đã cập nhật tủ',
  arrive: 'Đã ghi nhận lượt đến',
  complete: 'Đã hoàn thành buổi PT',
  cancel: 'Đã huỷ lịch',
};
const tabs = ['contracts', 'due', 'receipts', 'products', 'report'];
export function mountDesk(viewport, ctx, view) {
  const root = viewport.querySelector('main');
  const sales = ctx.rights.includes('sales');
  const params = new URLSearchParams(ctx.search);
  const id = params.get('id') ?? '0842';
  const selected = params.get('tab');
  const tab = view === 'sales' ? (tabs.includes(selected) ? selected : 'contracts') : view;
  let query = params.get('q') || '',
    filter = params.get('filter') || '';
  let period = params.get('period') === 'day' ? 'day' : 'month',
    status = params.get('status') || '';
  let db, staff, timer, origin;
  function restoreFocus() {
    const buttons = [...root.querySelectorAll('[data-action]')];
    const source = buttons.find((b) => b.dataset.action === origin?.action && b.dataset.key === origin?.key);
    (source || root.querySelector('input[type=search]') || buttons[0])?.focus({ preventScroll: true });
  }

  const dialog = document.createElement('dialog');
  dialog.className = 'op-dialog';
  dialog.setAttribute('aria-labelledby', 'op-heading');
  const notice = document.createElement('div');
  notice.className = 'op-notice';
  notice.setAttribute('role', 'status');
  viewport.append(dialog, notice);
  function toast(text) {
    notice.textContent = text;
    const belowNav = viewport.clientWidth < 1120 && viewport.scrollTop < 80;
    const y = belowNav ? viewport.clientHeight - notice.offsetHeight - 16 : 18;
    notice.style.top = viewport.scrollTop + y + 'px';
    clearTimeout(timer);
    timer = setTimeout(() => (notice.textContent = ''), 2500);
  }
  function paint() {
    if (view === 'schedule') {
      renderSessions(root, db, staff);
      ctx.drawClasses(db, staff, (slot, enrolled, values) => {
        db = commit(localStorage, db, 'attendance', values, [], { slot, enrolled }).db;
        paint();
      });
      return;
    }
    if (view === 'dashboard') {
      root.innerHTML = dashboard(db);
      return;
    }
    if (view === 'member-detail') {
      root.innerHTML = memberDetail(db, byId(db.members, id), sales, ctx.rights.includes('schedule'));
      return;
    }
    root.innerHTML = directory(view, tab, filter, query);
    const search = root.querySelector('input'),
      select = root.querySelector('select');
    const range = root.querySelector('[name=period]'),
      state = root.querySelector('[name=status]');
    if (range) {
      range.value = period;
      state.value = status;
      range.onchange = state.onchange = apply;
    }
    function apply() {
      if (range) {
        period = range.value;
        status = state.value;
      }
      filter = select.value;
      query = search.value;
      const [count, html] = results(db, tab, filter, query, period, status);
      root.querySelector('[role=status]').textContent = count + ' kết quả';
      root.querySelector('.op-results').innerHTML = html;
      ctx.remember?.(new URLSearchParams({ tab, filter, q: query, ...(range ? { period, status } : {}) }));
    }
    search.oninput = select.onchange = apply;
    apply();
  }
  function load() {
    try {
      db = readDesk(localStorage, ctx.member.fullName);
      staff = readRows();
      paint();
    } catch (error) {
      root.innerHTML = empty('Không đọc được dữ liệu quản trị.') + button('reload', 'Tải lại');
      return false;
    }
    return true;
  }
  function go(route, search = '') {
    dialog.close();
    ctx.navigate('admin-' + route, search, { bento: origin?.bento });
  }
  function open(action, key = '') {
    notice.textContent = '';
    const [title, fields, submit, command = action] = formFor(db, staff, action, key);
    dialog.innerHTML = `<form novalidate><header><h2 id="op-heading">${title}</h2><button aria-label="Đóng" type="button" data-action="close">${icon('close')}</button></header>
  ${fields}<p role="alert"></p>${submit ? `<button type="submit" class="op-btn solid">${submit}</button>` : ''}</form>`;
    const form = dialog.querySelector('form');
    if (!ctx.rights.includes('members')) {
      for (const link of form.querySelectorAll('[data-action=profile]')) link.replaceWith(link.textContent);
    }
    form.addEventListener('input', () => {
      if (!form.querySelector('[type=submit]:disabled')) form.querySelector('[role=alert]').textContent = '';
    });
    bindTotals(form, db, action);
    form.onsubmit = (e) => {
      e.preventDefault();
      if (!submit || !dialog.open) return;
      if (command === 'future') {
        pt.delete(key);
        dialog.close();
        paint();
        restoreFocus();
        toast('Đã huỷ và hoàn 1 buổi');
        return;
      }
      const data = Object.fromEntries(new FormData(form));
      if (command === 'sell') data.items = cartData(form);
      let result;
      try {
        result = commit(localStorage, db, command, data, readRows(), { reserved: pt.size });
      } catch (error) {
        form.querySelector('[role=alert]').textContent = error.message;
        form.querySelector('[role=alert]').scrollIntoView({ block: 'nearest' });
        return;
      }
      db = result.db;
      dialog.close();
      if (command === 'create') return go('member-detail', '?id=' + result.ref);
      paint();
      restoreFocus();
      if (command === 'book') open('session', result.ref);
      else if (['contract', 'sign', 'upgrade'].includes(command)) open('order', result.ref);
      else if (command === 'pay' || command === 'sell') open('receipt', db.receipts[0].id);
      else toast(success[command]);
    };
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    (dialog.querySelector('input:not([type=hidden]),select') || dialog.querySelector('button')).focus({
      preventScroll: true,
    });
  }
  function click(e) {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    if (dialog.open && dialog.querySelector('button:disabled') && el.dataset.action !== 'close') return;
    const { action, key } = el.dataset;
    if (!dialog.open) {
      origin = { action, key };
      if (el.closest('.ps-bento')) {
        const name = action === 'scan' ? (el.matches('.ps-hero') ? 'hero' : 'traffic')
          : action === 'tab' ? key : action;
        origin.bento = { key: name, slot: key };
      }
    }
    switch (action) {
      case 'reload':
        return location.reload();
      case 'back':
        return ctx.back ? ctx.back() : go('members');
      case 'close':
        return dialog.close();
      case 'profile':
        return go('member-detail', '?id=' + key);
      case 'schedule':
        return go('schedule');
      case 'scan':
        return go('qr-scanner');
      case 'lockers':
        return go('lockers');
      case 'active':
        return go('members', '?filter=Thẻ còn hạn');
      case 'newMembers':
        return go('members', '?filter=Khách mới tháng 12');
      case 'classRoster':
        return go('schedule', '?slot=' + encodeURIComponent(key));
      case 'expiring':
        return go('members', '?filter=Sắp hết hạn');
      case 'tab':
        if (key === 'stock') return go('sales', '?tab=products&filter=Tồn ≤ 5');
        if (key === 'receipts' && view === 'dashboard') return go('sales', '?tab=receipts&filter=Hôm nay');
        return tabs.includes(key) ? go('sales', '?tab=' + key) : go(key);
      default:
        open(action, key);
    }
  }
  function refresh(e) {
    if (e.key !== storeKey && e.key !== staffKey && e.key !== null) return;
    const openDialog = viewport.querySelector('dialog[open]');
    if (openDialog) {
      openDialog.querySelector('[role=alert]').textContent = 'Dữ liệu đã thay đổi. Đóng để cập nhật.';
      openDialog
        .querySelectorAll('button:not([data-action=close],.dismiss-class)')
        .forEach((b) => (b.disabled = true));
      openDialog.addEventListener(
        'close',
        () => {
          openDialog.querySelectorAll('button').forEach((b) => (b.disabled = false));
          load();
        },
        { once: true },
      );
    } else load();
  }
  viewport.addEventListener('click', click);
  window.addEventListener('storage', refresh);
  if (load()) {
    if (
      !viewport.inert &&
      sales &&
      params.get('renew') === '1' &&
      view === 'member-detail' &&
      byId(db.members, id)
    )
      open('contract', id);
    if (
      !viewport.inert &&
      params.get('scan') === 'frozen' &&
      view === 'member-detail' &&
      byId(db.members, id)?.frozen
    )
      open('freeze', id);
  }
  return () => {
    clearTimeout(timer);
    viewport.removeEventListener('click', click);
    window.removeEventListener('storage', refresh);
    dialog.close();
    dialog.remove();
    notice.remove();
  };
}
