import gsap from 'gsap';
import { stackedBrand } from '../brand/index.js';

// Wait for only the visible route, not every photo or the admin bundle.
// The frame lets style resolution request the fonts actually used by this route.
export async function firstScreenReady(navigation, viewport) {
  await navigation;
  const images = Array.from(viewport.querySelectorAll('img'))
    .filter((image) => image.getClientRects().length && image.loading !== 'lazy')
    .map((image) => image.decode());
  const fonts = new Promise((resolve) => requestAnimationFrame(() => resolve(document.fonts.ready)));
  await Promise.allSettled([fonts, ...images]);
}

export function playAppOpenSplash(host, ready = Promise.resolve()) {
  if (!host) return () => {};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const started = performance.now();

  const overlay = document.createElement('div');
  overlay.className = 'app-splash-overlay';
  overlay.setAttribute('role', 'status');
  overlay.setAttribute('aria-label', 'Đang mở Phù Sa');
  overlay.innerHTML = stackedBrand;
  overlay.setAttribute('aria-busy', 'true');
  host.append(overlay);

  const mark = overlay.querySelector('.phusa-brand');
  let revealed = false;
  function reveal() {
    if (revealed) return;
    revealed = true;
    overlay.dispatchEvent(new Event('reveal'));
  }
  // Match AppSplashOverlay on mobile. Begin revealing the screen while
  // the mark is still accelerating so the last, largest frames fade away.
  const timeline = gsap.timeline({ paused: true, onComplete: () => overlay.remove() });
  timeline
    .to(mark, { scale: 0.84 / 4, duration: 0.17, ease: 'sine.inOut' }, 0.3)
    .to(mark, { scale: 18 / 4, duration: 0.44, ease: 'power3.in' }, 0.47)
    .call(reveal, [], 0.65)
    .to(overlay, { opacity: 0, duration: 0.26, ease: 'sine.inOut' }, 0.65);

  let waiting = true;
  let skipRequested = false;
  function skip() {
    timeline.kill();
    reveal();
    if (reduced) overlay.remove();
    else gsap.to(overlay, { opacity: 0, duration: 0.12, onComplete: () => overlay.remove() });
  }
  function begin() {
    if (!waiting) return;
    waiting = false;
    clearTimeout(timeout);
    overlay.setAttribute('aria-busy', 'false');
    if (skipRequested || reduced) return skip();
    // Use the stationary beat for loading. A warm start still takes 910ms.
    timeline.play(Math.min(0.3, (performance.now() - started) / 1000));
  }
  const timeout = setTimeout(begin, 1200);
  ready.then(begin, begin);
  overlay.addEventListener(
    'click',
    () => {
      if (waiting) skipRequested = true;
      else skip();
    },
    { once: true },
  );

  return () => {
    waiting = false;
    clearTimeout(timeout);
    timeline.kill();
    gsap.killTweensOf(overlay);
    overlay.remove();
  };
}
