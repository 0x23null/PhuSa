import { reminders } from './crm.js';
import { classes } from '../bookingState.js';
import week from '../../../apps/mobile/src/data/schedule.json';
import { eligible, byId, balance, paymentState, cardState } from './records.js';
export const esc = (s) =>
  String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
export const fold = (s) =>
  String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}|\s/gu, '')
    .replaceAll('đ', 'd');
export const date = (d) => d.split('-').reverse().join('/');
export const money = (n) => n.toLocaleString('vi-VN') + 'đ';
export const icon = (name) => `<span aria-hidden="true" class="material-symbols-outlined">${name}</span>`;
export const button = (action, label, id = '', style = '') =>
  `<button type="button" class="op-btn ${style}" data-action="${action}" data-key="${esc(id)}">${label}</button>`;
export const empty = (label) => `<p class="op-empty">${label}</p>`;
export const state = (label) => {
  const tone = ['Đã đối soát', 'Đã thu đủ', 'Hoạt động', 'Còn hàng', 'Trống', 'Hoàn thành'].includes(label)
    ? 'good'
    : ['Hết hạn', 'Hết hàng', 'Đã huỷ', 'Bảo trì', 'Bảo lưu'].includes(label)
      ? 'mute'
      : 'due';
  return `<span class="op-tag ${tone}">${esc(label)}</span>`;
};
export const person = (m) =>
  `<span class="op-person"><i data-tint="${Number(m.id) % 4}">${esc(
    m.name
      .split(/\s+/)
      .slice(-2)
      .map((s) => s[0])
      .join(''),
  )}</i><span><strong>${esc(m.name)}</strong><small>PS-2026-${esc(m.id)}</small></span></span>`;
export const stockState = (p) => (p.stock === 0 ? 'Hết hàng' : p.stock <= 5 ? 'Sắp hết' : 'Còn hàng');
export const lockerState = (l) => (l.repair ? 'Bảo trì' : l.member ? 'Đang dùng' : 'Trống');
export const profileLink = (m) => button('profile', esc(m.name), m.id, 'link');
export const entry = (action, id, content) =>
  `<button type="button" class="op-row" data-action="${action}" data-key="${esc(id)}">${content}${icon('chevron_right')}</button>`;
export function ledgerRow(db, o) {
  return entry(
    'order',
    o.id,
    `<span><strong>${esc(o.title)}</strong><small>${esc(o.id)} · ${date(o.date)}${o.plan && !o.signedOn ? ' · Chưa ký' : ''}</small></span><span>${esc(byId(db.members, o.member).name)}</span><span><strong>${money(o.total)}</strong><small>${balance(db, o) ? 'Còn ' + money(balance(db, o)) : 'Đã thanh toán'}</small></span>${state(paymentState(db, o))}`,
  );
}
export function receiptRow(db, r) {
  const o = byId(db.orders, r.order);
  return entry(
    'receipt',
    r.id,
    `<span><strong>${esc(r.id)} · ${esc(r.order)}</strong><small>${esc(o.title)}</small></span><span>${esc(byId(db.members, o.member).name)}</span><span><strong>${money(r.amount)}</strong><small>${date(r.date)}</small></span><span>${esc(r.method)}</span>`,
  );
}

export function memberDetail(db, m, sales, schedule) {
  if (!m) return button('back', 'Quay lại') + empty('Không tìm thấy hồ sơ.');
  const locker = db.lockers.find((l) => l.member === m.id);
  const orders = db.orders.filter((o) => o.member === m.id);
  const receipts = db.receipts.filter((r) => orders.some((o) => o.id === r.order));
  const due = orders.reduce((n, o) => n + balance(db, o), 0);
  const events = reminders(db, m);
  const pending = orders.find((o) => o.plan && !o.appliedOn);
  const mutable = sales && eligible(m) && !m.nextTier && !pending;
  const sessions = db.sessions.filter((s) => s.member === m.id);
  const attendance = classes.flatMap((slot) => {
    const mark = db.attendance[slot.key]?.[m.id];
    if (!['present', 'absent'].includes(mark)) return [];
    return [
      `<div><span>${slot.title} · ${week.days[slot.date]}</span><b>${mark === 'present' ? 'Có mặt' : 'Vắng'}</b></div>`,
    ];
  });
  return `<header>${button('back', icon('arrow_back') + 'Quay lại', '', 'link')}
 <div>${button('edit', icon('edit') + 'Sửa hồ sơ', m.id)}${m.frozen || eligible(m) ? button('freeze', m.frozen ? 'Mở lại thẻ' : 'Bảo lưu', m.id) : ''}${sales && !m.frozen ? button('contract', icon('add') + (m.plan === 'Chưa có gói' ? 'Tạo hợp đồng' : 'Gia hạn / mua gói'), m.id, 'solid') : ''}</div></header>
 <section class="op-identity tile-card">
 <div>${person(m)}${state(cardState(m))}<span>${esc(m.phone)}</span></div>
 <div class="op-facts"><div>Gói tập<strong>${esc(m.plan)}</strong></div><div>Hạn thẻ<strong>${m.plan === 'Chưa có gói' ? '—' : date(m.expiry)}</strong></div>
 <div>Buổi PT còn lại<strong>${m.credits}</strong></div>${sales ? `<div>Còn phải thu<strong>${money(due)}</strong></div>` : ''}
 <div>Tủ đồ${locker || eligible(m) ? button(locker ? 'locker' : 'chooseLocker', (locker?.id || 'Cấp tủ') + icon('chevron_right'), locker?.id || m.id, 'link') : '<strong>—</strong>'}</div></div></section>
 <div class="op-history">
 ${m.nextTier ? `<b>${esc(m.nextTier.plan)} từ ${date(m.nextTier.start)}</b>` : ''}
 ${sales && pending ? button('order', esc(pending.id) + ' · ' + (!pending.signedOn ? 'Chờ ký' : 'Chờ thu'), pending.id) : ''}
 ${m.frozen ? '<b>Mở lại ' + date(m.resumeOn) + '</b>' : ''}
 ${mutable && m.plan === 'Tiêu chuẩn' ? button('upgrade', 'Nâng cấp Premium', m.id) : ''}
 ${mutable && !m.receivedFrom ? button('transfer', 'Chuyển nhượng', m.id) : ''}
 ${events.length ? button('remind', 'Lời nhắc · ' + events.length, m.id) : ''}
 ${m.birthday ? `<div><span>Ngày sinh</span><b>${date(m.birthday)}</b></div>` : ''}
 <div><span>Vào gần nhất</span><b>${esc(m.last)}</b></div>
 ${sessions.map((s) => `<div><span>PT · ${s.time || s.id}</span>${schedule ? button('session', esc(s.state) + icon('chevron_right'), s.id, 'link') : '<b>' + esc(s.state) + '</b>'}</div>`).join('')}
 ${attendance.join('')}</div>
 ${
   m.training
     ? `<details class="op-events" open><summary>Lịch sử tập · ${esc(m.training.height)} cm · ${esc(m.training.weight)} kg · ${esc(m.training.goal)}</summary>
 <div class="op-workouts">${m.training.workouts.map(([day, title, metrics]) => `<div>${esc(day)} · <strong>${esc(title)}</strong><small>${esc(metrics)}</small></div>`).join('')}</div></details>`
     : ''
 }
 ${m.reminders.length ? `<details class="op-events"><summary>Đã nhắc · demo (${m.reminders.length})</summary>${m.reminders.map((r) => `<div>${date(r.date)} · ${esc(r.text)}</div>`).join('')}</details>` : ''}
 ${
   sales
     ? `${m.history.length ? `<details class="op-events"><summary>Lịch sử thẻ · ${m.history.length}</summary>${m.history.map((e) => `<div>${date(e.date)} · ${esc(e.text)} ${e.order ? button('order', esc(e.order), e.order, 'link') : ''}</div>`).join('')}</details>` : ''}
 <h2>Hợp đồng & đơn hàng</h2>
 <section class="op-list">${orders.map((o) => ledgerRow(db, o)).join('') || empty('Chưa có giao dịch.')}</section>
 <h2>Phiếu thu</h2>
 <section class="op-list">${receipts.map((r) => receiptRow(db, r)).join('') || empty('Chưa có phiếu thu.')}</section>`
     : ''
 }`;
}
