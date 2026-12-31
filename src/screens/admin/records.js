import { applyAttendance } from './attendance.js';
import { STAFF_DEMO_DATE as today, remainingDays, shiftStatus } from '../staffMetrics.js';

export const storeKey = 'phusa_riverside_desk_v1';
export const plans = [
  { id: 'P1', name: 'Premium · 1 tháng', price: 890000, months: 1 },
  { id: 'P3', name: 'Premium · 3 tháng', price: 2400000, months: 3 },
  { id: 'P6', name: 'Premium · 6 tháng', price: 4200000, months: 6 },
  { id: 'T5', name: 'PT 1:1 · 5 buổi', price: 3250000, sessions: 5 },
  { id: 'T10', name: 'PT 1:1 · 10 buổi', price: 5900000, sessions: 10 },
];
export const methods = ['Tiền mặt', 'VietQR', 'Thẻ'];
export const byId = (rows, id) => rows.find((r) => r.id === id);
export const cardState = (m) =>
  m.plan === 'Chưa có gói'
    ? 'Chưa có gói'
    : m.frozen
      ? 'Bảo lưu'
      : remainingDays(m.expiry) < 0
        ? 'Hết hạn'
        : remainingDays(m.expiry) <= 7
          ? 'Sắp hết hạn'
          : 'Hoạt động';
export const eligible = (m) => !m.frozen && remainingDays(m.expiry) >= 0;
export const balance = (db, order) =>
  order.total - db.receipts.filter((r) => r.order === order.id).reduce((n, r) => n + r.amount, 0);
export const paymentState = (db, o) =>
  !balance(db, o) ? 'Đã thu đủ' : balance(db, o) < o.total ? 'Thu một phần' : 'Chưa thu';
export const sum = (rows, key) => rows.reduce((n, r) => n + r[key], 0);
export { today };

export function seed(name) {
  const members = [
    ['0842', name, '0908123412', '2027-01-19', 'Hôm nay · 18:02', 7],
    ['0911', 'Nguyễn Minh Quân', '0912456789', '2027-03-29', 'Hôm nay · 17:45', 4],
    ['0419', 'Trần Minh Tuấn', '0903881204', '2027-01-01', 'Hôm qua · 19:10', 0, true],
    ['0520', 'Lê Thu Hà', '0938712550', '2027-01-03', 'Hôm nay · 10:27', 3],
    ['0308', 'Phạm Quốc Bảo', '0918604331', '2027-02-15', '10/12 · 18:15', 0],
    ['0675', 'Võ Minh Anh', '0909224891', '2026-12-20', '19/12 · 18:40', 0, true],
    ['0724', 'Phạm Thảo Vy', '0977315620', '2027-02-28', 'Hôm nay · 06:50', 0, true],
    ['0518', 'Đỗ Gia Hưng', '0902519408', '2027-06-18', '26/12 · 17:55', 0],
    ['0624', 'Trần Quốc Bảo', '0905460890', '2027-01-29', 'Hôm nay · 16:53', 8],
    ['0824', 'Phạm Gia Huy', '0988723014', '2027-03-12', 'Hôm qua · 18:23', 5],
    ...[
      'Vũ Mai Chi',
      'Ngô Phương Anh',
      'Nguyễn Hồng Vân',
      'Dương Bảo Trâm',
      'Trần Thanh Tùng',
      'Đỗ Khánh Vân',
      'Lê Trúc Linh',
      'Lưu Việt Anh',
      'Hồ Xuân Khang',
    ].map((n, i) => ['021' + (i + 1), n, '098003100' + i, '2027-03-18', '28/12 · 17:40', 0, i % 2]),
  ].map(([id, name, phone, expiry, last, credits, basic]) => ({
    id,
    name,
    phone,
    expiry,
    last,
    credits,
    plan: basic ? 'Tiêu chuẩn' : 'Premium',
    frozen: id === '0308',
  }));
  const orders = [
    ['HD-104', '0520', 'P3', today],
    ['HD-103', '0419', 'P1', today],
    ['HD-102', '0911', 'T5', today],
    ['HD-101', '0842', 'P3', '2026-10-19'],
    ['HD-100', '0842', 'P3', '2026-07-19'],
  ].map(([id, member, plan, date]) => ({
    id,
    member,
    plan,
    date,
    total: byId(plans, plan).price,
    title: byId(plans, plan).name,
  }));
  const receipts = [800000, 0, 3250000, 2400000, 2400000].flatMap((amount, i) =>
    amount
      ? [
          {
            id: 'PT-' + (504 - i),
            order: orders[i].id,
            date: orders[i].date,
            amount,
            method: i === 0 ? 'Tiền mặt' : 'VietQR',
          },
        ]
      : [],
  );
  const products = [
    ['SP01', 'Nước khoáng 500 ml', 15000, 36],
    ['SP02', 'Khăn tập Phù Sa', 120000, 3],
    ['SP03', 'Dây kháng lực', 180000, 0],
    ['SP04', 'Bình giữ nhiệt', 320000, 12],
    ['SP05', 'Thanh protein cacao', 65000, 18],
    ['SP06', 'Thảm yoga 6 mm', 490000, 2],
  ].map(([id, name, price, stock]) => ({ id, name, price, stock }));
  const lockers = Array.from({ length: 24 }, (_, i) => ({
    id: (i < 12 ? 'A' : 'B') + String((i % 12) + 1).padStart(2, '0'),
    member: { 1: '0911', 4: '0624', 7: '0724', 16: '0520' }[i] || '',
    repair: [8, 19].includes(i),
  }));
  const sessions = [
    ['09:00', '0842', 3, 'Hoàn thành'],
    ['10:30', '0520', 2, 'Đã đến'],
    ['17:00', '0624', 1, 'Đã đến'],
    ['18:30', '0824', 3, 'Đã đặt'],
  ].map(([id, member, coach, state]) => ({ id, member, coach, state }));
  return { version: 0, members, orders, receipts, lockers, products, sessions, entries: [], attendance: {} };
}

function check(ok, text) {
  if (!ok) throw new Error(text);
}
export function readDesk(storage, name) {
  const raw = storage.getItem(storeKey);
  if (raw === null) return seed(name);
  const db = JSON.parse(raw);
  check(
    Number.isSafeInteger(db.version) &&
      ['members', 'orders', 'receipts', 'lockers', 'products', 'sessions', 'entries'].every((k) =>
        Array.isArray(db[k]),
      ) &&
      db.members.length &&
      db.members.every(
        (m) => m.name && typeof m.phone === 'string' && Number.isFinite(remainingDays(m.expiry)),
      ),
    'Dữ liệu không hợp lệ.',
  );
  db.attendance ??= {};
  // Migrate only the original ten-person snapshot, never replace edits.
  if (!db.members.some((m) => m.id === '0211')) {
    const known = new Set(db.members.map((m) => m.id));
    for (const m of seed(name).members.slice(10)) if (!known.has(m.id)) db.members.push(m);
  }
  return db;
}
function extend(expiry, months) {
  const date = new Date(Math.max(Date.parse(today), Date.parse(expiry)));
  const day = date.getUTCDate();
  date.setUTCMonth(date.getUTCMonth() + months + 1, 0);
  date.setUTCDate(Math.min(day, date.getUTCDate()));
  return date.toISOString().slice(0, 10);
}
function collect(db, order, amount, method) {
  const due = balance(db, order);
  check(methods.includes(method), 'Chọn phương thức thanh toán.');
  check(
    Number.isSafeInteger(amount) && amount > 0 && amount <= due,
    'Số tiền phải lớn hơn 0 và không vượt số còn lại.',
  );
  const receipt = {
    id: 'PT-' + (Math.max(...db.receipts.map((r) => Number(r.id.slice(3)))) + 1),
    date: today,
    order: order.id,
    amount,
    method,
  };
  db.receipts.unshift(receipt);
  if (order.plan && amount === due) {
    const plan = byId(plans, order.plan);
    const member = byId(db.members, order.member);
    if (plan.sessions) member.credits += plan.sessions;
    else {
      member.expiry = extend(member.expiry, plan.months);
      member.plan = 'Premium';
      order.expiry = member.expiry;
    }
  }
  return receipt;
}

// Apply to a fresh snapshot. Publish only after the entire command is valid and saved.
export function commit(storage, view, action, data, staff = [], booking) {
  const db = readDesk(storage, byId(view.members, '0842').name);
  check(db.version === view.version, 'Dữ liệu đã thay đổi. Tải lại trang để tiếp tục.');
  const m = byId(db.members, data.member);

  const locker = byId(db.lockers, data.locker);
  const slot = byId(db.sessions, data.session);
  const number = Math.max(...db.orders.map((o) => Number(o.id.split('-')[1]))) + 1;
  let ref;
  switch (action) {
    case 'create':
    case 'edit': {
      const name = data.fullname.trim().replace(/\s+/g, ' ');
      const phone = data.phone.replace(/[ .-]/g, '');
      check(name.length >= 2 && name.length <= 55 && /\p{L}/u.test(name), 'Nhập họ tên hội viên.');
      check(/^0[35789]\d{8}$/.test(phone), 'Số điện thoại không hợp lệ.');
      check(!db.members.some((r) => r.phone === phone && r !== m), 'Số điện thoại đã được sử dụng.');
      if (action === 'create') {
        ref = String(Math.max(...db.members.map((r) => Number(r.id))) + 1).padStart(4, '0');
        db.members.unshift({
          id: ref,
          name,
          phone,
          plan: 'Chưa có gói',
          expiry: '2026-12-28',
          credits: 0,
          last: 'Chưa vào phòng',
          frozen: false,
        });
      } else Object.assign(m, { name, phone });
      break;
    }
    case 'freeze':
      check(m && remainingDays(m.expiry) >= 0, 'Thẻ đã hết hạn.');
      check(m.frozen || !db.lockers.some((l) => l.member === m.id), 'Trả tủ trước khi bảo lưu.');
      m.frozen = !m.frozen;
      break;
    case 'contract': {
      const plan = byId(plans, data.plan);
      check(plan && m, 'Chọn hội viên và gói tập.');
      check(
        !db.orders.some((o) => o.member === m.id && o.plan === plan.id && balance(db, o) > 0),
        'Gói này còn khoản chưa thu.',
      );
      ref = 'HD-' + number;
      db.orders.unshift({
        id: ref,
        member: m.id,
        date: today,
        plan: plan.id,
        title: plan.name,
        total: plan.price,
      });
      break;
    }
    case 'pay': {
      const order = byId(db.orders, data.order);
      check(order && balance(db, order) > 0, 'Khoản này đã thu đủ.');
      ref = collect(db, order, Number(data.amount), data.method).id;
      break;
    }
    case 'stock': {
      const product = byId(db.products, data.product);
      const qty = Number(data.qty);
      check(product && Number.isSafeInteger(qty) && qty >= 1 && qty <= 999, 'Số lượng từ 1 đến 999.');
      product.stock += qty;
      break;
    }
    case 'sell': {
      check(m, 'Chọn hội viên.');
      const cart = data.items ?? [data];
      check(Array.isArray(cart) && cart.length, 'Chọn sản phẩm.');
      const quantities = new Map();
      for (const row of cart) {
        const qty = Number(row.qty);
        check(Number.isSafeInteger(qty) && qty > 0 && qty <= 999, 'Số lượng từ 1 đến 999.');
        quantities.set(row.product, (quantities.get(row.product) || 0) + qty);
      }
      const items = Array.from(quantities, ([id, qty]) => {
        const product = byId(db.products, id);
        check(product && qty <= product.stock, 'Vượt số lượng tồn kho.');
        product.stock -= qty;
        return { product: id, name: product.name, price: product.price, qty };
      });
      ref = 'BH-' + number;
      const order = {
        id: ref,
        member: m.id,
        date: today,
        items,
        title: items.map((item) => item.name + ' × ' + item.qty).join(', '),
        total: items.reduce((total, item) => total + item.qty * item.price, 0),
      };
      db.orders.unshift(order);
      collect(db, order, order.total, data.method);
      break;
    }
    case 'assign':
      check(locker && !locker.repair && !locker.member, 'Tủ không còn trống.');
      check(m && eligible(m), 'Thẻ chưa hoạt động.');
      check(!db.lockers.some((l) => l.member === m.id), 'Hội viên đang dùng tủ khác.');
      locker.member = m.id;
      break;
    case 'release':
      check(locker?.member, 'Tủ chưa cấp.');
      locker.member = '';
      break;
    case 'repair':
      check(locker && !locker.member, 'Tủ đang sử dụng.');
      locker.repair = !locker.repair;
      break;
    case 'visit':
      check(m && eligible(m), 'Thẻ chưa hoạt động.');
      check(!db.entries.includes(m.id), 'Đã xác nhận lượt vào.');
      db.entries.push(m.id);
      m.last = 'Hôm nay · 18:02';
      break;
    case 'attendance':
      applyAttendance(db, booking.slot, booking.enrolled, data);
      break;
    case 'book': {
      const coach = byId(staff, Number(data.coach));
      const time = data.time;
      check(['18:30', '19:00', '19:30', '20:00', '20:30'].includes(time), 'Chọn giờ tập.');
      const end = String(Number(time.slice(0, 2)) + 1) + time.slice(2);
      check(
        coach && [0, 1].includes(coach.role) && shiftStatus(coach, today, time) === 'on' && end <= coach.end,
        'HLV không có đủ 60 phút trong ca.',
      );
      check(m && eligible(m) && m.credits > 0, 'Chọn hội viên còn buổi PT và thẻ hoạt động.');
      const active = db.sessions.filter((s) => ['Đã đặt', 'Đã đến'].includes(s.state));
      check(active.filter((s) => s.member === m.id).length < m.credits, 'Đã đặt hết số buổi PT.');
      const mins = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
      check(
        !active.some(
          (s) =>
            (s.member === m.id || s.coach === coach.id) && Math.abs(mins(s.time || s.id) - mins(time)) < 60,
        ),
        'HLV hoặc hội viên đã có lịch trong giờ này.',
      );
      ref = 'LH-' + (db.sessions.length + 1);
      db.sessions.push({ id: ref, time, member: m.id, coach: coach.id, state: 'Đã đặt' });
      db.sessions.sort((a, b) => (a.time || a.id).localeCompare(b.time || b.id));
      break;
    }
    case 'arrive':
    case 'complete':
    case 'cancel': {
      check(slot && !['Hoàn thành', 'Đã huỷ'].includes(slot.state), 'Buổi tập đã đóng.');
      const client = byId(db.members, slot.member);
      if (action === 'cancel') {
        slot.state = 'Đã huỷ';
        break;
      }
      check(eligible(client), 'Cần thẻ đang hoạt động.');
      const coach = byId(staff, slot.coach);
      check(
        coach && [0, 1].includes(coach.role) && shiftStatus(coach, today, slot.time || slot.id) === 'on',
        'HLV không có ca phù hợp.',
      );
      if (action === 'arrive') {
        check(slot.state === 'Đã đặt', 'Đã ghi nhận hội viên.');
        slot.state = 'Đã đến';
      } else {
        check(slot.state === 'Đã đến' && client.credits > 0, 'Kiểm tra lượt đến và số buổi PT.');
        client.credits--;
        slot.state = 'Hoàn thành';
      }
      break;
    }
    default:
      throw new Error('Thao tác không hợp lệ.');
  }
  db.version++;
  try {
    storage.setItem(storeKey, JSON.stringify(db));
  } catch {
    throw new Error('Không thể lưu. Kiểm tra bộ nhớ trình duyệt.');
  }
  return { db, ref };
}
