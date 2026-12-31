import gsap from 'gsap';
import { stackedBrand } from '../brand/index.js';

import { SLOW_LAUNCH_MS } from '../../apps/mobile/src/components/launchBatch.ts';

export function playAppOpenSplash(host, batch) {
  if (!host) return () => {};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const started = performance.now();

  const overlay = document.createElement('div');
  overlay.className = 'app-splash-overlay';
  overlay.setAttribute('role', 'group');
  overlay.setAttribute('aria-label', 'Đang mở Phù Sa');
  overlay.innerHTML = stackedBrand + `
    <div class="launch-meter" role="progressbar" aria-label="Đang tải" aria-valuemin="0">
      <span></span>
    </div>
    <div class="launch-actions" hidden>
      <button type="button" data-retry>Thử lại</button>
      <button type="button" data-continue>Tiếp tục</button>
    </div>`;
  const meter = overlay.querySelector('.launch-meter');
  const actions = overlay.querySelector('.launch-actions');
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

  let unsubscribe;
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
    unsubscribe?.();
    clearTimeout(timeout);
    actions.hidden = true;
    overlay.setAttribute('aria-busy', 'false');
    if (skipRequested || reduced) return skip();
    // Use the stationary beat for loading. A warm start still takes 910ms.
    timeline.play(Math.min(0.3, (performance.now() - started) / 1000));
  }
  const timeout = setTimeout(() => {
    if (waiting) actions.hidden = false;
  }, SLOW_LAUNCH_MS);

  function update() {
    if (!waiting) return;
    const { completed, total, ready, failed } = batch.snapshot();
    meter.setAttribute('aria-valuenow', completed);
    meter.setAttribute('aria-valuemax', total);
    meter.firstElementChild.style.transform = 'scaleX(' + completed / total + ')';
    actions.querySelector('[data-retry]').hidden = !failed;
    if (failed) actions.hidden = false;
    if (ready) begin();
  }
  overlay.querySelector('[data-retry]').onclick = () => window.location.reload();
  overlay.querySelector('[data-continue]').onclick = () => {
    skipRequested = true;
    begin();
  };
  overlay.addEventListener('click', event => {
    if (actions.contains(event.target) || revealed) return;
    if (waiting) skipRequested = true;
    else skip();
  });
  if (batch) {
    unsubscribe = batch.subscribe(update);
    batch.start();
    update();
  } else {
    meter.hidden = true;
    begin();
  }

  return () => {
    waiting = false;
    unsubscribe?.();
    clearTimeout(timeout);
    timeline.kill();
    gsap.killTweensOf(overlay);
    overlay.remove();
  };
}
