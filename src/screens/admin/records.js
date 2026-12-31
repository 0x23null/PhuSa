import { hydrateProfile, recordReminder } from './crm.js';
import {
  activate,
  balance,
  byId,
  changeCard,
  check,
  eligible,
  issue,
  migrateContracts,
  plans,
} from './contracts.js';
export { balance, byId, eligible, plans };
import { applyAttendance } from './attendance.js';
import { STAFF_DEMO_DATE as today, remainingDays, shiftStatus } from '../staffMetrics.js';

export const storeKey = 'phusa_riverside_desk_v1';
// The front desk starts mid-shift. Historical traffic includes walk-ins outside the CRM sample.
export function traffic(db) {
  return { inside: 38 + db.entries.length, visits: 142 + db.entries.length };
}
export const methods = ['Tiền mặt', 'VietQR', 'Thẻ'];
export const cardState = (m) =>
  m.transferredTo
    ? 'Đã chuyển'
    : m.plan === 'Chưa có gói'
      ? 'Chưa có gói'
      : m.frozen
        ? 'Bảo lưu'
        : remainingDays(m.expiry) < 0
          ? 'Hết hạn'
          : remainingDays(m.expiry) <= 7
            ? 'Sắp hết hạn'
            : 'Hoạt động';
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
    expiry: { '0212': '2027-03-03', '0211': '2027-03-08', '0214': '2027-03-28' }[id] || expiry,
    last,
    credits,
    plan: basic ? 'Tiêu chuẩn' : 'Premium',
    frozen: id === '0308',
    ...(id === '0308' ? { frozenOn: '2026-12-11', resumeOn: '2027-01-10' } : {}),
    joined: ['0911', '0724', '0624'].includes(id) ? '2026-12-01' : '2026-06-01',
  }));
  const orders = [
    ['HD-104', '0520', 'P3', today],
    ['HD-103', '0419', 'P1', today],
    ['HD-102', '0911', 'T5', today],
    ['HD-101', '0842', 'P3', '2026-10-19'],
    ['HD-100', '0842', 'P3', '2026-07-19'],
    ['HD-99', '0212', 'S3', '2026-12-03'],
    ['HD-98', '0214', 'S3', '2026-12-28'],
    ['HD-97', '0518', 'P6', '2026-12-18'],
    ['HD-96', '0824', 'P3', '2026-12-12'],
    ['HD-95', '0211', 'P3', '2026-12-08'],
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
  for (const [i, o] of orders.slice(5).entries()) {
    receipts.push({
      id: 'PT-' + (499 - i),
      order: o.id,
      date: o.date,
      method: methods[i % 3],
      amount: o.total,
      reconciledOn: o.date,
    });
  }
  receipts.sort((a, b) => b.date.localeCompare(a.date));
  orders.sort((a, b) => b.date.localeCompare(a.date));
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
  return migrateContracts({
    version: 0,
    members: members.map(hydrateProfile),
    orders,
    receipts,
    lockers,
    products,
    sessions,
    entries: [],
    expenses: [{ id: 'PC-1', title: 'Bảo dưỡng máy chạy', method: 'Tiền mặt', date: today, amount: 350000 }],
    attendance: {},
  });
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
  db.expenses ??= [];
  // Migrate only the original ten-person snapshot, never replace edits.
  if (!db.members.some((m) => m.id === '0211')) {
    const known = new Set(db.members.map((m) => m.id));
    for (const m of seed(name).members.slice(10)) if (!known.has(m.id)) db.members.push(m);
  }
  db.members.forEach(hydrateProfile);
  return migrateContracts(db);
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
  activate(db, order);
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
      const birthday = data.birthday ?? m?.birthday ?? '';
      check(!birthday || (remainingDays(birthday) < 0 && birthday >= '1900-01-01'), 'Ngày sinh không hợp lệ.');
      if (action === 'create') {
        ref = String(Math.max(...db.members.map((r) => Number(r.id))) + 1).padStart(4, '0');
        db.members.unshift({
          id: ref,
          joined: today,
          birthday,
          reminders: [],
          history: [],
          name,
          phone,
          plan: 'Chưa có gói',
          expiry: '2026-12-28',
          credits: 0,
          last: 'Chưa vào phòng',
          frozen: false,
        });
      } else Object.assign(m, { name, phone, birthday });
      break;
    }
    case 'remind':
      recordReminder(db, m, data.event);
      break;
    case 'transfer':
    case 'freeze':
      changeCard(db, m, data, action === 'transfer', booking?.reserved);
      break;
    case 'sign': {
      const o = byId(db.orders, data.order);
      check(o?.plan && !o.signedOn, 'Hợp đồng đã ký hoặc không hợp lệ.');
      o.signedOn = today;
      byId(db.members, o.member).history.unshift({ date: today, text: 'Đã ký', order: o.id });
      activate(db, o);
      ref = o.id;
      break;
    }
    case 'upgrade':
    case 'contract': {
      ref = 'HD-' + number;
      issue(db, m, data, ref, action === 'upgrade');
      break;
    }
    case 'pay': {
      const order = byId(db.orders, data.order);
      check(order && balance(db, order) > 0, 'Khoản này đã thu đủ.');
      ref = collect(db, order, Number(data.amount), data.method).id;
      break;
    }
    case 'expense': {
      const amount = Number(data.amount);
      const title = data.title?.trim();
      check(title && title.length <= 65, 'Nhập nội dung chi.');
      check(
        methods.includes(data.method) && Number.isSafeInteger(amount) && amount > 0 && amount <= 999999999,
        'Kiểm tra số tiền và hình thức chi.',
      );
      ref = 'PC-' + (db.expenses.length + 1);
      db.expenses.unshift({ id: ref, title, amount, method: data.method, date: today });
      break;
    }
    case 'reconcile': {
      const row = byId([...db.expenses, ...db.receipts], data.transaction);
      check(row && !row.reconciledOn, 'Giao dịch không tồn tại hoặc đã đối soát.');
      row.reconciledOn = today;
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
