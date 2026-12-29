import './index.css';
import gsap from 'gsap';
import { SCREENS, SCREEN_LIST } from './screens/registry.js';
import {
  animateScreenEnter,
  animateBars,
  updateBottomNavPill,
  bindCenterAssistantPress,
  updateAtlasNav,
  bindAtlasMascot,
  playAskRipple,
  bindActiveWorkoutDropdown,
  bindGsapSheets,
  bindQrTicketAnimation,
  bindOnboardingMotion,
  bindAuthWaveMotion,
  bindPaywallMotion,
  morphDeviceFrame,
} from './animations/transitions.js';
import { playSedimentReveal } from './animations/sedimentReveal.js';
import { playAppOpenSplash } from './animations/splashReveal.js';

// Map relative Stitch paths -> SPA screen IDs
const DIR_TO_ID = Object.fromEntries(SCREEN_LIST.map((s) => [s.dir, s.id]));
const TAB_ORDER = ['home-d5', 'workout-tab', 'assistant-hub', 'progress-tab', 'profile-tab'];
const HASH_TAB_MAP = {
  '#home': 'home-d5',
  '#workout': 'workout-tab',
  '#assistant': 'assistant-hub',
  '#progress': 'progress-tab',
  '#profile': 'profile-tab',
  '#classes': 'class-schedule',
  '#pt': 'pt-booking',
};

const MEMBER_PROFILES = [
  { name: 'Minh', fullName: 'Nguyễn Quang Minh' },
  { name: 'Hà', fullName: 'Nguyễn Thu Hà' },
];
const activeMember = MEMBER_PROFILES[Math.floor(Math.random() * MEMBER_PROFILES.length)];

function applyMemberName(str) {
  if (!str) return str;
  return str
    .replace(/Hải · Minh · Linh/g, `${activeMember.name} · Quân · Linh`)
    .replace(/Nguyễn Minh Hải/g, activeMember.fullName)
    .replace(/(?<![A-Za-zÀ-ỹ])Hải(?![A-Za-zÀ-ỹ])/g, activeMember.name);
}

let currentScreenId = 'home-d5';
let currentSearch = '';
const historyStack = [];
let activeCleanups = [];
let isFirstRender = true;
let minimizedWorkout = null;
let workoutPillInterval = null;
let mascotController = { setState: () => {}, dispose: () => {} };

function resolveInitialNavVariant() {
  try {
    const searchParam = new URLSearchParams(window.location.search).get('nav');
    const hashQuery = window.location.hash.includes('?') ? window.location.hash.split('?')[1] : '';
    const hashParam = new URLSearchParams(hashQuery).get('nav');
    const param = searchParam || hashParam;
    if (param === 'pill' || param === 'atlas') {
      localStorage.setItem('phusa_nav_variant', param);
      return param;
    }
    const saved = localStorage.getItem('phusa_nav_variant');
    if (saved === 'pill' || saved === 'atlas') return saved;
  } catch {
    // ignore storage errors
  }
  return 'atlas';
}

let navVariant = resolveInitialNavVariant();

function syncNavVariantUI() {
  const navWrap = document.getElementById('persistent-bottom-nav');
  const atlasBtn = document.getElementById('nav-variant-atlas');
  const pillBtn = document.getElementById('nav-variant-pill');
  const isAtlas = navVariant === 'atlas';

  if (navWrap) {
    navWrap.classList.toggle('is-atlas', isAtlas);
    navWrap.classList.toggle('is-pill', !isAtlas);
  }
  if (atlasBtn && pillBtn) {
    atlasBtn.className = isAtlas
      ? 'min-h-[28px] rounded-full text-[11px] font-semibold bg-light-surface-dark text-light-on-surface-dark transition-colors'
      : 'min-h-[28px] rounded-full text-[11px] font-medium text-light-on-surface-muted hover:text-light-on-surface transition-colors';
    pillBtn.className = !isAtlas
      ? 'min-h-[28px] rounded-full text-[11px] font-semibold bg-light-surface-dark text-light-on-surface-dark transition-colors'
      : 'min-h-[28px] rounded-full text-[11px] font-medium text-light-on-surface-muted hover:text-light-on-surface transition-colors';
  }
}

function setNavVariant(next) {
  if (next !== 'atlas' && next !== 'pill') return;
  navVariant = next;
  try {
    localStorage.setItem('phusa_nav_variant', next);
  } catch {
    // ignore storage errors
  }
  syncNavVariantUI();
  const meta = SCREENS[currentScreenId];
  const navWrap = document.getElementById('persistent-bottom-nav');
  if (meta && meta.hasNav && navWrap) {
    requestAnimationFrame(() => {
      if (navVariant === 'atlas') {
        updateAtlasNav(navWrap.querySelector('#atlas-bottom-nav'), meta.navTab, true);
      } else {
        updateBottomNavPill(navWrap.querySelector('.phusa-bottom-nav'), meta.navTab, true);
      }
    });
  }
}

function formatElapsed(sec) {
  const safe = Math.max(0, Math.floor(sec || 0));
  const m = String(Math.floor(safe / 60)).padStart(2, '0');
  const s = String(safe % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function stopWorkoutPillTimer() {
  if (workoutPillInterval) {
    window.clearInterval(workoutPillInterval);
    workoutPillInterval = null;
  }
}

function syncWorkoutPillContent() {
  if (!minimizedWorkout) return;
  const titleEl = document.getElementById('global-pill-title');
  const subEl = document.getElementById('global-pill-sub');
  const timerEl = document.getElementById('global-pill-timer');
  if (titleEl) titleEl.textContent = minimizedWorkout.title;
  if (subEl) subEl.textContent = minimizedWorkout.sub;
  if (timerEl) timerEl.textContent = formatElapsed(minimizedWorkout.elapsedSec);
}

function startWorkoutPillTimer() {
  stopWorkoutPillTimer();
  if (!minimizedWorkout) return;
  workoutPillInterval = window.setInterval(() => {
    if (!minimizedWorkout) {
      stopWorkoutPillTimer();
      return;
    }
    minimizedWorkout.elapsedSec += 1;
    const timerEl = document.getElementById('global-pill-timer');
    if (timerEl) timerEl.textContent = formatElapsed(minimizedWorkout.elapsedSec);
    try {
      const existing = JSON.parse(localStorage.getItem('phusa_demo_active_session') || 'null') || {};
      localStorage.setItem(
        'phusa_demo_active_session',
        JSON.stringify({
          ...existing,
          elapsedSec: minimizedWorkout.elapsedSec,
          startedAt: existing.startedAt || Date.now(),
        })
      );
    } catch {
      // ignore storage errors
    }
  }, 1000);
}

function shouldShowWorkoutPill(screen) {
  return Boolean(
    minimizedWorkout &&
      screen &&
      screen.mode === 'member' &&
      screen.group !== 'Xác thực' &&
      screen.id !== 'active-workout'
  );
}

function resolveTarget(rawHref) {
  if (!rawHref) return null;
  const href = rawHref.trim();
  if (href === '#') return null;
  if (href === 'javascript:history.back()') {
    return { back: true };
  }
  if (HASH_TAB_MAP[href]) {
    return { id: HASH_TAB_MAP[href], search: '' };
  }
  if (href.startsWith('#') && SCREENS[href.slice(1)]) {
    return { id: href.slice(1), search: '' };
  }
  // Match ../dir/File.html?query
  const m = href.match(/\.\.\/([^/?#]+)\/[^?#]*(\?[^#]*)?/);
  if (m && DIR_TO_ID[m[1]]) {
    return { id: DIR_TO_ID[m[1]], search: m[2] || '' };
  }
  // Direct screen id
  const [base, q] = href.split('?');
  if (SCREENS[base]) {
    return { id: base, search: q ? `?${q}` : '' };
  }
  return null;
}

function runCleanups() {
  while (activeCleanups.length > 0) {
    const fn = activeCleanups.pop();
    try {
      fn();
    } catch {
      // ignore cleanup error
    }
  }
}

function buildAppShell() {
  const root = document.getElementById('app');

  // Group screens for the desktop Screen Index
  const groups = [];
  const groupMap = new Map();
  for (const s of SCREEN_LIST) {
    if (!groupMap.has(s.group)) {
      const g = { name: s.group, mode: s.mode, items: [] };
      groupMap.set(s.group, g);
      groups.push(g);
    }
    groupMap.get(s.group).items.push(s);
  }

  const indexGroupsHtml = groups
    .map(
      (g) => `
      <div class="flex flex-col gap-1">
        <div class="px-2.5 pt-2 pb-1 flex items-center justify-between">
          <span class="text-[11px] font-semibold uppercase tracking-[0.06em] text-light-on-surface-muted">${g.name}</span>
          <span class="text-[10px] font-medium text-light-on-surface-muted/75 tabular-nums">${g.items.length}</span>
        </div>
        ${g.items
          .map(
            (s) => `
          <button
            type="button"
            data-index-screen="${s.id}"
            class="index-item w-full text-left px-3 py-2 rounded-md text-[13px] font-medium text-light-on-surface hover:bg-light-surface-container/60 flex items-center justify-between gap-2 transition-colors"
          >
            <span class="truncate">${s.label}</span>
            ${s.mode === 'admin' ? '<span class="text-[10px] px-1.5 py-0.5 rounded bg-light-surface-container text-rich-soil font-semibold shrink-0">Web</span>' : ''}
          </button>`
          )
          .join('')}
      </div>`
    )
    .join('');

  root.innerHTML = `
    <div class="phusa-stage">
      <!-- Desktop Screen Index Panel -->
      <aside id="phusa-index" class="phusa-index" aria-label="Danh mục màn hình trình diễn">
        <div class="shrink-0 p-4 border-b border-light-outline flex flex-col gap-3">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 rounded-lg bg-light-surface-dark text-light-on-surface-dark flex items-center justify-center font-display text-[13px]">PS</div>
              <div class="flex flex-col">
                <span class="font-display text-[16px] leading-tight text-light-on-surface">Phù Sa</span>
                <span class="text-[11px] text-light-on-surface-muted tabular-nums">${SCREEN_LIST.length} màn hình tương tác</span>
              </div>
            </div>
            <button
              type="button"
              id="collapse-index-btn"
              title="Thu gọn danh mục"
              aria-label="Thu gọn danh mục"
              class="w-8 h-8 rounded-full hover:bg-light-surface-container/70 text-light-on-surface-muted inline-flex items-center justify-center"
            >
              <span class="material-symbols-outlined text-[18px]">dock_to_left</span>
            </button>
          </div>

          <!-- 2-Mode Switcher: Member App / Admin Web -->
          <div class="grid grid-cols-2 gap-1 p-1 rounded-full bg-light-surface-container/60 border border-light-outline">
            <button type="button" id="mode-btn-member" class="min-h-[34px] rounded-full text-[12px] font-semibold bg-light-surface-dark text-light-on-surface-dark transition-colors">Ứng dụng</button>
            <button type="button" id="mode-btn-admin" class="min-h-[34px] rounded-full text-[12px] font-medium text-light-on-surface-muted hover:text-light-on-surface transition-colors">Quản trị Web</button>
          </div>

          <!-- A/B Nav Variant Switcher -->
          <div class="grid grid-cols-2 gap-1 p-0.5 rounded-full bg-light-surface-container/40 border border-light-outline/80" aria-label="Biến thể thanh điều hướng">
            <button type="button" id="nav-variant-atlas" class="min-h-[28px] rounded-full text-[11px] font-semibold bg-light-surface-dark text-light-on-surface-dark transition-colors">Nav A · Nổi</button>
            <button type="button" id="nav-variant-pill" class="min-h-[28px] rounded-full text-[11px] font-medium text-light-on-surface-muted hover:text-light-on-surface transition-colors">Nav B · Viên nang</button>
          </div>
        </div>

        <div class="phusa-index-scroll p-3 flex flex-col gap-3">
          ${indexGroupsHtml}
        </div>

        <div class="shrink-0 p-3 border-t border-light-outline bg-light-surface-container/25 flex flex-col gap-1.5">
          <span class="text-[11px] font-semibold text-light-on-surface-muted px-1">Luồng trình diễn nhanh</span>
          <div class="grid grid-cols-2 gap-1.5">
            <button type="button" id="replay-splash-btn" class="col-span-2 px-2.5 py-1.5 rounded-md bg-deep-earth text-warm-ivory text-[12px] font-semibold hover:bg-rich-soil truncate">Mở app + Onboarding</button>
            <button type="button" data-quick-nav="qr-pass" class="px-2.5 py-1.5 rounded-md bg-light-surface border border-light-outline text-[12px] font-medium text-light-on-surface hover:bg-light-surface-container/60 truncate">Check-in QR</button>
            <button type="button" data-quick-nav="renewal" class="px-2.5 py-1.5 rounded-md bg-light-surface border border-light-outline text-[12px] font-medium text-light-on-surface hover:bg-light-surface-container/60 truncate">Gia hạn VietQR</button>
            <button type="button" data-quick-nav="active-workout" class="px-2.5 py-1.5 rounded-md bg-light-surface border border-light-outline text-[12px] font-medium text-light-on-surface hover:bg-light-surface-container/60 truncate">Đang tập</button>
            <button type="button" data-quick-nav="assistant-hub" class="px-2.5 py-1.5 rounded-md bg-light-surface border border-light-outline text-[12px] font-medium text-light-on-surface hover:bg-light-surface-container/60 truncate">Trợ lý AI</button>
          </div>
        </div>
      </aside>

      <!-- Main Presentation Canvas -->
      <div class="phusa-canvas">
        <button
          type="button"
          id="reopen-index-btn"
          hidden
          title="Mở danh mục màn hình"
          class="index-reopen-btn absolute top-4 left-4 z-30 h-10 px-3.5 rounded-full bg-light-surface border border-light-outline shadow-sm text-[13px] font-semibold text-light-on-surface inline-flex items-center gap-2 hover:bg-light-surface-container/60"
        >
          <span class="material-symbols-outlined text-[18px]">menu</span>
          <span>Danh mục (${SCREEN_LIST.length})</span>
        </button>

        <!-- Device Frame: Morphs between iPhone Mockup (Member) and Browser Window (Admin) -->
        <div id="device-frame" class="device-frame">
          <!-- Hardware Side Buttons -->
          <span class="hw-btn hw-btn-silent" aria-hidden="true"></span>
          <span class="hw-btn hw-btn-vol-up" aria-hidden="true"></span>
          <span class="hw-btn hw-btn-vol-down" aria-hidden="true"></span>
          <span class="hw-btn hw-btn-power" aria-hidden="true"></span>

          <!-- Dynamic Island -->
          <div class="dynamic-island" aria-hidden="true"></div>

          <!-- iPhone Status Bar -->
          <div class="iphone-status-bar" aria-hidden="true">
            <span>18:02</span>
            <div class="flex items-center gap-1.5">
              <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13" y="0" width="3" height="11" rx="1"/></svg>
              <svg width="22" height="11" viewBox="0 0 22 11" fill="none"><rect x="0.75" y="0.75" width="18.5" height="9.5" rx="2.5" stroke="currentColor" stroke-width="1.3"/><rect x="2.5" y="2.5" width="14" height="6" rx="1.2" fill="currentColor"/><path d="M20.5 3.8v3.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
            </div>
          </div>

          <!-- Desktop Browser Chrome (visible in Admin mode on desktop) -->
          <div class="browser-chrome">
            <div class="flex items-center gap-2 shrink-0">
              <span class="w-3 h-3 rounded-full bg-[#D8CFC4]"></span>
              <span class="w-3 h-3 rounded-full bg-[#D49A73]/70"></span>
              <span class="w-3 h-3 rounded-full bg-[#A8B99A]/85"></span>
            </div>
            <div class="flex-1 max-w-md h-7 px-3 rounded-full bg-light-surface border border-light-outline flex items-center justify-center gap-1.5 text-[12px] text-light-on-surface-muted tabular-nums">
              <span class="material-symbols-outlined text-[14px] text-dark-olive">lock</span>
              <span id="browser-url-label" class="truncate">admin.phusa.vn/tong-quan</span>
            </div>
            <button
              type="button"
              id="back-to-member-btn"
              class="h-7 px-3 rounded-full bg-light-surface-dark text-light-on-surface-dark text-[11px] font-semibold inline-flex items-center gap-1 hover:bg-light-surface-soil shrink-0"
            >
              <span class="material-symbols-outlined text-[14px]">smartphone</span>
              <span>Ứng dụng</span>
            </button>
          </div>

          <!-- Inner Interactive Screen -->
          <div id="device-screen" class="device-screen">
            <div id="screen-viewport" class="screen-viewport"></div>

            <!-- Persistent Floating Mini-Workout Pill (shown when Active Workout is minimized) -->
            <div id="global-workout-pill" class="global-workout-pill-wrap" hidden>
              <button
                type="button"
                id="global-workout-pill-btn"
                aria-label="Mở lại buổi tập đang diễn ra"
                class="w-full rounded-full bg-light-surface-dark text-light-on-surface-dark px-4 py-2.5 shadow-lg flex items-center justify-between gap-3 text-left hover:bg-light-surface-soil cursor-pointer"
              >
                <div class="flex items-center gap-3 min-w-0">
                  <span class="w-2.5 h-2.5 rounded-full bg-sage-green shrink-0 animate-pulse"></span>
                  <div class="flex flex-col min-w-0">
                    <span id="global-pill-title" class="font-section text-[14px] font-bold text-light-on-surface-dark truncate">Ngực &amp; tay sau</span>
                    <span id="global-pill-sub" class="text-[12px] font-medium text-soft-sand truncate">Đẩy tạ đòn ghế phẳng · Bài 1/6</span>
                  </div>
                </div>
                <div class="flex items-center gap-2.5 shrink-0">
                  <span id="global-pill-timer" class="font-display text-[15px] font-bold text-natural-clay tabular-nums">00:00</span>
                  <span class="w-8 h-8 rounded-full bg-light-surface-soil text-light-on-surface-dark inline-flex items-center justify-center">
                    <span class="material-symbols-outlined text-[19px]" aria-hidden="true">expand_less</span>
                  </span>
                </div>
              </button>
            </div>

            <!-- Persistent Bottom Navigation (Variant A: Atlas Floating Pebbles | Variant B: Capsule Pill Fallback) -->
            <div id="persistent-bottom-nav" class="phusa-bottom-nav-wrap" hidden>
              <!-- Variant A: Atlas-style Isolated Floating Pebbles + Far-Right Ask! Dumbbell Mascot -->
              <div id="atlas-bottom-nav" class="atlas-bottom-nav" role="navigation" aria-label="Điều hướng chính">
                <div class="atlas-tab-group" role="tablist" aria-label="Chuyển màn hình">
                  <button type="button" data-atlas-tab="home-d5" class="atlas-tab-btn" aria-label="Trang chủ" title="Trang chủ">
                    <span class="atlas-tab-inner">
                      <span class="material-symbols-outlined" aria-hidden="true">home</span>
                      <span class="atlas-tab-label">Trang chủ</span>
                    </span>
                  </button>
                  <button type="button" data-atlas-tab="workout-tab" class="atlas-tab-btn" aria-label="Tập luyện" title="Tập luyện">
                    <span class="atlas-tab-inner">
                      <span class="material-symbols-outlined" aria-hidden="true">fitness_center</span>
                      <span class="atlas-tab-label">Tập luyện</span>
                    </span>
                  </button>
                  <button type="button" data-atlas-tab="progress-tab" class="atlas-tab-btn" aria-label="Tiến độ" title="Tiến độ">
                    <span class="atlas-tab-inner">
                      <span class="atlas-svg-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" class="w-[20px] h-[20px]" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                          <rect class="bar-fill" x="3.5" y="13.5" width="4" height="7" rx="1.6"/>
                          <rect class="bar-fill" x="10" y="9" width="4" height="11.5" rx="1.6"/>
                          <rect class="bar-fill" x="16.5" y="4" width="4" height="16.5" rx="1.6"/>
                        </svg>
                      </span>
                      <span class="atlas-tab-label">Tiến độ</span>
                    </span>
                  </button>
                  <button type="button" data-atlas-tab="profile-tab" class="atlas-tab-btn" aria-label="Cá nhân" title="Cá nhân">
                    <span class="atlas-tab-inner">
                      <span class="material-symbols-outlined" aria-hidden="true">person</span>
                      <span class="atlas-tab-label">Cá nhân</span>
                    </span>
                  </button>
                </div>

                <button type="button" id="atlas-ask-btn" class="atlas-ask-btn" aria-label="Hỏi trợ lý Phù Sa (Ask!)" title="Ask!">
                  <svg viewBox="0 0 44 44" class="w-[42px] h-[42px]" aria-hidden="true">
                    <g class="mascot-body">
                      <rect x="4" y="13" width="6.5" height="18" rx="3" fill="#D49A73"/>
                      <rect x="10.5" y="15.5" width="4.5" height="13" rx="2" fill="#986446"/>
                      <rect x="33.5" y="13" width="6.5" height="18" rx="3" fill="#D49A73"/>
                      <rect x="29" y="15.5" width="4.5" height="13" rx="2" fill="#986446"/>
                      <rect x="14.5" y="15.8" width="15" height="12.4" rx="4.5" fill="#E9D8C5"/>
                      <g class="mascot-eyes">
                        <circle cx="19.3" cy="20.4" r="1.45" fill="#35251D"/>
                        <circle cx="24.7" cy="20.4" r="1.45" fill="#35251D"/>
                      </g>
                      <path class="mascot-mouth" d="M19.5 24.4 Q22 26.2 24.5 24.4" fill="none" stroke="#35251D" stroke-width="1.5" stroke-linecap="round"/>
                    </g>
                  </svg>
                </button>
              </div>

              <!-- Variant B (Fallback): Classic Deep Earth Capsule Pill Nav -->
              <nav aria-label="Điều hướng chính" class="phusa-bottom-nav">
                <div class="nav-sliding-pill" aria-hidden="true"></div>
                <button type="button" data-tab="home-d5" class="nav-tab-btn" aria-label="Trang chủ" title="Trang chủ">
                  <span class="material-symbols-outlined text-[22px]" aria-hidden="true">home</span>
                </button>
                <button type="button" data-tab="workout-tab" class="nav-tab-btn" aria-label="Tập luyện" title="Tập luyện">
                  <span class="material-symbols-outlined text-[22px]" aria-hidden="true">fitness_center</span>
                </button>
                <div class="nav-center-wrap">
                  <button type="button" data-tab="assistant-hub" class="nav-center-btn" aria-label="Trợ lý" title="Trợ lý">
                    <span class="nav-center-circle">
                      <span class="nav-center-label font-display">Ask!</span>
                    </span>
                  </button>
                </div>
                <button type="button" data-tab="progress-tab" class="nav-tab-btn" aria-label="Tiến độ" title="Tiến độ">
                  <span class="nav-svg-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" class="w-[22px] h-[22px]" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                      <rect class="bar-fill" x="3.5" y="13.5" width="4" height="7" rx="1.6"/>
                      <rect class="bar-fill" x="10" y="9" width="4" height="11.5" rx="1.6"/>
                      <rect class="bar-fill" x="16.5" y="4" width="4" height="16.5" rx="1.6"/>
                    </svg>
                  </span>
                </button>
                <button type="button" data-tab="profile-tab" class="nav-tab-btn" aria-label="Cá nhân" title="Cá nhân">
                  <span class="material-symbols-outlined text-[22px]" aria-hidden="true">person</span>
                </button>
              </nav>
            </div>

            <!-- Mobile-only Admin Route Gate (< 768px) -->
            <div id="mobile-admin-gate" class="mobile-admin-gate" hidden>
              <div class="w-full max-w-[320px] rounded-2xl border border-light-outline bg-light-surface p-6 shadow-sm flex flex-col items-center text-center gap-4">
                <div class="w-12 h-12 rounded-2xl bg-light-surface-dark text-natural-clay inline-flex items-center justify-center">
                  <span class="material-symbols-outlined text-[24px]" aria-hidden="true">laptop_mac</span>
                </div>
                <div class="flex flex-col gap-1.5">
                  <h2 class="font-display text-[19px] leading-snug text-light-on-surface">Giao diện quản trị chỉ xem được trên máy tính</h2>
                  <p class="text-[13px] leading-relaxed text-light-on-surface-muted">Mở Phù Sa trên màn hình máy tính để xem khu vực quản trị phòng tập.</p>
                </div>
                <button
                  type="button"
                  id="mobile-admin-gate-back"
                  class="w-full min-h-[44px] px-5 rounded-full bg-light-surface-dark text-light-on-surface-dark text-[13px] font-semibold hover:bg-light-surface-soil"
                >
                  Về ứng dụng thành viên
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Mobile-only Calm Notice Toast (< 768px) -->
      <div id="mobile-admin-notice" class="mobile-admin-notice" role="status" aria-live="polite" hidden>
        <span class="material-symbols-outlined text-[18px] text-natural-clay" aria-hidden="true">laptop_mac</span>
        <span class="text-[12.5px] font-medium leading-snug">Giao diện quản trị chỉ xem được trên máy tính</span>
        <button
          type="button"
          id="mobile-admin-notice-close"
          aria-label="Đóng thông báo"
          class="w-6 h-6 rounded-full inline-flex items-center justify-center text-soft-sand/85 hover:bg-white/10 shrink-0"
        >
          <span class="material-symbols-outlined text-[16px]" aria-hidden="true">close</span>
        </button>
      </div>
    </div>
  `;

  // Single delegated click handler (capture phase) for ALL links inside #screen-viewport.
  // Capture phase ensures links with inline onclick="event.stopPropagation()" (e.g. Home D5 "Hiện mã QR")
  // and dynamically updated hrefs (Notifications, AssistantHub, AdminMembers) always route cleanly.
  const viewport = document.getElementById('screen-viewport');
  viewport.addEventListener(
    'click',
    (e) => {
      const a = e.target.closest('a[href]');
      if (!a || !viewport.contains(a)) return;
      const rawHref = a.getAttribute('href');
      const target = resolveTarget(rawHref);
      if (!target) return;
      e.preventDefault();
      e.stopPropagation();
      if (target.back) {
        goBack();
      } else {
        navigate(target.id, target.search);
      }
    },
    true
  );

  // Wire Screen Index buttons
  root.querySelectorAll('[data-index-screen]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigate(btn.dataset.indexScreen, '', { navType: 'index' });
    });
  });

  // Wire quick demo shortcuts
  root.querySelectorAll('[data-quick-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigate(btn.dataset.quickNav, '', { navType: 'index' });
    });
  });

  // Wire replay app-open splash + onboarding shortcut
  const replaySplashBtn = document.getElementById('replay-splash-btn');
  if (replaySplashBtn) {
    replaySplashBtn.addEventListener('click', () => {
      const deviceScreen = document.getElementById('device-screen');
      navigate('onboarding', '', { navType: 'index' });
      playAppOpenSplash(deviceScreen, { targetId: 'onboarding' });
    });
  }

  // Wire 2-mode switcher
  document.getElementById('mode-btn-member').addEventListener('click', () => {
    if (SCREENS[currentScreenId]?.mode !== 'member') {
      navigate('home-d5', '', { navType: 'index' });
    }
  });
  document.getElementById('mode-btn-admin').addEventListener('click', () => {
    if (SCREENS[currentScreenId]?.mode !== 'admin') {
      navigate('admin-dashboard', '', { navType: 'index' });
    }
  });
  document.getElementById('back-to-member-btn').addEventListener('click', () => {
    navigate('home-d5', '', { navType: 'index' });
  });

  // Wire collapse/reopen sidebar
  const indexEl = document.getElementById('phusa-index');
  const reopenBtn = document.getElementById('reopen-index-btn');
  document.getElementById('collapse-index-btn').addEventListener('click', () => {
    indexEl.classList.add('is-collapsed');
    reopenBtn.hidden = false;
  });
  reopenBtn.addEventListener('click', () => {
    indexEl.classList.remove('is-collapsed');
    reopenBtn.hidden = true;
  });

  // Wire A/B nav variant switchers
  document.getElementById('nav-variant-atlas')?.addEventListener('click', () => setNavVariant('atlas'));
  document.getElementById('nav-variant-pill')?.addEventListener('click', () => setNavVariant('pill'));

  // Wire Persistent Bottom Nav (both Variant A Atlas & Variant B Pill)
  const navWrap = document.getElementById('persistent-bottom-nav');
  syncNavVariantUI();

  navWrap.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;
      if (targetTab && targetTab !== currentScreenId) {
        navigate(targetTab, '', {
          navType: targetTab === 'assistant-hub' ? 'forward' : 'tab',
        });
      }
    });
  });
  bindCenterAssistantPress(navWrap.querySelector('.nav-center-btn'));

  navWrap.querySelectorAll('[data-atlas-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.atlasTab;
      if (targetTab && targetTab !== currentScreenId) {
        navigate(targetTab, '', { navType: 'tab' });
      }
    });
  });

  const atlasAskBtn = document.getElementById('atlas-ask-btn');
  mascotController = bindAtlasMascot(atlasAskBtn);
  if (atlasAskBtn) {
    atlasAskBtn.addEventListener('click', () => {
      const deviceScreen = document.getElementById('device-screen');
      mascotController.setState('thinking');
      playAskRipple(deviceScreen, atlasAskBtn, () => {
        navigate('assistant-hub', '', { navType: 'forward' });
      });
    });
  }

  // Wire persistent mini-workout pill -> smoothly expand back into Active Workout
  const pillWrap = document.getElementById('global-workout-pill');
  const pillBtn = document.getElementById('global-workout-pill-btn');
  if (pillWrap && pillBtn) {
    pillBtn.addEventListener('click', () => {
      stopWorkoutPillTimer();
      gsap.killTweensOf(pillWrap);
      const goExpand = () => {
        pillWrap.hidden = true;
        gsap.set(pillWrap, { clearProps: 'transform,opacity' });
        navigate('active-workout', '', { navType: 'expand-workout' });
      };
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        goExpand();
      } else {
        gsap.to(pillWrap, {
          y: -14,
          scale: 1.02,
          opacity: 0,
          duration: 0.16,
          ease: 'power2.in',
          onComplete: goExpand,
        });
      }
    });
  }

  // Wire mobile-only admin notice & gate actions
  const gateBackBtn = document.getElementById('mobile-admin-gate-back');
  if (gateBackBtn) {
    gateBackBtn.addEventListener('click', () => {
      navigate('home-d5', '', { navType: 'index' });
    });
  }
  const noticeEl = document.getElementById('mobile-admin-notice');
  const noticeCloseBtn = document.getElementById('mobile-admin-notice-close');
  if (noticeCloseBtn) {
    noticeCloseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dismissMobileAdminNotice();
    });
  }
  if (noticeEl) {
    noticeEl.addEventListener('click', () => dismissMobileAdminNotice());
  }

  // Recalculate bottom nav layout on resize
  window.addEventListener('resize', () => {
    const meta = SCREENS[currentScreenId];
    if (meta && meta.hasNav) {
      if (navVariant === 'atlas') {
        updateAtlasNav(navWrap.querySelector('#atlas-bottom-nav'), meta.navTab, true);
      } else {
        updateBottomNavPill(navWrap.querySelector('.phusa-bottom-nav'), meta.navTab, true);
      }
    }
  });
}

let mobileNoticeShowTimer = null;
let mobileNoticeHideTimer = null;
const mobileMql = window.matchMedia('(max-width: 767px)');

function dismissMobileAdminNotice() {
  if (mobileNoticeShowTimer) {
    window.clearTimeout(mobileNoticeShowTimer);
    mobileNoticeShowTimer = null;
  }
  if (mobileNoticeHideTimer) {
    window.clearTimeout(mobileNoticeHideTimer);
    mobileNoticeHideTimer = null;
  }
  const noticeEl = document.getElementById('mobile-admin-notice');
  if (!noticeEl || noticeEl.hidden) return;
  gsap.killTweensOf(noticeEl);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    noticeEl.hidden = true;
    return;
  }
  gsap.to(noticeEl, {
    y: -10,
    opacity: 0,
    duration: 0.24,
    ease: 'power2.in',
    onComplete: () => {
      noticeEl.hidden = true;
      gsap.set(noticeEl, { clearProps: 'transform,opacity' });
    },
  });
}

function syncMobileAdminGate(screen) {
  const gate = document.getElementById('mobile-admin-gate');
  if (!gate || !screen) return;
  gate.hidden = !(screen.mode === 'admin' && mobileMql.matches);
}

function maybeShowMobileAdminNotice() {
  if (!mobileMql.matches) {
    dismissMobileAdminNotice();
    return;
  }
  if (SCREENS[currentScreenId]?.mode === 'admin') {
    dismissMobileAdminNotice();
    return;
  }
  try {
    if (sessionStorage.getItem('phusa_mobile_admin_notice_seen') === '1') return;
    sessionStorage.setItem('phusa_mobile_admin_notice_seen', '1');
  } catch {
    // ignore storage errors
  }

  const noticeEl = document.getElementById('mobile-admin-notice');
  if (!noticeEl) return;

  if (mobileNoticeShowTimer) window.clearTimeout(mobileNoticeShowTimer);
  mobileNoticeShowTimer = window.setTimeout(() => {
    mobileNoticeShowTimer = null;
    if (!mobileMql.matches || SCREENS[currentScreenId]?.mode === 'admin') return;
    noticeEl.hidden = false;
    gsap.killTweensOf(noticeEl);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(noticeEl, { opacity: 1, y: 0 });
    } else {
      gsap.fromTo(
        noticeEl,
        { y: -14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.32, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
    }
    mobileNoticeHideTimer = window.setTimeout(() => {
      mobileNoticeHideTimer = null;
      dismissMobileAdminNotice();
    }, 4800);
  }, 550);
}

function syncChromeUI(screen) {
  const isAdmin = screen.mode === 'admin';
  const frameEl = document.getElementById('device-frame');
  const urlLabel = document.getElementById('browser-url-label');
  const navWrap = document.getElementById('persistent-bottom-nav');
  const memberBtn = document.getElementById('mode-btn-member');
  const adminBtn = document.getElementById('mode-btn-admin');

  morphDeviceFrame(frameEl, isAdmin);
  const isPaywall = screen.id === 'renewal' || screen.id === 'pt-packages';
  frameEl.classList.toggle('is-dark-screen', screen.id === 'qr-pass' || isPaywall);
  frameEl.classList.toggle('is-paywall-screen', isPaywall);
  syncMobileAdminGate(screen);

  if (urlLabel) {
    urlLabel.textContent = screen.url;
  }

  // Update 2-mode switcher pills
  if (memberBtn && adminBtn) {
    memberBtn.className = !isAdmin
      ? 'min-h-[34px] rounded-full text-[12px] font-semibold bg-light-surface-dark text-light-on-surface-dark transition-colors'
      : 'min-h-[34px] rounded-full text-[12px] font-medium text-light-on-surface-muted hover:text-light-on-surface transition-colors';
    adminBtn.className = isAdmin
      ? 'min-h-[34px] rounded-full text-[12px] font-semibold bg-light-surface-dark text-light-on-surface-dark transition-colors'
      : 'min-h-[34px] rounded-full text-[12px] font-medium text-light-on-surface-muted hover:text-light-on-surface transition-colors';
  }

  // Highlight active item in Screen Index
  document.querySelectorAll('[data-index-screen]').forEach((btn) => {
    const on = btn.dataset.indexScreen === screen.id;
    btn.classList.toggle('bg-light-surface-dark', on);
    btn.classList.toggle('text-light-on-surface-dark', on);
    btn.classList.toggle('font-semibold', on);
    btn.classList.toggle('hover:bg-light-surface-container/60', !on);
    btn.classList.toggle('text-light-on-surface', !on);
  });

  // Show/hide persistent floating bottom nav
  const wasHidden = navWrap.hidden;
  navWrap.hidden = !screen.hasNav;
  syncNavVariantUI();
  gsap.set(navWrap, { clearProps: 'transform,opacity' });
  if (screen.hasNav) {
    requestAnimationFrame(() => {
      if (navVariant === 'atlas') {
        updateAtlasNav(navWrap.querySelector('#atlas-bottom-nav'), screen.navTab, wasHidden);
      } else {
        updateBottomNavPill(navWrap.querySelector('.phusa-bottom-nav'), screen.navTab, wasHidden);
      }
    });
  }

  // Show/hide persistent mini-workout pill over live screens when minimized
  const deviceScreen = document.getElementById('device-screen');
  const pillWrap = document.getElementById('global-workout-pill');
  if (pillWrap && deviceScreen) {
    const showPill = shouldShowWorkoutPill(screen);
    pillWrap.classList.toggle('has-bottom-nav', Boolean(screen.hasNav));
    pillWrap.classList.toggle('has-assistant-composer', screen.id === 'assistant-hub');
    deviceScreen.classList.toggle('has-minimized-workout', showPill);

    if (showPill) {
      syncWorkoutPillContent();
      pillWrap.hidden = false;
      startWorkoutPillTimer();
    } else {
      pillWrap.hidden = true;
      gsap.set(pillWrap, { clearProps: 'transform,opacity' });
      if (screen.id === 'active-workout') {
        stopWorkoutPillTimer();
      }
    }
  }
}

function wrapScrollableHeaderAndMain(screen, viewport) {
  if (!screen || screen.mode !== 'member' || screen.id === 'qr-pass') return;
  const main = viewport.querySelector('main.app-main');
  const parent = main?.parentElement;
  if (!main || !parent) return;
  const header = parent.querySelector(':scope > header');
  if (!header) return;

  const scrollArea = document.createElement('div');
  scrollArea.className = 'app-scroll-area';
  parent.insertBefore(scrollArea, header);

  let node = header;
  while (node) {
    const next = node.nextSibling;
    scrollArea.appendChild(node);
    if (node === main) break;
    node = next;
  }
}

function wireInlineOnclickNavs(viewport) {
  viewport.querySelectorAll('[onclick]').forEach((el) => {
    const attr = el.getAttribute('onclick') || '';
    const m = attr.match(/window\.location\.href\s*=\s*['"]([^'"]+)['"]/);
    if (m) {
      const target = resolveTarget(m[1]);
      if (target) {
        el.removeAttribute('onclick');
        el.addEventListener('click', (e) => {
          if (e.target.closest('a, button')) return;
          if (target.back) goBack();
          else navigate(target.id, target.search);
        });
      }
    }
  });
}

function wireScreenPolishHooks(screen, viewport) {
  const navWrap = document.getElementById('persistent-bottom-nav');
  const pillWrap = document.getElementById('global-workout-pill');

  // While a workout is minimized, ensure "Bắt đầu" links resume cleanly instead of resetting with ?fresh=1
  if (minimizedWorkout && (screen.id === 'home-d5' || screen.id === 'workout-tab')) {
    const startBtn = viewport.querySelector('#d5-start-btn, #wt-start-btn');
    if (startBtn) {
      startBtn.setAttribute('href', '../active-workout/ActiveWorkout.html');
    }
  }

  // QR Pass: bold event-ticket rise (-2deg -> 0), staggered QR modules & smooth countdown ring
  if (screen.id === 'qr-pass') {
    const dispose = bindQrTicketAnimation(viewport);
    activeCleanups.push(dispose);
  }

  // Onboarding: smooth clay progress bar scaleX + strata hero settle + sediment grains
  if (screen.id === 'onboarding') {
    const dispose = bindOnboardingMotion(viewport);
    activeCleanups.push(dispose);
  }

  // Auth Choice: low sediment wave rises softly when login form sheet opens
  if (screen.id === 'auth') {
    const dispose = bindAuthWaveMotion(viewport);
    activeCleanups.push(dispose);
  }

  // Deep Earth paywalls: sediment line draw-on, benefit slide crossfade, plan spring & checkmark stroke
  if (screen.id === 'renewal' || screen.id === 'pt-packages') {
    const dispose = bindPaywallMotion(viewport);
    activeCleanups.push(dispose);
  }

  // Active Workout: dedicated GSAP minimize -> persistent floating pill & rest banner entrance
  if (screen.id === 'active-workout') {
    const dispose = bindActiveWorkoutDropdown(viewport, (snapshot) => {
      minimizedWorkout = snapshot;
      // Pick the previous member screen, defaulting to workout-tab
      let dest = 'workout-tab';
      for (let i = historyStack.length - 1; i >= 0; i--) {
        const candidate = SCREENS[historyStack[i].id];
        if (candidate && candidate.mode === 'member' && candidate.group !== 'Xác thực' && candidate.id !== 'active-workout') {
          dest = candidate.id;
          break;
        }
      }
      navigate(dest, '', { pushHistory: false, navType: 'back' });
      if (pillWrap && !pillWrap.hidden && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.fromTo(
          pillWrap,
          { y: 18, scale: 0.96, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.28, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
    });
    activeCleanups.push(dispose);

    // Clear minimized workout state once session is saved/completed
    const saveBtn = viewport.querySelector('#save-session-btn');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        minimizedWorkout = null;
        stopWorkoutPillTimer();
      });
    }
  }

  // Sync Atlas dumbbell mascot mood based on screen context
  if (screen.id === 'home-d5') {
    mascotController.setState('crowded');
  } else if (screen.id === 'progress-tab') {
    mascotController.setState('success');
  } else {
    mascotController.setState('idle');
  }

  // Home D5: interactive occupancy hour bars synced to Stitch copy
  if (screen.id === 'home-d5') {
    const barsWrap = viewport.querySelector('#occ-bars');
    const detailEl = viewport.querySelector('#occ-detail');
    if (barsWrap) {
      const btns = [...barsWrap.querySelectorAll('[data-occ-hour]')];
      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const hour = btn.dataset.occHour;
          const count = btn.dataset.occCount;
          const note = btn.dataset.occNote;
          btns.forEach((b) => {
            const on = b === btn;
            const bar = b.querySelector('[data-bar-grow]');
            const lbl = b.querySelector('span');
            b.setAttribute('aria-pressed', String(on));
            if (bar) {
              bar.classList.remove('bg-light-primary', 'bg-sage-green', 'bg-light-surface-container');
              if (on) {
                bar.classList.add(b.dataset.occHour === '20:30' ? 'bg-dark-olive' : 'bg-light-primary');
              } else {
                bar.classList.add(b.dataset.occHour === '20:30' ? 'bg-sage-green' : 'bg-light-surface-container');
              }
            }
            if (lbl) {
              lbl.classList.remove('text-light-primary', 'text-dark-olive', 'text-light-on-surface-muted', 'font-semibold', 'font-medium');
              if (on) {
                lbl.classList.add(b.dataset.occHour === '20:30' ? 'text-dark-olive' : 'text-light-primary', 'font-semibold');
              } else {
                lbl.classList.add(b.dataset.occHour === '20:30' ? 'text-dark-olive' : 'text-light-on-surface-muted', 'font-medium');
              }
            }
          });
          if (detailEl) {
            detailEl.textContent = `${hour} · ${count} lượt · ${note}`;
            gsap.fromTo(detailEl, { opacity: 0.4, y: 3 }, { opacity: 1, y: 0, duration: 0.18, ease: 'power2.out' });
          }
          mascotController.setState(hour === '18:00' ? 'crowded' : 'idle');
        });
      });
    }
  }

  // Progress Tab: re-animate strength trend bars and headline value on switch
  if (screen.id === 'progress-tab') {
    const trendBars = viewport.querySelector('#trend-bars');
    const trendCurrent = viewport.querySelector('#trend-current');
    if (trendBars) {
      const obs = new MutationObserver(() => {
        animateBars(trendBars);
        if (trendCurrent) {
          gsap.fromTo(
            trendCurrent,
            { opacity: 0.5, y: 4 },
            { opacity: 1, y: 0, duration: 0.22, ease: 'power3.out', clearProps: 'transform,opacity' }
          );
        }
      });
      obs.observe(trendBars, { childList: true });
      activeCleanups.push(() => obs.disconnect());
    }
  }

  // PT Booking: keep trailing chevron/expand_more synced and smoothly lift slot panel on trainer switch
  if (screen.id === 'pt-booking') {
    const ptCards = [...viewport.querySelectorAll('.pt-card')];
    const slotPanel = viewport.querySelector('section[aria-label="Chọn khung giờ PT"]');
    ptCards.forEach((card) => {
      card.addEventListener('click', () => {
        ptCards.forEach((c) => {
          const on = c === card;
          const icon = c.querySelector('.material-symbols-outlined');
          if (icon) {
            icon.textContent = on ? 'expand_more' : 'chevron_right';
            icon.classList.toggle('text-light-primary', on);
            icon.classList.toggle('text-light-on-surface-muted', !on);
          }
        });
        if (slotPanel) {
          gsap.fromTo(
            slotPanel,
            { opacity: 0.65, y: 6 },
            { opacity: 1, y: 0, duration: 0.24, ease: 'power3.out', clearProps: 'transform,opacity' }
          );
        }
      });
    });
  }

  // Upgrade ALL bottom sheets across all screens to GSAP fade + slide and bottom-nav / pill coordination
  const disposeSheets = bindGsapSheets(
    viewport,
    navWrap,
    screen.hasNav,
    pillWrap,
    () => shouldShowWorkoutPill(screen)
  );
  activeCleanups.push(disposeSheets);
}

function executeScreenScript(screen, viewport) {
  if (!screen.script) return;

  const deviceScreen = document.getElementById('device-screen');

  // Scoped timers & listeners so switching screens leaks zero intervals/listeners
  const scopedSetInterval = (fn, ms) => {
    const id = window.setInterval(fn, ms);
    activeCleanups.push(() => window.clearInterval(id));
    return id;
  };
  const scopedSetTimeout = (fn, ms) => {
    const id = window.setTimeout(fn, ms);
    activeCleanups.push(() => window.clearTimeout(id));
    return id;
  };
  const scopedClearInterval = (id) => window.clearInterval(id);
  const scopedClearTimeout = (id) => window.clearTimeout(id);

  const navigateFromScript = (href) => {
    const target = resolveTarget(href);
    if (!target) return;
    if (target.back) {
      goBack();
    } else {
      navigate(target.id, target.search);
    }
  };

  // Transform inline Stitch script so window.location.href & window.location.search use our SPA router
  let transformed = applyMemberName(screen.script)
    .replace(/window\.location\.href\s*=\s*([^;\n]+)/g, '__spaNav($1)')
    .replace(/window\.location\.search/g, '__spaSearch')
    .replace(/window\.addEventListener\(/g, '__spaWinAdd(')
    .replace(/\bsetInterval\(/g, '__spaSetInterval(')
    .replace(/\bsetTimeout\(/g, '__spaSetTimeout(')
    .replace(/\bclearInterval\(/g, '__spaClearInterval(')
    .replace(/\bclearTimeout\(/g, '__spaClearTimeout(');

  const winAdd = (evt, handler, opts) => {
    window.addEventListener(evt, handler, opts);
    activeCleanups.push(() => window.removeEventListener(evt, handler, opts));
  };

  try {
    const runner = new Function(
      '__spaNav',
      '__spaSearch',
      '__spaWinAdd',
      '__spaSetInterval',
      '__spaSetTimeout',
      '__spaClearInterval',
      '__spaClearTimeout',
      transformed
    );
    runner(
      navigateFromScript,
      currentSearch,
      winAdd,
      scopedSetInterval,
      scopedSetTimeout,
      scopedClearInterval,
      scopedClearTimeout
    );
  } catch (err) {
    console.error(`[PhuSa] Script error on screen "${screen.id}":`, err);
  }

  // Upgrade QR Check-in & Renewal Payment Success to use Signature GSAP Layered Sediment Reveal
  if (screen.id === 'qr-pass') {
    const qrBtn = viewport.querySelector('#demo-qr-btn');
    if (qrBtn) {
      const clone = qrBtn.cloneNode(true);
      qrBtn.replaceWith(clone);
      clone.addEventListener('click', () => {
        const dispose = playSedimentReveal(deviceScreen, {
          badge: 'Check-in thành công',
          title: 'Đã vào lúc 18:02',
          description: `Chúc ${activeMember.name} có buổi tập hiệu quả tại Phù Sa.`,
          ctaLabel: 'Về trang chủ',
          onCta: () => navigate('home-d5', '', { navType: 'tab' }),
        });
        activeCleanups.push(dispose);
      });
    }
  }

  if (screen.id === 'renewal' || screen.id === 'pt-packages') {
    const oldOverlay = viewport.querySelector('#silt-liquid-overlay');
    if (oldOverlay) {
      const observer = new MutationObserver(() => {
        if (!oldOverlay.hidden) {
          oldOverlay.hidden = true;
          const isPt = screen.id === 'pt-packages';
          const title =
            viewport.querySelector('#silt-title')?.textContent ||
            (isPt ? 'Đã cộng 10 buổi PT 1:1' : 'Đã gia hạn thêm 3 tháng');
          const desc =
            viewport.querySelector('#silt-desc')?.textContent ||
            (isPt
              ? `Gói PT của ${activeMember.name} đã sẵn sàng đặt lịch tại Phù Sa.`
              : `Thẻ Premium của ${activeMember.name} có hiệu lực đến 19/04/2027.`);
          const dispose = playSedimentReveal(deviceScreen, {
            badge: isPt ? 'Mua gói PT thành công' : 'Gia hạn thành công',
            title,
            description: desc,
            ctaLabel: 'Xem thẻ QR thành viên',
            onCta: () => navigate('qr-pass', '', { navType: 'forward' }),
          });
          activeCleanups.push(dispose);
        }
      });
      observer.observe(oldOverlay, { attributes: true, attributeFilter: ['hidden'] });
      activeCleanups.push(() => observer.disconnect());
    }
  }
}

function goBack() {
  if (historyStack.length > 0) {
    const prev = historyStack.pop();
    navigate(prev.id, prev.search, { pushHistory: false, navType: 'back' });
  } else {
    navigate('home-d5', '', { pushHistory: false, navType: 'back' });
  }
}

function navigate(screenId, search = '', options = {}) {
  const { pushHistory = true, updateHash = true } = options;
  const screen = SCREENS[screenId] || SCREENS['home-d5'];
  if (!screen) return;

  const prevId = currentScreenId;
  const prevIdx = TAB_ORDER.indexOf(prevId);
  const nextIdx = TAB_ORDER.indexOf(screen.id);
  const inferredNavType =
    options.navType ||
    (prevIdx !== -1 && nextIdx !== -1 ? 'tab' : 'forward');
  const direction = prevIdx !== -1 && nextIdx !== -1 ? (nextIdx >= prevIdx ? 1 : -1) : 1;

  if (pushHistory && currentScreenId && currentScreenId !== screen.id) {
    historyStack.push({ id: currentScreenId, search: currentSearch });
    if (historyStack.length > 30) historyStack.shift();
  }

  runCleanups();

  const deviceScreen = document.getElementById('device-screen');
  deviceScreen?.querySelectorAll('.sediment-reveal-overlay').forEach((el) => el.remove());

  currentScreenId = screen.id;
  currentSearch = search || '';

  if (updateHash) {
    const newHash = `#${screen.id}${currentSearch}`;
    if (window.location.hash !== newHash) {
      window.history.replaceState(null, '', newHash);
    }
  }

  syncChromeUI(screen);

  const viewport = document.getElementById('screen-viewport');
  viewport.scrollTop = 0;
  viewport.innerHTML = applyMemberName(screen.html);

  wrapScrollableHeaderAndMain(screen, viewport);
  wireInlineOnclickNavs(viewport);
  executeScreenScript(screen, viewport);
  wireScreenPolishHooks(screen, viewport);

  animateScreenEnter(viewport, {
    isAdmin: screen.mode === 'admin',
    navType: screen.id === 'qr-pass' ? 'qr-custom' : inferredNavType,
    direction,
    isFirstLoad: isFirstRender,
  });
  isFirstRender = false;
}

function resolveDefaultLanding() {
  try {
    const onboarded = localStorage.getItem('phusa_demo_onboarded_v2') === '1';
    if (!onboarded) return 'onboarding';
    return localStorage.getItem('phusa_demo_signed_in') === '1' ? 'home-d5' : 'auth';
  } catch {
    return 'onboarding';
  }
}

function parseInitialHash() {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return { id: resolveDefaultLanding(), search: '', isBareOpen: true };
  const [id, q] = raw.split('?');
  if (SCREENS[id]) {
    return { id, search: q ? `?${q}` : '', isBareOpen: false };
  }
  return { id: resolveDefaultLanding(), search: '', isBareOpen: true };
}

// Boot
buildAppShell();
const initial = parseInitialHash();
navigate(initial.id, initial.search, { pushHistory: false, updateHash: false, navType: 'forward' });

if (initial.isBareOpen) {
  const deviceScreen = document.getElementById('device-screen');
  playAppOpenSplash(deviceScreen, {
    targetId: initial.id,
    onDone: () => maybeShowMobileAdminNotice(),
  });
} else {
  maybeShowMobileAdminNotice();
}

mobileMql.addEventListener('change', () => {
  syncMobileAdminGate(SCREENS[currentScreenId]);
  maybeShowMobileAdminNotice();
});

window.addEventListener('hashchange', () => {
  const next = parseInitialHash();
  if (next.id !== currentScreenId || next.search !== currentSearch) {
    navigate(next.id, next.search, { pushHistory: false, updateHash: false });
  }
});
