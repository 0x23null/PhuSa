import { frameRect } from '../animations/frame.js';
import companion from '../../apps/mobile/assets/images/login-companion.webp';
import { brand, stackedBrand } from '../brand/index.js';
import './account.css';

const icon = name => `<span class="material-symbols-outlined" aria-hidden="true">${name}</span>`;
const googleMark = `<svg viewBox="0 0 18 18" class="w-[18px] h-[18px]">
              <path fill="#35251D" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 01-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.88 2.7-6.62z"/>
              <path fill="#986446" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.83.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.96v2.33A9 9 0 009 18z"/>
              <path fill="#D49A73" d="M3.95 10.7A5.4 5.4 0 013.67 9c0-.59.1-1.17.28-1.7V4.97H.96A9 9 0 000 9c0 1.45.35 2.82.96 4.03l2.99-2.33z"/>
              <path fill="#503626" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 00.96 4.97L3.95 7.3C4.66 5.17 6.65 3.58 9 3.58z"/>
            </svg>`;
const demoCode = '482910';
const phonePattern = /^0\d{8,10}$/;

function field(id, label, type, placeholder, autocomplete) {
  return `<div class="account-field">
    <label for="${id}">${label}</label>
    <div>
      <input id="${id}" type="${type}" autocomplete="${autocomplete}" placeholder="${placeholder}"
        ${type === 'tel' ? 'inputmode="tel"' : ''} required>
      ${type === 'password' ? `<button type="button" data-reveal="${id}" aria-label="Hiện mật khẩu" aria-pressed="false">
        ${icon('visibility')}</button>` : ''}
    </div>
  </div>`;
}
const phone = id => field(id, 'Số điện thoại', 'tel', '0908 123 412', 'tel');
const passwords = (first, second) => `
  ${field(first, first === 'reg-password' ? 'Mật khẩu' : 'Mật khẩu mới', 'password', 'Tối thiểu 6 ký tự', 'new-password')}
  ${field(second, 'Xác nhận mật khẩu', 'password', 'Nhập lại mật khẩu', 'new-password')}`;
const error = id => `<p class="account-error" id="${id}-error" role="alert" hidden></p>`;
const google = id => `<button type="button" id="${id}" class="account-action google" data-google>${googleMark}Tiếp tục với Google</button>`;
const back = `<button type="button" class="account-back" aria-label="Quay lại">${icon('arrow_back')}</button>`;
const loginLink = '../auth/Auth.html?login=1';

function page(kind, art, body) {
  return `<div class="app-shell account account-${kind}">
    <main>
      <div class="account-sky">
        <header>
          ${kind === 'entry' ? brand : back}
          ${kind === 'entry' ? '<a href="../onboarding/Onboarding.html">Giới thiệu</a>' : brand}
        </header>
        <div class="account-art">${art}</div>
      </div>
      <div class="account-panel">${body}</div>
    </main>
  </div>`;
}

export const auth = page('entry', `<div class="auth-companion"><img class="assistant-dot" src="${companion}" width="672" height="672" alt=""></div>`, `
  <section class="account-choice">
    <h1>Chào mừng đến <em>Phù Sa.</em></h1>
    <button class="account-action" id="open-login-sheet-btn" type="button">Đăng nhập ${icon('arrow_forward')}</button>
    ${google('google-auth-btn')}
    <p class="account-switch">Chưa có tài khoản? <a href="../register/Register.html">Đăng ký</a></p>
    <button type="button" class="account-demo" id="guest-entry-link">Đăng nhập demo</button>
  </section>
  <section id="login-sheet" hidden>
    <div class="account-title">
      <h1>Đăng nhập</h1>
      <button type="button" id="close-login-sheet-btn" aria-label="Đóng">${icon('close')}</button>
    </div>
    <form id="auth-form" novalidate>
      ${phone('auth-phone')}
      ${field('auth-password', 'Mật khẩu', 'password', 'Nhập mật khẩu', 'current-password')}
      <div class="account-links">
        <button id="login-fill-demo" type="button">Dùng tài khoản mẫu</button>
        <a href="../forgot-pin/ForgotPin.html">Quên mật khẩu?</a>
      </div>
      ${error('auth')}
      <button id="auth-submit-btn" class="account-action">Đăng nhập ${icon('arrow_forward')}</button>
    </form>
    <p class="account-switch">Chưa có tài khoản? <a href="../register/Register.html">Đăng ký</a></p>
  </section>`);

export const register = page('join', `<div class="mini-pass" aria-hidden="true">${stackedBrand}</div>`, `
  <section>
    <div class="account-title">
      <h1>Đăng ký</h1>
      <button type="button" id="reg-fill-demo">Điền mẫu</button>
    </div>
    <form id="register-form" novalidate>
      ${field('reg-name', 'Họ và tên', 'text', 'Nguyễn Minh Hải', 'name')}
      ${phone('reg-phone')}
      ${passwords('reg-password', 'reg-password-confirm')}
      ${error('reg')}
      <button class="account-action" id="reg-submit-btn">Tạo tài khoản ${icon('arrow_forward')}</button>
    </form>
    ${google('reg-google-btn')}
    <p class="account-switch">Đã có tài khoản? <a href="${loginLink}">Đăng nhập</a></p>
  </section>
  <section id="reg-success" class="account-success" role="status" hidden>
    ${icon('check_circle')}<h1>Đã tạo tài khoản</h1>
    <a id="reg-continue-link" href="../home-d5/HomeVariationD5.html" class="account-action">Vào trang chủ ${icon('arrow_forward')}</a>
  </section>`);

export const recovery = page('recover', `<div class="clay-lock"><i></i></div>`, `
  <form id="forgot-password-form" novalidate>
    <div class="recovery-steps" aria-label="Tiến độ"><i></i><i></i><i></i></div>
    <section data-step>
      <h1>Quên mật khẩu?</h1>
      <p>Nhập số điện thoại đã đăng ký để nhận mã xác nhận.</p>
      ${phone('fp-phone')}
      <button class="account-action" id="fp-send-otp">Gửi mã xác nhận ${icon('arrow_forward')}</button>
    </section>
    <section data-step hidden>
      <h1>Nhập mã xác nhận</h1>
      <p>Mã dành cho <strong id="fp-destination"></strong> <button type="button" id="fp-change">Đổi số</button></p>
      <label class="code-cells">
        <input id="fp-otp" aria-label="Mã xác nhận gồm 6 chữ số" autocomplete="one-time-code" inputmode="numeric" maxlength="6">
        ${'<span aria-hidden="true"></span>'.repeat(6)}
      </label>
      <div class="account-links">
        <button type="button" id="fp-otp-hint">Mã thử · ${demoCode}</button>
        <button type="button" id="fp-resend">Gửi lại</button>
      </div>
      <button class="account-action" id="fp-verify">Xác nhận ${icon('arrow_forward')}</button>
    </section>
    <section data-step hidden>
      <h1>Mật khẩu mới</h1>
      ${passwords('fp-new-password','fp-confirm-password')}
      <button class="account-action" id="fp-submit-btn">Lưu mật khẩu</button>
    </section>
    ${error('fp')}
  </form>
  <section id="fp-success" class="account-success" hidden role="status">
    ${icon('check_circle')}<h1>Đã đổi mật khẩu</h1>
    <a id="fp-back-link" href="${loginLink}" class="account-action">Đăng nhập ${icon('arrow_forward')}</a>
  </section>`);

export function mountAccount(viewport, { navigate, search, member }) {
  const get = selector => viewport.querySelector(selector);
  const panel = get('.account-panel');
  const message = get('.account-error');
  const form = get('form');
  const otp = get('#fp-otp');
  const resend = get('#fp-resend');
  let step = 0;
  let interval, pending;
  const clearError = () => { message.hidden = true; };
  function fail(input, text) {
    message.textContent = text;
    message.hidden = false;
    input.focus();
    message.scrollIntoView({block: 'nearest'});
  }
  function move(change) {
    const art = get('.account-art > :first-child');
    const bounds = frameRect(art);
    const before = frameRect(panel).top;
    change();
    clearError();
    get('main').scrollTop = 0;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const dy = before - frameRect(panel).top;
    const easing = 'cubic-bezier(.2,.83,.22,1)';
    const target = frameRect(art);
    const offset = (bounds.top + bounds.bottom - target.top - target.bottom) / 2;
    art.animate([{ translate: '0 ' + offset + 'px', scale: bounds.width / target.width }, { translate:'0 0', scale:1 }], { duration:390, easing });
    panel.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 390, easing });
    const content = get('[data-step]:not([hidden])') || get('.account-panel > :not([hidden])');
    content.animate([{ opacity: 0, translate: '0 13px' }, { opacity: 1, translate: '0 0' }], { duration: 325, easing });
  }
  function busy(btn, label, done) {
    if (pending) return;
    const previous = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span class="phusa-spinner"></span>${label}`;
    pending = setTimeout(() => {
      pending = null;
      btn.disabled = false;
      btn.innerHTML = previous;
      done();
    }, 450);
  }
  function signIn() {
    try {
      localStorage.setItem('phusa_demo_onboarded_v2', '1');
      localStorage.setItem('phusa_demo_signed_in', '1');
    } catch {}
  }
  function login(open) {
    get('#login-sheet').hidden = !open;
    get('.account-choice').hidden = open;
  }
  if (get('#login-sheet')) {
    login(new URLSearchParams(search).has('login'));
    get('#open-login-sheet-btn').onclick = () => move(() => login(true));
    get('#close-login-sheet-btn').onclick = () => move(() => login(false));
  }
  get('[data-google]')?.addEventListener('click', e => busy(e.currentTarget, 'Đang kết nối…', () => {
    signIn();
    navigate('home-d5');
  }));
  get('#guest-entry-link')?.addEventListener('click', () => {
    signIn();
    navigate('home-d5');
  });
  const demo = get('#login-fill-demo, #reg-fill-demo');
  if (demo) demo.onclick = () => {
    get('input[type=tel]').value = '0908123412';
    if (get('#reg-name')) get('#reg-name').value = member.fullName;
    form.querySelectorAll('[data-reveal]').forEach(btn => get('#' + btn.dataset.reveal).value = 'phusa2026');
    clearError();
  };
  form.querySelectorAll('[data-reveal]').forEach(btn => btn.onclick = () => {
    const input = get('#' + btn.dataset.reveal);
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    btn.setAttribute('aria-pressed', String(show));
    btn.setAttribute('aria-label', show ? 'Ẩn mật khẩu' : 'Hiện mật khẩu');
    btn.firstElementChild.textContent = show ? 'visibility_off' : 'visibility';
  });
  function stage(value) {
    step = value;
    form.querySelectorAll('[data-step]').forEach((el, i) => el.hidden = i !== step);
    form.querySelectorAll('.recovery-steps i').forEach((el, i) => el.classList.toggle('filled', i <= step));
  }
  if (otp) {
    stage(0);
    const paint = () => {
      otp.value = otp.value.replace(/\D/g, '').slice(0, 6);
      form.querySelectorAll('.code-cells span').forEach((cell, i) => {
        cell.textContent = otp.value[i] || '';
        cell.classList.toggle('cursor', i === Math.min(otp.value.length, 5));
      });
    };
    otp.oninput = paint;
    otp.onclick = () => otp.select();
    get('#fp-otp-hint').onclick = () => { otp.value = demoCode; paint(); clearError(); };
    get('#fp-change').onclick = () => move(() => stage(0));
    resend.onclick = () => sendCode();
  }
  function sendCode() {
    const phone = get('#fp-phone').value.replace(/\s/g, '');
    const destination = get('#fp-destination');
    if (!phonePattern.test(phone)) return fail(get('#fp-phone'), 'Số điện thoại cần bắt đầu bằng 0 và có 9–11 chữ số.');
    if (interval && destination.textContent === phone) return move(() => stage(1));
    busy(step ? resend : get('#fp-send-otp'), 'Đang gửi…', () => {
      destination.textContent = phone;
      otp.value = '';
      otp.oninput();
      move(() => stage(1));
      clearInterval(interval);
      const end = Date.now() + 60000;
      function tick() {
        const left = Math.ceil((end - Date.now()) / 1000);
        resend.disabled = left > 0;
        resend.textContent = left > 0 ? `Gửi lại sau ${left}s` : 'Gửi lại';
        if (left <= 0) { clearInterval(interval); interval = null; }
      }
      interval = setInterval(tick, 1000);
      tick();
    });
  }
  if (get('.account-back')) get('.account-back').onclick = () => {
    if (otp && step && !form.hidden && !pending) move(() => stage(step - 1));
    else navigate('auth', otp ? '?login=1' : '');
  };
  form.oninput = clearError;
  form.onsubmit = e => {
    e.preventDefault();
    if (pending || form.hidden) return;
    if (otp && step === 0) return sendCode();
    if (otp && step === 1) {
      if (otp.value !== demoCode) return fail(otp, 'Mã chưa đúng. Nhập mã thử gồm 6 chữ số.');
      return move(() => stage(2));
    }
    const name = get('#reg-name');
    if (name && name.value.trim().length < 2) return fail(name, 'Nhập họ và tên của bạn.');
    const phone = get('input[type=tel]');
    if (!phonePattern.test(phone.value.replace(/\s/g, ''))) return fail(phone, 'Số điện thoại cần bắt đầu bằng 0 và có 9–11 chữ số.');
    const [pw, confirm] = [...form.querySelectorAll('[data-reveal]')].map(btn => get('#' + btn.dataset.reveal));
    if (pw.value.trim().length < 6) return fail(pw, 'Mật khẩu cần ít nhất 6 ký tự.');
    if (confirm && pw.value !== confirm.value) return fail(confirm, 'Mật khẩu xác nhận không khớp.');
    if (!confirm && pw.value === '000000') return fail(pw, 'Số điện thoại hoặc mật khẩu chưa đúng.');
    busy(get('#fp-submit-btn, #auth-submit-btn, #reg-submit-btn'), otp ? 'Đang lưu…' : name ? 'Đang tạo…' : 'Đang đăng nhập…', () => {
      if (!otp) signIn();
      if (!confirm) return navigate('home-d5');
      move(() => {
        if (otp) form.querySelectorAll('[data-step]').forEach(el => el.hidden = true);
        panel.firstElementChild.hidden = true;
        get('.account-success').hidden = false;
        get('.account').classList.add('complete');
      });
    });
  };
  return () => { clearTimeout(pending); clearInterval(interval); };
}
