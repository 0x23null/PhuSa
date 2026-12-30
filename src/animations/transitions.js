import gsap from 'gsap';

const isReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Grows vertical chart bars and horizontal progress segments once on entry (transform/opacity only).
 */
export function animateBars(scope) {
  if (!scope || isReducedMotion()) return;

  const vBars = scope.querySelectorAll(
    '.gsap-bar, [data-bar-grow], #occupancy-bars > div > div > div, #trend-bars > div > div > div'
  );
  if (vBars.length > 0) {
    gsap.killTweensOf(vBars);
    gsap.fromTo(
      vBars,
      { scaleY: 0, opacity: 0.55, transformOrigin: 'bottom center' },
      {
        scaleY: 1,
        opacity: 1,
        duration: 0.44,
        stagger: { amount: Math.min(.24, vBars.length * .035) },
        delay: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );
  }

  const hBars = scope.querySelectorAll('.sage-seg');
  if (hBars.length > 0) {
    gsap.killTweensOf(hBars);
    gsap.fromTo(
      hBars,
      { scaleX: 0, opacity: 0.65, transformOrigin: 'left center' },
      {
        scaleX: 1,
        opacity: 1,
        duration: 0.36,
        stagger: 0.055,
        delay: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );
  }
}

// Use the compositor for page motion. Keep live numbers intact (timers, prices,
// ratios and values with nested labels must never be rewritten during navigation).
export function animateScreenEnter(container, { isAdmin, navType, direction, isFirstLoad }) {
  if (isReducedMotion() || navType === 'qr-custom' || container.querySelector('#ob-stage')) return;
  const root = container.querySelector('.app-shell') || container.firstElementChild;
  if (!root) return;
  const tab = navType === 'tab';
  const expand = navType === 'expand-workout';
  const x = isAdmin || isFirstLoad ? 0 : tab ? direction * 25 : navType === 'back' ? -20 : 0;
  const y = x ? 0 : expand ? 48 : 13;
  const easing = 'cubic-bezier(.2,.8,.2,1)';
  root.animate([
    { opacity: .45, transform: `translate(${x}px, ${y}px) scale(${expand ? .96 : 1})` },
    { opacity: 1, transform: 'none' },
  ], { duration: tab ? 285 : 345, easing });

  if (isAdmin) {
    root.querySelectorAll('.tile-card').forEach((card, index) => {
      card.animate([{ translate: '0 13px' }, { translate: '0 0' }], {
        duration: 380, delay: Math.min(index * 30, 150), easing, fill: 'backwards',
      });
    });
  } else if (!tab && !expand) {
    const cards = root.querySelectorAll('main > section, main > div > section, [data-gsap-card]');
    [...cards].slice(0, 4).forEach((card, i) => {
      card.animate([{ opacity: .55, translate: '0 12px' }, { opacity: 1, translate: '0 0' }],
        { duration: 365, delay: 28 * i, easing, fill: 'backwards' });
    });
  }
  animateBars(container);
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
  gsap.killTweensOf(pill);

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
  const pillSize = 48;
  const x = btnRect.left - navRect.left + (btnRect.width - pillSize) / 2;

  if (immediate || isReducedMotion()) {
    gsap.set(pill, { x, width: pillSize, opacity: 1, scale: 1 });
  } else {
    gsap.to(pill, {
      x,
      width: pillSize,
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

// CSS positions the indicator and sibling tabs from the container width.
// No button measurements or per-frame flex layout are needed.
export function updateAtlasNav(nav, activeTabId) {
  if (!nav) return;
  const buttons = [...nav.querySelectorAll('[data-atlas-tab]')];
  const index = buttons.findIndex(btn => btn.dataset.atlasTab === activeTabId);
  nav.style.setProperty('--tab-index', Math.max(0, index));
  nav.classList.toggle('no-selection', index < 0);
  buttons.forEach((btn, i) => {
    btn.classList.toggle('is-active', i === index);
    btn.setAttribute('aria-current', i === index ? 'page' : 'false');
  });
}

/**
 * Anthropomorphized Phù Sa dumbbell mascot inside the far-right Ask! button:
 * - Gentle breathing float (2-3px) and calm blinking every few seconds
 * - States: 'idle', 'thinking' (eyes up + head tilt), 'success' (wider smile), 'crowded' (wide eyes)
 * - Respects prefers-reduced-motion
 */
export function bindAtlasMascot(askBtn) {
  if (!askBtn) {
    return { setState: () => {}, dispose: () => {} };
  }
  const body = askBtn.querySelector('.mascot-body');
  const eyes = askBtn.querySelector('.mascot-eyes');
  const mouth = askBtn.querySelector('.mascot-mouth');

  let currentState = 'idle';
  let blinkTimer = null;
  let breathTween = null;
  let visible = false;

  const MOUTHS = {
    idle: 'M19.5 24.4 Q22 26.2 24.5 24.4',
    thinking: 'M19.8 25.0 Q22 24.8 24.2 25.0',
    success: 'M18.2 23.8 Q22 27.6 25.8 23.8',
    crowded: 'M20.4 25.2 Q22 23.8 23.6 25.2',
  };

  const scheduleBlink = () => {
    if (blinkTimer) {
      window.clearTimeout(blinkTimer);
      blinkTimer = null;
    }
    if (!visible || isReducedMotion() || !eyes) return;
    const delay = 3600 + Math.random() * 1600;
    blinkTimer = window.setTimeout(() => {
      if (currentState !== 'crowded' && eyes) {
        gsap
          .timeline()
          .to(eyes, { scaleY: 0.12, duration: 0.075, transformOrigin: 'center center', ease: 'power1.in' })
          .to(eyes, { scaleY: 1, duration: 0.1, transformOrigin: 'center center', ease: 'power1.out' });
      }
      scheduleBlink();
    }, delay);
  };

  function setVisible(next) {
    const enabled = next && !isReducedMotion();
    if (enabled === visible) return;
    visible = enabled;
    if (visible && body && !breathTween) {
      breathTween = gsap.to(body, {
        y: -2, duration: 2.1, repeat: -1, yoyo: true, ease: 'sine.inOut',
      });
    }
    breathTween?.paused(!visible);
    scheduleBlink();
  }

  const setState = (state) => {
    const next = MOUTHS[state] ? state : 'idle';
    currentState = next;
    if (mouth) mouth.setAttribute('d', MOUTHS[next]);

    if (!body || !eyes || !visible) return;
    gsap.killTweensOf(eyes);

    gsap.to(body, {
      rotation: next === 'thinking' ? -7 : next === 'success' ? 3 : 0,
      transformOrigin: 'center center',
      duration: 0.28,
      ease: 'power3.out',
    });
    gsap.to(eyes, {
      y: next === 'thinking' ? -1.4 : next === 'success' ? -0.5 : next === 'crowded' ? -0.3 : 0,
      scale: next === 'crowded' ? 1.38 : next === 'success' ? 1.05 : 1,
      scaleY: next === 'crowded' ? 1.38 : 1,
      transformOrigin: 'center center',
      duration: 0.24,
      ease: 'power3.out',
    });
  };

  const down = () => {
    if (!isReducedMotion()) gsap.to(askBtn, { scale: 0.98, duration: 0.1, ease: 'power2.out' });
  };
  const up = () => {
    if (!isReducedMotion()) gsap.to(askBtn, { scale: 1, duration: 0.18, ease: 'power2.out' });
  };
  askBtn.addEventListener('pointerdown', down);
  askBtn.addEventListener('pointerup', up);
  askBtn.addEventListener('pointerleave', up);

  return {
    setState,
    setVisible,
    dispose: () => {
      if (blinkTimer) window.clearTimeout(blinkTimer);
      if (breathTween) breathTween.kill();
      askBtn.removeEventListener('pointerdown', down);
      askBtn.removeEventListener('pointerup', up);
      askBtn.removeEventListener('pointerleave', up);
      if (body) gsap.killTweensOf(body);
      if (eyes) gsap.killTweensOf(eyes);
      gsap.killTweensOf(askBtn);
    },
  };
}

/**
 * Expands a Natural Clay sediment ripple from the Ask! button across the screen,
 * fires onMidpoint() so the Trợ lý screen rises in smoothly, then fades away.
 */
export function playAskRipple(deviceScreen, originBtn, onMidpoint) {
  if (!deviceScreen || !originBtn || isReducedMotion()) {
    onMidpoint();
    return;
  }

  deviceScreen.querySelectorAll('.ask-ripple-overlay').forEach((el) => el.remove());

  const hostRect = deviceScreen.getBoundingClientRect();
  const btnRect = originBtn.getBoundingClientRect();
  const cx = btnRect.left - hostRect.left + btnRect.width / 2;
  const cy = btnRect.top - hostRect.top + btnRect.height / 2;

  const maxDist = Math.hypot(
    Math.max(cx, hostRect.width - cx),
    Math.max(cy, hostRect.height - cy)
  );
  const targetScale = (maxDist * 2.15) / 58;

  const overlay = document.createElement('div');
  overlay.className = 'ask-ripple-overlay';
  const disc = document.createElement('div');
  disc.className = 'ask-ripple-disc';
  disc.style.left = `${cx - 29}px`;
  disc.style.top = `${cy - 29}px`;
  overlay.appendChild(disc);
  deviceScreen.appendChild(overlay);

  const tl = gsap.timeline({
    onComplete: () => overlay.remove(),
  });

  tl.fromTo(
    disc,
    { scale: 0.15, opacity: 0.94, transformOrigin: 'center center' },
    { scale: targetScale, opacity: 1, duration: 0.36, ease: 'power3.inOut' },
    0
  );
  tl.call(() => {
    if (overlay.isConnected) onMidpoint();
  }, [], 0.21);
  tl.to(overlay, { opacity: 0, duration: 0.22, ease: 'power2.out' }, 0.3);
}

/**
 * Dedicated 60fps GSAP timeline for Active Workout minimize/expand & rest banner.
 * Minimizing smoothly slides #active-surface down and hands off to the persistent
 * floating mini-workout pill over the live app (no blank dock screen).
 * Returns a cleanup function.
 */
export function bindActiveWorkoutDropdown(viewport, onMinimize) {
  const activeSurface = viewport.querySelector('#active-surface');
  const oldMinBtn = viewport.querySelector('#minimize-btn');
  const restBanner = viewport.querySelector('#rest-banner');

  const cleanups = [];

  if (activeSurface && oldMinBtn) {
    const minBtn = oldMinBtn.cloneNode(true);
    oldMinBtn.replaceWith(minBtn);

    gsap.set(activeSurface, { position: 'relative', zIndex: 35, transformOrigin: 'center bottom' });

    let currentTl = null;

    const killActive = () => {
      if (currentTl) {
        currentTl.kill();
        currentTl = null;
      }
      gsap.killTweensOf(activeSurface);
    };

    const readLiveSnapshot = () => {
      const title = (viewport.querySelector('#session-title')?.textContent || 'Ngực & tay sau').trim();
      const exName = (viewport.querySelector('#cur-ex-name')?.textContent || '').trim();
      const exProg = (viewport.querySelector('#ex-progress-label')?.textContent || 'Bài 1 / 6')
        .trim()
        .replace(/\s*\/\s*/g, '/');
      const timerTxt = (viewport.querySelector('#elapsed-timer')?.textContent || '00:00').trim();
      const parts = timerTxt.split(':').map((n) => parseInt(n, 10));
      const elapsedSec =
        parts.length === 2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1])
          ? parts[0] * 60 + parts[1]
          : 0;

      // Sync exact elapsedSec into localStorage so resuming picks up live time seamlessly
      try {
        const existing = JSON.parse(localStorage.getItem('phusa_demo_active_session') || 'null') || {};
        localStorage.setItem(
          'phusa_demo_active_session',
          JSON.stringify({
            ...existing,
            title,
            elapsedSec,
            startedAt: existing.startedAt || Date.now(),
          })
        );
      } catch {
        // ignore storage errors
      }

      return {
        title,
        sub: exName ? `${exName} · ${exProg}` : exProg,
        elapsedSec,
      };
    };

    minBtn.addEventListener('click', () => {
      killActive();
      const snapshot = readLiveSnapshot();

      if (isReducedMotion() || typeof onMinimize !== 'function') {
        if (typeof onMinimize === 'function') onMinimize(snapshot);
        return;
      }

      currentTl = gsap.timeline({
        onComplete: () => {
          currentTl = null;
          onMinimize(snapshot);
        },
      });

      currentTl.to(activeSurface, {
        y: 64,
        scale: 0.93,
        opacity: 0,
        transformOrigin: 'center bottom',
        duration: 0.28,
        ease: 'power3.inOut',
      });
    });

    cleanups.push(killActive);
  }

  // Smoothly animate rest countdown banner when shown after completing a set
  if (restBanner) {
    let wasHidden = restBanner.hidden;
    const obs = new MutationObserver(() => {
      const nowHidden = restBanner.hidden;
      if (wasHidden && !nowHidden && !isReducedMotion()) {
        gsap.killTweensOf(restBanner);
        gsap.fromTo(
          restBanner,
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.24, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
      wasHidden = nowHidden;
    });
    obs.observe(restBanner, { attributes: true, attributeFilter: ['hidden'] });
    cleanups.push(() => obs.disconnect());
  }

  return () => cleanups.forEach((fn) => fn());
}

/**
 * GSAP controller for all .sheet-scrim bottom sheets inside the screen viewport.
 * - Fades scrim and glides .sheet-panel smoothly up on open.
 * - Backdrop click closes the sheet cleanly.
 * - Coordinates visibility of the persistent floating capsule bottom nav & mini-workout pill.
 */
export function bindGsapSheets(viewport, navWrap, screenHasNav, workoutPillWrap, shouldShowPill) {
  const scrims = [...viewport.querySelectorAll('.sheet-scrim')];
  if (!scrims.length) return () => {};

  function syncFloaters() {
    const open = scrims.some(scrim => !scrim.hidden);
    const floaters = [
      screenHasNav && navWrap,
      shouldShowPill?.() && workoutPillWrap,
    ].filter(Boolean);

    floaters.forEach(el => {
      gsap.killTweensOf(el);
      el.inert = open;
      if (isReducedMotion()) {
        el.hidden = open;
        gsap.set(el, { clearProps: 'transform,opacity' });
        return;
      }
      if (el.hidden && !open) {
        el.hidden = false;
        gsap.set(el, { opacity: 0, y: 12 });
      }
      gsap.to(el, {
        opacity: open ? 0 : 1, y: open ? 12 : 0,
        duration: open ? .16 : .26,
        ease: open ? 'power2.in' : 'power3.out',
        onComplete() {
          el.hidden = open;
          gsap.set(el, { clearProps: 'transform,opacity' });
        },
      });
    });
  }

  const observers = [];
  const backdropHandlers = [];

  scrims.forEach((scrim) => {
    let wasHidden = scrim.hidden;
    const panel = scrim.querySelector('.sheet-panel');

    const obs = new MutationObserver(() => {
      const nowHidden = scrim.hidden;
      if (wasHidden === nowHidden) return;
      scrim.getAnimations({ subtree: true }).forEach(animation => {
        if (animation.id === 'sheet') animation.cancel();
      });
      scrim.classList.remove('closing');
      if (!isReducedMotion()) {
        // Honor hidden immediately for the controller while the inert sheet exits.
        scrim.classList.toggle('closing', nowHidden);
        scrim.inert = nowHidden;
        const timing = {
          id: 'sheet',
          duration: nowHidden ? 190 : 355,
          easing: nowHidden ? 'cubic-bezier(.45,0,.75,.35)' : 'cubic-bezier(.18,.88,.23,1)',
        };
        const fade = scrim.animate({ opacity: nowHidden ? [1, 0] : [0, 1] }, timing);
        if (panel) {
          panel.animate({ translate: nowHidden ? ['0 0', '0 25%'] : ['0 24%', '0 0'] }, timing);
        }
        fade.onfinish = () => scrim.classList.remove('closing');
      } else {
        scrim.inert = false;
      }
      wasHidden = nowHidden;
      syncFloaters();
    });
    obs.observe(scrim, { attributes: true, attributeFilter: ['hidden'] });
    observers.push(obs);

    const onBackdropClick = (e) => {
      if (e.target === scrim) {
        scrim.hidden = true;
      }
    };
    scrim.addEventListener('click', onBackdropClick);
    backdropHandlers.push([scrim, onBackdropClick]);
  });

  return () => {
    [navWrap, workoutPillWrap].filter(Boolean).forEach(el => {
      gsap.killTweensOf(el);
      el.inert = false;
      gsap.set(el, { clearProps: 'transform,opacity' });
    });
    observers.forEach((o) => o.disconnect());
    backdropHandlers.forEach(([el, fn]) => el.removeEventListener('click', fn));
  };
}

/**
 * Dedicated GSAP choreography for the bold "Mã QR thành viên" event-ticket pass:
 * - Ticket rises and settles from -2deg -> 0deg
 * - QR modules stagger-fade in once from the center
 * - Two frosted action tiles rise gently after the ticket
 * - Smooth SVG countdown ring depletes linearly over 24s (restarts on retry)
 * Returns a cleanup function.
 */
export function bindQrTicketAnimation(viewport) {
  const ticket = viewport.querySelector('#qr-ticket-card');
  const mods = viewport.querySelectorAll('.qr-mod');
  const glassBtns = viewport.querySelectorAll('.qr-glass-btn');
  const ring = viewport.querySelector('#qr-ring-progress');
  const retryBtn = viewport.querySelector('#qr-retry-btn');
  const topRingBtn = viewport.querySelector('#qr-top-ring-wrap');
  const stage = viewport.querySelector('#qr-code-stage');

  const cleanups = [];
  let ringTween = null;

  const startRing = (duration = 24) => {
    if (!ring) return;
    if (ringTween) {
      ringTween.kill();
      ringTween = null;
    }
    const r = parseFloat(ring.getAttribute('r')) || 15;
    const circumference = 2 * Math.PI * r;
    ring.style.strokeDasharray = String(circumference);

    if (isReducedMotion()) {
      ring.style.strokeDashoffset = '0';
      return;
    }

    ringTween = gsap.fromTo(
      ring,
      { strokeDashoffset: 0 },
      { strokeDashoffset: circumference, duration, ease: 'none' }
    );
  };

  if (isReducedMotion()) {
    if (ticket) {
      gsap.fromTo(ticket, { opacity: 0 }, { opacity: 1, duration: 0.18, ease: 'power1.out', clearProps: 'opacity' });
    }
    return () => {};
  }

  if (ticket) {
    gsap.killTweensOf(ticket);
    gsap.fromTo(
      ticket,
      { y: 34, rotation: -2, opacity: 0, transformOrigin: 'center center' },
      {
        y: 0,
        rotation: 0,
        opacity: 1,
        duration: 0.5,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );
  }

  if (mods.length) {
    gsap.killTweensOf(mods);
    gsap.fromTo(
      mods,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.22,
        stagger: { amount: 0.34, from: 'center' },
        delay: 0.16,
        ease: 'power2.out',
        clearProps: 'opacity',
      }
    );
  }

  if (glassBtns.length) {
    gsap.killTweensOf(glassBtns);
    gsap.fromTo(
      glassBtns,
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.32,
        stagger: 0.06,
        delay: 0.22,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );
  }

  startRing(24);

  if (retryBtn) {
    const onRetry = () => startRing(24);
    retryBtn.addEventListener('click', onRetry);
    cleanups.push(() => retryBtn.removeEventListener('click', onRetry));
  }

  if (topRingBtn && stage) {
    const onToggle = () => {
      // Allow inline script to toggle .is-expired first
      window.setTimeout(() => {
        if (stage.classList.contains('is-expired')) {
          if (ringTween) ringTween.pause();
        } else {
          startRing(24);
        }
      }, 0);
    };
    topRingBtn.addEventListener('click', onToggle);
    cleanups.push(() => topRingBtn.removeEventListener('click', onToggle));
  }

  cleanups.push(() => {
    if (ringTween) ringTween.kill();
    if (ticket) gsap.killTweensOf(ticket);
    if (mods.length) gsap.killTweensOf(mods);
    if (glassBtns.length) gsap.killTweensOf(glassBtns);
  });

  return () => cleanups.forEach((fn) => fn());
}

// Set the new layout once. Animating width here used to reflow the whole dashboard every frame.
export function morphDeviceFrame(frameEl, toAdmin) {
  if (frameEl.classList.contains('is-admin') === toAdmin) return;
  frameEl.classList.toggle('is-admin', toAdmin);
  frameEl.getAnimations().forEach(animation => animation.cancel());
  if (isReducedMotion() || window.innerWidth < 768) return;
  frameEl.animate([
    { transform: 'translateY(8px) scale(.955)', opacity: .68 },
    { transform: 'none', opacity: 1 },
  ], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
}

export function bindOnboardingMotion(viewport, onFinish) {
  const stage = viewport.querySelector('#ob-stage');
  const slides = [...stage.querySelectorAll('.ob-slide')];
  const dots = [...viewport.querySelectorAll('[data-ob-dot]')];
  const nextLabel = viewport.querySelector('#ob-next-label');
  const abort = new AbortController();
  const { signal } = abort;
  let current = 0;
  let drag = null;
  let animations = [];

  function finish() {
    try { localStorage.setItem('phusa_demo_onboarded_v2', '1'); } catch {}
    onFinish();
  }

  function stop() {
    animations.forEach(animation => animation.cancel());
    animations = [];
  }

  function animate(el, frames, duration, delay = 0, easing = 'cubic-bezier(.19,.85,.23,1)') {
    const animation = el.animate(frames, { duration, delay, easing, fill: 'backwards' });
    animations.push(animation);
    animation.onfinish = () => { animations = animations.filter(a => a !== animation); };
  }

  function enter(direction = 0) {
    if (isReducedMotion()) return;
    const slide = slides[current];
    slide.querySelectorAll('.ob-layer').forEach((el, i) => {
      animate(el, [
        { transform: `translate(${direction * (42 + i*14)}px, 26px) rotate(${i ? 9 : -9}deg) scale(.82)`, opacity: 0 },
        { transform: 'none', opacity: 1 },
      ], 570, i * 55);
    });
    animate(slide.querySelector('.ob-badge'), [
      { transform: 'scale(0) rotate(-25deg)' }, { transform: 'none' },
    ], 420, 205, 'cubic-bezier(.25,1.6,.45,1)');
    const tick = slide.querySelector('.ob-badge path');
    if (tick) animate(tick, [
      { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDasharray: 1, strokeDashoffset: 0 },
    ], 290, 375);
    slide.querySelectorAll('.chart-columns i').forEach((bar, i) => {
      animate(bar, [
        { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        { transform: 'scaleY(1)', transformOrigin: 'bottom' },
      ], 390, 180 + i * 26);
    });
    slide.querySelectorAll('.ob-copy > *').forEach((el, i) => {
      animate(el, [
        { opacity: 0, transform: `translate(${direction * 22}px, 12px)` },
        { opacity: 1, transform: 'none' },
      ], 360, 65 + i * 50);
    });
  }

  function select(index) {
    const direction = Math.sign(index - current);
    if (!direction || !slides[index]) return;
    stop();
    slides[current].hidden = true;
    current = index;
    slides[index].hidden = false;
    stage.scrollTop = 0;
    dots.forEach((dot, i) => dot.setAttribute('aria-current', i === current ? 'step' : 'false'));
    nextLabel.textContent = index === slides.length - 1 ? 'Bắt đầu' : 'Tiếp tục';
    enter(direction);
  }

  viewport.querySelector('#ob-skip-btn').addEventListener('click', finish, { signal });
  viewport.querySelector('#ob-next-btn').addEventListener('click', () => {
    if (current === slides.length - 1) finish();
    else select(current + 1);
  }, { signal });
  dots.forEach((dot, i) => dot.addEventListener('click', () => select(i), { signal }));
  stage.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, id: e.pointerId, slide: slides[current], offset: 0 };
    stage.setPointerCapture(e.pointerId);
  }, { signal });
  stage.addEventListener('pointermove', e => {
    if (drag?.id !== e.pointerId || isReducedMotion()) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) < Math.abs(e.clientY - drag.y)) return;
    const resistance = slides[current - Math.sign(dx)] ? .35 : .1;
    drag.offset = Math.max(-80, Math.min(80, dx * resistance));
    drag.slide.style.transform = `translateX(${drag.offset}px)`;
  }, { signal });

  function release(e) {
    if (drag?.id !== e.pointerId) return;
    const { slide, x, y, offset } = drag;
    drag = null;
    slide.style.removeProperty('transform');
    const dx = e.clientX - x;
    if (e.type === 'pointerup' && slide === slides[current] &&
        Math.abs(dx) > Math.max(40, Math.abs(e.clientY - y))) {
      select(current - Math.sign(dx));
    }
    if (offset && !slide.hidden && !isReducedMotion()) {
      animate(slide, [{ transform: `translateX(${offset}px)` }, { transform: 'none' }], 240);
    }
  }
  stage.addEventListener('pointerup', release, { signal });
  stage.addEventListener('pointercancel', release, { signal });

  // The splash mounts synchronously on first open. Start the choreography as it clears.
  const frame = requestAnimationFrame(() => {
    const splash = viewport.parentElement.querySelector('.app-splash-overlay');
    if (splash) splash.addEventListener('reveal', () => enter(), { once: true, signal });
    else enter();
  });
  return () => {
    cancelAnimationFrame(frame);
    abort.abort();
    stop();
  };
}

/**
 * Raises the low sediment wave band slightly when the Auth login form sheet opens,
 * tying loading, auth choice, form sheet, and Home into one continuous surface.
 */
export function bindAuthWaveMotion(viewport) {
  const wave = viewport.querySelector('#auth-sediment-wave');
  const sheet = viewport.querySelector('#login-sheet');
  if (!wave || !sheet) return () => {};

  const syncWave = () => {
    const open = !sheet.hidden;
    gsap.killTweensOf(wave);
    if (isReducedMotion()) {
      gsap.set(wave, { y: open ? -16 : 0 });
      return;
    }
    gsap.to(wave, {
      y: open ? -18 : 0,
      duration: open ? 0.34 : 0.28,
      ease: open ? 'power3.out' : 'power2.out',
    });
  };

  const obs = new MutationObserver(syncWave);
  obs.observe(sheet, { attributes: true, attributeFilter: ['hidden'] });
  syncWave();

  return () => {
    obs.disconnect();
    gsap.killTweensOf(wave);
  };
}

/**
 * GSAP motion controller for Deep Earth paywall screens (Gia hạn Premium & Gói PT 1:1):
 * - Looping Natural Clay sediment stream draws on across the header, emblem badge settles softly
 * - Benefit slides crossfade/slide on swipe or dot tap
 * - Selected pricing card lifts with a soft spring & draws its checkmark stroke
 * - Sticky CTA tactile press scale 0.98
 * Returns cleanup function.
 */
export function bindPaywallMotion(viewport) {
  const mainStream = viewport.querySelector('.paywall-stream-main');
  const echoStream = viewport.querySelector('.paywall-stream-echo');
  const badge = viewport.querySelector('.paywall-emblem-badge');
  const cards = [...viewport.querySelectorAll('.paywall-plan-card')];
  const cta = viewport.querySelector('.paywall-cta');
  const cleanups = [];

  // 1. Header sediment stream draw-on
  if (mainStream && !isReducedMotion()) {
    const len = mainStream.getTotalLength ? mainStream.getTotalLength() : 520;
    gsap.set(mainStream, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(mainStream, { strokeDashoffset: 0, duration: 0.78, ease: 'power3.out' });
  }
  if (echoStream && !isReducedMotion()) {
    const len = echoStream.getTotalLength ? echoStream.getTotalLength() : 460;
    gsap.set(echoStream, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(echoStream, { strokeDashoffset: 0, duration: 0.72, delay: 0.08, ease: 'power3.out' });
  }
  if (badge) {
    if (isReducedMotion()) {
      gsap.set(badge, { opacity: 1, scale: 1 });
    } else {
      gsap.fromTo(
        badge,
        { opacity: 0, scale: 0.84 },
        { opacity: 1, scale: 1, duration: 0.36, delay: 0.28, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
    }
  }

  // 2. Benefit slide crossfade / slide
  const onBenefit = (e) => {
    const slides = [...viewport.querySelectorAll('.pw-benefit-slide')];
    const idx = typeof e.detail?.index === 'number' ? e.detail.index : 0;
    const dir = typeof e.detail?.direction === 'number' ? e.detail.direction : 1;
    const target = slides[idx];
    if (!target) return;
    gsap.killTweensOf(target);
    if (isReducedMotion()) {
      gsap.fromTo(target, { opacity: 0 }, { opacity: 1, duration: 0.16, ease: 'power1.out', clearProps: 'opacity' });
      return;
    }
    gsap.fromTo(
      target,
      { x: dir * 16, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.26, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  };
  viewport.addEventListener('phusa:paywall-benefit', onBenefit);
  cleanups.push(() => viewport.removeEventListener('phusa:paywall-benefit', onBenefit));

  // 3. Pricing card spring lift & checkmark stroke draw
  const applyPlanMotion = (selectedCard, initial = false) => {
    cards.forEach((card) => {
      const on = card === selectedCard;
      const stroke = card.querySelector('.pw-check-stroke');
      gsap.killTweensOf(card);
      if (isReducedMotion()) {
        gsap.set(card, { scale: on ? 1.02 : 1 });
        if (stroke) {
          const len = stroke.getTotalLength ? stroke.getTotalLength() : 20;
          gsap.set(stroke, { strokeDasharray: len, strokeDashoffset: on ? 0 : len });
        }
        return;
      }
      gsap.to(card, {
        scale: on ? 1.03 : 1,
        duration: on ? (initial ? 0.34 : 0.28) : 0.22,
        ease: on ? 'back.out(1.4)' : 'power2.out',
      });
      if (stroke) {
        const len = stroke.getTotalLength ? stroke.getTotalLength() : 20;
        gsap.killTweensOf(stroke);
        if (on) {
          gsap.fromTo(
            stroke,
            { strokeDasharray: len, strokeDashoffset: len },
            { strokeDashoffset: 0, duration: 0.26, delay: initial ? 0.22 : 0.04, ease: 'power2.out' }
          );
        } else {
          gsap.set(stroke, { strokeDasharray: len, strokeDashoffset: len });
        }
      }
    });
  };

  const initialSelected = viewport.querySelector('.paywall-plan-card.is-selected') || cards[1] || cards[0];
  if (initialSelected) applyPlanMotion(initialSelected, true);

  const onPlan = (e) => {
    const card = e.detail?.card;
    if (card) applyPlanMotion(card, false);
  };
  viewport.addEventListener('phusa:paywall-plan', onPlan);
  cleanups.push(() => viewport.removeEventListener('phusa:paywall-plan', onPlan));

  // 4. Sticky CTA press feedback
  if (cta) {
    const down = () => {
      if (!isReducedMotion()) gsap.to(cta, { scale: 0.98, duration: 0.1, ease: 'power2.out' });
    };
    const up = () => {
      if (!isReducedMotion()) gsap.to(cta, { scale: 1, duration: 0.18, ease: 'power2.out' });
    };
    cta.addEventListener('pointerdown', down);
    cta.addEventListener('pointerup', up);
    cta.addEventListener('pointerleave', up);
    cleanups.push(() => {
      cta.removeEventListener('pointerdown', down);
      cta.removeEventListener('pointerup', up);
      cta.removeEventListener('pointerleave', up);
      gsap.killTweensOf(cta);
    });
  }

  return () => {
    if (mainStream) gsap.killTweensOf(mainStream);
    if (echoStream) gsap.killTweensOf(echoStream);
    if (badge) gsap.killTweensOf(badge);
    cards.forEach((c) => gsap.killTweensOf(c));
    cleanups.forEach((fn) => fn());
  };
}
