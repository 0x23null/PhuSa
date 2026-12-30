import { frameRect } from './frame.js';

// Only geometry is read on the main thread. The clock and title travel with
// the real workout header, without a photo, resized text or an empty mask.
export function prepareWorkoutMotion(viewport, expanding) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const old = viewport.querySelector('.app-shell');
  const pill = document.getElementById('global-workout-pill');
  if (reduce.matches || !old || !pill) return;
  const nav = document.getElementById('persistent-bottom-nav');
  const previousNav = expanding && !nav.hidden ? nav.cloneNode(true) : null;
  const scrollers = [...old.querySelectorAll('.app-main, .app-scroll-area')].map((el) => [
    el,
    el.scrollTop,
  ]);
  const measureDock = () => ({
    dock: frameRect(pill),
    timer: frameRect(pill.querySelector('.session-clock')),
    subtitle: pill.querySelector('.session-detail').textContent,
  });
  const origin = expanding && measureDock();

  return (signal) => {
    const { dock, timer, subtitle } = origin || measureDock();
    if (!dock.height || reduce.matches) return;
    const layer = document.createElement('div');
    layer.className = 'screen-viewport workout-transition';
    layer.inert = true;
    layer.append(old);
    if (previousNav) layer.append(previousNav);
    layer.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
    viewport.after(layer);
    for (const [el, top] of scrollers) el.scrollTop = top;

    const front = expanding ? viewport : layer;
    const background = expanding ? layer : viewport;
    const sheet = front.firstElementChild;
    const bar = sheet.querySelector('.session-bar');
    const clock = bar.querySelector('.session-clock');
    const detail = bar.querySelector('.session-detail');
    detail.textContent = subtitle;
    front.classList.add('session-moving');

    const sheetBox = frameRect(sheet);
    const head = frameRect(bar);
    const clockBox = frameRect(clock);
    const distance = dock.top - head.top;
    const trim = [
      head.top - sheetBox.top,
      sheetBox.right - head.right,
      sheetBox.bottom - head.bottom,
      head.left - sheetBox.left,
    ];
    const aperture = 'inset(' + trim.map((v) => v + 'px').join(' ') + ' round 32px)';
    const duration = expanding ? 490 : 520;
    const easing = expanding ? 'cubic-bezier(.18,.78,.22,1)' : 'cubic-bezier(.32,.04,.12,1)';
    const animations = [];
    function play(el, keys, start = 0, end = 1, curve = easing) {
      const anim = el.animate(expanding ? [...keys].reverse() : keys, {
        duration: duration * (end - start),
        delay: duration * (expanding ? 1 - end : start),
        easing: curve,
        fill: 'both',
      });
      animations.push(anim);
      return anim;
    }
    function dispose() {
      signal.removeEventListener('abort', dispose);
      window.removeEventListener('resize', dispose);
      reduce.removeEventListener('change', dispose);
      for (const anim of animations) anim.cancel();
      front.classList.remove('session-moving');
      layer.remove();
    }
    signal.addEventListener('abort', dispose, { once: true });
    window.addEventListener('resize', dispose, { once: true });
    reduce.addEventListener('change', dispose, { once: true });

    if (!expanding) play(pill, [{ opacity: 0 }, { opacity: 0 }]);
    play(background.firstElementChild, [
      { transform: 'scale(.974)', opacity: 0.66 },
      { transform: 'none', opacity: 1 },
    ]);
    const flight = play(sheet, [
      { transform: 'translateY(0)', clipPath: 'inset(0px 0px 0px 0px round 0px)' },
      { transform: 'translateY(' + distance + 'px)', clipPath: aperture },
    ]);
    play(sheet.querySelector('.app-main'), [{ opacity: 1 }, { opacity: 0 }], 0.07, 0.57, 'ease-in-out');
    play(bar.nextElementSibling, [{ opacity: 1 }, { opacity: 0 }], 0.14, 0.64, 'ease-in-out');
    play(
      bar.querySelector('svg'),
      [{ transform: 'rotate(0deg)' }, { transform: 'rotate(180deg)' }],
      0.04,
      0.84
    );
    play(
      bar.querySelector('.session-finish'),
      [
        { opacity: 1, transform: 'none' },
        { opacity: 0, transform: 'translateX(10px) scale(.9)' },
      ],
      0,
      0.28,
      'ease-in-out'
    );
    play(
      clock,
      [
        { transform: 'translate(0,0)' },
        {
          transform:
            'translate(' +
            (timer.left - clockBox.left) +
            'px,' +
            (timer.top - clockBox.top - distance) +
            'px)',
        },
      ],
      0.12,
      0.83,
      'cubic-bezier(.42,0,.22,1)'
    );
    play(
      detail,
      [
        { opacity: 0, transform: 'translateY(5px)' },
        { opacity: 1, transform: 'none' },
      ],
      0.54,
      0.97
    );
    flight.onfinish = dispose;
  };
}
