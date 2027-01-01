import { byId, commit, storeKey, today } from './admin/records.js';
import { check, plusDays } from './admin/contracts.js';
import { key } from './admin/staffDirectory.js';
import { coaches } from './admin/attendance.js';
import { isFreelance, needsRenewal } from './staffMetrics.js';
import { scope, snapshot } from './scope.js';

export const commission = 100000;
export const unsettled = (db, id) =>
  db.sessions.filter((s) => s.coach === id && s.state === 'Hoàn thành' && !s.settledOn);
export const deny = 'Không có quyền truy cập.';
export const blocked = 'Dữ liệu đã thay đổi. Vui lòng mở lại.';
export const canManage = (role, access) => role === 'manager' && access.includes('staff');

export function execute(storage, env, session, cmd, data = {}) {
  const current = snapshot(storage, env.name);
  const { db, staff } = current;
  const { id, role } = session;
  const { access } = scope(current, id, role);
  check(current.revision === session.revision, blocked);
  const manager = canManage(role, access);
  const front = (right) => role === 'reception' && access.includes(right);
  const target = byId(staff, data.coach);
  const slot = byId(db.sessions, data.session);
  function writeDesk() {
    db.version++;
    storage.setItem(storeKey, JSON.stringify(db));
  }
  const apply = (action, fields, booking) => commit(storage, db, action, fields, staff, booking);
  switch (cmd) {
    case 'saleSeat': {
      check(manager && access.includes('sales'), deny);
      check(!staff.some((r) => r.role === 7), 'Đã có tài khoản Sale.');
      const next = Math.max(...staff.map((r) => r.id)) + 1;
      let phone = 900000020;
      while (staff.some((r) => r.phone === '0' + phone)) phone++;
      staff.push({
        id: next,
        role: 7,
        name: 'Trần Hà My',
        start: '13:00',
        end: '21:00',
        phone: '0' + phone,
        expiry: '',
        paused: false,
        note: 'Tư vấn hội viên',
        access: ['sales'],
      });
      storage.setItem(key, JSON.stringify(staff));
      return 'Đã thêm Sale vào danh bạ';
    }
    case 'renew': {
      check(manager && target && needsRenewal(target), deny);
      const from = target.expiry;
      const expiry = plusDays(from > today ? from : today, 90);
      target.agreements = [{ date: today, from, expiry, by: id }, ...(target.agreements || [])];
      target.expiry = expiry;
      storage.setItem(key, JSON.stringify(staff));
      return 'Đã gia hạn hợp tác 90 ngày';
    }
    case 'settle': {
      check(manager && access.includes('sales') && target && isFreelance(target) && !target.paused, deny);
      const unpaid = unsettled(db, target.id);
      check(unpaid.length, 'Không có buổi chờ đối soát.');
      for (const s of unpaid) {
        s.settledOn = today;
        s.settledBy = id;
      }
      writeDesk();
      return 'Đã đối soát demo';
    }
    case 'visit':
      check(front('qr-scanner'), deny);
      apply(cmd, { member: data.member });
      return 'Đã ghi nhận lượt vào';
    case 'assign':
    case 'release':
      check(front('members'), deny);
      if (cmd === 'release') check(byId(db.lockers, data.locker)?.member === data.member, deny);
      apply(cmd, { member: data.member, locker: data.locker });
      return cmd === 'assign' ? 'Đã cấp tủ' : 'Đã trả tủ';
    case 'book':
      check(front('schedule') && front('members'), deny);
      apply(cmd, { member: data.member, time: data.time, coach: data.coach });
      return 'Đã đặt buổi PT';
    case 'cancel':
    case 'complete':
    case 'arrive':
    case 'note': {
      const mine = role === 'pt' && slot?.coach === id;
      check(
        slot && ((mine && cmd !== 'cancel') || (front('schedule') && ['arrive', 'cancel'].includes(cmd))),
        deny,
      );
      if (cmd === 'note') {
        const text = data.text?.trim();
        check(slot.state !== 'Đã huỷ' && text && text.length <= 240, 'Nhập ghi chú tối đa 240 ký tự.');
        slot.coachNote = text;
        writeDesk();
        return 'Đã lưu ghi chú';
      }
      apply(cmd, { session: slot.id });
      return {
        arrive: 'Đã ghi nhận hội viên đến',
        complete: 'Hoàn thành · đã trừ 1 buổi',
        cancel: 'Đã huỷ lịch',
      }[cmd];
    }
    case 'roll': {
      const group = env.classes.find((c) => c.key === data.slot);
      check(
        role === 'class' &&
          group &&
          coaches[group.id] === id &&
          group.date === 1 &&
          !env.cancelled.has(group.key),
        deny,
      );
      apply('attendance', data.marks, { slot: group, enrolled: env.enrolled });
      return 'Đã lưu điểm danh';
    }
    case 'pay': {
      check(role === 'sales' && access.includes('sales'), deny);
      const result = apply(cmd, { order: data.order, amount: data.amount, method: data.method });
      return 'Đã thu · ' + result.ref;
    }
    default:
      throw Error(deny);
  }
}
