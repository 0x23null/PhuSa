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
  const cards = container.querySelectorAll('main > section, main > div > section, [data-gsap-card]');
  gsap.killTweensOf(root);
  if (cards.length) gsap.killTweensOf(cards);

  if (isReducedMotion()) {
    gsap.fromTo(
      root,
      { opacity: 0 },
      { opacity: 1, duration: 0.16, ease: 'power1.out', clearProps: 'opacity' }
    );
    return;
  }

  if (navType === 'tab') {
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
 * Dedicated 60fps GSAP timeline for Active Workout minimize/expand dropdown.
 * Replaces Stitch's broken clip-path class swap with pure transform/opacity choreography.
 * Returns a cleanup function.
 */
export function bindActiveWorkoutDropdown(viewport) {
  const activeSurface = viewport.querySelector('#active-surface');
  const minimizedDock = viewport.querySelector('#minimized-dock');
  const oldMinBtn = viewport.querySelector('#minimize-btn');
  const oldExpandBtn = viewport.querySelector('#expand-pill-btn');
  const restBanner = viewport.querySelector('#rest-banner');

  const cleanups = [];

  if (activeSurface && minimizedDock && oldMinBtn && oldExpandBtn) {
    // Clone buttons to cleanly replace Stitch's clip-path click handlers
    const minBtn = oldMinBtn.cloneNode(true);
    oldMinBtn.replaceWith(minBtn);
    const expandBtn = oldExpandBtn.cloneNode(true);
    oldExpandBtn.replaceWith(expandBtn);

    // Ensure clean layout stacking for seamless overlap choreography
    gsap.set(activeSurface, { position: 'relative', zIndex: 35, transformOrigin: 'center bottom' });
    gsap.set(minimizedDock, { zIndex: 25 });
    const dockHeader = minimizedDock.firstElementChild;

    let currentTl = null;

    const killActive = () => {
      if (currentTl) {
        currentTl.kill();
        currentTl = null;
      }
      gsap.killTweensOf([activeSurface, expandBtn, dockHeader].filter(Boolean));
    };

    const syncPillText = () => {
      const title = viewport.querySelector('#session-title')?.textContent || 'Ngực & tay sau';
      const exName = viewport.querySelector('#cur-ex-name')?.textContent || '';
      const exProg = (viewport.querySelector('#ex-progress-label')?.textContent || 'Bài 1 / 6').replace(/\s*\/\s*/, '/');
      const pillTitle = viewport.querySelector('#pill-session-title');
      const pillSub = viewport.querySelector('#pill-ex-sub');
      if (pillTitle) pillTitle.textContent = title;
      if (pillSub) pillSub.textContent = exName ? `${exName} · ${exProg}` : exProg;
    };

    minBtn.addEventListener('click', () => {
      killActive();
      syncPillText();

      if (isReducedMotion()) {
        minimizedDock.hidden = false;
        activeSurface.hidden = true;
        return;
      }

      minimizedDock.hidden = false;
      activeSurface.hidden = false;
      gsap.set(expandBtn, { y: 22, scale: 0.96, opacity: 0 });
      if (dockHeader) gsap.set(dockHeader, { y: -8, opacity: 0 });

      currentTl = gsap.timeline({
        onComplete: () => {
          activeSurface.hidden = true;
          gsap.set(activeSurface, { clearProps: 'transform,opacity' });
          gsap.set(expandBtn, { clearProps: 'transform,opacity' });
          if (dockHeader) gsap.set(dockHeader, { clearProps: 'transform,opacity' });
          currentTl = null;
        },
      });

      currentTl.to(activeSurface, {
        y: 56,
        scale: 0.93,
        opacity: 0,
        transformOrigin: 'center bottom',
        duration: 0.32,
        ease: 'power3.inOut',
      });

      if (dockHeader) {
        currentTl.to(
          dockHeader,
          { y: 0, opacity: 1, duration: 0.24, ease: 'power3.out' },
          0.1
        );
      }

      currentTl.to(
        expandBtn,
        { y: 0, scale: 1, opacity: 1, duration: 0.3, ease: 'power3.out' },
        0.14
      );
    });

    expandBtn.addEventListener('click', () => {
      killActive();

      if (isReducedMotion()) {
        minimizedDock.hidden = true;
        activeSurface.hidden = false;
        return;
      }

      activeSurface.hidden = false;
      gsap.set(activeSurface, { y: 48, scale: 0.95, opacity: 0, transformOrigin: 'center bottom' });

      currentTl = gsap.timeline({
        onComplete: () => {
          minimizedDock.hidden = true;
          gsap.set(activeSurface, { clearProps: 'transform,opacity' });
          gsap.set(expandBtn, { clearProps: 'transform,opacity' });
          if (dockHeader) gsap.set(dockHeader, { clearProps: 'transform,opacity' });
          currentTl = null;
        },
      });

      currentTl.to(expandBtn, {
        y: 14,
        scale: 0.97,
        opacity: 0,
        duration: 0.16,
        ease: 'power2.in',
      });

      currentTl.to(
        activeSurface,
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.34,
          ease: 'power3.out',
        },
        0.08
      );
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
 * - Coordinates visibility of the persistent floating capsule bottom nav.
 */
export function bindGsapSheets(viewport, navWrap, screenHasNav) {
  const scrims = [...viewport.querySelectorAll('.sheet-scrim')];
  if (!scrims.length) return () => {};

  const syncNavVisibility = () => {
    if (!navWrap || !screenHasNav) return;
    const anyOpen = scrims.some((s) => !s.hidden);
    if (isReducedMotion()) {
      navWrap.hidden = anyOpen;
      return;
    }
    if (anyOpen) {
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
      syncNavVisibility();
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
