import { today, byId, sum } from './records.js';
import { money, state, entry, esc, date, fold, empty } from './ui.js';

export const thisMonth = (d) => d?.slice(0, 7) === today.slice(0, 7);
export function transactions(db) {
  return [...db.receipts, ...db.expenses]
    .filter((r) => thisMonth(r.date))
    .sort((a, b) => b.date.localeCompare(a.date));
}
export function report(db, filter, query, period, status) {
  const rows = transactions(db).filter((r) => {
    if ((filter && r.method !== filter) || (period === 'day' && r.date !== today)) return false;
    if ((status === 'pending' && r.reconciledOn) || (status === 'done' && !r.reconciledOn)) return false;
    const o = byId(db.orders, r.order);
    return fold(
      [r.id, r.order, r.title, r.method, o?.title, byId(db.members, o?.member)?.name].join(' '),
    ).includes(fold(query));
  });
  const income = sum(
      rows.filter((r) => r.order),
      'amount',
    ),
    expenses = sum(
      rows.filter((r) => !r.order),
      'amount',
    );
  const lines = rows
    .map((r) => {
      const o = byId(db.orders, r.order);
      return entry(
        'transaction',
        r.id,
        `<span><strong>${esc(o ? byId(db.members, o.member).name : r.title)}</strong><small>${esc(r.id)} · ${date(r.date)}</small></span><span>${esc(r.method)}</span><strong>${o ? '+' : '−'}${money(r.amount)}</strong>${state(r.reconciledOn ? 'Đã đối soát' : 'Chờ đối soát')}`,
      );
    })
    .join('');
  return [
    rows.length,
    `<div class="op-summary"><div>Đã thu<strong>${money(income)}</strong></div><div>Đã chi<strong>${money(expenses)}</strong></div><div>Thu − chi<strong>${money(income - expenses)}</strong></div></div>
 <section class="op-list">${lines || empty('Không có giao dịch phù hợp.')}</section>`,
  ];
}
