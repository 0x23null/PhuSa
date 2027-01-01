import {
  hoursText,
  minutes,
  publishedHours,
  visitSamples,
  visitSeries,
  type Sample,
} from '../data/visitDensity';

const { normal, holiday } = publishedHours;
const calendarHelp = `Mình chỉ có lịch mẫu ngày thường và Tết Dương lịch ${holiday.date}. Bạn muốn xem lịch nào?`;
const holidayHelp = 'Bạn muốn hỏi Tết Dương lịch hay Tết Âm lịch?';
const lunarUnavailable = 'Mình chưa có lịch mở cửa dịp Tết Âm lịch.';
const timeHelp = 'Bạn ghi rõ giờ theo dạng 24 giờ nhé, ví dụ 06:00 hoặc 18:00.';
const live = 'Mình chưa có số người đang tập. Biểu đồ chỉ ghi lượt vào mẫu.';
const machines = 'Mình không có dữ liệu về máy trống hay thời gian chờ máy.';
const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[?!,;]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// Never infer a calendar date from the device. Remove dates before interpreting clock numbers.
function calendar(q: string) {
  q = q
    .replace(/\b(\d{1,2}(?:h|[:h]\d\d))\s*[-–]\s*(\d{1,2}(?:h|[:h]\d\d))\b/g, 'tu $1 den $2')
    .replace(/\b(\d{4})-(\d{2})-(\d{2})\b/g, '$3/$2/$1')
    .replace(/\b(\d{1,2}) thang (\d{1,2})(?: nam (\d{4}))?\b/g, (_, d, m, y) =>
      [d, m, y].filter(Boolean).join('/'),
    );
  const named = /\b(tet (duong|tay)|nam moi)\b/.test(q);
  if (named)
    q = q.replace(new RegExp(`(tet (?:duong(?: lich)?|tay)|nam moi) ${holiday.date.slice(-4)}\\b`), '$1');
  const dates = [...q.matchAll(/\b(\d{1,2})\s*[/-]\s*(\d{1,2})(?:\s*[/-]\s*(\d{4}))?\b/g)];
  // A numeric January 1 can qualify bare Tết, but cannot override a Lunar holiday name.
  if (/\b(tet ta|am lich|nguyen dan)\b/.test(q)) {
    const conflict = named || dates.length > 0 || /\b(duong lich|ngay thuong)\b/.test(q);
    return conflict ? holidayHelp : lunarUnavailable;
  }
  if (/\btet\b/.test(q) && !named && !dates.length) return holidayHelp;
  if (
    dates.length > 1 ||
    /\b(hom nay|ngay mai|hom qua|cuoi tuan|thu [2-7]|chu nhat|mai|toi nay|sang nay|chieu nay|tuan sau|le khac)\b/.test(
      q,
    )
  )
    return;
  const d = dates[0];
  if (d) {
    const date = [d[1].padStart(2, '0'), d[2].padStart(2, '0'), d[3] ?? holiday.date.slice(-4)].join('/');
    if (date !== holiday.date) return;
    q = q.replace(d[0], ' ');
  }
  if (/[/]|\d\s*-|-\s*\d|\bngay\s*\d|\bthang\b|\bnam\s*\d|\d{4}|\bngay le\b/.test(q)) return;
  const special = named || !!d;
  if (special && q.includes('ngay thuong')) return;
  return { text: q, special, hours: special ? holiday : normal };
}

type Window = { start: number; end: number };
function timeWindow(q: string): Window | undefined {
  // Use half-open minute ranges. "sau" excludes its boundary, "từ" includes it.
  q = q
    .replace(/\b(\d{1,2})\s*(gio|h)\s*(\d\d)(?: phut)?\b/g, '$1:$3')
    .replace(/\b(\d{1,2})\s*(gio|h)\s*ruoi\b/g, '$1:30');
  const clocks = [
    ...q.matchAll(
      /\b(?:(sau|tu|truoc|den|toi|luc|vao)\s*)?(\d{1,2})(?:(:|h|\s*gio)(\d{2})?)?\s*(sang|trua|chieu|toi(?!\s*\d)|am|pm)?\b/g,
    ),
  ];
  const leftover = clocks.reduce((rest, clock) => rest.replace(clock[0], ' '), q);
  if (clocks.length > 2 || /[\d:]|\bruoi\b/.test(leftover) || /\d\.\d/.test(q)) return;
  if (!clocks.length) {
    if (/\b(sau|truoc|tu|den)\b/.test(q)) return;
    if ((q.match(/\b(sang|trua|chieu|buoi toi)\b/g) ?? []).length > 1) return;
    if (/\bsang\b/.test(q)) return { start: 0, end: 720 };
    if (/\btrua\b/.test(q)) return { start: 720, end: 840 };
    if (/\bchieu\b/.test(q)) return { start: 840, end: 1080 };
    if (/\bbuoi toi\b/.test(q)) return { start: 1080, end: 1440 };
    return { start: 0, end: 1440 };
  }
  let start = 0,
    end = 1440;
  for (const [i, match] of clocks.entries()) {
    const [, prefix, raw, unit, part, period] = match;
    let h = Number(raw);
    const m = Number(part ?? 0);
    if (h > 23 || m > 59 || (unit === ':' && !part) || !(prefix || unit || period)) return;
    if (period && h >= 13) {
      if (!(period === 'chieu' && h < 18) && !(period === 'toi' && h >= 18) && period !== 'pm') return;
    } else if (period) {
      if (h < 1 || h > 12 || (period === 'trua' && h !== 12)) return;
      h = (h % 12) + (period === 'sang' || period === 'am' ? 0 : 12);
    } else if (h >= 1 && h < 12 && (raw.length === 1 || !unit)) return;
    const t = h * 60 + m;
    if (clocks.length === 2 && !(i ? ['den', 'toi', 'truoc'] : ['tu', 'sau']).includes(prefix)) return;
    if (prefix === 'sau' || prefix === 'tu') start = t + Number(prefix === 'sau');
    else if (prefix === 'truoc' || prefix === 'den' || prefix === 'toi') end = t + Number(prefix !== 'truoc');
    else {
      start = t;
      end = t + 1;
    }
  }
  if (start < end) return { start, end };
}

export type VisitAnswer = { text: string; topic: 1 | 3 | 4 };
export function visitReply(
  input: string,
  samples: readonly Sample[] = visitSamples,
): VisitAnswer | undefined {
  const q = fold(input);
  if (
    /\b(lop|yoga|pilates|zumba|pt|huan luyen vien|goi|the hoi vien|het han|gia han|lan truoc|buoi truoc|lan cuoi|lich su|muc ta|hiep|kg|giao an|tien do|bao nhieu ngay|dat lich|bai tap)\b/.test(
      q,
    )
  )
    return;
  const hours =
    /\b(mo cua|dong cua|gio mo|gio dong cua|phong (mo|dong) (may|luc)|tet phong mo|mo may gio|may gio (mo|dong))\b/.test(
      q,
    );
  const traffic =
    /\b(vang|it (nguoi|dong|luot)|mat do|luot vao|cao diem|dong (khong|ko|nhat|nguoi|lam)|dang dong|bao nhieu nguoi|may nguoi|(gio|luc) nao dong|phong co dong)\b/.test(
      q,
    );
  const equipment =
    /\b(cho|doi|xep hang) (dung |su dung )?(may|thiet bi)\b/.test(q) ||
    (/\b(may(?! gio| nguoi)|thiet bi)\b/.test(q) && /\b(cho|doi|xep hang|trong|ranh|san|het|con)\b/.test(q));
  const current = /\b(dang|hien tai|bay gio|luc nay|gio nay|bao nhieu nguoi|may nguoi|hien gio)\b/.test(q);
  const cutoff = /\b(sau|tu|truoc|luc)\s*\d/.test(q);
  // Leave bare time refinements to the existing class search.
  const datedTime = cutoff && /\d[/-]\d|\btet\b|\bngay\s+\d/.test(q);
  if (equipment) return { text: machines, topic: 4 };
  if (traffic && current) return { text: live, topic: 4 };
  // Also accept holiday names on their own as replies to the clarification.
  const holidayQuestion = /\btet\b/.test(q) && !/\b(tap gi|tuan nay|buoi tap)\b/.test(q);
  if (!hours && !traffic && !datedTime && !holidayQuestion) return;
  const day = calendar(q);
  if (typeof day === 'string') return { text: day, topic: 3 };
  if (/\bdong (khong|ko|lam)\b/.test(q) && !/\d/.test(q)) return { text: live, topic: 4 };
  if (!day) return { text: calendarHelp, topic: 3 };
  const label = day.special ? holiday.date : 'Ngày thường';
  const schedule = `${label} · ${hoursText(day.hours)}`;
  const topic = day.special ? 3 : 1;
  if (!traffic && (hours || !datedTime))
    return { text: `Lịch mẫu ${label.toLowerCase()} · ${hoursText(day.hours)}`, topic: 3 };
  const window = timeWindow(day.text);
  if (!window) return { text: timeHelp, topic };
  if (window.end <= minutes(day.hours.open) || window.start >= minutes(day.hours.close))
    return { text: `${schedule}\nKhung giờ bạn hỏi nằm ngoài giờ mở cửa mẫu.`, topic };
  const rows = visitSeries(samples, day.hours).filter(
    ({ hour }) => minutes(hour) >= window.start && minutes(hour) < window.end,
  );
  if (!rows.length) return { text: `${schedule}\nKhông có mốc mẫu trong khoảng này.`, topic };
  const busiest = /\b(dong nhat|cao diem|(gio|luc) nao dong)\b/.test(q);
  const best = rows.reduce((a, b) => ((busiest ? b.count > a.count : b.count < a.count) ? b : a));
  const rank = rows.length > 1 ? `, ${busiest ? 'nhiều' : 'ít'} nhất trong ${rows.length} mốc` : '';
  return { text: `${schedule}\n${best.hour} · ${best.count} lượt vào mẫu${rank}.`, topic };
}
