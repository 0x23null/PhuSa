import { exercisePreview } from '../../apps/mobile/src/data/exercisePreview';
import './exerciseDemo.css';

// This module is only resolved in the private Vite evaluation mode.
const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
let dismiss;

export function closeDemo() {
  dismiss?.();
}

export function demoAfter(anchor, exercise, dark = false) {
  if (!local) return;
  const host = anchor.parentElement;
  host.querySelector('.demo-link')?.remove();
  const trigger = document.createElement('button');
  trigger.className = 'demo-link' + (dark ? ' demo-dark' : '');
  trigger.type = 'button';
  trigger.innerHTML =
    '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.5" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M8 6.5v7l5.5-3.5Z" fill="currentColor"/></svg>Xem mẫu 3D';
  trigger.onclick = () => {
    const selected = typeof exercise === 'function' ? exercise() : exercise;
    openDemo(selected && exercisePreview(selected), trigger);
  };
  anchor.after(trigger);
}

export function activeDemo(viewport) {
  const name = viewport.querySelector('#cur-ex-name');
  const quick = viewport.querySelector('#open-quick-log-btn');
  demoAfter(
    quick,
    () => {
      // Use the active snapshot rather than the (independently editable) plan.
      try {
        const session = JSON.parse(localStorage.getItem('phusa_demo_active_session'));
        const current = session?.exercises?.[session.curEx];
        if (current) return current.name === name.textContent ? current : undefined;
      } catch {
        /* Storage may be disabled. */
      }
      return { name: name.textContent };
    },
    true,
  );
}

function openDemo(clip, trigger) {
  closeDemo();
  const dialog = document.createElement('dialog');
  dialog.className = 'motion-demo';
  dialog.setAttribute('aria-labelledby', 'demo-title');
  dialog.innerHTML = `
    <header><div><small>MoveKit · Bản đánh giá</small><h2 id="demo-title"></h2></div>
    <button type="button" aria-label="Đóng video" autofocus><span class="material-symbols-outlined" aria-hidden="true">close</span></button></header>
    <div class="demo-stage"></div>
    <footer><span role="status"></span><button type="button"></button></footer>`;
  const stage = dialog.querySelector('.demo-stage');
  const status = dialog.querySelector('[role=status]');
  const control = dialog.querySelector('footer button');
  dialog.querySelector('h2').textContent = clip?.name || 'Mẫu động tác';
  let video, timer;
  function release() {
    clearTimeout(timer);
    const old = video;
    video = null;
    if (old) {
      old.pause();
      old.removeAttribute('poster');
      old.removeAttribute('src');
      old.load();
      old.remove();
    }
  }
  function state(label, action, callback) {
    clearTimeout(timer);
    status.textContent = label;
    control.textContent = action;
    control.onclick = callback;
    control.hidden = !action;
  }
  const fail = () => {
    release();
    stage.hidden = true;
    state(navigator.onLine ? 'Không tải được video.' : 'Bạn đang ngoại tuyến.', 'Thử lại', load);
  };
  function load() {
    release();
    if (!navigator.onLine) return fail();
    stage.hidden = false;
    const v = (video = document.createElement('video'));
    v.playsInline = v.muted = v.loop = true;
    v.disablePictureInPicture = true;
    v.setAttribute('aria-label', clip.name);
    const listen = (event, fn) =>
      v.addEventListener(event, () => {
        if (v === video) fn();
      });
    const play = () => {
      if (document.hidden || video !== v) return;
      loading();
      v.play().catch((e) => {
        if (v === video && e.name !== 'AbortError') fail();
      });
    };
    const pause = () => v.pause();
    const ready = () => state('Tự lặp khi phát', 'Phát', play);
    function loading() {
      state('Đang tải video…', v.paused ? '' : 'Tạm dừng', pause);
      timer = setTimeout(fail, 18000);
    }
    listen('error', fail);
    listen('loadeddata', () => {
      if (v.paused) ready();
    });
    listen('playing', () => state('Đang phát lặp', 'Tạm dừng', pause));
    listen('pause', ready);
    listen('waiting', () => {
      if (!v.paused) loading();
    });
    loading();
    v.poster = clip.poster;
    v.preload = 'auto';
    v.src = clip.video;
    stage.append(v);
  }
  function background() {
    if (document.hidden) video?.pause();
  }
  const close = (dismiss = () => {
    dismiss = undefined;
    release();
    document.removeEventListener('visibilitychange', background);
    window.removeEventListener('pagehide', close);
    dialog.close();
    dialog.remove();
    if (trigger.isConnected) trigger.focus({ preventScroll: true });
  });
  document.addEventListener('visibilitychange', background);
  window.addEventListener('pagehide', close);
  dialog.querySelector('header button').onclick = close;
  dialog.oncancel = (event) => {
    event.preventDefault();
    close();
  };
  dialog.onclick = (event) => {
    if (event.target === dialog) close();
  };
  (trigger.closest('.device-frame') ?? document.body).append(dialog);
  dialog.showModal();
  if (clip) load();
  else {
    stage.hidden = true;
    state('Chưa có video cho bài này.', '', null);
  }
}

export function demoHint(list) {
  if (!local) return;
  const hint = document.createElement('p');
  hint.className = 'text-[13px] text-light-on-surface-muted';
  hint.textContent = 'Chọn bài để xem mẫu 3D.';
  list.before(hint);
}
