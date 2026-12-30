import gsap from 'gsap';
import { stackedBrand } from '../brand/index.js';

export function playAppOpenSplash(host) {
  if (!host || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const overlay = document.createElement('div');
  overlay.className = 'app-splash-overlay';
  overlay.setAttribute('role', 'status');
  overlay.setAttribute('aria-label', 'Đang mở Phù Sa');
  overlay.innerHTML = stackedBrand;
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
  const timeline = gsap.timeline({ onComplete: () => overlay.remove() });
  timeline.to(mark, { scale: .84 / 4, duration: .17, ease: 'sine.inOut' }, .30)
    .to(mark, { scale: 18 / 4, duration: .44, ease: 'power3.in' }, .47)
    .call(reveal, [], .65)
    .to(overlay, { opacity: 0, duration: .26, ease: 'sine.inOut' }, .65);

  overlay.addEventListener('click', () => {
    timeline.kill();
    reveal();
    gsap.to(overlay, { opacity: 0, duration: .12, onComplete: () => overlay.remove() });
  }, { once: true });

  return () => {
    timeline.kill();
    gsap.killTweensOf(overlay);
    overlay.remove();
  };
}
