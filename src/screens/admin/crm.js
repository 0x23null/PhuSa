import { STAFF_DEMO_DATE as today, remainingDays } from '../staffMetrics.js';
import { check, eligible } from './contracts.js';

const dates = {
  '0842': '1998-05-12',
  '0911': '1997-12-29',
  '0419': '1992-04-18',
  '0520': '1999-11-25',
  '0824': '1998-12-29',
};
export function hydrateProfile(m) {
  m.birthday ??= dates[m.id] || '';
  m.reminders ??= [];
  if (m.id === '0842') {
    m.training ??= {
      height: 174,
      weight: 68,
      goal: 'Tăng cơ',
      workouts: [
        ['25/12', 'Lưng & tay trước', '48 phút'],
        ['23/12', 'Chân & vai', '52 phút · Squat 80 kg'],
        ['21/12', 'Ngực & tay sau', '45 phút'],
      ],
    };
  }
  return m;
}

export function reminders(db, m) {
  const rows = [];
  if (eligible(m) && remainingDays(m.expiry) <= 7)
    rows.push({
      id: 'expiry-' + m.expiry,
      label: 'Nhắc hết hạn',
      text: 'Thẻ ' + m.plan + ' của bạn hết hạn ngày ' + m.expiry.split('-').reverse().join('/') + '.',
    });
  if (m.birthday?.slice(5) === today.slice(5))
    rows.push({
      id: 'birthday',
      label: 'Sinh nhật',
      text: 'Chúc mừng sinh nhật ' + m.name + '! Chúc bạn một tuổi mới khỏe mạnh.',
    });
  if (eligible(m))
    for (const s of db.sessions) {
      if (s.member === m.id && s.state === 'Đã đặt') {
        const time = s.time || s.id;
        rows.push({
          id: 'session-' + s.id,
          label: 'Nhắc lịch PT · ' + time,
          text: 'Bạn có lịch PT lúc ' + time + ' hôm nay tại Phù Sa Riverside.',
        });
      }
    }
  return rows.filter((r) => !m.reminders.some((log) => log.id === r.id && log.date === today));
}
export function recordReminder(db, m, id) {
  const row = reminders(db, m).find((r) => r.id === id);
  check(row, 'Lời nhắc đã ghi hoặc không còn phù hợp.');
  m.reminders.unshift({ ...row, date: today });
}
