import gsap from 'gsap';
import { advance, liquidShape, still } from '../../apps/mobile/src/components/liquidMotion.ts';

// Two passes on the small indicator layer only. Type and glyphs remain sharp.
export const liquidNav = `
<svg class="nav-liquid" aria-hidden="true" width="100%" height="100%">
  <defs>
    <filter id="nav-neck" x="-10%" y="-40%" width="120%" height="180%" color-interpolation-filters="sRGB">
      <feGaussianBlur stdDeviation="3.7"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8.6"/>
    </filter>
    <linearGradient id="nav-light" x2="0" y2="1">
      <stop stop-color="#ffdab0" stop-opacity=".36"/>
      <stop offset=".5" stop-color="#ffdab0" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g class="nav-liquid-body" fill="#35251d">
    <circle r="13" cy="57%"/>
    <circle r="9" cy="41%"/>
    <rect rx="24"/>
  </g>
  <rect class="nav-rim" rx="23" fill="none" stroke="url(#nav-light)" stroke-width="1.3"/>
</svg>`;

const controllers = new WeakMap();
function controller(group) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const svg = group.querySelector('.nav-liquid');
  const [a, b, body, rim] = svg.querySelectorAll('circle,rect');
  let width = 0,
    height = 0,
    target = 0,
    state = still(0);
  let running = false,
    start = 0;
  function draw() {
    const { left, top, w, h, ax, bx } = liquidShape(state, width, height);
    a.setAttribute('cx', ax);
    b.setAttribute('cx', bx);
    for (const rect of [body, rim]) {
      const inset = rect === rim ? 1.25 : 0;
      rect.setAttribute('x', left + inset);
      rect.setAttribute('y', top + inset);
      rect.setAttribute('width', w - inset * 2);
      rect.setAttribute('height', h - inset * 2);
    }
  }
  function halt() {
    running = false;
    gsap.ticker.remove(tick);
    svg.classList.remove('flowing');
  }
  function snap() {
    halt();
    state = still(target);
    draw();
  }
  function tick() {
    const now = performance.now();
    state = advance(state, target, now - start);
    start = now;
    draw();
    if (state.asleep) halt();
  }
  function resize() {
    width = group.clientWidth;
    height = group.clientHeight;
    if (width) snap();
    else halt();
  }
  new ResizeObserver(resize).observe(group);
  motion.addEventListener('change', snap);
  return (index, immediate) => {
    const changed = target !== index;
    target = index;
    if (!width || immediate || motion.matches || document.hidden) return resize();
    if (!changed || running) return;
    running = true;
    start = performance.now();
    svg.classList.add('flowing');
    gsap.ticker.add(tick);
  };
}

export function moveLiquid(group, index, instant) {
  let move = controllers.get(group);
  if (!move) {
    move = controller(group);
    controllers.set(group, move);
    instant = true;
  }
  move(index, instant);
}
