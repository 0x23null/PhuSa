import { cardState, traffic, readDesk, commit, eligible, byId } from './admin/records.js';
import { date,esc } from './admin/ui.js';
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
        <select aria-label="Quét thẻ hội viên"></select>
        <button type="button" data-scan="allowed">Hợp lệ</button>
        <button type="button" data-scan="expired">Hết hạn</button>
        <button type="button" data-scan="frozen">Bảo lưu</button>
      </div>
    </main>
  </div>`;

export function mountReception(viewport, { member, navigate, search, remember, rights }) {
  const get = selector => viewport.querySelector(selector);
  const action = get('#result-primary-btn');
  const panel = get('#result-panel');
  const select = get('.scan-controls select');
  const options = viewport.querySelectorAll('[data-scan]');
  const text = (key,value) => get('#result-'+key).textContent = value;
  // A missing or transferred card also denies entry, but is not the expired-card example.
  function sample(m) {
    if (eligible(m)) return 'allowed';
    if (m.frozen) return 'frozen';
    return cardState(m) === 'Hết hạn' ? 'expired' : null;
  }
  let db;
  function scan(id) {
    try { db=readDesk(localStorage,member.fullName); }
    catch {
      text('state-title','Không đọc được thẻ');
      action.textContent='Thử lại';
      action.onclick=()=>scan(id);
      return;
    }
    const m=byId(db.members,id)||byId(db.members,'0842');
    const key=sample(m);
    const signed=db.entries.includes(m.id);
    const profile='?id='+m.id;
    get('.reception header strong').textContent=traffic(db).visits;
    select.innerHTML=db.members.map(r=>`<option value="${esc(r.id)}">${esc(r.name)} · ${esc(r.id)}</option>`).join('');
    select.value=m.id;
    remember(new URLSearchParams({id:m.id}));
    options.forEach(el=>{
      const k=el.dataset.scan;
      el.disabled=!db.members.some(r=>sample(r)===k);
      el.setAttribute('aria-pressed',String(k===key));
    });
    panel.dataset.state = key || 'expired';
    text('icon',m.frozen?'pause_circle':eligible(m)?'check_circle':'cancel');
    text('state-title',m.frozen?'Đang bảo lưu':!eligible(m)?m.transferredTo?'Đã chuyển thẻ':m.plan==='Chưa có gói'?'Chưa có gói':'Thẻ hết hạn':signed?'Đã mở cổng':'Được vào');
    text('state-sub',m.frozen?'Mở lại '+date(m.resumeOn):!eligible(m)?'Cần gói tập còn hạn':signed?'Đã ghi nhận lúc 18:02':'Thẻ hợp lệ');
    text('member-name',m.name);
    text('member-id','PS-2026-' + m.id);
    get('.initials').textContent = m.name.split(' ').slice(-2).map(s=>s[0]).join('');
    text('plan',m.plan);
    text('expiry',m.plan==='Chưa có gói'?'—':date(m.expiry));
    get('#weekly').hidden = m.id!=='0842';
    get('.gate-actions a').href='../admin-member-detail/AdminMemberDetail.html'+profile;
    const canOpen=rights.includes('members');
    get('.gate-actions a').hidden=!canOpen;
    action.disabled = eligible(m)?signed:!canOpen||(!m.frozen&&!rights.includes('sales'));
    action.textContent = m.frozen?'Mở lại thẻ':!eligible(m)?'Mua gói / gia hạn':signed?'Đã xác nhận':'Xác nhận mở cổng';
    action.onclick = () => {
      if(!eligible(m)) return navigate('admin-member-detail',profile+(m.frozen?'&scan=frozen':'&renew=1'));
      try {
        commit(localStorage,db,'visit',{member:m.id});
        scan(m.id);
      } catch(error){text('state-sub',error.message);}
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    get('.scan-code i').animate([{transform:'translateY(0)',opacity:0},{opacity:1,offset:.25},{transform:'translateY(220px)',opacity:0}],{duration:580});
    panel.animate([{opacity:.45,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:390,easing:'ease-out'});
  }
  select.onchange=()=>scan(select.value);
  options.forEach(el=>el.onclick=()=>{
   if(!db)return;
   const key=el.dataset.scan;
   const match=db.members.find(r=>sample(r)===key);
   if(match)scan(match.id);
  });
  scan(new URLSearchParams(search).get('id'));
}
