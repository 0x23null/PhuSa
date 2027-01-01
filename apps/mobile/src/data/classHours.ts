import schedule from './schedule.json';
import { hoursText, publishedHours } from './visitDensity';

// The fixture labels omit the year. Anchor them to the published 28/12/2026–03/01/2027
// week and reject mismatches instead of guessing from the device calendar.
const dates = schedule.days.map((label, index) => {
  const date = new Date(Date.UTC(2026, 11, 28 + index));
  const full = date.toISOString().slice(0, 10).split('-').reverse().join('/');
  return index < 7 && full.slice(0, 5) === label ? full : undefined;
});

export function fixtureDay(day: string, month: string, year?: string) {
  const label = day.padStart(2, '0') + '/' + month.padStart(2, '0');
  return dates.findIndex(
    (date) => date && (year ? date === label + '/' + year : date.startsWith(label + '/'))
  );
}

const interval = /^((?:[01]\d|2[0-3]):[0-5]\d)\s*[–-]\s*((?:[01]\d|2[0-3]):[0-5]\d)$/;

export function classHours(dayIndex: number, time: string) {
  if (!Number.isInteger(dayIndex) || typeof time !== 'string') return;
  const date = dates[dayIndex];
  const range = interval.exec(time);
  if (!date || !range || range[1] >= range[2]) return;
  const hours = date === publishedHours.holiday.date ? publishedHours.holiday : publishedHours.normal;
  const outside = range[1] < hours.open || range[2] > hours.close;
  return {
    start: range[1],
    end: range[2],
    outside,
    reason: outside ? 'Ngoài giờ mở cửa · ' + hoursText(hours) : '',
  };
}

export function classWarning(dayIndex: number, time: string) {
  return classHours(dayIndex, time)?.reason ?? 'Cần xác nhận giờ học';
}
