import gym from '../../../apps/mobile/assets/images/abcgym_strength_workout.webp';
import { balance, byId, cardState, paymentState, sum, today } from './records.js';
import {
  button,
  icon,
  empty,
  entry,
  esc,
  fold,
  date,
  money,
  state,
  person,
  ledgerRow,
  receiptRow,
  lockerState,
  stockState,
} from './ui.js';

export function dashboard(db, staff) {
  const due = db.orders.filter((o) => balance(db, o));
  const expiring = db.members.filter((m) => cardState(m) === 'Sắp hết hạn');
  const collected = sum(
    db.receipts.filter((r) => r.date === today),
    'amount',
  );
  const count = 38 + db.entries.length;
  const card = (
    label,
    value,
    action,
    key,
    hint,
  ) => `<button class="op-stat tile-card" data-action="${action}" data-key="${key}">
 <span>${label}${icon('north_east')}</span><strong>${value}</strong><small>${hint}</small></button>`;
  return `<header><div><h1>Tổng quan</h1><small>Thứ Ba, ${date(today)} · 18:02</small></div>
 <div>${button('contract', icon('add') + 'Tạo hợp đồng')}${button('scan', icon('qr_code_scanner') + 'Quét QR', '', 'solid')}</div></header>
 <div class="op-overview">
 <section class="op-cover tile-card" style="background-image:linear-gradient(90deg,#291910e8,#311f1380 64%,#29191026),url(${gym})">
 <span>Phù Sa Riverside</span><strong>${count}<em> / 50</em></strong><span>Đang tập · ${142 + db.entries.length} lượt vào</span>
 </section>
 ${card('Đã thu hôm nay', money(collected), 'tab', 'receipts', 'Xem phiếu thu')}
 ${card('Còn phải thu', money(due.reduce((n, o) => n + balance(db, o), 0)), 'tab', 'due', due.length + ' hợp đồng')}
 </div>
 <div class="op-columns">
 <section class="op-panel tile-card"><h2>Buổi PT hôm nay${button('schedule', 'Xem lịch' + icon('chevron_right'), '', 'link')}</h2>
 ${db.sessions.map((s) => `<button data-action="session" data-key="${s.id}"><time>${s.time || s.id}</time><span><strong>${esc(byId(db.members, s.member).name)}</strong><small>${esc(byId(staff, s.coach)?.name || 'Chưa có HLV')}</small></span>${state(s.state)}</button>`).join('')}</section>
 <div><section class="op-panel tile-card">
 <button data-action="expiring"><span><strong>Thẻ sắp hết hạn</strong><small>Trong 7 ngày</small></span><b>${expiring.length}</b>${icon('chevron_right')}</button>
 <button data-action="lockers"><strong>Tủ trống</strong><b>${db.lockers.filter((l) => lockerState(l) === 'Trống').length}</b>${icon('chevron_right')}</button>
 <button data-action="tab" data-key="stock"><strong>Sản phẩm sắp hết</strong><b>${db.products.filter((p) => p.stock <= 5).length}</b>${icon('chevron_right')}</button>
 </section>
 <section class="op-traffic tile-card"><h2>Mức đông theo giờ</h2><div>${[15, 11, 19, count, 28, 12].map((v, i) => `<span><i style="height:${v * 1.05}px"></i>${['06', '10', '14', '18', '20', '21'][i]}h</span>`).join('')}</div></section>
 </div></div>`;
}
const tabs = [
  ['contracts', 'Hợp đồng'],
  ['due', 'Cần thu'],
  ['receipts', 'Phiếu thu'],
  ['products', 'Sản phẩm'],
];
export function directory(view, tab, filter, query) {
  const sales = view === 'sales';
  const title = sales ? 'Kinh doanh' : 'Hội viên';
  const nav = sales
    ? tabs
    : [
        ['members', 'Danh sách'],
        ['lockers', 'Tủ đồ'],
      ];
  const filters = {
    members: ['Hoạt động', 'Sắp hết hạn', 'Bảo lưu', 'Hết hạn', 'Chưa có gói', 'Đã chuyển'],
    lockers: ['Trống', 'Đang dùng', 'Bảo trì'],
    contracts: ['Chưa thu', 'Thu một phần', 'Đã thu đủ', 'Đã ký', 'Chưa ký'],
    due: ['Chưa thu', 'Thu một phần'],
    receipts: ['Hôm nay', 'Tiền mặt', 'VietQR', 'Thẻ'],
    products: ['Còn hàng', 'Sắp hết', 'Hết hàng', 'Tồn ≤ 5'],
  }[tab];
  const hint =
    {
      members: 'Tên, mã hoặc điện thoại',
      lockers: 'Mã tủ hoặc hội viên',
      products: 'Tên hoặc mã sản phẩm',
      receipts: 'Mã phiếu, đơn hoặc hội viên',
    }[tab] || 'Hợp đồng, gói hoặc hội viên';
  const primary = sales
    ? tab === 'products'
      ? button('sell', icon('shopping_bag') + 'Bán hàng', '', 'solid')
      : tab === 'receipts' || tab === 'due'
        ? button('pay', icon('add') + 'Ghi nhận thu', '', 'solid')
        : button('contract', icon('add') + 'Tạo hợp đồng', '', 'solid')
    : tab === 'members'
      ? button('create', icon('add') + 'Thêm hội viên', '', 'solid')
      : button('chooseLocker', icon('add') + 'Cấp tủ', '', 'solid');
  return `<header><h1>${title}</h1><div>${tab === 'products' ? button('stock', 'Nhập hàng') : ''}${primary}</div></header>
 <div class="op-tabs">${nav.map(([key, label]) => `<button aria-pressed="${tab === key}" data-action="tab" data-key="${key}">${label}</button>`).join('')}</div>
 <div class="op-search"><label>${icon('search')}<input type="search" aria-label="Tìm kiếm" value="${esc(query)}" placeholder="${hint}"></label>
 <select aria-label="Bộ lọc"><option value="">Tất cả</option>${filters.map((f) => `<option ${filter === f ? 'selected' : ''}>${f}</option>`).join('')}</select>
 <span role="status"></span></div><div class="op-results"></div>`;
}

export function results(db, tab, filter, query) {
  let rows, columns, render;
  const matches = (text, status) => fold(text).includes(fold(query)) && (!filter || filter === status);
  if (tab === 'members') {
    rows = db.members.filter((m) => matches([m.name, 'PS-2026-' + m.id, m.phone].join(' '), cardState(m)));
    columns = ['Hội viên', 'Gói tập', 'Hạn thẻ', 'Trạng thái'];
    render = (m) =>
      entry(
        'profile',
        m.id,
        `${person(m)}<span>${esc(m.plan)}</span><span>${m.plan === 'Chưa có gói' ? '—' : date(m.expiry)}</span>${state(cardState(m))}`,
      );
  } else if (tab === 'lockers') {
    rows = db.lockers.filter((l) =>
      matches(l.id + ' ' + (byId(db.members, l.member)?.name || ''), lockerState(l)),
    );
    const html = ['A', 'B']
      .map((zone) => {
        const group = rows.filter((l) => l.id.startsWith(zone));
        return group.length
          ? `<h2>Khu ${zone}</h2><div class="op-lockers">${group.map((l) => `<button data-action="locker" data-key="${l.id}" data-state="${lockerState(l)}"><span>${l.id}${icon(l.repair ? 'build' : l.member ? 'lock' : 'lock_open')}</span><small>${esc(byId(db.members, l.member)?.name || lockerState(l))}</small></button>`).join('')}</div>`
          : '';
      })
      .join('');
    return [rows.length, html || empty('Không có tủ phù hợp.')];
  } else if (tab === 'products') {
    columns = ['Sản phẩm', 'Đơn giá', 'Tồn kho', 'Trạng thái'];
    rows = db.products.filter((p) =>
      matches(p.name + ' ' + p.id, filter === 'Tồn ≤ 5' && p.stock <= 5 ? filter : stockState(p)),
    );
    render = (p) =>
      entry(
        'product',
        p.id,
        `<span><strong>${esc(p.name)}</strong><small>${p.id}</small></span><span>${money(p.price)}</span><span>${p.stock}</span>${state(stockState(p))}`,
      );
  } else if (tab === 'receipts') {
    columns = ['Phiếu thu', 'Hội viên', 'Số tiền', 'Hình thức'];
    rows = db.receipts.filter((r) => {
      const o = byId(db.orders, r.order);
      return matches(
        [r.id, o.id, o.title, byId(db.members, o.member).name].join(' '),
        filter === 'Hôm nay' && r.date === today ? filter : r.method,
      );
    });
    render = (r) => receiptRow(db, r);
  } else {
    columns = ['Hợp đồng', 'Hội viên', 'Giá trị', 'Thanh toán'];
    rows = db.orders.filter(
      (o) =>
        o.plan &&
        (tab !== 'due' || balance(db, o) > 0) &&
        matches(
          [o.id, o.title, byId(db.members, o.member).name].join(' '),
          ['Đã ký', 'Chưa ký'].includes(filter) ? (o.signedOn ? 'Đã ký' : 'Chưa ký') : paymentState(db, o),
        ),
    );
    render = (o) => ledgerRow(db, o);
  }
  return [
    rows.length,
    `<section class="op-list"><div class="op-row op-head">${columns.map((c) => '<span>' + c + '</span>').join('')}</div>
 ${rows.map(render).join('') || empty(tab === 'due' && !query && !filter ? 'Đã thu đủ các hợp đồng.' : 'Không có kết quả phù hợp.')}</section>`,
  ];
}
