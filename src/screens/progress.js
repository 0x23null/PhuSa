import { weeklyContours, weeklyDial } from '../../apps/mobile/src/components/weeklyDial.ts';

import { bonusMotion, ember, flame, weeklyBonus } from '../../apps/mobile/src/components/weeklyBonus.ts';

let lastBonus = '';
function showWeeklyBonus(link, count, goal) {
  const label = weeklyBonus(count, goal);
  const animate = label && lastBonus !== label;
  lastBonus = label;
  if (!label) return;
  link.classList.add('over-goal');
  const badge = link.querySelector('[data-week-label]');
  badge.className = 'weekly-bonus';
  badge.innerHTML = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24">
    <path d="${flame}" fill="#B54416"/><path d="${ember}" fill="#FFF3BD"/>
  </svg>${label}`;
  if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    badge.classList.add('celebrate');
    badge.style.setProperty('--bonus-duration', bonusMotion.duration + 'ms');
    badge.style.setProperty('--bonus-delay', bonusMotion.delay + 'ms');
  }
}

// The demo starts midway through the week, with three completed sessions.
export function readProgress() {
  let goal = 5,
    sessions = [];
  try {
    goal = Math.max(
      1,
      Math.min(7, Math.round(Number(localStorage.getItem('phusa_demo_goal'))) || 5)
    );
    const saved = JSON.parse(localStorage.getItem('phusa_demo_completed_sessions') || '[]');
    if (Array.isArray(saved)) sessions = saved.filter((s) => s && Array.isArray(s.exercises));
  } catch {
    /* Private browsing can disable storage. */
  }
  return { goal, sessions, completed: 3 + sessions.length };
}

export function duration(session) {
  const seconds = String(session.duration)
    .split(':')
    .reduce((sum, n) => sum * 60 + Number(n), 0);
  return Math.max(1, Math.round((seconds || 0) / 60));
}

export function syncProgress(viewport, route, search) {
  const get = (selector) => viewport.querySelector(selector);
  const { sessions, goal, completed } = readProgress();
  if (route === 'profile-tab' || route === 'home-d5') {
    get('.progress-link, .weekly-shortcut').setAttribute('aria-label', `Tiến độ, ${completed} trên ${goal} buổi tuần này`);
  }
  if (route === 'profile-tab') {
    get('#weekly-progress b').textContent = completed;
    get('#weekly-progress span').textContent = '/' + goal;
    get('.weekly-contours path').setAttribute('d', weeklyContours);
    get('.weekly-dial g').innerHTML = weeklyDial(completed, goal)
      .map(({d, filled}) => `<path d="${d}" stroke="${filled ? '#AB451E' : '#DBA578'}"/>`)
      .join('');
  } else if (route === 'home-d5') {
    get('[data-component-id="typography-hero-d5"]').textContent = completed;
    get('[data-design-text-token="d5-denom"]').textContent = '/' + goal;
    showWeeklyBonus(get('.weekly-shortcut'), completed, goal);
    const segments = get('#weekly-segments');
    segments.setAttribute('aria-hidden', 'true');
    segments.style.gridTemplateColumns = 'repeat(' + goal + ',1fr)';
    segments.replaceChildren(
      ...Array.from({ length: goal }, (_, i) => {
        const segment = document.createElement('span');
        segment.className =
          'h-1.5 rounded-full ' +
          (i < completed ? 'bg-sage-green sage-seg' : 'bg-light-surface-soil');
        return segment;
      })
    );
  } else if (route === 'workout-detail') {
    const match = /^saved-(\d+)$/.exec(new URLSearchParams(search).get('session'));
    const session = match && sessions[Number(match[1])];
    if (!session) return;
    get('#wd-date').textContent = session.date;
    get('#wd-title').textContent = session.title;
    get('#wd-duration').textContent = duration(session) + ' phút';
    get('#wd-count').textContent = session.exercises.length + ' bài';
    get('#wd-volume').textContent = Number(session.volume).toLocaleString('vi-VN') + ' kg';
    get('#wd-save-btn').hidden = true;
    get('#wd-exercises').replaceChildren(
      ...session.exercises.map((ex) => {
        const row = document.createElement('div');
        row.className = 'py-3.5';
        const summary = document.createElement('p');
        summary.className = 'text-d5-support text-light-on-surface-muted';
        summary.textContent = ex.sets
          .filter((set) => set.done)
          .map((set) => (set.weight ? set.weight + ' kg' : 'Không tạ') + ' × ' + set.reps)
          .join(' · ');
        row.append(ex.name, summary);
        return row;
      })
    );
  }
}
