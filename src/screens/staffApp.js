import './staffApp.css';
import schedule from '../../apps/mobile/src/data/schedule.json';
import { workspace } from '../../apps/mobile/src/staff/workspace.js';
import { classes, enrolled, cancelled } from './bookingState.js';
import { previewKey } from './admin/access.js';
import { key } from './admin/staffDirectory.js';
import { storeKey } from './admin/records.js';
import { brand } from '../brand/index.js';
import { esc, icon, fold } from './admin/ui.js';

function block(b) {
  switch (b.type) {
    case 'section':
      return `<h2>${esc(b.title)}</h2>`;
    case 'text':
      return `<p class="sw-text ${b.warn ? 'sw-warn' : ''}">${esc(b.title)}</p>`;
    case 'hero':
      return `<section class="sw-hero"><span>${esc(b.label)}</span><strong>${esc(b.title)}</strong><p>${esc(b.sub)}</p>
    ${b.fill != null ? `<div class="sw-line"><i style="width:${b.fill * 100}%"></i></div>` : ''}</section>`;
    case 'stats':
      return `<div class="sw-stats">${b.items.map(([n, label]) => `<div><strong>${esc(n)}</strong>${esc(label)}</div>`).join('')}</div>`;
    case 'button':
      return `<button type="button" class="sw-action ${b.soft ? 'sw-soft' : ''}" data-sw="${esc(b.action)}">${esc(b.title)}</button>`;
    case 'row': {
      const tag = b.action ? 'button' : 'div';
      return `<${tag} class="sw-row" ${b.action ? `type="button" data-sw="${esc(b.action)}"` : ''}>
      ${b.lead ? `<span class="${b.lead.includes(':') ? 'sw-time' : 'sw-avatar'}">${esc(b.lead)}</span>` : ''}
      <span class="sw-name"><b>${esc(b.title)}</b><small>${esc(b.sub)}</small></span>
      ${b.badge ? `<span class="sw-badge ${b.warn ? 'sw-warn' : ''}">${esc(b.badge)}</span>` : ''}
      ${b.action ? icon('chevron_right') : ''}</${tag}>`;
    }
    case 'input':
      return `<label class="sw-field">${esc(b.title)}${b.numeric ? `<input inputmode="numeric" name="${b.name}" value="${esc(b.value)}">` : `<textarea name="${b.name}" maxlength="240" rows="3">${esc(b.value)}</textarea>`}</label>`;
    case 'search':
      return `<input aria-label="${b.title}" type="search" placeholder="${b.title}"><p class="sw-empty" hidden>Không tìm thấy hội viên.</p>`;
    case 'choice':
      return `<fieldset class="sw-options"><legend>${esc(b.title)}</legend><div>${b.options.map(([value, label]) => `<label><input type="radio" name="${esc(b.name)}" value="${esc(value)}" ${b.value === value ? 'checked' : ''}><span>${esc(label)}</span></label>`).join('')}</div></fieldset>`;
  }
}
export function mountStaffApp(root, ctx) {
  const app = workspace(localStorage, {
    classes,
    days: schedule.days,
    enrolled,
    cancelled,
    name: ctx.member.fullName,
    deepLink: !!ctx.search,
    restricted: () => sessionStorage.getItem(previewKey) !== null,
  });
  let page;
  function render(next, focus = true) {
    page = next;
    root.dataset.role = page.role;
    root.innerHTML = `<div class="sw-top">
   ${page.back ? `<button data-sw="back" aria-label="Quay lại">${icon('arrow_back')}</button>` : brand}
   ${page.role ? '<button data-sw="switch">Đổi ca</button>' : ''}
   <button data-sw="exit">Hội viên ${icon('arrow_forward')}</button></div>
   <main class="app-main">
    <div class="sw-kicker">DEMO · 29/12/2026</div>
    <h1 tabindex="-1">${esc(page.title)}</h1><p class="sw-meta">${esc(page.subtitle)}</p>
    ${page.issue ? `<p class="sw-warn sw-alert" role="alert">${esc(page.issue)}</p>` : ''}
    ${page.message ? `<p class="sw-alert" role="status">${esc(page.message)}</p>` : ''}
    <form>${page.blocks.map(block).join('')}</form>
   </main>`;
    const form = root.querySelector('form');
    form.onsubmit = (e) => e.preventDefault();
    const search = form.querySelector('[type=search]');
    if (search)
      search.oninput = () => {
        const rows = Array.from(form.querySelectorAll('.sw-row'));
        for (const row of rows) row.hidden = !fold(row.textContent).includes(fold(search.value));
        form.querySelector('.sw-empty').hidden = rows.some((r) => !r.hidden);
      };
    if (focus) root.querySelector('h1').focus({ preventScroll: true });
  }
  function handle(action) {
    if (action === 'exit')
      return ctx.previous === 'settings' && ctx.back
        ? ctx.back()
        : ctx.navigate('profile-tab', '', { pushHistory: false });
    const form = root.querySelector('form');
    const fields = Object.fromEntries(new FormData(form));
    const next = app.run(action, fields);
    if (next.issue && next.blocks.length && action.startsWith('do:')) {
      const alert = document.createElement('p');
      alert.className = 'sw-alert sw-warn';
      alert.setAttribute('role', 'alert');
      alert.textContent = next.issue;
      root.querySelector('.sw-alert')?.remove();
      form.append(alert);
      alert.scrollIntoView({ block: 'nearest' });
    } else render(next);
  }
  root.onclick = (e) => {
    const button = e.target.closest('[data-sw]');
    if (button) handle(button.dataset.sw);
  };
  const keyboard = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      handle(page.back ? 'back' : 'exit');
    }
  };
  const refresh = (e) => {
    if ([storeKey, key, null].includes(e.key)) render(app.view(), false);
  };
  window.addEventListener('keydown', keyboard);
  window.addEventListener('storage', refresh);
  render(app.view(), false);
  return () => {
    root.onclick = null;
    window.removeEventListener('keydown', keyboard);
    window.removeEventListener('storage', refresh);
  };
}
