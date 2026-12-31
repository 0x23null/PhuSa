// Demo week 21–27 December. All newly logged sessions belong to Saturday.
export const days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
export const trendData = {
  bench: { label: 'Đẩy tạ đòn', values: [55, 57.5, 57.5, 60], start: 5 },
  squat: { label: 'Squat tạ đòn', values: [70, 75, 77.5, 80], start: 2 },
  row: { label: 'Chèo tạ đòn', values: [57.5, 60, 62.5, 65], start: 4 },
};
export type Lift = keyof typeof trendData;
export const lifts = Object.keys(trendData) as Lift[];
export const decimal = (n: number) => String(Math.round(n * 10) / 10).replace('.', ',');
export function weeklyMetrics(completed: number, goal: number, extraKg: number, extraMinutes: number) {
  const tonnes = 14.8 + extraKg / 1000;
  const minutes = 48 + 52 + 45 + extraMinutes;
  const monthMinutes = 760 + extraMinutes;
  const rings = [
    { name: 'Số buổi', value: completed, goal, color: '#FF995E', text: completed + ' / ' + goal + ' buổi' },
    { name: 'Khối lượng', value: tonnes, goal: 16, color: '#FFDC91', text: decimal(tonnes) + ' / 16 tấn' },
    { name: 'Thời gian', value: minutes, goal: 180, color: '#96D8C4', text: minutes + ' / 180 phút' },
  ].map((item, i) => ({ ...item, r: 65 - 15 * i, ratio: Math.max(0, Math.min(1, item.value / item.goal)) }));
  return {
    rings,
    percent: Math.round((rings.reduce((sum, r) => sum + r.ratio, 0) * 100) / rings.length),
    monthCount: 13 + completed,
    monthTime: Math.floor(monthMinutes / 60) + ' giờ ' + (monthMinutes % 60) + ' phút',
    volumes: [11.2, 12.9, 13.7, tonnes],
    completedDays: [0, 2, 4, ...(completed > 3 ? [5] : [])],
  };
}
export type Metrics = ReturnType<typeof weeklyMetrics>;
// One cubic per interval, with horizontal tangents at plateaus. No invented samples.
export function sparkline(values: number[]) {
  const min = Math.min(...values),
    max = Math.max(...values);
  const points = values.map((v, i) => ({
    x: 37 + i * 74,
    y: max === min ? 38 : 62 - (48 * (v - min)) / (max - min),
  }));
  let d = 'M' + points[0].x + ' ' + points[0].y;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1],
      p = points[i],
      mid = (prev.x + p.x) / 2;
    d += ' C' + mid + ' ' + prev.y + ' ' + mid + ' ' + p.y + ' ' + p.x + ' ' + p.y;
  }
  return { points, d, fill: d + ' V78 H37 Z' };
}
export function seriesFor(metrics: Metrics, key: Lift | 'volume') {
  const lift = key === 'volume' ? null : trendData[key];
  const values = lift ? lift.values : metrics.volumes;
  const labels = lift
    ? values.map((_, i) => String(lift.start + 7 * i).padStart(2, '0') + '/12')
    : ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần này'];
  const unit = lift ? ' kg' : ' tấn';
  const delta = lift
    ? '+' + decimal(values[3] - values[0]) + ' kg trong 4 tuần'
    : '+' + Math.round((values[3] / values[2] - 1) * 100) + '% so với tuần trước';
  return { ...sparkline(values), values: values.map((n) => decimal(n) + unit), labels, delta };
}
