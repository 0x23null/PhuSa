import { weeklyBookings } from './groupClasses.js';
import { esc, icon } from './ui.js';

const palette = ['#914322', '#d69555', '#536b55', '#56362d', '#99704b'];
const percent = new Intl.NumberFormat('vi-VN', { style: 'percent', maximumFractionDigits: 0 });

function arcs(groups, total) {
  const pieces = groups.filter((g) => g.count);
  if (!pieces.length) return '<circle cx="60" cy="60" r="48" stroke="#eae2d6" />';
  // Measure each stroke in bookings, with the first segment starting at noon.
  const slices = pieces.map(
    ({ name, count, start, color }) =>
      `<circle data-discipline="${esc(name)}" cx="60" cy="60" r="48" stroke="${color}"
        pathLength="${total}" stroke-dasharray="${count} ${total - count}" stroke-dashoffset="-${start}"
        transform="rotate(-90 60 60)" />`,
  );
  // Paint seams over the exact boundaries without rounding the ratios.
  const seams =
    pieces.length === 1
      ? []
      : pieces.map(({ start }) => `<path d="M60 0V24" transform="rotate(${(360 * start) / total} 60 60)" />`);
  return slices.join('') + seams.join('');
}

export function bookingMix(slots, enrolled, cancelled) {
  const { total, groups } = weeklyBookings(slots, enrolled, cancelled);
  if (!groups.length) return '';
  const items = groups.map((g, i) => ({ ...g, color: palette[i % palette.length] }));
  return `<div class="mix-ring" aria-hidden="true">
    <svg viewBox="0 0 120 120" fill="none" stroke-width="22">${arcs(items, total)}</svg>
    <span><strong>${total}</strong>lượt đặt</span>
  </div>
  <div class="mix-legend" role="group" aria-label="Lọc theo môn, ${total} lượt đặt trong tuần">
    ${items
      .map(({ name, count, color }) => {
        const share = percent.format(total ? count / total : 0);
        return `<button type="button" data-discipline="${esc(name)}" aria-controls="week-rows"
        aria-pressed="false" aria-label="${esc(name)}, ${count} lượt đặt, ${share}">
        <i style="background:${color}"></i>${esc(name)}${icon('check')}
        <b>${count}</b><span class="mix-share">${share}</span>
      </button>`;
      })
      .join('')}
  </div>`;
}
