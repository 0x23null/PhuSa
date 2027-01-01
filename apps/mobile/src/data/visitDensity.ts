// Offline examples of entries at discrete times. No exits, headcount or equipment data.
export const publishedHours = {
  normal: { open: '05:30', close: '22:00' },
  holiday: { date: '01/01/2027', open: '07:00', close: '19:00' },
} as const;

export const visitSamples = [
  { hour: '06:00', count: 18 },
  { hour: '12:00', count: 16 },
  { hour: '16:00', count: 24 },
  { hour: '18:00', count: 42 },
  { hour: '20:30', count: 15 },
] as const;

export type Sample = Readonly<{ hour: string; count: number }>;
export type Hours = { open: string; close: string };
export const hoursText = ({ open, close }: Hours) => `${open} – ${close}`;
const { normal, holiday } = publishedHours;
export const hoursNotice = {
  title: 'Giờ mở cửa',
  subtitle: `Ngày thường · ${hoursText(normal)}\n${holiday.date} · ${hoursText(holiday)}`,
  body: `Lịch mẫu ngày thường: ${hoursText(normal)}. Tết Dương lịch ${holiday.date}: ${hoursText(holiday)}.`,
};

export function minutes(hour: string) {
  const [h, m] = hour.split(':').map(Number);
  return h * 60 + m;
}

export function visitSeries(samples: readonly Sample[], hours: Hours) {
  const entries = samples.filter(({ hour }) => hour >= hours.open && hour < hours.close);
  const max = Math.max(0, ...entries.map((item) => item.count));
  const min = Math.min(...entries.map((item) => item.count));
  return entries.map(({ hour, count }) => ({
    hour,
    count,
    ratio: max ? count / max : 0,
    isPeak: count === max,
    isQuiet: count === min,
    detail: `${hour} · ${count} lượt vào`,
  }));
}

export const normalVisits = visitSeries(visitSamples, normal);
export const quietVisit = normalVisits.find((item) => item.isQuiet)!;
export const peakVisit = normalVisits.find((item) => item.isPeak)!;
export const chartLabel = 'Mẫu ngày thường';
export const quietHint = `Ít nhất · ${quietVisit.hour}`;
