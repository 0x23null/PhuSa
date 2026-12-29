import gsap from 'gsap';

gsap.ticker.lagSmoothing(0);

const isReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Phù Sa App-Open Fluid Loading Reveal (GSAP + Canvas 2D)
 * Inspired by Wise's splash structure, 100% alluvial earth identity:
 * - Warm Ivory field (#F8F5EF) with centered Phù Sa emblem mark.
 * - Two layered sediment waves rise from bottom with soft viscous sine edges
 *   (Natural Clay #D49A73 over Rich Soil / Deep Earth #503626/#35251D),
 *   amplitude peaking mid-journey and settling flat.
 * - Phù Sa mark settles gently above the crest as if deposited.
 * - Wave lowers and flattens into the next screen's bottom sediment band
 *   while the Warm Ivory field fades seamlessly into the mounted route.
 * - Total duration: 1.18s (inside 900–1400ms). Tapping cuts straight through.
 * - Reduced motion: simple fade with static sediment band.
 */
export function playAppOpenSplash(hostContainer, options = {}) {
  const { targetId = 'onboarding', onDone = () => {} } = options;

  if (!hostContainer) {
    onDone();
    return () => {};
  }

  const existing = hostContainer.querySelector('.app-splash-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.className = 'app-splash-overlay';
  overlay.setAttribute('role', 'status');
  overlay.setAttribute('aria-label', 'Đang mở Phù Sa');
  overlay.innerHTML = `
    <canvas class="splash-canvas" aria-hidden="true"></canvas>
    <div class="splash-mark-wrap" data-splash-mark>
      <div class="splash-emblem" aria-hidden="true">
        <svg viewBox="0 0 32 32" class="w-9 h-9" fill="none">
          <path d="M5 11.5C8.5 8.5 12.5 8.5 16 11.5C19.5 14.5 23.5 14.5 27 11.5" stroke="#F8F5EF" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M5 17.5C8.5 14.5 12.5 14.5 16 17.5C19.5 20.5 23.5 20.5 27 17.5" stroke="#D49A73" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M8 23.2C10.8 21.2 13.4 21.2 16 23.2C18.6 25.2 21.2 25.2 24 23.2" stroke="#A8B99A" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      </div>
      <span class="splash-wordmark">Phù Sa</span>
    </div>
  `;

  hostContainer.appendChild(overlay);

  const canvas = overlay.querySelector('.splash-canvas');
  const markWrap = overlay.querySelector('[data-splash-mark]');
  const ctx = canvas.getContext('2d');

  let finished = false;
  let tl = null;

  const finalize = () => {
    if (finished) return;
    finished = true;
    if (tl) {
      tl.kill();
      tl = null;
    }
    overlay.remove();
    onDone();
  };

  // Allow instant non-blocking cut-through on tap/click
  const skipNow = () => {
    if (finished) return;
    if (tl) {
      tl.kill();
      tl = null;
    }
    gsap.to(overlay, {
      opacity: 0,
      duration: 0.16,
      ease: 'power2.out',
      onComplete: finalize,
    });
  };
  overlay.addEventListener('click', skipNow, { once: true });

  // Reduced motion: static sediment band + calm short fade
  if (isReducedMotion()) {
    const rect = hostContainer.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.max(1, Math.round(rect.width));
    const H = Math.max(1, Math.round(rect.height));
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    // Static gentle alluvial strata band at bottom
    ctx.fillStyle = '#503626';
    ctx.beginPath();
    ctx.moveTo(0, H * 0.84);
    ctx.bezierCurveTo(W * 0.35, H * 0.80, W * 0.65, H * 0.88, W, H * 0.83);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#D49A73';
    ctx.beginPath();
    ctx.moveTo(0, H * 0.88);
    ctx.bezierCurveTo(W * 0.32, H * 0.85, W * 0.7, H * 0.91, W, H * 0.86);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    tl = gsap.to(overlay, {
      opacity: 0,
      duration: 0.24,
      delay: 0.18,
      ease: 'power1.out',
      onComplete: finalize,
    });
    return finalize;
  }

  // Size canvas sharply for DPR
  const rect = hostContainer.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = Math.max(1, Math.round(rect.width));
  const H = Math.max(1, Math.round(rect.height));
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.scale(dpr, dpr);

  // Target resting ratio matches auth/onboarding low sediment band (~0.845H), or clears below for Home
  const settlesToBand = targetId === 'onboarding' || targetId === 'auth' || targetId === 'register' || targetId === 'forgot-pin';
  const targetFrontY = settlesToBand ? H * 0.855 : H + 34;
  const targetBackY = settlesToBand ? H * 0.825 : H + 52;

  const state = {
    backY: H + 48,
    frontY: H + 36,
    backAmp: 0,
    frontAmp: 0,
    phase: 0,
    waveAlpha: 1,
  };

  function drawWaveLayer(baseY, amp, freq, phaseOffset, fill) {
    ctx.beginPath();
    ctx.moveTo(0, H + 4);
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const x = u * W;
      const s1 = Math.sin(u * Math.PI * 2 * freq + state.phase + phaseOffset);
      const s2 = 0.28 * Math.sin(u * Math.PI * 4 * freq - state.phase * 0.65 + phaseOffset);
      const y = baseY + (s1 + s2) * amp;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H + 4);
    ctx.closePath();
    ctx.globalAlpha = state.waveAlpha;
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  function render() {
    ctx.clearRect(0, 0, W, H);
    // Deeper earth stratum behind, Natural Clay front crest
    drawWaveLayer(state.backY, state.backAmp, 1.25, 0.8, '#503626');
    drawWaveLayer(state.frontY, state.frontAmp, 1.5, 2.35, '#D49A73');
  }

  // Initial calm Warm Ivory state with centered mark slightly elevated
  gsap.set(markWrap, { opacity: 1, y: -8, scale: 0.96 });
  render();

  tl = gsap.timeline({ onComplete: finalize });

  // Phase 1 (0 -> 0.62s): Viscous dual wave rises from bottom, crest peaks mid-journey & settles flat
  tl.to(
    state,
    {
      frontY: H * 0.56,
      backY: H * 0.525,
      phase: 3.1,
      duration: 0.62,
      ease: 'power3.out',
      onUpdate: render,
    },
    0
  );
  tl.to(
    state,
    {
      frontAmp: 22,
      backAmp: 26,
      duration: 0.3,
      ease: 'sine.out',
    },
    0
  );
  tl.to(
    state,
    {
      frontAmp: 2,
      backAmp: 3,
      duration: 0.32,
      ease: 'sine.inOut',
    },
    0.3
  );

  // Phase 2 (0.44 -> 0.78s): Phù Sa mark settles calmly above the crest as if deposited
  tl.to(
    markWrap,
    {
      y: 0,
      scale: 1,
      duration: 0.34,
      ease: 'power3.out',
    },
    0.44
  );

  // Phase 3 (0.76 -> 1.18s): Wave lowers & flattens into the next screen's geometry while field reveals seamlessly
  tl.to(
    state,
    {
      frontY: targetFrontY,
      backY: targetBackY,
      frontAmp: 0,
      backAmp: 0,
      phase: 4.5,
      duration: 0.42,
      ease: 'power3.inOut',
      onUpdate: render,
    },
    0.76
  );

  tl.to(
    markWrap,
    {
      opacity: 0,
      y: 12,
      duration: 0.26,
      ease: 'power2.in',
    },
    0.78
  );

  tl.to(
    overlay,
    {
      opacity: 0,
      duration: 0.36,
      ease: 'power2.out',
    },
    0.82
  );

  return finalize;
}
