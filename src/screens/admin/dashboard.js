import './dashboard.css';
import gym from '../../../apps/mobile/assets/images/abcgym_strength_workout.webp';
import { balance, eligible, cardState, sum, today, traffic } from './records.js';
import { button, icon, date, money, lockerState } from './ui.js';
import { thisMonth, transactions } from './report.js';

// Six consecutive intervals, five days each through the demo date.
function sparkline(receipts) {
  const buckets = Array(6).fill(0);
  for (const r of receipts) buckets[Math.floor((Number(r.date.slice(-2)) - 1) / 5)] += r.amount;
  const max = Math.max(...buckets, 1);
  const y = buckets.map((n) => 42 - (37 * n) / max);
  const curve = y
    .slice(1)
    .map((v, i) => `c20 0 20 ${v - y[i]} 40 ${v - y[i]}`)
    .join(' ');
  const path = 'M 2 ' + y[0] + curve;
  return `<svg class="ps-spark" viewBox="0 0 206 48" preserveAspectRatio="none" role="img" aria-label="Doanh thu mỗi 5 ngày trong tháng">
 <defs><linearGradient id="clay-haze" x2="0" y2="1"><stop stop-color="#f2a875" stop-opacity=".32"/><stop offset="1" stop-color="#f2a875" stop-opacity="0"/></linearGradient></defs>
 <path d="${path} V48 H2 Z" fill="url(#clay-haze)"/><path d="${path}" stroke="#f3ad7b" stroke-width="1.8" fill="none" vector-effect="non-scaling-stroke"/>
 <circle cx="202" cy="${y.at(-1)}" r="3" fill="#35251D" stroke="#ffbf92" stroke-width="1.8"/></svg>`;
}
export function dashboard(db) {
  const active = db.members.filter(eligible);
  const premium = active.filter((m) => m.plan === 'Premium').length;
  const incoming = db.members.filter((m) => thisMonth(m.joined)).length;
  const expiring = db.members.filter((m) => cardState(m) === 'Sắp hết hạn');
  const due = db.orders.reduce((n, o) => n + balance(db, o), 0);
  const month = transactions(db);
  const receipts = month.filter((r) => r.order);
  const pending = month.filter((r) => r.method === 'VietQR' && !r.reconciledOn);
  const { inside: count, visits } = traffic(db);
  const sessions = db.sessions.filter((s) => s.state !== 'Đã huỷ');
  const arrow = icon('north_east');
  const stripe = (action, label, value, key = '') =>
    `<button data-action="${action}" data-key="${key}">${label}<b>${value}</b>${icon('chevron_right')}</button>`;
  return `<header><div><h1>Tổng quan</h1><small>Thứ Ba, ${date(today)} · 18:02</small></div>
 <div>${button('contract', icon('add') + 'Tạo hợp đồng')}${button('scan', icon('qr_code_scanner') + 'Quét QR', '', 'solid')}</div></header>
 <div class="op-overview ps-bento">
 <button class="tile-card ps-hero" data-action="scan" style="background-image:linear-gradient(0deg,#23140cf5,transparent 67%),url(${gym})">
 <span>Phù Sa Riverside</span><div>Đang tập<strong>${count}<em> / 50</em></strong></div>
 <footer>${visits} lượt vào <b>Check-in ${arrow}</b></footer></button>
 <section class="tile-card ps-income">
 <button data-action="tab" data-key="receipts"><span>Doanh thu hôm nay ${arrow}</span><strong>${money(
   sum(
     receipts.filter((r) => r.date === today),
     'amount',
   ),
 )}</strong></button>
 <button data-action="tab" data-key="report">${sparkline(receipts)}<span>Tháng 12 <b>${money(sum(receipts, 'amount'))}</b></span></button></section>
 <section class="tile-card ps-members">
 <button data-action="active"><span>Hội viên hoạt động ${arrow}</span>
 <div class="ps-share"><div style="--share:${(premium / Math.max(1, active.length)) * 100}%"><strong>${active.length}</strong></div>
 <div><span>Premium<b>${premium}</b></span><span>Tiêu chuẩn<b>${active.length - premium}</b></span></div></div></button>
 <button data-action="newMembers"><span>Khách mới tháng 12 <b>+${incoming}</b></span></button></section>
 <button class="tile-card ps-qr bento-petal-bg" data-action="reconcileList"><span>Đối soát VietQR ${arrow}</span>
 <div><strong>${money(sum(pending, 'amount'))}</strong>${pending.length ? pending.length + ' giao dịch chờ đối soát' : 'Đã đối soát hết'}</div>
 <footer>Xem giao dịch ${icon('chevron_right')}</footer></button>
 <section class="tile-card ps-alerts"><button data-action="expiring"><span>Thẻ sắp hết hạn ${arrow}</span>
 <div><strong>${expiring.length}</strong>trong 7 ngày</div></button>
 <button data-action="tab" data-key="due"><span>Còn phải thu ${arrow}</span><strong>${money(due)}</strong></button></section>
 <div class="op-columns ps-bottom">
 <button class="tile-card ps-chart" data-action="scan"><span>Mức đông theo giờ <b>${count} người lúc 18:00</b></span>
 <div>${[15, 11, 19, 23, 28, count].map((n, i) => `<span><i style="height:${(n / count) * 100}%"></i>${['06', '09', '12', '15', '17', '18'][i]}h</span>`).join('')}</div></button>
 <section class="tile-card ps-links">${stripe('schedule', 'Buổi PT hôm nay', sessions.length)}${stripe('lockers', 'Tủ trống', db.lockers.filter((l) => lockerState(l) === 'Trống').length)}${stripe('tab', 'Sắp hết hàng', db.products.filter((p) => p.stock <= 5).length, 'stock')}</section>
 </div></div>`;
}
