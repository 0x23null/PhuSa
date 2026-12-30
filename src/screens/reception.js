import { brand } from '../brand/index.js';
import './reception.css';

const symbol = name => `<span class="material-symbols-outlined" aria-hidden="true">${name}</span>`;
const qr = `<svg viewBox="0 0 140 140" class="w-40 h-40 text-charcoal" fill="currentColor" aria-label="Mã QR thành viên đang quét">
                <path d="M10 10h34v34H10V10zm6 6v22h22V16H16zm6 6h10v10H22V22z"></path>
                <path d="M96 10h34v34H96V10zm6 6v22h22V16h-22zm6 6h10v10h-10V22z"></path>
                <path d="M10 96h34v34H10V96zm6 6v22h22v-22H16zm6 6h10v10H22v-10z"></path>
                <rect x="52" y="14" width="8" height="8"></rect><rect x="68" y="14" width="12" height="8"></rect>
                <rect x="56" y="28" width="16" height="8"></rect><rect x="80" y="28" width="8" height="8"></rect>
                <rect x="14" y="54" width="12" height="8"></rect><rect x="34" y="54" width="16" height="8"></rect><rect x="60" y="54" width="8" height="8"></rect><rect x="76" y="54" width="16" height="8"></rect><rect x="104" y="54" width="12" height="8"></rect>
                <rect x="20" y="72" width="16" height="8"></rect><rect x="46" y="72" width="12" height="8"></rect><rect x="70" y="72" width="16" height="8"></rect><rect x="96" y="72" width="12" height="8"></rect><rect x="116" y="72" width="12" height="8"></rect>
                <rect x="54" y="96" width="12" height="8"></rect><rect x="74" y="96" width="12" height="8"></rect><rect x="98" y="96" width="16" height="8"></rect>
                <rect x="54" y="114" width="16" height="8"></rect><rect x="82" y="114" width="8" height="12"></rect><rect x="102" y="114" width="16" height="8"></rect>
              </svg>`;

export const reception = `
  <div class="reception min-h-full">
    <header>
      <a href="#admin-dashboard">${symbol('arrow_back')} Tổng quan</a>
      ${brand}
      <span>Phù Sa Riverside</span>
      <div><strong>142</strong> lượt vào hôm nay</div>
    </header>
    <main>
      <div class="desk">
        <section class="finder">
          <h1 class="font-display">Quét mã hội viên</h1>
          <div class="scan-field">
            <div class="scan-code">${qr}<i></i></div>
          </div>
          <span class="ready">Máy quét sẵn sàng</span>
        </section>
        <section id="result-panel">
          <div id="result-banner" role="status">
            <span id="result-icon" class="material-symbols-outlined" aria-hidden="true"></span>
            <div><h2 class="font-display" id="result-state-title"></h2><p id="result-state-sub"></p></div>
          </div>
          <div class="visitor">
            <span class="initials" aria-hidden="true"></span>
            <div><h3 id="result-member-name" class="font-section"></h3><span id="result-member-id"></span></div>
          </div>
          <dl>
            <div><dt>Gói tập</dt><dd id="result-plan"></dd></div>
            <div><dt id="expiry-label">Hạn thẻ</dt><dd id="result-expiry"></dd></div>
            <div id="weekly"><dt>Tuần này</dt><dd><span class="weekly-ticks"></span>3/5 buổi</dd></div>
          </dl>
          <div class="gate-actions">
            <a href="#admin-member-detail">Hồ sơ hội viên</a>
            <button id="result-primary-btn"></button>
          </div>
        </section>
      </div>
      <div class="scan-controls" role="group" aria-label="Mô phỏng quét thẻ">
        Mô phỏng
        <button type="button" data-scan="allowed">Hợp lệ</button>
        <button type="button" data-scan="expired">Hết hạn</button>
        <button type="button" data-scan="frozen">Bảo lưu</button>
      </div>
    </main>
  </div>`;

export function mountReception(viewport, { member }) {
  const states = {
    allowed: { title:'Được vào', detail:'Đã ghi nhận lúc 18:02', icon:'check_circle', name:member.fullName, id:'0842', plan:'Premium', expiry:'19/01/2027', action:'Xác nhận mở cổng' },
    expired: { title:'Thẻ hết hạn', detail:'Cần gia hạn trước khi vào', icon:'cancel', name:'Võ Minh Anh', id:'0675', plan:'Tiêu chuẩn', expiry:'20/12/2026', action:'Gia hạn tại quầy' },
    frozen: { title:'Đang bảo lưu', detail:'Thẻ tạm ngưng theo yêu cầu hội viên', icon:'pause_circle', name:'Phạm Quốc Bảo', id:'0308', plan:'Premium', expiry:'15/01/2027', action:'Mở lại thẻ' },
  };
  const get = selector => viewport.querySelector(selector);
  const action = get('#result-primary-btn');
  const panel = get('#result-panel');
  const options = viewport.querySelectorAll('[data-scan]');
  const text = (key,value) => get('#result-'+key).textContent = value;
  function scan(key) {
    const state = states[key];
    options.forEach(el => el.setAttribute('aria-pressed',String(el.dataset.scan === key)));
    panel.dataset.state = key;
    text('icon',state.icon);
    text('state-title',state.title);
    text('state-sub',state.detail);
    text('member-name',state.name);
    text('member-id','PS-2026-' + state.id);
    get('.initials').textContent = state.name.split(' ').slice(-2).map(s=>s[0]).join('');
    text('plan',state.plan);
    text('expiry',state.expiry);
    get('#expiry-label').textContent = key === 'frozen' ? 'Bảo lưu đến' : 'Hạn thẻ';
    get('#weekly').hidden = get('.gate-actions a').hidden = key !== 'allowed';
    action.disabled = false;
    action.textContent = state.action;
    action.onclick = () => {
      if (key === 'expired') {
        action.textContent = 'Đã chuyển yêu cầu gia hạn';
      } else if (key === 'frozen') {
        text('state-title','Đã mở lại thẻ');
        text('state-sub','Quét lại thẻ để vào phòng tập');
        text('icon','check_circle');
        panel.dataset.state = 'allowed';
        get('#expiry-label').textContent = 'Thời hạn còn lại';
        text('expiry','36 ngày');
        action.textContent = 'Đã kết thúc bảo lưu';
      } else {
        text('state-title','Đã mở cổng');
        action.textContent = 'Đã xác nhận';
      }
      action.disabled = true;
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    get('.scan-code i').animate([{transform:'translateY(0)',opacity:0},{opacity:1,offset:.25},{transform:'translateY(220px)',opacity:0}],{duration:580});
    panel.animate([{opacity:.45,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:390,easing:'ease-out'});
  }
  options.forEach(el=>el.onclick = () => scan(el.dataset.scan));
  scan('allowed');
}
