import gsap from 'gsap';
import { playSedimentReveal } from '../animations/sedimentReveal.js';

const lifetime = 24_000;

// This is the same static demo payload as on mobile. The timer controls the
// local demonstration, not the validity of a real membership credential.
export function mountQrPass(viewport, { member, navigate }) {
  const get = (selector) => viewport.querySelector(selector);
  const button = get('#demo-qr-btn');
  const image = button.querySelector('img');
  const ring = get('#qr-ring-progress');
  const toggle = get('#qr-top-ring-wrap');
  const countdown = get('#qr-countdown-top');
  const circumference = 2 * Math.PI * ring.r.baseVal.value;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const controller = new AbortController();
  const { signal } = controller;
  let deadline = 0;
  let timer, ringTween, reveal, disposeSuccess;
  ring.style.strokeDasharray = String(circumference);

  const entrance = gsap.context(() => {
    if (motion.matches) return;
    gsap.from(get('#qr-ticket-card'), {
      y: 34,
      rotation: -2,
      opacity: 0,
      duration: 0.5,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
    gsap.from('.qr-glass-btn', {
      y: 14,
      opacity: 0,
      duration: 0.32,
      stagger: 0.06,
      delay: 0.22,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }, viewport);

  function pause() {
    clearTimeout(timer);
    ringTween?.kill();
  }

  function tick() {
    const time = deadline - Date.now();
    if (time <= 0 || !navigator.onLine) return sync();
    countdown.textContent = Math.ceil(time / 1000) + 's';
    timer = setTimeout(tick, time % 1000 || 1000);
  }

  function sync() {
    pause();
    if (disposeSuccess) return;
    const offline = !navigator.onLine;
    const remaining = Math.max(0, deadline - Date.now());
    if (!remaining) deadline = 0;
    const valid = !offline && remaining > 0;
    get('#qr-offline-overlay').hidden = !offline;
    get('#qr-expired-overlay').hidden = offline || valid;
    toggle.disabled = offline;
    toggle.setAttribute('aria-label', valid ? 'Thử trạng thái hết hạn' : 'Làm mới mã thử');
    button.disabled = !valid;
    if (!valid) {
      reveal?.cancel();
      countdown.textContent = offline ? '—' : '0s';
      ring.style.strokeDashoffset = String(circumference);
      return;
    }
    tick();
    if (motion.matches) {
      reveal?.cancel();
      ring.style.strokeDashoffset = '0';
    } else {
      ringTween = gsap.fromTo(
        ring,
        { strokeDashoffset: circumference * (1 - remaining / lifetime) },
        { strokeDashoffset: circumference, duration: remaining / 1000, ease: 'none' },
      );
    }
  }

  function refresh() {
    deadline = Date.now() + lifetime;
    sync();
    reveal?.cancel();
    if (!button.disabled && !motion.matches) {
      reveal = image.animate(
        [{ clipPath: 'circle(0% at center)' }, { clipPath: 'circle(72% at center)' }],
        { duration: 540, delay: 105, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'backwards' },
      );
    }
  }

  button.addEventListener(
    'click',
    () => {
      if (disposeSuccess || !navigator.onLine || Date.now() >= deadline) return sync();
      pause();
      button.disabled = true;
      disposeSuccess = playSedimentReveal(viewport.closest('.device-screen'), {
        badge: 'Check-in thành công',
        title: 'Đã vào lúc 18:02',
        description: `Chúc ${member.name} có buổi tập hiệu quả tại Phù Sa.`,
        ctaLabel: 'Về trang chủ',
        onCta: () => navigate('home-d5', '', { navType: 'tab' }),
      });
    },
    { signal },
  );
  toggle.addEventListener(
    'click',
    () => {
      if (deadline <= Date.now()) return refresh();
      deadline = 0;
      sync();
    },
    { signal },
  );
  for (const selector of ['#qr-retry-btn', '#qr-offline-retry-btn']) {
    get(selector).addEventListener('click', refresh, { signal });
  }
  window.addEventListener('offline', sync, { signal });
  window.addEventListener('online', sync, { signal });
  window.addEventListener('pageshow', sync, { signal });
  document.addEventListener('visibilitychange', sync, { signal });
  motion.addEventListener('change', sync, { signal });
  refresh();
  return () => {
    controller.abort();
    pause();
    entrance.revert();
    reveal?.cancel();
    disposeSuccess?.();
  };
}
