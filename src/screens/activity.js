import { readProgress, duration } from './progress.js';
import {
  weeklyMetrics,
  days,
  lifts,
  trendData,
  seriesFor,
} from '../../apps/mobile/src/data/progressMetrics.ts';
import './activity.css';

export const activity = `
  <section class="activity-week">
    <div class="activity-main">
      <div id="activity-rings"></div>
      <div id="activity-goals"></div>
    </div>
    <div class="activity-caption"><b>Tuần 21 – 27/12</b><span>Tháng 12 · <span id="month-count"></span> buổi · <span id="month-time"></span></span></div>
    <div id="activity-days"></div>
  </section>
  <section class="activity-chart">
    <h2>Khối lượng tạ</h2>
    <div id="volume-spark"></div>
  </section>
  <section class="activity-chart">
    <h2>Mức tạ cao nhất</h2>
    <div class="activity-lifts">${lifts.map((key) => `<button type="button" data-trend="${key}">${trendData[key].label}</button>`).join('')}</div>
    <div id="lift-spark"></div>
  </section>`;

function drawActivity(root, metrics) {
  const get = (s) => root.querySelector(s);
  const { rings, percent, completedDays } = metrics;
  get('#month-count').textContent = metrics.monthCount;
  get('#month-time').textContent = metrics.monthTime;
  get('#activity-rings').innerHTML =
    `<svg viewBox="0 0 146 146" aria-hidden="true" fill="none" stroke-width="11">
    ${rings
      .map(
        ({ r, color, ratio }, i) => `<circle cx="73" cy="73" r="${r}" stroke="${color}" opacity=".17"/>
    <circle cx="73" cy="73" r="${r}" stroke="${color}" transform="rotate(-90 73 73)" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - ratio}" style="animation-delay:${110 + i * 80}ms" class="activity-fill"/>`,
      )
      .join('')}
    </svg><b aria-label="Hoàn thành trung bình ${percent}%">${percent}%</b>`;
  get('#activity-goals').innerHTML = rings
    .map(
      ({ name, text, color }, i) =>
        `<div style="--key:${color}">${name}<b ${i === 0 ? 'id="week-count"' : ''}>${text}</b></div>`,
    )
    .join('');
  get('#activity-days').innerHTML = days
    .map(
      (day, i) =>
        `<span>${day}<b ${i === 5 ? 'id="progress-today" aria-current="date"' : ''} class="${completedDays.includes(i) ? 'done' : ''}">${completedDays.includes(i) ? '<i class="material-symbols-outlined" aria-label="Đã tập">check</i>' : i + 21}</b></span>`,
    )
    .join('');
  function chart(key) {
    const volume = key === 'volume',
      id = volume ? 'volume' : 'lift',
      color = volume ? '#B95424' : '#307468';
    const { d, fill, points, values, labels, delta } = seriesFor(metrics, key);
    const target = get('#' + id + '-spark');
    target.innerHTML = `<div class="spark-facts" aria-live="polite"><strong id="${volume ? 'week-tonnes' : 'trend-current'}"></strong><span id="${volume ? 'week-delta' : 'trend-delta'}"></span></div>
    <div class="spark">
      <svg viewBox="0 0 296 78" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="${id}-wash" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${color}" stop-opacity=".19"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
        <path d="${fill}" fill="url(#${id}-wash)" class="spark-wash"/>
        <path d="${d}" stroke="${color}" fill="none" stroke-linecap="round" stroke-width="3" pathLength="1" stroke-dasharray="1" class="activity-fill"/>
      </svg>
      ${points.map(({ y }, i) => `<button aria-label="${labels[i]}, ${values[i]}" style="--y:${y}px;--key:${color}">${labels[i]}</button>`).join('')}
    </div>`;
    const buttons = [...target.querySelectorAll('button')];
    function select(i) {
      target.querySelector('strong').textContent = values[i];
      target.querySelector('.spark-facts span').textContent = i === 3 ? delta : labels[i];
      buttons.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
    }
    buttons.forEach((b, i) => (b.onclick = () => select(i)));
    select(3);
  }
  chart('volume');
  const toggles = root.querySelectorAll('[data-trend]');
  function selectLift(key) {
    toggles.forEach((b) => b.setAttribute('aria-pressed', b.dataset.trend === key));
    chart(key);
  }
  toggles.forEach(
    (b) =>
      (b.onclick = () => {
        if (b.getAttribute('aria-pressed') !== 'true') selectLift(b.dataset.trend);
      }),
  );
  selectLift('bench');
}

export function mountActivity(viewport) {
  const { sessions, completed, goal } = readProgress();
  const minutes = sessions.reduce((sum, s) => sum + duration(s), 0);
  const kg = sessions.reduce((sum, s) => sum + (Number(s.volume) || 0), 0);
  drawActivity(viewport, weeklyMetrics(completed, goal, kg, minutes));
  const history = viewport.querySelector('#history-list');
  const sample = history.firstElementChild;
  history.prepend(
    ...sessions.map((s, i) => {
      const row = sample.cloneNode(true);
      row.href = '../workout-detail/WorkoutDetail.html?session=saved-' + i;
      const [title, meta, volume] = row.querySelectorAll('span');
      title.textContent = s.title;
      meta.textContent = 'Hôm nay · ' + duration(s) + ' phút · ' + s.exercises.length + ' bài';
      volume.textContent = Number(s.volume).toLocaleString('vi-VN') + ' kg';
      return row;
    }),
  );
}
