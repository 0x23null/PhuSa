// Identical geometry lets the session header travel all the way into the dock.
export function workoutBar(compact = false) {
  const arrow = `<span class="session-arrow" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
      <path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </span>`;
  const contents = `
    <span class="session-label">
      <span class="session-name font-section" id="${compact ? 'global-pill-title' : 'session-title'}"></span>
      <span class="session-detail" ${compact ? 'id="global-pill-sub"' : 'aria-hidden="true"'}></span>
    </span>
    <span class="session-clock font-display" id="${compact ? 'global-pill-timer' : 'elapsed-timer'}">00:00</span>`;
  return compact
    ? `<button type="button" id="global-workout-pill-btn" class="session-bar compact" aria-label="Mở lại buổi tập đang diễn ra">
         ${arrow}${contents}
       </button>`
    : `<header class="session-bar">
         <button type="button" id="minimize-btn" aria-label="Thu gọn buổi tập">${arrow}</button>
         ${contents}
         <button type="button" id="finish-btn" class="session-finish">Kết thúc</button>
       </header>`;
}
