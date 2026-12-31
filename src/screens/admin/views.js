import { reminders } from './crm.js';
import { report, thisMonth } from './report.js';
import { methods, eligible, balance, byId, cardState, paymentState, today } from './records.js';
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

const tabs = [
  ['contracts', 'Hợp đồng'],
  ['due', 'Cần thu'],
  ['receipts', 'Phiếu thu'],
  ['products', 'Sản phẩm'],
  ['report', 'Đối soát'],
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
    report: methods,
    members: [
      'Cần nhắc',
      'Thẻ còn hạn',
      'Khách mới tháng 12',
      'Hoạt động',
      'Sắp hết hạn',
      'Bảo lưu',
      'Hết hạn',
      'Chưa có gói',
      'Đã chuyển',
    ],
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
      report: 'Giao dịch hoặc hội viên',
      receipts: 'Mã phiếu, đơn hoặc hội viên',
    }[tab] || 'Hợp đồng, gói hoặc hội viên';
  const primary =
    tab === 'report'
      ? button('commission', 'Hoa hồng PT') + button('expense', icon('add') + 'Ghi chi', '', 'solid')
      : sales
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
 ${
   tab === 'report'
     ? `<select aria-label="Kỳ báo cáo" name="period"><option value="month">Tháng 12</option><option value="day">Hôm nay</option></select>
 <select aria-label="Đối soát" name="status"><option value="">Mọi trạng thái</option><option value="pending">Chờ đối soát</option><option value="done">Đã đối soát</option></select>`
     : ''
 }
 <span role="status"></span></div><div class="op-results"></div>`;
}

export function results(db, tab, filter, query, period, status) {
  if (tab === 'report') return report(db, filter, query, period, status);
  let rows, columns, render;
  const matches = (text, status) => fold(text).includes(fold(query)) && (!filter || filter === status);
  if (tab === 'members') {
    rows = db.members.filter((m) =>
      matches(
        [m.name, 'PS-2026-' + m.id, m.phone].join(' '),
        (filter === 'Cần nhắc' && reminders(db, m).length) ||
          (filter === 'Thẻ còn hạn' && eligible(m)) ||
          (filter === 'Khách mới tháng 12' && thisMonth(m.joined))
          ? filter
          : cardState(m),
      ),
    );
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
