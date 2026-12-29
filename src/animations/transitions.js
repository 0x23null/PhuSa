import gsap from 'gsap';

// Ensure animations stay crisp and never stretch/stall on software/headless renderers
gsap.ticker.lagSmoothing(0);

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
        stagger: 0.035,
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

/**
 * Parses Vietnamese integer / decimal / currency strings for smooth count-ups.
 * Skips small single-digit metrics (< 10) to avoid awkward 1->2->3 flicker (e.g. 3/5).
 */
function animateHeroNumbers(container, isAdmin) {
  if (isReducedMotion()) return;

  const numTargets = container.querySelectorAll(
    '[data-component-id="typography-hero-d5"], .font-display.tabular-nums, [data-countup], #card-days-left, #trend-current'
  );

  numTargets.forEach((el) => {
    const raw = (el.textContent || '').trim();
    // Match Vietnamese formatted number: e.g. "14.400.000đ", "14,8 tấn", "80 kg", "24"
    const match = raw.match(/^(\d[\d.]*)(?:,(\d+))?(.*)$/);
    if (!match) return;

    const intPart = match[1];
    const decPart = match[2]; // undefined if integer
    const suffix = match[3] || '';
    const hasDots = intPart.includes('.');
    const decimals = decPart ? decPart.length : 0;
    const numericStr = intPart.replace(/\./g, '') + (decPart ? '.' + decPart : '');
    const targetVal = parseFloat(numericStr);

    if (!Number.isFinite(targetVal) || targetVal < 10) return;

    gsap.killTweensOf(el);
    const proxy = { val: targetVal * 0.4 };
    gsap.to(proxy, {
      val: targetVal,
      duration: isAdmin ? 0.5 : 0.42,
      delay: 0.05,
      ease: 'power2.out',
      onUpdate: () => {
        if (decimals > 0) {
          el.textContent = proxy.val.toFixed(decimals).replace('.', ',') + suffix;
        } else {
          const rounded = Math.round(proxy.val);
          el.textContent = (hasDots ? rounded.toLocaleString('vi-VN') : String(rounded)) + suffix;
        }
      },
      onComplete: () => {
        el.textContent = raw;
      },
    });
  });
}

/**
 * Calm Wise-style screen entrance:
 * - Kills previous tweens so rapid navigation never flickers or stalls.
 * - Tab switches slide directionally without heavy double-fading cards.
 * - Forward/index transitions rise smoothly 12px and lightly stagger cards.
 * - Back transitions gently slide from the left.
 */
export function animateScreenEnter(container, opts = {}) {
  if (!container) return;

  const { isAdmin = false, navType = 'forward', direction = 1, isFirstLoad = false } =
    typeof opts === 'boolean' ? { isAdmin: opts } : opts;

  gsap.killTweensOf(container);
  const root = container.querySelector('.app-shell') || container.firstElementChild || container;
  gsap.killTweensOf(root);

  if (navType === 'qr-custom') {
    gsap.set(root, { clearProps: 'transform,opacity' });
    return;
  }

  const cards = container.querySelectorAll('main > section, main > div > section, [data-gsap-card]');
  if (cards.length) gsap.killTweensOf(cards);

  if (isReducedMotion()) {
    gsap.fromTo(
      root,
      { opacity: 0 },
      { opacity: 1, duration: 0.16, ease: 'power1.out', clearProps: 'opacity' }
    );
    return;
  }

  if (navType === 'expand-workout') {
    gsap.fromTo(
      root,
      { opacity: 0, y: 44, scale: 0.96, transformOrigin: 'center bottom' },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.34,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );
  } else if (navType === 'tab') {
    gsap.fromTo(
      root,
      { opacity: 0, x: direction * 14 },
      {
        opacity: 1,
        x: 0,
        duration: 0.25,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );
    if (isFirstLoad && cards.length > 0 && cards.length <= 10) {
      gsap.fromTo(
        cards,
        { opacity: 0.01, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.26,
          stagger: 0.035,
          delay: 0.03,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }
  } else if (navType === 'back') {
    gsap.fromTo(
      root,
      { opacity: 0, x: -12 },
      {
        opacity: 1,
        x: 0,
        duration: 0.24,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );
  } else {
    gsap.fromTo(
      root,
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.28,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );
    if (cards.length > 0 && cards.length <= 12) {
      gsap.fromTo(
        cards,
        { opacity: 0.01, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.26,
          stagger: 0.035,
          delay: 0.03,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }
  }

  animateBars(container);
  animateHeroNumbers(container, isAdmin);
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

/**
 * Atlas-style isolated floating pebble nav morph (Variant A):
 * - Inactive tabs: 48px Deep Earth circles, Warm Ivory icon only
 * - Active tab: expands to Natural Clay pill with Deep Earth icon + Vietnamese label
 * - Synchronized 500ms power3.inOut width morph; label fades/slides in at 150ms
 * - Ask! button anchored at right edge never moves or resizes during morphs
 */
export function updateAtlasNav(atlasEl, activeTabId, immediate = false) {
  if (!atlasEl) return;
  const buttons = [...atlasEl.querySelectorAll('.atlas-tab-btn')];
  if (!buttons.length) return;

  const tabSize = buttons[0].getBoundingClientRect().height || 48;
  const askBtn = atlasEl.querySelector('.atlas-ask-btn');
  const askSize = askBtn ? askBtn.getBoundingClientRect().width : 58;
  const gap = parseFloat(getComputedStyle(atlasEl).columnGap) || 8;
  const sidePad = 14;
  const availWidth = Math.max(260, atlasEl.getBoundingClientRect().width || (window.innerWidth - sidePad * 2));
  const askSpace = askSize + gap; // Ask! button + breathing gap
  const inactiveSpace = tabSize * 3 + gap * 3;
  const maxActiveWidth = Math.max(104, Math.floor(availWidth - askSpace - inactiveSpace));

  const getExpandedWidth = (btn) => {
    const label = btn.querySelector('.atlas-tab-label');
    const textW = label ? Math.ceil(label.scrollWidth || label.getBoundingClientRect().width || 52) : 0;
    // 14px left pad + 20px icon + 6px gap + label + 14px right pad
    const inner = btn.querySelector('.atlas-tab-inner');
    const innerStyle = inner ? getComputedStyle(inner) : null;
    const padL = innerStyle ? parseFloat(innerStyle.paddingLeft) : 14;
    const padR = innerStyle ? parseFloat(innerStyle.paddingRight) : 14;
    const innerGap = innerStyle ? parseFloat(innerStyle.columnGap) : 6;
    const desired = padL + 20 + innerGap + textW + padR;
    return Math.min(maxActiveWidth, Math.max(106, desired));
  };

  if (immediate || isReducedMotion()) {
    buttons.forEach((btn) => {
      const active = btn.dataset.atlasTab === activeTabId;
      const label = btn.querySelector('.atlas-tab-label');
      gsap.killTweensOf(btn);
      if (label) gsap.killTweensOf(label);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-current', active ? 'page' : 'false');
      gsap.set(btn, {
        width: active ? getExpandedWidth(btn) : tabSize,
        backgroundColor: active ? '#D49A73' : '#35251D',
        color: active ? '#35251D' : '#F8F5EF',
      });
      if (label) {
        gsap.set(label, { opacity: active ? 1 : 0, x: active ? 0 : -8 });
      }
    });
    return;
  }

  const tl = gsap.timeline();

  buttons.forEach((btn) => {
    const active = btn.dataset.atlasTab === activeTabId;
    const label = btn.querySelector('.atlas-tab-label');
    gsap.killTweensOf(btn);
    if (label) gsap.killTweensOf(label);

    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-current', active ? 'page' : 'false');

    if (active) {
      const targetW = getExpandedWidth(btn);
      tl.to(
        btn,
        {
          width: targetW,
          backgroundColor: '#D49A73',
          color: '#35251D',
          duration: 0.5,
          ease: 'power3.inOut',
        },
        0
      );
      if (label) {
        tl.fromTo(
          label,
          { opacity: 0, x: -8 },
          {
            opacity: 1,
            x: 0,
            duration: 0.24,
            ease: 'power3.out',
          },
          0.15
        );
      }
    } else {
      if (label) {
        tl.to(
          label,
          {
            opacity: 0,
            x: -6,
            duration: 0.14,
            ease: 'power2.in',
          },
          0
        );
      }
      tl.to(
        btn,
        {
          width: tabSize,
          backgroundColor: '#35251D',
          color: '#F8F5EF',
          duration: 0.5,
          ease: 'power3.inOut',
        },
        0
      );
    }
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
    if (isReducedMotion() || !eyes) return;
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

  if (body && !isReducedMotion()) {
    breathTween = gsap.to(body, {
      y: -2.5,
      duration: 2.1,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }
  scheduleBlink();

  const setState = (state) => {
    const next = MOUTHS[state] ? state : 'idle';
    currentState = next;
    if (mouth) mouth.setAttribute('d', MOUTHS[next]);

    if (!body || !eyes) return;
    gsap.killTweensOf(eyes);

    if (isReducedMotion()) {
      gsap.set(body, { rotation: next === 'thinking' ? -7 : next === 'success' ? 3 : 0 });
      gsap.set(eyes, {
        y: next === 'thinking' ? -1.4 : next === 'success' ? -0.5 : next === 'crowded' ? -0.3 : 0,
        scale: next === 'crowded' ? 1.38 : next === 'success' ? 1.05 : 1,
        scaleY: 1,
      });
      return;
    }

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
  tl.call(() => onMidpoint(), [], 0.21);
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

  const syncFloaters = () => {
    const anyOpen = scrims.some((s) => !s.hidden);

    if (navWrap && screenHasNav) {
      if (isReducedMotion()) {
        navWrap.hidden = anyOpen;
      } else if (anyOpen) {
        gsap.to(navWrap, {
          opacity: 0,
          y: 10,
          duration: 0.16,
          ease: 'power2.in',
          onComplete: () => {
            if (scrims.some((s) => !s.hidden)) {
              navWrap.hidden = true;
              gsap.set(navWrap, { clearProps: 'transform,opacity' });
            }
          },
        });
      } else if (navWrap.hidden) {
        navWrap.hidden = false;
        gsap.fromTo(
          navWrap,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.22, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
    }

    if (workoutPillWrap && shouldShowPill && shouldShowPill()) {
      if (isReducedMotion()) {
        workoutPillWrap.hidden = anyOpen;
      } else if (anyOpen) {
        gsap.to(workoutPillWrap, {
          opacity: 0,
          y: 10,
          duration: 0.16,
          ease: 'power2.in',
          onComplete: () => {
            if (scrims.some((s) => !s.hidden)) {
              workoutPillWrap.hidden = true;
              gsap.set(workoutPillWrap, { clearProps: 'transform,opacity' });
            }
          },
        });
      } else if (workoutPillWrap.hidden) {
        workoutPillWrap.hidden = false;
        gsap.fromTo(
          workoutPillWrap,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.22, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
    }
  };

  const observers = [];
  const backdropHandlers = [];

  scrims.forEach((scrim) => {
    let wasHidden = scrim.hidden;
    const panel = scrim.querySelector('.sheet-panel');

    const obs = new MutationObserver(() => {
      const nowHidden = scrim.hidden;
      if (wasHidden && !nowHidden) {
        if (!isReducedMotion()) {
          gsap.killTweensOf(scrim);
          if (panel) gsap.killTweensOf(panel);
          gsap.fromTo(scrim, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'power2.out' });
          if (panel) {
            gsap.fromTo(
              panel,
              { y: 44, opacity: 0.85 },
              {
                y: 0,
                opacity: 1,
                duration: 0.28,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              }
            );
          }
        }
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

/**
 * Morphs desktop frame smoothly between iPhone mockup and wide Admin browser window
 * by measuring start & target rect/radius and interpolating with GSAP.
 */
export function morphDeviceFrame(frameEl, toAdmin) {
  if (!frameEl) return;
  const wasAdmin = frameEl.classList.contains('is-admin');
  if (wasAdmin === toAdmin) return;

  if (isReducedMotion() || window.innerWidth < 768) {
    frameEl.classList.toggle('is-admin', toAdmin);
    return;
  }

  gsap.killTweensOf(frameEl);

  const startRect = frameEl.getBoundingClientRect();
  const startRadius = getComputedStyle(frameEl).borderRadius;

  frameEl.classList.toggle('is-admin', toAdmin);

  const targetRect = frameEl.getBoundingClientRect();
  const targetRadius = getComputedStyle(frameEl).borderRadius;

  gsap.fromTo(
    frameEl,
    {
      width: startRect.width,
      height: startRect.height,
      borderRadius: startRadius,
    },
    {
      width: targetRect.width,
      height: targetRect.height,
      borderRadius: targetRadius,
      duration: 0.38,
      ease: 'power3.inOut',
      clearProps: 'width,height,borderRadius',
    }
  );
}

/**
 * GSAP motion controller for the 3-screen Onboarding flow:
 * - Progress bar grows smoothly via scaleX
 * - Active slide fades + rises 12px (280ms power3.out)
 * - Hero strata gently float/settle and sediment grains drift downward
 * Returns cleanup function.
 */
export function bindOnboardingMotion(viewport) {
  const progressFill = viewport.querySelector('#ob-progress-fill');
  const slides = [...viewport.querySelectorAll('.ob-slide')];
  const cleanups = [];

  const animateSlide = (index) => {
    const ratio = Math.max(0, Math.min(1, (index + 1) / Math.max(1, slides.length)));
    if (progressFill) {
      gsap.killTweensOf(progressFill);
      if (isReducedMotion()) {
        gsap.set(progressFill, { scaleX: ratio });
      } else {
        gsap.to(progressFill, {
          scaleX: ratio,
          duration: 0.34,
          ease: 'power3.out',
        });
      }
    }

    const active = slides[index];
    if (!active) return;

    const hero = active.querySelector('.ob-hero');
    const copy = active.querySelector('.ob-copy');
    const grains = active.querySelectorAll('.ob-grain');

    gsap.killTweensOf([active, hero, copy, ...grains].filter(Boolean));

    if (isReducedMotion()) {
      gsap.fromTo(active, { opacity: 0 }, { opacity: 1, duration: 0.16, ease: 'power1.out', clearProps: 'opacity' });
      return;
    }

    gsap.fromTo(
      active,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out', clearProps: 'transform,opacity' }
    );

    if (hero) {
      gsap.fromTo(
        hero,
        { scale: 0.94, y: 6 },
        { scale: 1, y: 0, duration: 0.42, ease: 'power3.out', clearProps: 'transform' }
      );
    }

    if (copy) {
      gsap.fromTo(
        copy,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.28, delay: 0.06, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
    }

    if (grains.length) {
      gsap.fromTo(
        grains,
        { opacity: 0, y: -10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.52,
          stagger: 0.045,
          delay: 0.12,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }
  };

  animateSlide(0);

  const onSlideEvent = (e) => {
    const idx = typeof e.detail?.index === 'number' ? e.detail.index : 0;
    animateSlide(idx);
  };
  viewport.addEventListener('phusa:onboarding-slide', onSlideEvent);
  cleanups.push(() => viewport.removeEventListener('phusa:onboarding-slide', onSlideEvent));

  return () => {
    if (progressFill) gsap.killTweensOf(progressFill);
    slides.forEach((s) => gsap.killTweensOf(s));
    cleanups.forEach((fn) => fn());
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
