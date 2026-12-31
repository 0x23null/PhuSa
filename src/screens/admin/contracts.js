import { STAFF_DEMO_DATE as today, remainingDays } from '../staffMetrics.js';

export const plans = [
  { id: 'S1', name: 'Tiêu chuẩn · 1 tháng', price: 590000, months: 1 },
  { id: 'S3', name: 'Tiêu chuẩn · 3 tháng', price: 1590000, months: 3 },
  { id: 'S6', name: 'Tiêu chuẩn · 6 tháng', price: 2890000, months: 6 },
  { id: 'P1', name: 'Premium · 1 tháng', price: 890000, months: 1 },
  { id: 'P3', name: 'Premium · 3 tháng', price: 2400000, months: 3 },
  { id: 'P6', name: 'Premium · 6 tháng', price: 4200000, months: 6 },
  { id: 'T5', name: 'PT 1:1 · 5 buổi', price: 3250000, sessions: 5 },
  { id: 'T10', name: 'PT 1:1 · 10 buổi', price: 5900000, sessions: 10 },
];
export const byId = (rows, id) => rows.find((r) => r.id === id);
export const balance = (db, order) =>
  order.total - db.receipts.filter((r) => r.order === order.id).reduce((n, r) => n + r.amount, 0);
export const eligible = (m) =>
  !!m && !m.frozen && !m.transferredTo && m.plan !== 'Chưa có gói' && remainingDays(m.expiry) >= 0;
export const tier = (p) => (p.id.startsWith('S') ? 'Tiêu chuẩn' : 'Premium');
export const kindFor = (m, p) => (p.sessions ? 'Mua PT' : m.plan === 'Chưa có gói' ? 'Đăng ký' : 'Gia hạn');
export const upgradeFee = (m) => (remainingDays(m.expiry) + 1) * 10000;
export const plusDays = (date, n) => new Date(Date.parse(date) + n * 86400000).toISOString().slice(0, 10);
function extend(expiry, months, from = today) {
  const date = new Date(Math.max(Date.parse(from), Date.parse(expiry)));
  const day = date.getUTCDate();
  date.setUTCMonth(date.getUTCMonth() + months + 1, 0);
  date.setUTCDate(Math.min(day, date.getUTCDate()));
  return date.toISOString().slice(0, 10);
}
export function check(ok, text) {
  if (!ok) throw new Error(text);
}
const log = (m, text, order) => (m.history ??= []).unshift({ date: today, text, order });
const outstanding = (db, m) => db.orders.filter((o) => o.plan && o.member === m.id && !o.appliedOn);
function resume(m, day = today) {
  const days = remainingDays(day, m.frozenOn);
  m.expiry = plusDays(m.expiry, days);
  m.frozen = false;
  if (m.nextTier) m.nextTier.start = plusDays(m.nextTier.start, days);
  m.history.unshift({ date: day, text: 'Mở lại thẻ' + (days ? ' · bù ' + days + ' ngày' : '') });
  delete m.frozenOn;
  delete m.resumeOn;
}

// Legacy paid plans were already applied by collect(). Never grant a second time.
export function migrateContracts(db) {
  for (const o of db.orders) {
    if (!o.plan || o.kind) continue;
    const plan = byId(plans, o.plan);
    const m = byId(db.members, o.member);
    o.kind = plan.sessions ? 'Mua PT' : 'Gói trước đây';
    o.signedOn = o.date;
    if (!balance(db, o)) {
      o.appliedOn = o.start = db.receipts
        .filter((r) => r.order === o.id)
        .map((r) => r.date)
        .sort()
        .at(-1);
      if (!o.expiry && plan.months) o.expiry = extend(o.start, plan.months, o.start);
    } else if (plan.months) {
      o.kind = kindFor(m, plan);
      o.start = eligible(m) ? plusDays(m.expiry, 1) : today;
      o.expiry = extend(m.expiry, plan.months);
    }
  }
  for (const m of db.members) {
    m.history ??= [];
    if (m.frozen) {
      m.frozenOn ??= today;
      m.resumeOn ??= plusDays(m.frozenOn, 30);
      if (m.resumeOn <= today) resume(m, m.resumeOn);
    }
    if (!m.frozen && m.nextTier?.start <= today) {
      m.plan = m.nextTier.plan;
      delete m.nextTier;
    }
  }
  return db;
}

export function issue(db, m, data, id, upgrade) {
  check(m && !m.frozen, 'Chọn hội viên không bảo lưu.');
  const pending = outstanding(db, m);
  const plan = byId(plans, data.plan);
  const signature = data.signature ?? 'signed';
  check(['signed', 'pending'].includes(signature), 'Kiểm tra trạng thái ký.');
  check(upgrade || plan, 'Chọn gói tập.');
  const pt = !upgrade && plan.sessions;
  check(pt || !m.nextTier, 'Thẻ đã có lịch đổi hạng.');
  check(
    !pending.some((o) => Boolean(byId(plans, o.plan)?.sessions) === Boolean(pt)),
    'Hoàn tất hợp đồng đang chờ trước.',
  );
  if (upgrade) {
    check(eligible(m) && m.plan === 'Tiêu chuẩn', 'Cần thẻ Tiêu chuẩn còn hạn.');
    check(data.confirm === 'yes', 'Xác nhận phí nâng cấp.');
  } else if (pt) {
    check(eligible(m), 'Cần thẻ hoạt động để mua PT.');
  } else {
    check(!eligible(m) || m.plan === tier(plan), 'Gia hạn cùng hạng thẻ hoặc chọn Nâng cấp.');
  }
  const kind = upgrade ? 'Nâng cấp' : kindFor(m, plan);
  const order = {
    id,
    member: m.id,
    date: today,
    kind,
    signedOn: signature === 'signed' ? today : null,
    plan: upgrade ? 'UP' : plan.id,
    title: upgrade ? 'Tiêu chuẩn → Premium' : plan.name,
    total: upgrade ? upgradeFee(m) : plan.price,
  };
  if (!pt) {
    order.start = !upgrade && eligible(m) ? plusDays(m.expiry, 1) : today;
    order.expiry = upgrade ? m.expiry : extend(m.expiry, plan.months);
  }
  db.orders.unshift(order);
  log(m, kind + ' · ' + order.title, id);
}

export function activate(db, o) {
  if (!o.plan || !o.signedOn || o.appliedOn || balance(db, o)) return;
  const m = byId(db.members, o.member);
  const p = byId(plans, o.plan);
  check(!m.frozen, 'Mở lại thẻ trước.');
  if (o.plan === 'UP') {
    check(eligible(m) && m.plan === 'Tiêu chuẩn' && m.expiry === o.expiry, 'Kiểm tra lại thẻ Tiêu chuẩn.');
    m.plan = 'Premium';
  } else if (p.sessions) {
    check(eligible(m), 'Cần thẻ còn hạn trước khi cấp buổi PT.');
    m.credits += p.sessions;
  } else {
    o.start = eligible(m) ? plusDays(m.expiry, 1) : today;
    o.expiry = m.expiry = extend(m.expiry, p.months);
    // Older desks allowed renewal into a different tier. Retain the current tier until its last day.
    if (o.start > today && m.plan !== tier(p)) m.nextTier = { plan: tier(p), start: o.start };
    else m.plan = tier(p);
    delete m.transferredTo;
    if (o.start === today) delete m.receivedFrom;
  }
  o.start ??= today;
  o.appliedOn = today;
  log(m, (o.start > today ? 'Đã gia hạn · ' : 'Đã cấp · ') + o.title, o.id);
}

export function changeCard(db, m, data, transfer, reserved) {
  check(m, 'Chọn hội viên.');
  if (!transfer && m.frozen) {
    check(data.intent === 'resume', 'Thẻ đang bảo lưu.');
    return resume(m);
  }
  check(eligible(m), 'Cần thẻ hoạt động.');
  check(!db.lockers.some((l) => l.member === m.id), 'Trả tủ trước khi thay đổi thẻ.');
  check(!outstanding(db, m).length, 'Hoàn tất hợp đồng đang chờ trước.');
  check(
    !(m.id === '0842' && reserved) &&
      !db.sessions.some((s) => s.member === m.id && ['Đã đặt', 'Đã đến'].includes(s.state)),
    'Xử lý lịch PT đang mở trước.',
  );
  if (!transfer) {
    check(data.intent !== 'resume', 'Thẻ đã mở.');
    const days = Number(data.days ?? 14);
    check([7, 14, 30].includes(days), 'Chọn thời hạn bảo lưu.');
    m.frozen = true;
    m.frozenOn = today;
    m.resumeOn = plusDays(today, days);
    log(m, 'Bảo lưu · ' + days + ' ngày');
    return;
  }
  const to = byId(db.members, data.to);
  check(!m.nextTier, 'Không chuyển thẻ đã có lịch đổi hạng.');
  check(!m.receivedFrom, 'Không chuyển tiếp thẻ đã nhận.');
  check(
    to && to !== m && !eligible(to) && !to.frozen && !to.transferredTo,
    'Chọn người nhận chưa có thẻ hoặc đã hết hạn.',
  );
  check(!outstanding(db, to).length, 'Người nhận có hợp đồng đang chờ.');
  check(data.confirm === 'yes', 'Xác nhận chuyển quyền lợi.');
  const detail = m.plan + ' đến ' + m.expiry.split('-').reverse().join('/') + ' · ' + m.credits + ' buổi PT';
  log(m, 'Chuyển cho ' + to.name + ' #' + to.id + ' · ' + detail);
  log(to, 'Nhận từ ' + m.name + ' #' + m.id + ' · ' + detail);
  Object.assign(to, { plan: m.plan, expiry: m.expiry, credits: to.credits + m.credits, receivedFrom: m.id });
  Object.assign(m, { plan: 'Chưa có gói', expiry: plusDays(today, -1), credits: 0, transferredTo: to.id });
}
