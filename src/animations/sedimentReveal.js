import { frameRect } from '../animations/frame.js';
import gsap from 'gsap';

const REDUCED_MOTION = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Builds a sine-edged SVG fill path inside the 64×64 checkmark disc.
 */
function buildDiscWavePath(baseY, amp, phase) {
  let d = `M 0 68 L 0 ${baseY.toFixed(2)}`;
  const steps = 20;
  for (let i = 1; i <= steps; i++) {
    const u = i / steps;
    const x = u * 64;
    const y = baseY + Math.sin(u * Math.PI * 2.1 + phase) * amp;
    d += ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  d += ' L 64 68 Z';
  return d;
}

/**
 * Signature Alluvial Sediment Fluid Reveal (GSAP + Canvas 2D)
 * Used ONLY for payment success and QR check-in success.
 *
 * 3 layered sediment waves rising from bottom to top:
 *  - Natural Clay (#D49A73)
 *  - Alluvial Brown (#986446)
 *  - Deep Earth (#35251D)
 *
 * Continuously redrawn multi-harmonic sine-wave top edge whose amplitude
 * peaks mid-journey and settles completely flat (~1.48s), followed by
 * small-scale fluid Natural Clay fill rising inside the checkmark disc (< 600ms).
 */
export function playSedimentReveal(hostContainer, options = {}) {
  const {
    badge = 'Thành công',
    title = 'Hoàn tất',
    description = '',
    ctaLabel = 'Về trang chủ',
    onCta = () => {},
  } = options;

  const existing = hostContainer.querySelector('.sediment-reveal-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.className = 'sediment-reveal-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.innerHTML = `
    <canvas class="sediment-canvas" aria-hidden="true"></canvas>
    <div class="sediment-content">
      <div data-sed-item class="w-16 h-16 flex items-center justify-center">
        <svg viewBox="0 0 64 64" class="w-16 h-16" aria-hidden="true">
          <defs>
            <clipPath id="sed-disc-clip">
              <circle cx="32" cy="32" r="30"/>
            </clipPath>
          </defs>
          <circle cx="32" cy="32" r="30" fill="#503626" stroke="#D49A73" stroke-opacity="0.38" stroke-width="1.5"/>
          <path class="sed-disc-wave" clip-path="url(#sed-disc-clip)" fill="#D49A73" d="M 0 68 L 64 68 Z"/>
          <path class="sed-check-path" d="M21 33.5l7.5 7.5L44 25.5" fill="none" stroke="#35251D" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <div data-sed-item class="flex flex-col gap-1.5">
        <span class="text-[13px] font-semibold text-sage-green">${badge}</span>
        <h2 class="font-section text-[26px] leading-tight font-bold text-light-on-surface-dark">${title}</h2>
        <p data-sed-description class="font-body text-d5-support font-medium text-soft-sand tabular-nums"></p>
      </div>
      <button type="button" data-sed-item data-sed-cta class="w-full min-h-[48px] mt-1 rounded-full bg-light-surface text-light-surface-dark font-label text-d5-button inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer">
        ${ctaLabel}
      </button>
    </div>
  `;

  overlay.querySelector('[data-sed-description]').textContent = description;
  hostContainer.appendChild(overlay);

  const ctaBtn = overlay.querySelector('[data-sed-cta]');
  const items = overlay.querySelectorAll('[data-sed-item]');
  const discWave = overlay.querySelector('.sed-disc-wave');
  const checkPath = overlay.querySelector('.sed-check-path');
  const canvas = overlay.querySelector('.sediment-canvas');
  const ctx = canvas.getContext('2d');

  // Wire CTA
  ctaBtn.addEventListener('click', () => {
    if (REDUCED_MOTION()) {
      overlay.remove();
      onCta();
      return;
    }
    gsap.to(overlay, {
      opacity: 0,
      duration: 0.22,
      ease: 'power2.out',
      onComplete: () => {
        overlay.remove();
        onCta();
      },
    });
  });

  // Reduced motion: static solid clay checkmark disc + calm short fade
  if (REDUCED_MOTION()) {
    canvas.style.display = 'none';
    overlay.style.backgroundColor = '#35251D';
    if (discWave) discWave.setAttribute('d', 'M 0 -4 L 64 -4 L 64 68 L 0 68 Z');
    gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.22, ease: 'power2.out' });
    return () => {
      gsap.killTweensOf(overlay);
      overlay.remove();
    };
  }

  // Size canvas sharply for DPR
  const rect = frameRect(hostContainer);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = Math.max(1, Math.round(rect.width));
  const H = Math.max(1, Math.round(rect.height));
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.scale(dpr, dpr);

  // Initial hidden state for content
  gsap.set(items, { opacity: 0, y: 14 });
  if (checkPath) {
    const len = checkPath.getTotalLength ? checkPath.getTotalLength() : 32;
    gsap.set(checkPath, { strokeDasharray: len, strokeDashoffset: len });
  }

  // Three alluvial strata: Natural Clay -> Alluvial Brown -> Deep Earth
  const layers = [
    { color: '#D49A73', start: 0.0, span: 0.72, freq: 1.5, phase: 0.4, maxAmp: 34 },
    { color: '#986446', start: 0.13, span: 0.74, freq: 1.85, phase: 2.1, maxAmp: 30 },
    { color: '#35251D', start: 0.26, span: 0.74, freq: 1.35, phase: 3.8, maxAmp: 26 },
  ];

  const state = { t: 0 };
  const discState = { p: 0 };

  function drawFrame() {
    ctx.clearRect(0, 0, W, H);

    for (const layer of layers) {
      const raw = (state.t - layer.start) / layer.span;
      const p = Math.max(0, Math.min(1, raw));
      if (p <= 0) continue;

      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const baseY = H + 32 - eased * (H + 60);
      const amp = layer.maxAmp * Math.sin(p * Math.PI);
      const drift = state.t * 4.8;

      ctx.beginPath();
      ctx.moveTo(0, H + 4);

      const steps = 80;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x = u * W;
        const wave1 = Math.sin(u * Math.PI * 2 * layer.freq + layer.phase + drift);
        const wave2 = 0.35 * Math.sin(u * Math.PI * 4 * layer.freq - drift * 0.7 + layer.phase);
        const y = baseY + (wave1 + wave2) * amp;
        ctx.lineTo(x, y);
      }

      ctx.lineTo(W, H + 4);
      ctx.closePath();
      ctx.fillStyle = layer.color;
      ctx.fill();
    }
  }

  function drawDiscWave() {
    if (!discWave) return;
    const p = discState.p;
    const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    const baseY = 66 - eased * 70;
    const amp = 5.5 * Math.sin(p * Math.PI);
    discWave.setAttribute('d', buildDiscWavePath(baseY, amp, p * 5.2));
  }

  const tl = gsap.timeline();

  // 1.48s layered sediment rise
  tl.to(state, {
    t: 1,
    duration: 1.48,
    ease: 'sine.inOut',
    onUpdate: drawFrame,
  });

  // Stagger success content once Deep Earth settles over center (~1.02s)
  tl.to(
    items,
    {
      opacity: 1,
      y: 0,
      duration: 0.34,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    },
    1.02
  );

  // Small-scale fluid clay fill inside checkmark disc (0.46s < 600ms)
  tl.to(
    discState,
    {
      p: 1,
      duration: 0.46,
      ease: 'sine.inOut',
      onUpdate: drawDiscWave,
    },
    1.02
  );

  // Checkmark draws across the settled flat clay fill
  if (checkPath) {
    tl.to(
      checkPath,
      {
        strokeDashoffset: 0,
        duration: 0.26,
        ease: 'power2.out',
      },
      1.28
    );
  }

  return () => {
    tl.kill();
    gsap.killTweensOf(overlay);
    overlay.remove();
  };
}
