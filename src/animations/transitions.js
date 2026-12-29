import gsap from 'gsap';

const isReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Calm Wise-style screen entrance:
 * - Fade + 12px rise, 280-320ms, emphasized decelerate (power3.out)
 * - Cards stagger in (transform/opacity only)
 * - Numbers count up smoothly (tabular numerals)
 * - Occupancy & progress bars grow once on entry
 */
export function animateScreenEnter(container, isAdmin = false) {
  if (!container) return;

  if (isReducedMotion()) {
    gsap.fromTo(container, { opacity: 0 }, { opacity: 1, duration: 0.16, ease: 'power1.out' });
    return;
  }

  // Whole screen rise
  gsap.fromTo(
    container,
    { opacity: 0, y: 12 },
    { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out', clearProps: 'transform' }
  );

  // Stagger top-level sections/cards
  const cards = container.querySelectorAll('main > section, main > div > section, [data-gsap-card]');
  if (cards.length > 0 && cards.length <= 12) {
    gsap.fromTo(
      cards,
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.32,
        stagger: 0.045,
        ease: 'power3.out',
        clearProps: 'transform',
      }
    );
  }

  // Grow vertical occupancy / chart bars once on entry (transform only)
  const vBars = container.querySelectorAll(
    '.gsap-bar, #occupancy-bars > div > div > div, [data-bar-grow]'
  );
  if (vBars.length > 0) {
    gsap.fromTo(
      vBars,
      { scaleY: 0, opacity: 0.5, transformOrigin: 'bottom center' },
      {
        scaleY: 1,
        opacity: 1,
        duration: 0.48,
        stagger: 0.025,
        delay: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      }
    );
  }

  // Grow horizontal progress segments once on entry
  const hBars = container.querySelectorAll('.sage-seg');
  if (hBars.length > 0) {
    gsap.fromTo(
      hBars,
      { scaleX: 0, opacity: 0.6, transformOrigin: 'left center' },
      {
        scaleX: 1,
        opacity: 1,
        duration: 0.38,
        stagger: 0.05,
        delay: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      }
    );
  }

  // Count up hero tabular numerals once on entry
  const numTargets = container.querySelectorAll(
    '[data-component-id="typography-hero-d5"], .font-display.tabular-nums, [data-countup]'
  );
  numTargets.forEach((el) => {
    const raw = (el.textContent || '').trim();
    // Match pure integer or Vietnamese formatted currency like 14.400.000đ or 80 kg
    const match = raw.match(/^(\d[\d.]*)(.*)$/);
    if (!match) return;
    const numStr = match[1];
    const suffix = match[2] || '';
    const hasDots = numStr.includes('.');
    const targetVal = parseInt(numStr.replace(/\./g, ''), 10);
    if (!Number.isFinite(targetVal) || targetVal <= 0) return;

    const proxy = { val: Math.max(0, Math.round(targetVal * 0.35)) };
    gsap.to(proxy, {
      val: targetVal,
      duration: isAdmin ? 0.55 : 0.48,
      delay: 0.06,
      ease: 'power2.out',
      onUpdate: () => {
        const rounded = Math.round(proxy.val);
        el.textContent = (hasDots ? rounded.toLocaleString('vi-VN') : String(rounded)) + suffix;
      },
      onComplete: () => {
        el.textContent = raw;
      },
    });
  });
}

/**
 * Slides the Warm Ivory active pill smoothly between bottom nav tabs.
 */
export function updateBottomNavPill(navEl, activeTabId, immediate = false) {
  if (!navEl) return;
  const pill = navEl.querySelector('.nav-sliding-pill');
  const buttons = navEl.querySelectorAll('.nav-tab-btn');
  const centerBtn = navEl.querySelector('.nav-center-btn');

  buttons.forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.tab === activeTabId);
  });
  if (centerBtn) {
    centerBtn.classList.toggle('is-active', activeTabId === 'assistant-hub');
  }

  if (!pill) return;

  const activeBtn = navEl.querySelector(`.nav-tab-btn[data-tab="${activeTabId}"]`);
  if (!activeBtn) {
    gsap.to(pill, {
      opacity: 0,
      scale: 0.92,
      duration: immediate || isReducedMotion() ? 0 : 0.2,
      ease: 'power2.out',
    });
    return;
  }

  const navRect = navEl.getBoundingClientRect();
  const btnRect = activeBtn.getBoundingClientRect();
  const x = btnRect.left - navRect.left;
  const width = btnRect.width;

  if (immediate || isReducedMotion()) {
    gsap.set(pill, { x, width, opacity: 1, scale: 1 });
  } else {
    gsap.to(pill, {
      x,
      width,
      opacity: 1,
      scale: 1,
      duration: 0.28,
      ease: 'power3.out',
    });
  }
}

/**
 * Subtle tactile press (scale 0.98) for center Trợ lý button.
 */
export function bindCenterAssistantPress(centerBtn) {
  if (!centerBtn) return;
  const circle = centerBtn.querySelector('.nav-center-circle');
  if (!circle) return;

  const pressDown = () => {
    if (isReducedMotion()) return;
    gsap.to(circle, { scale: 0.98, duration: 0.1, ease: 'power2.out' });
  };
  const pressUp = () => {
    if (isReducedMotion()) return;
    gsap.to(circle, { scale: 1, duration: 0.18, ease: 'power2.out' });
  };

  centerBtn.addEventListener('pointerdown', pressDown);
  centerBtn.addEventListener('pointerup', pressUp);
  centerBtn.addEventListener('pointerleave', pressUp);
}

/**
 * Morphs desktop frame smoothly between iPhone mockup and wide Admin browser window.
 */
export function morphDeviceFrame(frameEl, toAdmin) {
  if (!frameEl) return;
  const wasAdmin = frameEl.classList.contains('is-admin');
  if (wasAdmin === toAdmin) return;

  frameEl.classList.toggle('is-admin', toAdmin);

  if (isReducedMotion() || window.innerWidth < 768) return;

  gsap.fromTo(
    frameEl,
    { opacity: 0.85, scale: toAdmin ? 0.97 : 1.02 },
    { opacity: 1, scale: 1, duration: 0.34, ease: 'power3.out', clearProps: 'transform' }
  );
}
