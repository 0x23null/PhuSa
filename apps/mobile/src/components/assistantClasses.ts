import { classHours, fixtureDay } from '../data/classHours';
import type { ClassItem } from '../data/demoData';

export const CLASS_PROMPT = 'Tìm lớp phù hợp cuối tuần';
export const SEARCH_STEP_MS = 760;
export const SEARCH_STEPS = ['Đang xem lịch lớp', 'Đang so với lịch của bạn', 'Đang chọn lớp còn chỗ'];
export const SEARCH_DURATION = SEARCH_STEP_MS * SEARCH_STEPS.length;

export type ClassQuery = { days: number[]; subject: string; from: number; until: number };
export type ClassSlot = Pick<
  ClassItem,
  | 'id'
  | 'dayIndex'
  | 'dayLabel'
  | 'title'
  | 'instructor'
  | 'room'
  | 'time'
  | 'spotsLeft'
  | 'isFull'
  | 'isBooked'
>;

function plain(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

// The shared demo schedule labels Saturday as today. Always show the exact date on results.
export function classQuery(text: string, previous?: ClassQuery): ClassQuery | undefined {
  const q = plain(text);
  const subject = q.match(/yoga|pilates|zumba|nhay/)?.[0];
  const day = q.match(/\b(?:thu\s*|t)(\d+)\b/);
  const dates = [...q.matchAll(/\b(\d+)\s*[/-]\s*(\d+)(?:\s*[/-]\s*(\d+))?\b/g)];
  const date = dates[0];
  const weekend = q.includes('cuoi tuan');
  const sunday = /chu nhat|\bcn\b|ngay mai|^mai\b/.test(q);
  const today = /hom nay|(?:sang|trua|chieu|toi) nay/.test(q);
  const time = q.match(/\b(sau|tu|truoc|luc)\s*(\d{1,2})(?:[:h](\d{2}))?/);
  const period =
    q.match(/\b(sang|trua|chieu|buoi toi|toi nay|toi thoi|vao toi|^toi$)\b/)?.[0] ??
    (/(^|\s)tối(\s|$)/i.test(text) ? 'buoi toi' : undefined);
  const refine =
    previous &&
    (date || day || weekend || sunday || today || time || period || subject) &&
    !/tien do|goi|the |gio vang|tap gi|mo cua|tang ta|tuan nay toi/.test(q);
  if (!subject && !/\blop\b/.test(q) && !refine) return;
  let days = weekend
    ? [5, 6]
    : sunday
      ? [6]
      : today
        ? [5]
        : day
          ? [Number(day[1]) - 2]
          : (previous?.days ?? [5, 6]);
  if (date) {
    const index = fixtureDay(date[1], date[2], date[3]);
    const mismatch =
      (day && Number(day[1]) - 2 !== index) ||
      (weekend && index < 5) ||
      (sunday && index !== 6) ||
      (today && index !== 5);
    days = index < 0 || mismatch || dates.length > 1 ? [] : [index];
  } else if ((day && !/^[2-7]$/.test(day[1])) || /\bngay\s+\d+\b|\d\s*\//.test(q)) {
    days = [];
  }
  let [from, until] =
    period === 'sang'
      ? [0, 720]
      : period === 'trua'
        ? [720, 840]
        : period === 'chieu'
          ? [840, 1080]
          : period
            ? [1080, 1440]
            : [0, 1440];
  if (time) {
    if (Number(time[2]) > 23 || Number(time[3] || 0) > 59) days = [];
    const value = Number(time[2]) * 60 + Number(time[3] || 0);
    if (time[1] === 'truoc') until = value;
    else {
      from = value;
      if (time[1] === 'luc') until = value + 1;
    }
  }
  return {
    days,
    subject:
      subject === 'nhay' ? 'zumba' : (subject ?? (refine && !/\blop\b/.test(q) ? previous.subject : '')),
    from,
    until,
  };
}

export function ptTimes(bookings: { kind: string; isUpcoming: boolean; timeLabel: string }[]) {
  return bookings.filter((b) => b.kind === 'pt' && b.isUpcoming).map((b) => b.timeLabel);
}

function minutes(t: string) {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

export function findClasses(query: ClassQuery, slots: ClassSlot[], ptLabels: string[]) {
  const busy = slots
    .filter((c) => c.isBooked)
    .map((c) => {
      const range = classHours(c.dayIndex, c.time);
      // A saved slot with no reliable interval cannot be cleared for a new overlap.
      return {
        day: c.dayIndex,
        start: range ? minutes(range.start) : 0,
        end: range ? minutes(range.end) : 1440,
        pt: false,
      };
    });
  for (const label of ptLabels) {
    const date = label.match(/\d{2}\/\d{2}/)?.[0];
    const time = label.match(/\d{2}:\d{2}/)?.[0];
    const slot = date && slots.find((c) => c.dayLabel.includes(date));
    if (slot && time)
      busy.push({ day: slot.dayIndex, start: minutes(time), end: minutes(time) + 60, pt: true });
  }
  const days = slots.filter((c) => query.days.includes(c.dayIndex));
  const matches = days.filter((c) => {
    const range = classHours(c.dayIndex, c.time);
    if (!range || range.outside) return false;
    const start = minutes(range.start);
    const end = minutes(range.end);
    return (
      !c.isBooked &&
      !c.isFull &&
      c.spotsLeft > 0 &&
      plain(c.title).includes(query.subject) &&
      start >= query.from &&
      start < query.until &&
      !busy.some((b) => b.day === c.dayIndex && start < b.end && b.start < end)
    );
  });
  const count = (day: number) => busy.filter((b) => b.day === day).length;
  matches.sort(
    (a, b) =>
      count(a.dayIndex) - count(b.dayIndex) || a.dayIndex - b.dayIndex || a.time.localeCompare(b.time)
  );
  const choices = matches.slice(0, 3);
  const other = matches.find((c) => c.dayIndex !== choices[0]?.dayIndex);
  if (other && !choices.includes(other)) choices[choices.length - 1] = other;
  const appointments = busy.filter((b) => query.days.includes(b.day));
  const pt = appointments.find((b) => b.pt);
  const date = (i: number) => slots.find((c) => c.dayIndex === i)?.dayLabel ?? '';
  const unknown =
    !query.days.length ||
    days.some((c) => plain(c.title).includes(query.subject) && !classHours(c.dayIndex, c.time));
  const intro = !choices.length
    ? unknown
      ? 'Bạn xác nhận lại ngày và giờ học nhé.'
      : 'Chưa có lớp phù hợp. Bạn thử đổi giờ hoặc xem lịch tuần nhé.'
    : pt && !count(choices[0].dayIndex)
      ? `Bạn đã có buổi PT vào ${date(pt.day)}. Mình ưu tiên ngày trống để bạn dễ sắp xếp.`
      : appointments.length
        ? 'Mình đã loại các lớp trùng lịch của bạn.'
        : 'Mình tìm được các khung giờ còn chỗ cho bạn.';
  const steps = [
    `Đã xem ${days.length} lớp trong lịch`,
    appointments.length
      ? `Đã đối chiếu ${appointments.length} lịch đã đặt`
      : 'Bạn chưa có lịch trong ngày đã chọn',
    `Có ${matches.length} lớp phù hợp`,
  ];
  return { choices, intro, steps };
}
