// The three ridges are shared by the presentation stage, passes and welcome screens.
export const brand = `
  <span class="phusa-brand">
    <svg viewBox="0 0 40 34" fill="currentColor" aria-hidden="true">
      <path d="M1 10Q9-2 19 4T39 4Q33 16 20 10T1 10"/>
      <path d="M1 19Q9 7 19 13T39 13Q33 25 20 19T1 19M1 28Q9 16 19 22T39 22Q33 34 20 28T1 28"/>
    </svg>
    Phù Sa
  </span>`;

// Decorative QR illustration only. The member's live pass has its own screen.
const qr = `
  <svg viewBox="0 0 25 25" class="pass-code" fill="currentColor">
    <g fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="1" y="1" width="5.5" height="5.5" rx="1.1"/>
      <rect x="18.5" y="1" width="5.5" height="5.5" rx="1.1"/>
      <rect x="1" y="18.5" width="5.5" height="5.5" rx="1.1"/>
    </g>
    <path d="M2.6 2.6H5V5H2.6zM20 2.6h2.4V5H20zM2.6 20H5v2.4H2.6z
      M8.5 0h2v3h2v2h-4zM12 0h4v2h-4zM14 3h2v5h-2V6h-1V4h1zM9 6h2v2H9z
      M0 8.5h2V11H0zM3.5 8.5h4V10H6v1.5H3.5zM9 9h4v2h-2v3H9zM12.5 12h3v-1.5H14V9h4v4.5h-5.5z
      M19 8.5h2V11h-2zM22 9h3v2h-1v2h-2zM19.5 12H21v3h4v2h-5.5zM0 12h2v2h2v2H0zM5 13h2.5v3H6v-1H5z
      M9 15h5v2h-2v2H9zM16 15h2v2h-2zM8.5 20h2v2h2v3h-4zM12 20h2v-2h2v4h-4zM14 23h4v2h-4z
      M17.5 18.5h4V22h-4zM23 18h2v3h-2zM20 23h3v-1h2v3h-5z"/>
  </svg>`;

const check = `
  <div class="ob-badge">
    <svg viewBox="0 0 48 48" fill="none"><path d="m11 24 9 9 18-19" pathLength="1" stroke="#fffdf2" stroke-linecap="round" stroke-linejoin="round" stroke-width="6"/></svg>
  </div>`;

const slides = [
  {
    title: 'Vào phòng tập<br>bằng <em>mã QR</em>',
    description: 'Quét mã động ngay tại cổng, vào tập không cần thẻ cứng.',
    art: `
      <div class="ob-layer pass-back"></div>
      <div class="ob-layer pass-face">
        ${brand}
        ${qr}
        <div class="pass-caption">THẺ HỘI VIÊN</div>
      </div>
      ${check}`,
  },
  {
    title: 'Đặt lịch tập<br>chỉ với <em>vài chạm</em>',
    description: 'Chọn giờ phù hợp, giữ chỗ lớp Yoga hoặc đặt lịch tập riêng với PT.',
    art: `
      <div class="ob-layer calendar">
        <b>Tháng 6</b>
        <div class="calendar-days">${Array.from({ length: 14 }, (_, i) => `<span>${8 + i}</span>`).join('')}</div>
      </div>
      <div class="ob-layer studio-slot">
        <span class="material-symbols-outlined">self_improvement</span>
        <div><b>Yoga phục hồi</b><small>18:30 · Studio 1</small></div>
      </div>
      ${check}`,
  },
  {
    title: 'Chọn giờ tập<br>cùng <em>trợ lý</em>',
    description: 'Hỏi nhanh giờ ít người, hạn thẻ và gợi ý buổi tập hôm nay.',
    art: `
      <div class="ob-layer assistant-question">Phòng đang đông không?</div>
      <div class="ob-layer studio-chart">
        ${brand}
        <b>17 người đang tập</b>
        <small>Vắng hơn từ 20:30</small>
        <div class="chart-columns">${[38,62,45,84,100,64,36].map(height => `<i style="height:${height}%"></i>`).join('')}</div>
      </div>
      <div class="ob-badge"><span class="material-symbols-outlined">auto_awesome</span></div>`,
  },
];

export const onboarding = `
  <div class="app-shell welcome">
    <header>
      ${brand}
      <button type="button" id="ob-skip-btn">Bỏ qua</button>
    </header>
    <main id="ob-stage" aria-live="polite">
      ${slides.map(({ title, description, art }, index) => `
        <article class="ob-slide" data-ob-index="${index}" ${index ? 'hidden' : ''}>
          <div class="ob-hero" aria-hidden="true">
            <div class="ob-orbit"></div>
            <div class="ob-float">${art}</div>
            <i class="ob-grain copper"></i><i class="ob-grain sage"></i><i class="ob-grain sand"></i>
            <i class="ob-glint"></i><i class="ob-glint small"></i>
          </div>
          <div class="ob-copy">
            <h1 class="font-display">${title}</h1>
            <p>${description}</p>
          </div>
        </article>`).join('')}
    </main>
    <footer>
      <div class="ob-dots" role="group" aria-label="Tiến độ giới thiệu">
        ${slides.map((_, i) => `<button type="button" data-ob-dot="${i}" aria-label="Trang ${i+1}" aria-current="${i === 0 ? 'step' : 'false'}"></button>`).join('')}
      </div>
      <button type="button" id="ob-next-btn">
        <span id="ob-next-label">Tiếp tục</span>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 12h17m-7-7 7 7-7 7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
    </footer>
  </div>`;
