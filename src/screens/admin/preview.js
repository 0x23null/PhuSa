import { grants, permitted, previewKey, allAreas, areas } from './access.js';
import { readRows, key as staffKey } from './staffDirectory.js';
import { esc } from './ui.js';

// This preview demonstrates route access. All data is simulated and client-side.
export function withPermissions(view, mount) {
  return (viewport, ctx) => {
    let id;
    try {
      id = sessionStorage.getItem(previewKey);
    } catch {}
    if (!id) return mount(viewport, { ...ctx, rights: allAreas });
    let actor;
    try {
      actor = readRows().find((row) => String(row.id) === id);
    } catch {}
    const rights = grants(actor);
    const allowed = permitted(rights, view);
    const bar = document.createElement('div');
    bar.className = 'op-preview';
    bar.innerHTML = `<span>Xem theo quyền · <b>${esc(actor?.name || 'Không khả dụng')}</b></span><button type="button">Thoát xem thử</button>`;
    const exit = () => {
      sessionStorage.removeItem(previewKey);
      ctx.navigate('admin-staff', '?staff=' + encodeURIComponent(id), { pushHistory: false });
    };
    bar.querySelector('button').onclick = exit;
    const main = viewport.querySelector('main');
    if (!allowed) {
      viewport.innerHTML =
        '<div class="desk-page"><p class="op-empty">Tài khoản không có quyền truy cập mục này.</p></div>';
      viewport.prepend(bar);
    } else {
      for (const link of viewport.querySelectorAll('aside a')) {
        if (!permitted(rights, link.hash.slice(7))) link.remove();
      }
      main.before(bar);
      if (view === 'qr-scanner' && !permitted(rights, 'dashboard')) {
        const other = rights.find((area) => area !== 'qr-scanner');
        const link = viewport.querySelector('.reception header a');
        if (!other) link.remove();
        else {
          link.href = '#admin-' + other;
          link.textContent = areas[other];
        }
      }
      if (view !== 'qr-scanner') {
        const column = document.createElement('div');
        column.className = 'op-preview-pane';
        bar.before(column);
        column.append(bar, main);
      }
    }
    const cleanup = allowed && mount(viewport, { ...ctx, rights });
    const refresh = (e) => {
      if (e.key === staffKey || e.key === null)
        ctx.navigate('admin-' + view, ctx.search, { pushHistory: false });
    };
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('storage', refresh);
      if (cleanup) cleanup();
    };
  };
}
