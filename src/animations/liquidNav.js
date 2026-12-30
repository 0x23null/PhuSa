import gsap from 'gsap';
import { advance, liquidShape, still, tabMotion, traceLiquid } from '../../apps/mobile/src/components/liquidMotion.ts';

// The fill and icon clip reference the very same outline.
export const liquidNav = `
<svg class="nav-liquid" aria-hidden="true" width="100%" height="100%">
  <defs>
    <linearGradient id="nav-copper" gradientUnits="userSpaceOnUse">
      <stop stop-color="#f7bd89"/>
      <stop offset="1" stop-color="#e9a46e"/>
    </linearGradient>
    <clipPath id="nav-ink">
      <use href="#nav-pill"/>
    </clipPath>
  </defs>
  <path id="nav-pill" fill="url(#nav-copper)"/>
</svg>`;

const controllers = new WeakMap();
function controller(group) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const svg = group.querySelector('.nav-liquid');
  const body = svg.querySelector('#nav-pill');
  let d = '';
  const outline = {
    moveTo(x, y) { d = `M${x} ${y}`; },
    cubicTo(x1, y1, x2, y2, x, y) { d += `C${x1} ${y1} ${x2} ${y2} ${x} ${y}`; },
    close() { body.setAttribute('d', d + 'Z'); },
  };
  const copper = svg.querySelector('#nav-copper');
  const tabs = [...group.querySelectorAll('.atlas-tab-inner')];
  // Clip a non-interactive dark copy to the moving shapes. A partially
  // covered glyph stays legible without inverting the background colour.
  const ink = document.createElement('div');
  ink.className = 'atlas-ink';
  ink.setAttribute('aria-hidden', 'true');
  const copies = tabs.map((tab) => {
    const slot = document.createElement('div');
    slot.className = 'atlas-ink-slot';
    const copy = tab.cloneNode(true);
    slot.append(copy);
    ink.append(slot);
    return copy;
  });
  group.append(ink);
  let width = 0,
    height = 0,
    target = 0,
    state = still(0);
  let running = false,
    start = 0;
  function draw() {
    const shape = liquidShape(state, width, height);
    const { start, end } = shape;
    copper.setAttribute('x1', start.x);
    copper.setAttribute('y1', start.y);
    copper.setAttribute('x2', end.x);
    copper.setAttribute('y2', end.y);
    traceLiquid(outline, shape);
    tabs.forEach((tab, i) => {
      const { offset, reveal } = tabMotion(shape, i, target);
      const shift = offset ? `translateX(${offset}px)` : '';
      tab.style.transform = shift;
      copies[i].style.transform = shift;
      if (i === target) group.style.setProperty('--reveal', reveal);
    });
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
    if (changed || immediate) {
      copies.forEach((copy, i) => copy.parentElement.classList.toggle('is-active', i === index));
    }
    if (!width || immediate || motion.matches || document.hidden) return resize();
    if (!changed) return;
    draw();
    if (running) return;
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
