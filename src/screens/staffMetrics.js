// The dashboard is a demo snapshot, not a live attendance or payroll system.
export const STAFF_DEMO_DATE = '2026-12-29';
export const STAFF_DEMO_TIME = '18:02';
const RENEWAL_WINDOW_DAYS = 7;

export const isFreelance = (record) => record.role === 0;

function dateValue(date) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return NaN;
  const ms = Date.parse(date + 'T00:00:00Z');
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === date ? ms : NaN;
}

export function remainingDays(expiry, date = STAFF_DEMO_DATE) {
  return (dateValue(expiry) - dateValue(date)) / 86400000;
}

export function needsRenewal(record, date = STAFF_DEMO_DATE) {
  if (!isFreelance(record) || record.paused) return false;
  const days = remainingDays(record.expiry, date);
  return !Number.isFinite(days) || days <= RENEWAL_WINDOW_DAYS;
}

export function contractStatus(record, date = STAFF_DEMO_DATE) {
  if (record.paused) return 'Tạm ngưng';
  if (!isFreelance(record)) return 'Hoạt động';
  const days = remainingDays(record.expiry, date);
  if (!Number.isFinite(days) || days < 0) return 'Hết hạn';
  return days <= RENEWAL_WINDOW_DAYS ? 'Sắp hết hạn' : 'Hoạt động';
}

const timeFormat = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
export function validShift(start, end) {
  return timeFormat.test(start) && timeFormat.test(end) &&
    start >= '05:30' && end <= '22:00' && start < end;
}

export function shiftStatus(record, date = STAFF_DEMO_DATE, time = STAFF_DEMO_TIME) {
  const state = contractStatus(record, date);
  if (state === 'Tạm ngưng' || state === 'Hết hạn') return 'unavailable';
  if (!validShift(record.start, record.end) || !timeFormat.test(time)) return 'unavailable';
  return record.start <= time && time < record.end ? 'on' : 'off';
}

export function shiftSummary(records, date = STAFF_DEMO_DATE, time = STAFF_DEMO_TIME) {
  const summary = { on: 0, off: 0, unavailable: 0 };
  for (const record of records) summary[shiftStatus(record, date, time)]++;
  return summary;
}
