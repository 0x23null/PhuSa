import gsap from 'gsap';

const mix = (a, b, t) => a + (b - a) * t;
const range = (value, start, end) => gsap.utils.clamp(0, 1, (value - start) / (end - start));
const ease = gsap.parseEase('power1.inOut');

// Read the outgoing geometry before the router swaps screens.
// The old shell is only a visual layer. All input goes to the new screen on finish.
export function prepareFluidReveal(viewport, button) {
  const welcome = viewport.querySelector('.welcome');
  const dot = welcome.querySelector('.ob-assistant .assistant-dot');
  const from = dot.getBoundingClientRect();
  const origin = button.getBoundingClientRect();
  const host = viewport.getBoundingClientRect();
  const { width: w, height: h } = host;
  if (!w || !h || !from.width) return null;

  return function reveal(signal) {
    const target = viewport.querySelector('.auth-companion');
    const to = target.getBoundingClientRect();
    const overlay = document.createElement('div');
    overlay.className = 'fluid-reveal';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
      <div class="screen-viewport" inert></div>
      <svg class="fluid-current" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
        <path fill="#41291c"/><path fill="#cb5c2d"/>
        <path fill="#f6995d"/><path fill="#ffddaf"/>
      </svg>
      <div class="fluid-dot"></div>`;
    const previous = overlay.firstElementChild;
    const traveler = overlay.lastElementChild;
    const layers = [...overlay.querySelectorAll('.fluid-current path')];
    previous.append(welcome);
    traveler.append(dot);
    viewport.parentElement.append(overlay);
    viewport.inert = true;

    const y0 = origin.top - host.top;
    const left = origin.left - host.left;
    const radius = origin.height / 2;
    const clock = { t: 0 };
    const rise = (t, delay) => ease(range(t, .09 + delay, .79 + delay));

    // A rounded button expands into a ribbon. Adjacent strata travel at slightly
    // different speeds and share one trailing edge, so no seams show through.
    function draw() {
      const t = clock.t;
      const open = ease(range(t, .045, .21));
      const x = mix(left, -2, open);
      const r = radius * (1 - open);
      const lower = rise(t, .24);
      const base = mix(y0 + origin.height, h + 3, open) - lower * (h * 1.18 + 3);
      const tail = Math.sin(lower * Math.PI) * h * .11;
      const end = `V${base-r} Q${w-x} ${base} ${w-x-r} ${base}
        C${w*.63} ${base-tail} ${w*.29} ${base+tail} ${x+r} ${base}
        Q${x} ${base} ${x} ${base-r}Z`;

      layers.forEach((path, i) => {
        const p = rise(t, i * .054);
        const y = mix(y0, -h * .18, p);
        const swell = Math.sin(p * Math.PI) * (.14 * h) * open;
        const phase = p * 5 + i * 1.24;
        const a = y + swell * Math.sin(phase);
        const b = y - swell * Math.cos(phase);
        path.setAttribute('d', `M${x} ${y+r} Q${x} ${y} ${x+r} ${y}
          C${w*.28} ${a} ${w*.31} ${b} ${w*.5} ${y}
          S${w*.8} ${y} ${w-x-r} ${y} Q${w-x} ${y} ${w-x} ${y+r} ${end}`);
        if (i > 0) path.style.opacity = range(t, .15 + .042 * i, .22 + .042 * i);
      });

      // Hide the departing screen behind the opaque part of the ribbon.
      const cut = mix(h, -h * .18, rise(t, .105));
      previous.style.clipPath = `inset(0 0 ${Math.max(0, h - cut)}px)`;
    }

    let timeline;
    function dispose() {
      signal.removeEventListener('abort', dispose);
      timeline.revert();
      overlay.remove();
      viewport.inert = false;
      window.removeEventListener('resize', dispose);
    }

    gsap.set(traveler, {
      width: from.width, left: from.left - host.left, top: from.top - host.top,
    });
    timeline = gsap.timeline({ onComplete: dispose });
    timeline.to(button.children, { opacity: 0, y: -4, duration: .09 }, 0)
      .to(clock, { t: 1.03, duration: 1.03, ease: 'none', onUpdate: draw }, .075)
      .to(welcome.querySelectorAll('.ob-copy, .ob-dots, .ob-hero'), {
        opacity: 0, y: -12, duration: .32, ease: 'power2.in',
      }, .02)
      .to(traveler, {
        y: -18, rotation: -8, scale: 1.04, duration: .29, ease: 'power2.out',
      }, 0)
      .to(traveler, {
        x: to.width ? to.left + to.width / 2 - from.left - from.width / 2 : 0,
        y: to.width ? to.top + to.height / 2 - from.top - from.height / 2 : -40,
        rotation: 0, scale: to.width / from.width, duration: .69, ease: 'power2.inOut',
      }, .29)
      .from(target, { opacity: 0, duration: .3, ease: 'power1.out' }, .7)
      .from(viewport.querySelector('main > div:last-child'), {
        y: 24, opacity: .25, duration: .41, ease: 'power3.out',
      }, .45);
    window.addEventListener('resize', dispose, { once: true });
    signal.addEventListener('abort', dispose, { once: true });
  };
}
