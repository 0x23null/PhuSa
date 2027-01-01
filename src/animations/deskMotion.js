// Only the mounted desk participates. Never copy HTML, member data, form controls or dialog state.
const pairs = {
  classRoster: ['.ps-class', '.class-dialog[open]', 'strong', '#class-name'],
  hero: ['.ps-hero', '.finder', 'footer > span', '.reception header div'],
  traffic: ['.ps-chart', '.finder'],
  report: ['.ps-income [data-key=report]', '.op-summary', 'b', '.op-summary strong'],
  receipts: ['.ps-income [data-key=receipts]', '.op-search select'],
  active: ['.ps-members [data-action=active]', '.op-search', 'strong', '.op-search [role=status]'],
  newMembers: ['.ps-members [data-action=newMembers]', '.op-search', 'b', '.op-search [role=status]'],
  expiring: ['.ps-alerts [data-action=expiring]', '.op-search', 'strong', '.op-search [role=status]'],
  due: ['.ps-alerts [data-key=due]', '.op-tabs [data-key=due]'],
  stock: ['.ps-links [data-key=stock]', '.op-search', 'b', '.op-search [role=status]'],
  lockers: ['.ps-links [data-action=lockers]', '.op-tabs [data-key=lockers]'],
  schedule: ['.ps-links [data-action=schedule]', '.pt-agenda h2'],
};

function elements(view, link, dashboard) {
  if (!Object.hasOwn(pairs, link.key)) return [];
  const [source, destination, label, value] = pairs[link.key];
  if (dashboard) {
    const button = view.querySelector(source);
    return [button, label && button?.querySelector(label)];
  }
  const panel = view.querySelector(destination);
  // Another roster may have replaced the one that originated on the dashboard.
  if (link.key === 'classRoster' && panel && panel.dataset.roster !== link.slot) return [];
  if (link.key === 'classRoster' && !panel) {
    const row = [...view.querySelectorAll('.agenda-row')].find((el) => el.dataset.slot === link.slot);
    return [row, row?.querySelector('strong')];
  }
  return [panel, value && view.querySelector(value)];
}

let running;
export function interruptDeskMotion() {
  running?.stop();
}

function visible(el, view) {
  if (!el?.getClientRects().length) return false;
  if (el.matches('dialog[open]')) return true;
  const a = el.getBoundingClientRect(),
    b = view.getBoundingClientRect();
  return a.bottom > b.top && a.top < b.bottom && a.right > b.left && a.left < b.right;
}

function surfaceColor(el) {
  for (let node = el; node; node = node.parentElement) {
    const color = getComputedStyle(node).backgroundColor;
    if (color !== 'rgba(0, 0, 0, 0)') return color;
  }
  return '#fffdf9';
}

function transition(view, before, after, change, reverse) {
  interruptDeskMotion();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (
    !document.startViewTransition ||
    document.hidden ||
    view.inert ||
    reduced.matches ||
    !visible(before[0], view) ||
    view.parentElement.querySelector('.app-splash-overlay')
  ) {
    change();
    return;
  }
  const html = document.documentElement;
  const listener = new AbortController();
  const marked = [];
  let vt;
  function mark(nodes) {
    nodes.forEach((el, i) => {
      if (!visible(el, view)) return;
      el.style.viewTransitionName = i ? 'desk-value' : 'desk-surface';
      marked.push(el);
    });
  }
  function cleanup() {
    if (running !== job) return;
    for (const el of marked) el.style.removeProperty('view-transition-name');
    html.style.removeProperty('--desk-from');
    html.style.removeProperty('--desk-to');
    delete html.dataset.deskMotion;
    listener.abort();
    running = null;
  }
  const job = {
    stop() {
      vt?.skipTransition();
      cleanup();
    },
  };
  running = job;
  html.dataset.deskMotion = reverse ? 'return' : 'open';
  html.style.setProperty('--desk-from', surfaceColor(before[0]));
  mark(before);
  // A skip still invokes the browser's update callback. The router checks its request ID.
  try {
    vt = document.startViewTransition(() => {
      change();
      if (running !== job) return;
      for (const el of marked) el.style.removeProperty('view-transition-name');
      const next = after();
      if (!visible(next[0], view)) return job.stop();
      html.style.setProperty('--desk-to', surfaceColor(next[0]));
      mark(next);
    });
  } catch {
    cleanup();
    change();
    return;
  }
  vt.ready.catch(cleanup);
  vt.finished.then(cleanup, cleanup);
  for (const type of ['pointerdown', 'keydown', 'resize', 'wheel', 'pagehide']) {
    window.addEventListener(type, job.stop, { capture: true, passive: true, signal: listener.signal });
  }
  reduced.addEventListener('change', job.stop, { signal: listener.signal });
}

export function moveDesk(view, link, reverse, render) {
  const before = elements(view, link, !reverse);
  const after = () => elements(view, link, reverse);
  const mount = () => {
    if (!render()) return;
    const [target] = after();
    if (reverse) target?.focus({ preventScroll: true });
    else if (target && !target.matches('dialog') && visible(target, view)) {
      if (target.tabIndex < 0) {
        target.tabIndex = -1;
        target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
      }
      target.focus({ preventScroll: true });
    }
  };
  transition(view, before, after, mount, reverse);
}

export function moveRoster(view, row, dialog, closing, change) {
  const agenda = () => [row, row.querySelector('strong')];
  const roster = () => [dialog, dialog.querySelector('#class-name')];
  transition(
    view,
    closing ? roster() : agenda(),
    closing ? agenda : roster,
    () => {
      if (dialog.isConnected && !view.inert && dialog.open === closing) change();
    },
    closing,
  );
}
