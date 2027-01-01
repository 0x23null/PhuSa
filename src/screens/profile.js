import { hoursText, publishedHours } from '../../apps/mobile/src/data/visitDensity.ts';
import { brand } from '../brand/index.js';
import { rings } from '../../apps/mobile/src/components/memberRings.ts';
import { formatMetric, parseMetric } from '../../apps/mobile/src/components/memberMetrics.ts';
import { PAYMENT_RECEIPTS, CHECKIN_HISTORY } from '../../apps/mobile/src/data/profileHistory.ts';
import './profile.css';

const icon = (name) => `<span class="material-symbols-outlined" aria-hidden="true">${name}</span>`;
const chevron = icon('chevron_right');
export const metrics = `<span class="profile-metrics"><span data-height></span><i></i><span data-weight></span></span>`;

export const memberCard = `
  <section class="profile-pass">
    <svg aria-hidden="true" viewBox="0 0 330 210" preserveAspectRatio="none">
      <defs>
        <linearGradient id="pass-soil" x2="1" y2=".3">
          <stop offset=".17" stop-color="#342219"/><stop offset=".78" stop-color="#4C2E1E"/><stop offset="1" stop-color="#754229"/>
        </linearGradient>
        <linearGradient id="pass-line" x2="1" y2=".1">
          <stop stop-color="#FFC888" stop-opacity=".04"/><stop offset=".9" stop-color="#FFC888" stop-opacity=".15"/>
        </linearGradient>
      </defs>
      <rect width="330" height="210" fill="url(#pass-soil)"/>
      <path d="${rings}" fill="none" stroke="url(#pass-line)" stroke-width=".9"/>
    </svg>
    <div class="pass-top">${brand}<span>Premium</span></div>
    <div class="pass-expiry"><b class="font-display">24</b>
      <div id="profile-expiry-text">ngày còn lại<small>Hạn 19/01/2027</small></div>
    </div>
    <div class="pass-actions">
      <a href="#renewal">Gia hạn</a>
      <a href="#qr-pass">${icon('qr_code_2')}Hiện mã QR</a>
    </div>
  </section>`;

export const profileList = `
  <section class="profile-history">
    <h3 class="font-display">Lịch sử thanh toán</h3>
    <div class="member-list profile-list">
      ${PAYMENT_RECEIPTS.map(
        (r, i) => `
        <button data-receipt="${i}">
          <span>${r.title}<small>${r.meta}</small></span>
          <span class="receipt-total">${r.amount}</span>${chevron}
        </button>`
      ).join('')}
    </div>
  </section>
  <section class="member-list profile-list">
    <a href="#pt-packages"><span>Gói PT 1:1<small>Mua thêm buổi tập kèm riêng</small></span>${chevron}</a>
    <button id="open-edit-btn"><span>Chỉ số cơ thể</span>${metrics}${chevron}</button>
    <div class="mobile-admin-info"><span>Quản trị</span>${icon('laptop_mac')}<small>Chỉ trên máy tính</small></div>
    <button id="open-visits-btn"><span>Lịch sử ra vào</span>${chevron}</button>
    <button id="open-notif-btn"><span>Cài đặt thông báo</span>${chevron}</button>
    <div><span>Giờ mở cửa</span><small>${hoursText(publishedHours.normal)}</small></div>
  </section>`;

function readMetric(kind) {
  return parseMetric(
    kind,
    localStorage.getItem('phusa_demo_' + kind) || '',
    kind === 'height' ? 174 : 68
  );
}

function saveMetrics(root, prefix) {
  for (const kind of ['height', 'weight']) {
    const input = root.querySelector('#' + prefix + kind);
    localStorage.setItem('phusa_demo_' + kind, parseMetric(kind, input.value, readMetric(kind)));
  }
}

export function mountProfile(root) {
  const get = (selector) => root.querySelector(selector);
  function refreshMetrics() {
    for (const kind of ['height', 'weight']) {
      const value = readMetric(kind);
      get('#input-' + kind).value = value;
      root.querySelectorAll('[data-' + kind + ']').forEach((label) => {
        label.textContent = formatMetric(value) + (kind === 'height' ? ' cm' : ' kg');
      });
    }
  }
  refreshMetrics();

  let read;
  try {
    read = JSON.parse(localStorage.getItem('phusa_demo_notif_read'));
  } catch {}
  get('#profile-unread').hidden =
    ['today-plan', 'gym-hours'].every((id) => read?.[id]) &&
    !['checkin-fri', 'cable-maint'].some((id) => read?.[id] === false);
  bindPreferences(root);
  root.querySelectorAll('.close-sheet').forEach((button) => {
    button.setAttribute('aria-label', 'Đóng');
    button.onclick = () => {
      button.closest('.sheet-scrim').hidden = true;
    };
  });
  get('#open-edit-btn').onclick = () => {
    refreshMetrics();
    get('#edit-sheet').hidden = false;
  };
  get('#save-profile-btn').onclick = () => {
    saveMetrics(root, 'input-');
    refreshMetrics();
    get('#edit-sheet').hidden = true;
  };
  get('#open-notif-btn').onclick = () => {
    get('#notif-sheet').hidden = false;
  };
  get('#open-visits-btn').onclick = () => {
    get('#visit-list').innerHTML = CHECKIN_HISTORY.map(
      (c) => `<div><span>${c.date}</span><small>${c.time}</small></div>`
    ).join('');
    get('#visits-sheet').hidden = false;
  };
  root.querySelectorAll('[data-receipt]').forEach((row) => {
    row.onclick = () => {
      const r = PAYMENT_RECEIPTS[row.dataset.receipt];
      const fields = [
        ['Gói dịch vụ', r.title],
        ['Số tiền', r.amount],
        ['Mã giao dịch', r.code],
        ['Hiệu lực', r.validRange],
      ];
      get('#receipt-body').innerHTML = fields
        .map(
          ([label, value]) =>
            `<div class="flex justify-between gap-2"><span class="text-light-on-surface-muted">${label}</span><strong>${value}</strong></div>`
        )
        .join('');
      get('#receipt-sheet').hidden = false;
    };
  });
}

export function mountEditProfile(root, { member, navigate }) {
  const get = (selector) => root.querySelector(selector);
  const name = member.name;
  get('#ep-name').value = name;
  get('#ep-height').value = readMetric('height');
  get('#ep-weight').value = readMetric('weight');
  const goals = root.querySelectorAll('.goal-chip');
  let goal = localStorage.getItem('phusa_demo_profile_goal') || goals[0].dataset.goal;
  function choose(value) {
    goal = value;
    goals.forEach((button) =>
      button.setAttribute('aria-pressed', String(button.dataset.goal === goal))
    );
  }
  goals.forEach((button) => {
    button.onclick = () => choose(button.dataset.goal);
  });
  choose(goal);
  get('#edit-profile-form').onsubmit = (event) => {
    event.preventDefault();
    saveMetrics(root, 'ep-');
    localStorage.setItem('phusa_demo_name', get('#ep-name').value.trim() || name);
    localStorage.setItem('phusa_demo_profile_goal', goal);
    navigate('profile-tab', '', { pushHistory: false });
  };
}

function bindPreferences(root) {
  root.querySelectorAll('[data-pref]').forEach(control => {
    const key = 'phusa_demo_' + control.dataset.pref;
    const enabled = localStorage.getItem(key) !== 'false';
    if (control.type === 'checkbox') {
      control.checked = enabled;
      control.onchange = () => localStorage.setItem(key, control.checked);
    } else {
      control.setAttribute('aria-checked', String(enabled));
      control.onclick = () => {
        const next = control.getAttribute('aria-checked') !== 'true';
        control.setAttribute('aria-checked', String(next));
        localStorage.setItem(key, next);
      };
    }
  });
}

export function mountSettings(root) {
  bindPreferences(root);
  root.querySelector('#lang-btn').onclick = () => {
    const label = root.querySelector('#lang-val');
    label.textContent = label.textContent === 'Tiếng Việt' ? 'English' : 'Tiếng Việt';
  };
}
