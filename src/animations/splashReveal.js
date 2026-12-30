import gsap from 'gsap';
import { stackedBrand } from '../brand/index.js';

// Each ridge is painted once. Translate the layers independently instead of
// clearing and redrawing a device-resolution canvas on every frame.
export function playAppOpenSplash(host) {
  if (!host || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const overlay = document.createElement('div');
  overlay.className = 'app-splash-overlay';
  overlay.setAttribute('role', 'status');
  overlay.setAttribute('aria-label', 'Đang mở Phù Sa');
  overlay.innerHTML = `
    ${stackedBrand}
    ${['#f3c9a1', '#da7b49', '#4a2c1e'].map(color => `
      <div class="splash-ridge" style="color:${color}" aria-hidden="true">
        <svg viewBox="0 0 800 80" preserveAspectRatio="none" fill="currentColor">
          <path d="M0 34 Q100 -21 200 34 T400 34 T600 34 T800 34 V80 H0Z"/>
        </svg>
      </div>`).join('')}`;
  host.append(overlay);

  const ridges = overlay.querySelectorAll('.splash-ridge');
  const mark = overlay.querySelector('.phusa-brand');
  const reveal = () => overlay.dispatchEvent(new Event('reveal'));
  const timeline = gsap.timeline({ onComplete: () => overlay.remove() });
  timeline.from(mark, { y: 12, opacity: 0, scale: .91, duration: .38, ease: 'power3.out' }, 0)
    .fromTo(ridges, { yPercent: 115 }, {
      yPercent: i => 28 + 10 * i, stagger: .045, duration: .51, ease: 'power3.out',
    }, 0)
    .fromTo(ridges, { xPercent: i => i === 1 ? -35 : -4 }, {
      xPercent: i => i === 1 ? -4 : -36, duration: 1.04, ease: 'sine.inOut',
    }, 0)
    .to(ridges, { yPercent: 115, duration: .43, stagger: .035, ease: 'power2.inOut' }, .53)
    .to(mark, { y: -14, opacity: 0, duration: .21, ease: 'power2.in' }, .53)
    .call(reveal, [], .70)
    .to(overlay, { opacity: 0, duration: .32, ease: 'power2.out' }, .70);

  overlay.addEventListener('click', () => {
    timeline.kill();
    reveal();
    gsap.to(overlay, { opacity: 0, duration: .13, onComplete: () => overlay.remove() });
  }, { once: true });

  return () => {
    timeline.kill();
    gsap.killTweensOf(overlay);
    overlay.remove();
  };
}
