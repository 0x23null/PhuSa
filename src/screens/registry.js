import { onboarding, brand } from './onboarding.js';

export const SCREEN_LIST = [
  {
    "id": "onboarding",
    "dir": "onboarding",
    "file": "Onboarding.html",
    "label": "Giới thiệu",
    "group": "Xác thực",
    "mode": "member",
    "hasNav": false,
    "url": "phusa.vn/gioi-thieu"
  },
  {
    "id": "auth",
    "dir": "auth",
    "file": "Auth.html",
    "label": "Đăng nhập",
    "group": "Xác thực",
    "mode": "member",
    "hasNav": false,
    "url": "phusa.vn/dang-nhap"
  },
  {
    "id": "register",
    "dir": "register",
    "file": "Register.html",
    "label": "Đăng ký",
    "group": "Xác thực",
    "mode": "member",
    "hasNav": false,
    "url": "phusa.vn/dang-ky"
  },
  {
    "id": "forgot-pin",
    "dir": "forgot-pin",
    "file": "ForgotPin.html",
    "label": "Quên mật khẩu",
    "group": "Xác thực",
    "mode": "member",
    "hasNav": false,
    "url": "phusa.vn/quen-mat-khau"
  },
  {
    "id": "home-d5",
    "dir": "home-d5",
    "file": "HomeVariationD5.html",
    "label": "Trang chủ (D5)",
    "group": "Thành viên",
    "mode": "member",
    "hasNav": true,
    "navTab": "home-d5",
    "url": "phusa.vn"
  },
  {
    "id": "qr-pass",
    "dir": "qr-pass",
    "file": "QRPass.html",
    "label": "Mã QR thành viên",
    "group": "Thành viên",
    "mode": "member",
    "hasNav": false,
    "url": "phusa.vn/ma-qr"
  },
  {
    "id": "notifications",
    "dir": "notifications",
    "file": "Notifications.html",
    "label": "Thông báo",
    "group": "Thành viên",
    "mode": "member",
    "hasNav": false,
    "url": "phusa.vn/thong-bao"
  },
  {
    "id": "assistant-hub",
    "dir": "assistant-hub",
    "file": "AssistantHub.html",
    "label": "Trợ lý",
    "group": "Thành viên",
    "mode": "member",
    "hasNav": false,
    "navTab": "assistant-hub",
    "url": "phusa.vn/tro-ly"
  },
  {
    "id": "class-schedule",
    "dir": "class-schedule",
    "file": "ClassSchedule.html",
    "label": "Lịch lớp",
    "group": "Đặt lịch & Tập luyện",
    "mode": "member",
    "hasNav": true,
    "navTab": "workout-tab",
    "url": "phusa.vn/lich-lop"
  },
  {
    "id": "class-detail",
    "dir": "class-detail",
    "file": "ClassDetail.html",
    "label": "Chi tiết lớp",
    "group": "Đặt lịch & Tập luyện",
    "mode": "member",
    "hasNav": true,
    "navTab": "workout-tab",
    "url": "phusa.vn/chi-tiet-lop"
  },
  {
    "id": "pt-booking",
    "dir": "pt-booking",
    "file": "PTBooking.html",
    "label": "PT 1:1",
    "group": "Đặt lịch & Tập luyện",
    "mode": "member",
    "hasNav": true,
    "navTab": "workout-tab",
    "url": "phusa.vn/pt"
  },
  {
    "id": "my-bookings",
    "dir": "my-bookings",
    "file": "MyBookings.html",
    "label": "Lịch của tôi",
    "group": "Đặt lịch & Tập luyện",
    "mode": "member",
    "hasNav": true,
    "navTab": "workout-tab",
    "url": "phusa.vn/lich-cua-toi"
  },
  {
    "id": "workout-tab",
    "dir": "workout-tab",
    "file": "WorkoutTab.html",
    "label": "Tập luyện",
    "group": "Đặt lịch & Tập luyện",
    "mode": "member",
    "hasNav": true,
    "navTab": "workout-tab",
    "url": "phusa.vn/tap-luyen"
  },
  {
    "id": "workout-plan",
    "dir": "workout-plan",
    "file": "WorkoutPlan.html",
    "label": "Giáo án",
    "group": "Đặt lịch & Tập luyện",
    "mode": "member",
    "hasNav": false,
    "url": "phusa.vn/giao-an"
  },
  {
    "id": "active-workout",
    "dir": "active-workout",
    "file": "ActiveWorkout.html",
    "label": "Đang tập",
    "group": "Đặt lịch & Tập luyện",
    "mode": "member",
    "hasNav": false,
    "url": "phusa.vn/dang-tap"
  },
  {
    "id": "workout-detail",
    "dir": "workout-detail",
    "file": "WorkoutDetail.html",
    "label": "Chi tiết buổi tập",
    "group": "Đặt lịch & Tập luyện",
    "mode": "member",
    "hasNav": false,
    "url": "phusa.vn/chi-tiet-buoi-tap"
  },
  {
    "id": "progress-tab",
    "dir": "progress-tab",
    "file": "ProgressTab.html",
    "label": "Tiến độ",
    "group": "Đặt lịch & Tập luyện",
    "mode": "member",
    "hasNav": true,
    "navTab": "progress-tab",
    "url": "phusa.vn/tien-do"
  },
  {
    "id": "profile-tab",
    "dir": "profile-tab",
    "file": "ProfileTab.html",
    "label": "Cá nhân",
    "group": "Tài khoản & Thanh toán",
    "mode": "member",
    "hasNav": true,
    "navTab": "profile-tab",
    "url": "phusa.vn/ca-nhan"
  },
  {
    "id": "renewal",
    "dir": "renewal",
    "file": "Renewal.html",
    "label": "Gia hạn (VietQR)",
    "group": "Tài khoản & Thanh toán",
    "mode": "member",
    "hasNav": false,
    "url": "phusa.vn/gia-han"
  },
  {
    "id": "pt-packages",
    "dir": "pt-packages",
    "file": "PTPackages.html",
    "label": "Gói PT",
    "group": "Tài khoản & Thanh toán",
    "mode": "member",
    "hasNav": false,
    "url": "phusa.vn/goi-pt"
  },
  {
    "id": "payment-failed",
    "dir": "payment-failed",
    "file": "PaymentFailed.html",
    "label": "Thanh toán thất bại",
    "group": "Tài khoản & Thanh toán",
    "mode": "member",
    "hasNav": false,
    "url": "phusa.vn/thanh-toan-that-bai"
  },
  {
    "id": "settings",
    "dir": "settings",
    "file": "Settings.html",
    "label": "Cài đặt",
    "group": "Tài khoản & Thanh toán",
    "mode": "member",
    "hasNav": false,
    "url": "phusa.vn/cai-dat"
  },
  {
    "id": "edit-profile",
    "dir": "edit-profile",
    "file": "EditProfile.html",
    "label": "Sửa hồ sơ",
    "group": "Tài khoản & Thanh toán",
    "mode": "member",
    "hasNav": false,
    "url": "phusa.vn/sua-ho-so"
  },
  {
    "id": "home-edge-states",
    "dir": "home-edge-states",
    "file": "HomeEdgeStates.html",
    "label": "Trạng thái thẻ & lịch tập",
    "group": "Tài khoản & Thanh toán",
    "mode": "member",
    "hasNav": true,
    "navTab": "home-d5",
    "url": "phusa.vn/trang-thai-the"
  },
  {
    "id": "system-states",
    "dir": "system-states",
    "file": "SystemStates.html",
    "label": "Trạng thái hệ thống",
    "group": "Tài khoản & Thanh toán",
    "mode": "member",
    "hasNav": true,
    "navTab": null,
    "url": "phusa.vn/he-thong"
  },
  {
    "id": "admin-dashboard",
    "dir": "admin-dashboard",
    "file": "AdminDashboard.html",
    "label": "Tổng quan",
    "group": "Quản trị (Web)",
    "mode": "admin",
    "hasNav": false,
    "url": "admin.phusa.vn/tong-quan"
  },
  {
    "id": "admin-members",
    "dir": "admin-members",
    "file": "AdminMembers.html",
    "label": "Danh sách hội viên",
    "group": "Quản trị (Web)",
    "mode": "admin",
    "hasNav": false,
    "url": "admin.phusa.vn/hoi-vien"
  },
  {
    "id": "admin-member-detail",
    "dir": "admin-member-detail",
    "file": "AdminMemberDetail.html",
    "label": "Chi tiết hội viên",
    "group": "Quản trị (Web)",
    "mode": "admin",
    "hasNav": false,
    "url": "admin.phusa.vn/hoi-vien/PS-2026-0842"
  },
  {
    "id": "admin-schedule",
    "dir": "admin-schedule",
    "file": "AdminSchedule.html",
    "label": "Lịch lớp & PT",
    "group": "Quản trị (Web)",
    "mode": "admin",
    "hasNav": false,
    "url": "admin.phusa.vn/lich-lop"
  },
  {
    "id": "admin-qr-scanner",
    "dir": "admin-qr-scanner",
    "file": "AdminQRScanner.html",
    "label": "Lễ tân quét QR",
    "group": "Quản trị (Web)",
    "mode": "admin",
    "hasNav": false,
    "url": "admin.phusa.vn/quet-qr"
  }
];

const initialScreens = {
  "onboarding": {
    ...{"id":"onboarding","dir":"onboarding","file":"Onboarding.html","label":"Giới thiệu","group":"Xác thực","mode":"member","hasNav":false,"url":"phusa.vn/gioi-thieu"},
    html: onboarding,
  },
  "auth": {
    ...{"id":"auth","dir":"auth","file":"Auth.html","label":"Đăng nhập","group":"Xác thực","mode":"member","hasNav":false,"url":"phusa.vn/dang-nhap"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative overflow-hidden">
    <img src="./images/auth.webp" alt="" aria-hidden="true" class="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none">

    <!-- Top Brand Header -->
    <header class="shrink-0 relative z-10 px-gutter-lg pt-gutter-lg pb-2 flex items-center justify-between gap-2">
      ${brand}
      <a href="../onboarding/Onboarding.html" class="min-h-[48px] px-3 -mr-2 rounded-full inline-flex items-center text-[13px] font-semibold text-rich-soil hover:bg-soft-sand/45">
        Giới thiệu
      </a>
    </header>

    <!-- Editorial Hero & Calm Strata Card -->
    <main class="app-main relative z-10 px-gutter-lg pt-3 pb-4 flex flex-col justify-between gap-5">
      <div class="flex flex-col gap-5">
        <div class="flex flex-col gap-2">
          <h1 class="font-display text-[30px] leading-[36px] tracking-[-0.025em] font-bold text-deep-earth text-balance">Chào mừng đến Phù Sa.</h1>
        </div>

      </div>

      <!-- Auth Choice Controls -->
      <div class="flex flex-col gap-2.5 pt-1 pb-2">
        <!-- Side-by-side Pills: Đăng nhập / Đăng ký -->
        <div class="grid grid-cols-2 gap-3">
          <button type="button" id="open-login-sheet-btn" class="w-full min-h-[48px] rounded-full bg-deep-earth text-warm-ivory font-label text-[15px] font-semibold inline-flex items-center justify-center hover:bg-rich-soil">
            Đăng nhập
          </button>
          <a href="../register/Register.html" class="w-full min-h-[48px] rounded-full border border-deep-earth/30 bg-light-surface text-deep-earth font-label text-[15px] font-semibold inline-flex items-center justify-center hover:bg-soft-sand/45">
            Đăng ký
          </a>
        </div>

        <!-- Full-width Quiet Buttons -->
        <button type="button" id="google-auth-btn" class="w-full min-h-[48px] px-4 rounded-full border border-light-outline bg-light-surface text-deep-earth font-label text-[14px] font-semibold inline-flex items-center justify-center gap-2.5 hover:bg-soft-sand/45">
          <span id="google-auth-icon" class="inline-flex items-center justify-center" aria-hidden="true">
            <svg viewBox="0 0 18 18" class="w-[18px] h-[18px]">
              <path fill="#35251D" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 01-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.88 2.7-6.62z"/>
              <path fill="#986446" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.83.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.96v2.33A9 9 0 009 18z"/>
              <path fill="#D49A73" d="M3.95 10.7A5.4 5.4 0 013.67 9c0-.59.1-1.17.28-1.7V4.97H.96A9 9 0 000 9c0 1.45.35 2.82.96 4.03l2.99-2.33z"/>
              <path fill="#503626" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 00.96 4.97L3.95 7.3C4.66 5.17 6.65 3.58 9 3.58z"/>
            </svg>
          </span>
          <span id="google-auth-label">Tiếp tục với Google</span>
        </button>


        <a href="../home-d5/HomeVariationD5.html" id="guest-entry-link" class="w-full min-h-[48px] rounded-full text-[13px] font-semibold text-rich-soil inline-flex items-center justify-center hover:underline">
          Đăng nhập demo
        </a>
      </div>
    </main>

    <!-- Continuous Low Sediment Wave Band (rises softly when form sheet opens) -->
    <svg id="auth-sediment-wave" class="auth-sediment-wave" viewBox="0 0 390 196" fill="none" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 72C94 42 192 100 288 68C334 52 366 60 390 54V196H0V72Z" fill="#E9D8C5" fill-opacity="0.72"/>
      <path d="M0 104C108 78 212 128 312 96C346 86 372 90 390 88V196H0V104Z" fill="#D49A73" fill-opacity="0.34"/>
    </svg>

    <!-- Login Form Bottom Sheet -->
    <div id="login-sheet" hidden class="sheet-scrim absolute inset-0 z-40 flex items-end justify-center bg-charcoal/45">
      <div class="sheet-panel w-full max-w-md bg-light-surface rounded-t-[28px] p-gutter-xl pb-7 flex flex-col gap-4 shadow-xl">
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-display text-[22px] font-bold text-deep-earth">Đăng nhập</h2>
          <button type="button" id="close-login-sheet-btn" aria-label="Đóng" class="w-12 h-12 -mr-2 rounded-full hover:bg-soft-sand/50 flex items-center justify-center text-deep-earth">
            <span class="material-symbols-outlined text-[22px]" aria-hidden="true">close</span>
          </button>
        </div>

        <button type="button" id="login-fill-demo" class="self-start min-h-[40px] px-3.5 rounded-full border border-light-outline bg-soft-sand/40 text-[12.5px] font-semibold text-deep-earth hover:bg-soft-sand/75">
          Điền nhanh tài khoản mẫu
        </button>

        <form id="auth-form" novalidate class="flex flex-col gap-3.5">
          <div class="flex flex-col gap-1.5">
            <label for="auth-phone" class="text-[13px] font-semibold text-deep-earth">Số điện thoại</label>
            <input id="auth-phone" type="tel" inputmode="numeric" placeholder="0908 123 412" class="w-full min-h-[48px] px-4 rounded-xl border border-light-outline bg-light-surface text-deep-earth text-[15px] tabular-nums focus:border-alluvial-brown focus:ring-0">
          </div>

          <div class="flex flex-col gap-1.5">
            <div class="flex items-center justify-between">
              <label for="auth-password" class="text-[13px] font-semibold text-deep-earth">Mật khẩu</label>
              <a href="../forgot-pin/ForgotPin.html" class="min-h-[44px] inline-flex items-center text-[13px] font-semibold text-deep-earth underline decoration-alluvial-brown underline-offset-2 hover:text-rich-soil">Quên mật khẩu?</a>
            </div>
            <div class="relative flex items-center">
              <input id="auth-password" type="password" placeholder="Nhập mật khẩu" class="w-full min-h-[48px] pl-4 pr-12 rounded-xl border border-light-outline bg-light-surface text-deep-earth text-[15px] focus:border-alluvial-brown focus:ring-0">
              <button type="button" id="auth-pw-toggle" aria-label="Hiện mật khẩu" class="absolute right-1 w-11 h-11 rounded-full inline-flex items-center justify-center text-rich-soil hover:bg-soft-sand/45">
                <span id="auth-pw-icon" class="material-symbols-outlined text-[20px]" aria-hidden="true">visibility</span>
              </button>
            </div>
          </div>

          <div id="auth-error" hidden role="alert" class="auth-error-box">
            <span class="material-symbols-outlined text-[18px] text-alluvial-brown mt-0.5" aria-hidden="true">error_outline</span>
            <span id="auth-error-text"></span>
          </div>

          <button id="auth-submit-btn" type="submit" class="w-full min-h-[48px] mt-1 rounded-full bg-deep-earth text-warm-ivory font-label text-[15px] font-semibold inline-flex items-center justify-center gap-2 hover:bg-rich-soil disabled:opacity-75">
            <span id="auth-submit-spinner" hidden class="phusa-spinner" aria-hidden="true"></span>
            <span id="auth-submit-label">Đăng nhập</span>
          </button>
        </form>
      </div>
    </div>

  </div>`,
    script: "const loginSheet = document.getElementById('login-sheet');\n    const phoneInput = document.getElementById('auth-phone');\n    const pwInput = document.getElementById('auth-password');\n    const errBox = document.getElementById('auth-error');\n    const errText = document.getElementById('auth-error-text');\n    const submitBtn = document.getElementById('auth-submit-btn');\n    const submitSpinner = document.getElementById('auth-submit-spinner');\n    const submitLabel = document.getElementById('auth-submit-label');\n\n    function showErr(msg) {\n      errText.textContent = msg;\n      errBox.hidden = false;\n    }\n    function clearErr() {\n      errBox.hidden = true;\n      errText.textContent = '';\n    }\n    function openLogin(focusPhone) {\n      clearErr();\n      loginSheet.hidden = false;\n      if (focusPhone) setTimeout(() => phoneInput.focus(), 180);\n    }\n\n    document.getElementById('open-login-sheet-btn').addEventListener('click', () => openLogin(false));\n    document.getElementById('close-login-sheet-btn').addEventListener('click', () => { loginSheet.hidden = true; });\n\n    document.getElementById('login-fill-demo').addEventListener('click', () => {\n      phoneInput.value = '0908123412';\n      pwInput.value = 'phusa2026';\n      clearErr();\n    });\n\n    document.getElementById('auth-pw-toggle').addEventListener('click', () => {\n      const showing = pwInput.type === 'text';\n      pwInput.type = showing ? 'password' : 'text';\n      document.getElementById('auth-pw-icon').textContent = showing ? 'visibility' : 'visibility_off';\n    });\n\n    document.getElementById('google-auth-btn').addEventListener('click', (e) => {\n      const btn = e.currentTarget;\n      const icon = document.getElementById('google-auth-icon');\n      const label = document.getElementById('google-auth-label');\n      btn.disabled = true;\n      icon.innerHTML = '<span class=\"phusa-spinner\" aria-hidden=\"true\"></span>';\n      label.textContent = 'Đang kết nối Google…';\n      setTimeout(() => {\n        try {\n          localStorage.setItem('phusa_demo_onboarded_v2', '1');\n          localStorage.setItem('phusa_demo_signed_in', '1');\n        } catch {}\n        window.location.href = '../home-d5/HomeVariationD5.html';\n      }, 550);\n    });\n\n    document.getElementById('guest-entry-link').addEventListener('click', () => {\n      try { localStorage.setItem('phusa_demo_onboarded_v2', '1'); } catch {}\n    });\n\n    document.getElementById('auth-form').addEventListener('submit', (e) => {\n      e.preventDefault();\n      clearErr();\n      const phone = phoneInput.value.replace(/\\s+/g, '');\n      const password = pwInput.value.trim();\n\n      if (!phone && !password) {\n        showErr('Vui lòng nhập số điện thoại và mật khẩu để tiếp tục.');\n        return;\n      }\n      if (!/^0\\d{8,10}$/.test(phone)) {\n        showErr('Số điện thoại cần bắt đầu bằng 0 và gồm 9–11 chữ số.');\n        return;\n      }\n      if (password.length < 6) {\n        showErr('Mật khẩu cần tối thiểu 6 ký tự.');\n        return;\n      }\n      if (password === '000000') {\n        showErr('Số điện thoại hoặc mật khẩu chưa đúng. Vui lòng thử lại.');\n        return;\n      }\n\n      submitBtn.disabled = true;\n      submitSpinner.hidden = false;\n      submitLabel.textContent = 'Đang đăng nhập…';\n      setTimeout(() => {\n        try {\n          localStorage.setItem('phusa_demo_onboarded_v2', '1');\n          localStorage.setItem('phusa_demo_signed_in', '1');\n        } catch {}\n        window.location.href = '../home-d5/HomeVariationD5.html';\n      }, 550);\n    });"
  },
  "register": {
    ...{"id":"register","dir":"register","file":"Register.html","label":"Đăng ký","group":"Xác thực","mode":"member","hasNav":false,"url":"phusa.vn/dang-ky"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative overflow-hidden">

    <header class="shrink-0 relative z-10 px-gutter-lg pt-gutter-xl pb-gutter-md flex items-center justify-between gap-gutter-md">
      <a href="../auth/Auth.html" aria-label="Quay lại" class="inline-flex items-center justify-center w-12 h-12 rounded-full border border-light-outline bg-light-surface text-deep-earth hover:bg-soft-sand/45">
        <span class="material-symbols-outlined text-d5-workout" aria-hidden="true">arrow_back</span>
      </a>
      <h1 class="font-section text-d5-section text-deep-earth">Đăng ký</h1>
      <div class="w-12 h-12" aria-hidden="true"></div>
    </header>

    <main class="app-main relative z-10 px-gutter-lg pb-8 flex flex-col justify-between gap-gutter-lg">
      <div class="flex flex-col gap-4">
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-display text-[24px] leading-[30px] text-deep-earth">Tạo thẻ thành viên Phù Sa</h2>
        </div>

        <button type="button" id="reg-fill-demo" class="self-start min-h-[40px] px-1 text-[12.5px] font-semibold text-rich-soil underline decoration-alluvial-brown underline-offset-2">
          Điền nhanh thông tin mẫu
        </button>

        <form id="register-form" novalidate class="flex flex-col gap-3.5">
          <div class="flex flex-col gap-1.5">
            <label for="reg-phone" class="text-[13px] font-semibold text-deep-earth">Số điện thoại</label>
            <input id="reg-phone" type="tel" inputmode="numeric" placeholder="0908 123 412" class="w-full min-h-[48px] px-4 rounded-xl border border-light-outline bg-light-surface text-deep-earth text-[15px] tabular-nums focus:border-alluvial-brown focus:ring-0">
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="reg-name" class="text-[13px] font-semibold text-deep-earth">Họ và tên</label>
            <input id="reg-name" type="text" placeholder="Nguyễn Minh Hải" class="w-full min-h-[48px] px-4 rounded-xl border border-light-outline bg-light-surface text-deep-earth text-[15px] focus:border-alluvial-brown focus:ring-0">
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="reg-password" class="text-[13px] font-semibold text-deep-earth">Mật khẩu</label>
            <input id="reg-password" type="password" placeholder="Tối thiểu 6 ký tự" class="w-full min-h-[48px] px-4 rounded-xl border border-light-outline bg-light-surface text-deep-earth text-[15px] focus:border-alluvial-brown focus:ring-0">
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="reg-password-confirm" class="text-[13px] font-semibold text-deep-earth">Xác nhận mật khẩu</label>
            <input id="reg-password-confirm" type="password" placeholder="Nhập lại mật khẩu" class="w-full min-h-[48px] px-4 rounded-xl border border-light-outline bg-light-surface text-deep-earth text-[15px] focus:border-alluvial-brown focus:ring-0">
          </div>

          <div id="reg-error" hidden role="alert" class="auth-error-box">
            <span class="material-symbols-outlined text-[18px] text-alluvial-brown mt-0.5" aria-hidden="true">error_outline</span>
            <span id="reg-error-text"></span>
          </div>

          <div id="reg-success" hidden role="status" class="flex items-center gap-2 p-3 rounded-xl bg-sage-green/25 border border-sage-green/60 text-deep-earth text-[13px] font-semibold">
            <span class="material-symbols-outlined text-[18px] text-dark-olive" aria-hidden="true">check_circle</span>
            <span>Đã tạo tài khoản thành công.</span>
          </div>

          <button id="reg-submit-btn" type="submit" class="w-full min-h-[48px] mt-1 rounded-full bg-deep-earth text-warm-ivory font-label text-[15px] font-semibold inline-flex items-center justify-center gap-2 hover:bg-rich-soil disabled:opacity-75">
            <span id="reg-submit-spinner" hidden class="phusa-spinner" aria-hidden="true"></span>
            <span id="reg-submit-label">Tạo tài khoản</span>
          </button>
          <a id="reg-continue-link" hidden href="../home-d5/HomeVariationD5.html" class="w-full min-h-[48px] rounded-full bg-deep-earth text-warm-ivory font-label text-[15px] font-semibold inline-flex items-center justify-center gap-2 hover:bg-rich-soil">
            <span>Vào Trang chủ</span>
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_forward</span>
          </a>
        </form>
        <div class="flex items-center gap-3" aria-hidden="true"><span class="h-px flex-1 bg-deep-earth/12"></span><span class="text-[12px] font-medium text-rich-soil">hoặc</span><span class="h-px flex-1 bg-deep-earth/12"></span></div>
        <button type="button" id="reg-google-btn" class="w-full min-h-[48px] px-4 rounded-full border border-light-outline bg-light-surface text-deep-earth font-label text-[14px] font-semibold inline-flex items-center justify-center gap-2.5 hover:bg-soft-sand/45">
          <svg viewBox="0 0 48 48" class="w-[20px] h-[20px]" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.7-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.7-.4-3.9z"/></svg><span id="reg-google-label">Tiếp tục với Google</span>
        </button>
      </div>

      <div class="pt-4 border-t border-deep-earth/12 flex items-center justify-center gap-1.5 text-[14px]">
        <span class="text-rich-soil">Đã có thẻ Phù Sa?</span>
        <a href="../auth/Auth.html" class="min-h-[48px] px-1 inline-flex items-center font-semibold text-deep-earth underline decoration-alluvial-brown underline-offset-2">Đăng nhập</a>
      </div>
    </main>

    <!-- Subtle Low Sediment Wave Band -->
    <svg class="auth-sediment-wave" style="height: 112px; opacity: 0.72;" viewBox="0 0 390 112" fill="none" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 44C108 20 218 68 390 36V112H0V44Z" fill="#E9D8C5" fill-opacity="0.7"/>
      <path d="M0 72C120 52 232 88 390 62V112H0V72Z" fill="#D49A73" fill-opacity="0.28"/>
    </svg>

  </div>`,
    script: "    const errBox = document.getElementById('reg-error');\n    const errText = document.getElementById('reg-error-text');\n    const okBox = document.getElementById('reg-success');\n    const submitBtn = document.getElementById('reg-submit-btn');\n    const spinner = document.getElementById('reg-submit-spinner');\n    const label = document.getElementById('reg-submit-label');\n\n    document.getElementById('reg-fill-demo').addEventListener('click', () => {\n      document.getElementById('reg-phone').value = '0908123412';\n      document.getElementById('reg-name').value = 'Nguyễn Minh Hải';\n      document.getElementById('reg-password').value = 'phusa2026';\n      document.getElementById('reg-password-confirm').value = 'phusa2026';\n      errBox.hidden = true;\n    });\n\n    document.getElementById('reg-google-btn').addEventListener('click', function () { const b=this; b.disabled=true; document.getElementById('reg-google-label').textContent='Đang kết nối Google…'; setTimeout(() => { try { localStorage.setItem('phusa_demo_onboarded_v2', '1'); localStorage.setItem('phusa_demo_signed_in', '1'); } catch {} window.location.href = '../home-d5/HomeVariationD5.html'; }, 550); });\n\n    document.getElementById('register-form').addEventListener('submit', function (e) {\n      e.preventDefault();\n      const name = document.getElementById('reg-name').value.trim();\n      const phone = document.getElementById('reg-phone').value.replace(/\\s+/g, '');\n      const pw = document.getElementById('reg-password').value;\n      const pw2 = document.getElementById('reg-password-confirm').value;\n      errBox.hidden = true;\n      okBox.hidden = true;\n\n      if (!phone && !name && !pw) {\n        errText.textContent = 'Vui lòng nhập đầy đủ số điện thoại, họ tên và mật khẩu.';\n        errBox.hidden = false;\n        return;\n      }\n      if (!/^0\\d{8,10}$/.test(phone)) {\n        errText.textContent = 'Số điện thoại cần bắt đầu bằng 0 và gồm 9–11 chữ số.';\n        errBox.hidden = false;\n        return;\n      }\n      if (name.length < 2) {\n        errText.textContent = 'Vui lòng nhập họ và tên.';\n        errBox.hidden = false;\n        return;\n      }\n      if (pw.length < 6) {\n        errText.textContent = 'Mật khẩu cần tối thiểu 6 ký tự.';\n        errBox.hidden = false;\n        return;\n      }\n      if (pw !== pw2) {\n        errText.textContent = 'Mật khẩu xác nhận không khớp.';\n        errBox.hidden = false;\n        return;\n      }\n\n      submitBtn.disabled = true;\n      spinner.hidden = false;\n      label.textContent = 'Đang tạo tài khoản…';\n      setTimeout(() => {\n        try {\n          localStorage.setItem('phusa_demo_onboarded_v2', '1');\n          localStorage.setItem('phusa_demo_signed_in', '1');\n        } catch {}\n        okBox.hidden = false;\n        submitBtn.hidden = true;\n        document.getElementById('reg-continue-link').hidden = false;\n      }, 550);\n    });"
  },
  "forgot-pin": {
    ...{"id":"forgot-pin","dir":"forgot-pin","file":"ForgotPin.html","label":"Quên mật khẩu","group":"Xác thực","mode":"member","hasNav":false,"url":"phusa.vn/quen-mat-khau"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative overflow-hidden">

    <header class="shrink-0 relative z-10 px-gutter-lg pt-gutter-xl pb-gutter-md flex items-center justify-between gap-gutter-md">
      <a href="../auth/Auth.html" aria-label="Quay lại" class="inline-flex items-center justify-center w-12 h-12 rounded-full border border-light-outline bg-light-surface text-deep-earth hover:bg-soft-sand/45">
        <span class="material-symbols-outlined text-d5-workout" aria-hidden="true">arrow_back</span>
      </a>
      <h1 class="font-section text-d5-section text-deep-earth">Quên mật khẩu</h1>
      <div class="w-12 h-12" aria-hidden="true"></div>
    </header>

    <main class="app-main relative z-10 px-gutter-lg pb-8 flex flex-col justify-between gap-gutter-lg">
      <div class="flex flex-col gap-4">
        <div class="flex flex-col gap-1.5">
          <h2 class="font-display text-[24px] leading-[30px] text-deep-earth">Đặt lại mật khẩu</h2>
          <p class="font-body text-[14px] leading-[20px] text-rich-soil">Xác nhận số điện thoại đã đăng ký để tạo mật khẩu mới.</p>
        </div>

        <form id="forgot-password-form" novalidate class="flex flex-col gap-3.5">
          <div class="flex flex-col gap-1.5">
            <label for="fp-phone" class="text-[13px] font-semibold text-deep-earth">Số điện thoại</label>
            <div class="flex gap-2">
              <input id="fp-phone" type="tel" inputmode="numeric" placeholder="0908 123 412" value="0908123412" class="flex-1 min-w-0 min-h-[48px] px-4 rounded-xl border border-light-outline bg-light-surface text-deep-earth text-[15px] tabular-nums focus:border-alluvial-brown focus:ring-0">
              <button type="button" id="fp-send-otp" class="shrink-0 min-h-[48px] px-4 rounded-xl border border-deep-earth/25 bg-soft-sand/45 text-[13px] font-semibold text-deep-earth inline-flex items-center gap-1.5 hover:bg-soft-sand/80 disabled:opacity-65">
                <span id="fp-otp-spinner" hidden class="phusa-spinner" aria-hidden="true"></span>
                <span id="fp-send-label">Gửi OTP</span>
              </button>
            </div>
          </div>

          <div class="flex flex-col gap-1.5">
            <div class="flex flex-wrap items-center justify-between gap-1">
              <label for="fp-otp" class="text-[13px] font-semibold text-deep-earth">Mã xác nhận (OTP)</label>
              <span id="fp-otp-hint" class="text-[12px] font-medium text-rich-soil tabular-nums">6 chữ số · Mã thử: 482910</span>
            </div>
            <input id="fp-otp" type="text" inputmode="numeric" maxlength="6" placeholder="000000" class="w-full min-h-[48px] px-4 rounded-xl border border-light-outline bg-light-surface text-deep-earth text-[16px] tabular-nums tracking-[0.2em] focus:border-alluvial-brown focus:ring-0">
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="fp-new-password" class="text-[13px] font-semibold text-deep-earth">Mật khẩu mới</label>
            <input id="fp-new-password" type="password" placeholder="Tối thiểu 6 ký tự" class="w-full min-h-[48px] px-4 rounded-xl border border-light-outline bg-light-surface text-deep-earth text-[15px] focus:border-alluvial-brown focus:ring-0">
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="fp-confirm-password" class="text-[13px] font-semibold text-deep-earth">Xác nhận mật khẩu mới</label>
            <input id="fp-confirm-password" type="password" placeholder="Nhập lại mật khẩu mới" class="w-full min-h-[48px] px-4 rounded-xl border border-light-outline bg-light-surface text-deep-earth text-[15px] focus:border-alluvial-brown focus:ring-0">
          </div>

          <div id="fp-error" hidden role="alert" class="auth-error-box">
            <span class="material-symbols-outlined text-[18px] text-alluvial-brown mt-0.5" aria-hidden="true">error_outline</span>
            <span id="fp-error-text"></span>
          </div>

          <div id="fp-success" hidden role="status" class="flex items-center gap-2 p-3 rounded-xl bg-sage-green/25 border border-sage-green/60 text-deep-earth text-[13px] font-semibold">
            <span class="material-symbols-outlined text-[18px] text-dark-olive" aria-hidden="true">check_circle</span>
            <span>Đã cập nhật mật khẩu mới.</span>
          </div>

          <button id="fp-submit-btn" type="submit" class="w-full min-h-[48px] mt-1 rounded-full bg-deep-earth text-warm-ivory font-label text-[15px] font-semibold inline-flex items-center justify-center gap-2 hover:bg-rich-soil disabled:opacity-75">
            <span id="fp-submit-spinner" hidden class="phusa-spinner" aria-hidden="true"></span>
            <span id="fp-submit-label">Cập nhật mật khẩu</span>
          </button>
          <a id="fp-back-link" hidden href="../auth/Auth.html" class="w-full min-h-[48px] mt-1 rounded-full bg-deep-earth text-warm-ivory font-label text-[15px] font-semibold inline-flex items-center justify-center hover:bg-rich-soil">
            Quay lại Đăng nhập
          </a>
        </form>
      </div>

      <p class="text-[13px] text-rich-soil text-center pt-2">
        Cần hỗ trợ trực tiếp? Liên hệ quầy lễ tân Phù Sa.
      </p>
    </main>

    <!-- Subtle Low Sediment Wave Band -->
    <svg class="auth-sediment-wave" style="height: 112px; opacity: 0.72;" viewBox="0 0 390 112" fill="none" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 44C108 20 218 68 390 36V112H0V44Z" fill="#E9D8C5" fill-opacity="0.7"/>
      <path d="M0 72C120 52 232 88 390 62V112H0V72Z" fill="#D49A73" fill-opacity="0.28"/>
    </svg>

  </div>`,
    script: "const sendBtn = document.getElementById('fp-send-otp');\n    const otpSpin = document.getElementById('fp-otp-spinner');\n    const sendLabel = document.getElementById('fp-send-label');\n    const hint = document.getElementById('fp-otp-hint');\n    const errBox = document.getElementById('fp-error');\n    const errText = document.getElementById('fp-error-text');\n    const okBox = document.getElementById('fp-success');\n    const submitBtn = document.getElementById('fp-submit-btn');\n    const submitSpin = document.getElementById('fp-submit-spinner');\n    const submitLabel = document.getElementById('fp-submit-label');\n    let resendTimer = null;\n\n    sendBtn.addEventListener('click', function () {\n      const phone = document.getElementById('fp-phone').value.replace(/\\s+/g, '');\n      errBox.hidden = true;\n      if (!/^0\\d{8,10}$/.test(phone)) {\n        errText.textContent = 'Vui lòng nhập số điện thoại hợp lệ trước khi gửi OTP.';\n        errBox.hidden = false;\n        return;\n      }\n      sendBtn.disabled = true;\n      otpSpin.hidden = false;\n      sendLabel.textContent = 'Đang gửi…';\n      setTimeout(() => {\n        otpSpin.hidden = true;\n        hint.textContent = 'Đã gửi mã 6 chữ số (mã thử: 482910)';\n        hint.className = 'text-[12px] font-semibold text-dark-olive tabular-nums';\n        let left = 60;\n        sendLabel.textContent = left + 's';\n        clearInterval(resendTimer);\n        resendTimer = setInterval(() => {\n          left -= 1;\n          if (left <= 0) {\n            clearInterval(resendTimer);\n            sendBtn.disabled = false;\n            sendLabel.textContent = 'Gửi lại';\n          } else {\n            sendLabel.textContent = left + 's';\n          }\n        }, 1000);\n      }, 450);\n    });\n\n    document.getElementById('forgot-password-form').addEventListener('submit', function (e) {\n      e.preventDefault();\n      const phone = document.getElementById('fp-phone').value.replace(/\\s+/g, '');\n      const otp = document.getElementById('fp-otp').value.trim();\n      const pw = document.getElementById('fp-new-password').value;\n      const pw2 = document.getElementById('fp-confirm-password').value;\n      errBox.hidden = true;\n      okBox.hidden = true;\n\n      if (!otp && !pw && !pw2) {\n        errText.textContent = 'Vui lòng nhập mã OTP 6 chữ số và mật khẩu mới.';\n        errBox.hidden = false;\n        return;\n      }\n      if (!/^0\\d{8,10}$/.test(phone)) {\n        errText.textContent = 'Số điện thoại không hợp lệ.';\n        errBox.hidden = false;\n        return;\n      }\n      if (!/^\\d{6}$/.test(otp)) {\n        errText.textContent = 'Mã OTP cần đúng 6 chữ số.';\n        errBox.hidden = false;\n        return;\n      }\n      if (pw.length < 6) {\n        errText.textContent = 'Mật khẩu mới cần tối thiểu 6 ký tự.';\n        errBox.hidden = false;\n        return;\n      }\n      if (pw !== pw2) {\n        errText.textContent = 'Mật khẩu xác nhận không khớp.';\n        errBox.hidden = false;\n        return;\n      }\n\n      submitBtn.disabled = true;\n      submitSpin.hidden = false;\n      submitLabel.textContent = 'Đang cập nhật…';\n      setTimeout(() => {\n        okBox.hidden = false;\n        submitBtn.hidden = true;\n        document.getElementById('fp-back-link').hidden = false;\n      }, 550);\n    });"
  },
  "home-d5": {
    ...{"id":"home-d5","dir":"home-d5","file":"HomeVariationD5.html","label":"Trang chủ (D5)","group":"Thành viên","mode":"member","hasNav":true,"navTab":"home-d5","url":"phusa.vn"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative">

    <!-- 01 — Header -->
    <header class="shrink-0 px-gutter-lg pt-gutter-xl pb-gutter-md flex items-center justify-between gap-gutter-md">
      <h1
        data-component-id="greeting-d5"
        data-component-type="typography"
        data-component-variant="display"
        data-design-text-token="d5-greeting"
        class="font-display text-d5-greeting text-light-on-surface"
      >Chào Hải.</h1>
      <div class="flex items-center gap-gutter-sm">
        <a
          href="../notifications/Notifications.html"
          aria-label="Thông báo"
          class="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline bg-light-surface text-light-on-surface hover:bg-light-surface-container"
        >
          <span class="material-symbols-outlined text-d5-workout" aria-hidden="true">notifications</span>
        </a>
        <a
          href="../profile-tab/ProfileTab.html"
          aria-label="Hồ sơ thành viên"
          class="w-11 h-11 rounded-full overflow-hidden border border-light-outline shrink-0"
        >
          <img
            src="./images/member_avatar_hai.webp"
            alt="Ảnh đại diện thành viên"
            class="w-full h-full object-cover"
          >
        </a>
      </div>
    </header>

    <main class="app-main px-gutter-lg pb-nav-clearance flex flex-col gap-gutter-xl">

      <!-- 02 — Signature Overlapping Hero -->
      <section aria-label="Không gian tập luyện và thẻ thành viên Phù Sa" class="relative flex flex-col">
        <!-- Editorial Gym Photograph (~240px height) -->
        <div class="gym-photo rounded-lg overflow-hidden h-60">
          <img
            src="./images/abcgym_strength_workout.webp"
            alt="Không gian tập tạ và máy kéo cáp dưới ánh nắng tự nhiên tại Phù Sa"
            class="w-full h-full object-cover"
          >
        </div>

        <!-- Overlapping Physical-Style Membership Pass (inset 12px, -64px overlap, straight) -->
        <article
          data-component-id="card-membership-d5"
          data-component-type="card"
          data-component-variant="elevated"
          onclick="window.location.href='../profile-tab/ProfileTab.html'"
          class="relative -mt-16 mx-3 overflow-hidden bg-light-surface-dark text-light-on-surface-dark rounded-lg p-gutter-lg flex flex-col gap-gutter-md shadow-lg cursor-pointer"
        >
          <!-- Organic Sediment Contour Graphics -->
          <svg aria-hidden="true" viewBox="0 0 330 210" fill="none" class="absolute inset-0 w-full h-full pointer-events-none opacity-65">
            <path d="M-16 40C68 14 142 74 228 36C282 14 316 28 350 18" stroke="#503626" stroke-width="1.5"/>
            <path d="M-16 112C72 84 156 150 244 108C296 84 326 98 350 88" stroke="#503626" stroke-width="2"/>
            <path d="M-16 140C80 112 164 176 254 136C302 114 330 126 350 118" stroke="#986446" stroke-width="1.25"/>
            <path d="M-16 170C88 142 174 198 264 162C308 144 334 154 350 146" stroke="#D49A73" stroke-width="0.9"/>
          </svg>

          <!-- Top Row -->
          <div class="relative flex items-center justify-between gap-2">
            <span data-design-text-token="d5-support" class="member-brand">${brand}</span>
            <span data-design-text-token="d5-support" class="font-label text-d5-support font-semibold text-natural-clay">Premium</span>
          </div>

          <!-- Middle Row: 3/5 Weekly Goal & 5 Horizontal Progress Segments -->
          <div class="relative flex flex-col gap-gutter-sm pt-gutter-xs">
            <div class="flex items-baseline gap-gutter-sm">
              <div class="inline-flex items-baseline tabular-nums">
                <span
                  data-component-id="typography-hero-d5"
                  data-component-type="typography"
                  data-component-variant="display"
                  data-design-text-token="d5-hero"
                  class="font-display text-d5-hero text-light-on-surface-dark"
                >3</span>
                <span data-design-text-token="d5-denom" class="font-display text-d5-denom text-soft-sand/75">/5</span>
              </div>
              <span data-design-text-token="d5-support" class="font-body text-d5-support font-medium text-soft-sand">buổi tuần này</span>
            </div>

            <!-- 5 Horizontal Progress Segments -->
            <div class="grid grid-cols-5 gap-1.5" aria-label="Tiến độ 3 trên 5 buổi tuần này">
              <span class="h-1.5 rounded-full bg-sage-green sage-seg"></span>
              <span class="h-1.5 rounded-full bg-sage-green sage-seg"></span>
              <span class="h-1.5 rounded-full bg-sage-green sage-seg"></span>
              <span class="h-1.5 rounded-full bg-light-surface-soil"></span>
              <span class="h-1.5 rounded-full bg-light-surface-soil"></span>
            </div>
          </div>

          <!-- Bottom Action: Full-Width Warm Ivory QR Button -->
          <div class="relative pt-gutter-xs">
            <a
              data-component-id="button-qr-d5"
              data-component-type="button"
              data-component-variant="with-icon"
              href="../qr-pass/QRPass.html"
              onclick="event.stopPropagation()"
              class="w-full min-h-[48px] inline-flex items-center justify-center gap-gutter-sm bg-light-surface text-light-surface-dark rounded-full px-gutter-lg py-3 font-label text-d5-button hover:bg-light-surface-container"
            >
              <span class="material-symbols-outlined text-d5-workout" aria-hidden="true">qr_code_2</span>
              <span data-design-text-token="d5-button">Hiện mã QR</span>
            </a>
          </div>
        </article>
      </section>

      <!-- 03 — Today's Workout (Open Editorial Row) -->
      <section aria-label="Buổi tập hôm nay" class="flex items-center justify-between gap-gutter-md pt-gutter-xs">
        <div class="flex flex-col gap-gutter-xs">
          <h2 id="d5-today-title" data-design-text-token="d5-workout" class="font-section text-d5-workout text-light-on-surface">Ngực &amp; tay sau</h2>
          <span id="d5-today-meta" data-design-text-token="d5-support" class="font-body text-d5-support font-medium text-light-on-surface-muted tabular-nums">6 bài · 45 phút</span>
        </div>
        <a
          id="d5-start-btn"
          data-component-id="button-start-d5"
          data-component-type="button"
          data-component-variant="primary"
          href="../active-workout/ActiveWorkout.html"
          class="shrink-0 min-h-[48px] inline-flex items-center justify-center gap-1.5 bg-light-primary text-light-on-primary rounded-full px-gutter-lg py-3 font-label text-d5-button hover:bg-light-surface-dark"
        >
          <span data-design-text-token="d5-button">Bắt đầu</span>
          <span class="material-symbols-outlined text-d5-body" aria-hidden="true">arrow_forward</span>
        </a>
      </section>

      <!-- 03B — Class & PT Booking Entry Point -->
      <section aria-label="Đặt lịch lớp và PT">
        <a
          href="../class-schedule/ClassSchedule.html"
          class="w-full rounded-lg bg-light-surface border border-light-outline px-4 py-3 flex items-center justify-between gap-3 hover:bg-light-surface-container/40 transition-colors"
        >
          <div class="flex items-center gap-3 min-w-0">
            <span class="w-9 h-9 rounded-full bg-light-surface-dark text-light-on-surface-dark inline-flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">calendar_month</span>
            </span>
            <div class="flex flex-col gap-0.5 min-w-0">
              <span class="font-section text-sm text-light-on-surface">Đặt lịch</span>
              <span class="font-body text-xs text-light-on-surface-muted truncate">Lớp nhóm &amp; PT 1:1 · Còn 6/10 buổi</span>
            </div>
          </div>
          <span class="material-symbols-outlined text-[20px] text-light-on-surface-muted shrink-0" aria-hidden="true">chevron_right</span>
        </a>
      </section>

      
      <!-- 03C — Live Gym Occupancy Module (Aligned with Stitch AssistantHub & WorkoutTab data) -->
      <section aria-label="Mức đông tại phòng" data-gsap-card class="rounded-lg border border-light-outline bg-light-surface p-4 flex flex-col gap-3">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-light-primary shrink-0"></span>
            <h3 class="font-section text-[15px] text-light-on-surface">Mức đông tại phòng</h3>
          </div>
          <span id="occ-badge" class="px-2.5 py-0.5 rounded-full bg-light-surface-container text-rich-soil text-[12px] font-semibold tabular-nums">Khá đông · 28 người</span>
        </div>
        <div id="occ-bars" class="grid grid-cols-5 gap-2 items-end h-16 pt-1" aria-label="Lượt vào theo giờ">
          <button type="button" data-occ-hour="06:00" data-occ-count="18" data-occ-note="Vắng" class="occ-bar-btn flex flex-col items-center gap-1 h-full justify-end cursor-pointer">
            <div class="w-full rounded-t-[4px] bg-light-surface-container transition-colors" data-bar-grow style="height: 43%;"></div>
            <span class="text-[11px] text-light-on-surface-muted tabular-nums">06:00</span>
          </button>
          <button type="button" data-occ-hour="12:00" data-occ-count="16" data-occ-note="Vắng" class="occ-bar-btn flex flex-col items-center gap-1 h-full justify-end cursor-pointer">
            <div class="w-full rounded-t-[4px] bg-light-surface-container transition-colors" data-bar-grow style="height: 38%;"></div>
            <span class="text-[11px] text-light-on-surface-muted tabular-nums">12:00</span>
          </button>
          <button type="button" data-occ-hour="16:00" data-occ-count="24" data-occ-note="Vừa phải" class="occ-bar-btn flex flex-col items-center gap-1 h-full justify-end cursor-pointer">
            <div class="w-full rounded-t-[4px] bg-light-surface-container transition-colors" data-bar-grow style="height: 57%;"></div>
            <span class="text-[11px] text-light-on-surface-muted tabular-nums">16:00</span>
          </button>
          <button type="button" data-occ-hour="18:00" data-occ-count="42" data-occ-note="Cao điểm" class="occ-bar-btn flex flex-col items-center gap-1 h-full justify-end cursor-pointer" aria-pressed="true">
            <div class="w-full rounded-t-[4px] bg-light-primary transition-colors" data-bar-grow style="height: 100%;"></div>
            <span class="text-[11px] font-semibold text-light-primary tabular-nums">18:00</span>
          </button>
          <button type="button" data-occ-hour="20:30" data-occ-count="15" data-occ-note="Vắng hơn" class="occ-bar-btn flex flex-col items-center gap-1 h-full justify-end cursor-pointer">
            <div class="w-full rounded-t-[4px] bg-sage-green transition-colors" data-bar-grow style="height: 36%;"></div>
            <span class="text-[11px] font-medium text-dark-olive tabular-nums">20:30</span>
          </button>
        </div>
        <div class="flex items-center justify-between text-[12px] text-light-on-surface-muted tabular-nums pt-0.5">
          <span id="occ-detail">18:00 · 42 lượt · Cao điểm</span>
          <span class="text-dark-olive font-medium">Vắng hơn từ 20:30</span>
        </div>
      </section>

      <!-- 04 — Recent Activity (2 entries) -->
      <section aria-label="Gần đây" class="flex flex-col gap-gutter-sm pt-gutter-xs">
        <h3 data-design-text-token="d5-section" class="font-section text-d5-section text-light-on-surface">Gần đây</h3>
        <div class="flex flex-col divide-y divide-light-outline/70">
          <a href="../workout-detail/WorkoutDetail.html?session=lung-tay-truoc" class="min-h-[56px] py-3 flex items-center justify-between gap-gutter-md">
            <span data-design-text-token="d5-body" class="font-body text-d5-body text-light-on-surface">Lưng &amp; tay trước</span>
            <div class="flex items-center gap-gutter-sm">
              <span data-design-text-token="d5-support" class="font-body text-d5-support font-medium text-light-on-surface-muted tabular-nums">Thứ 6 · 48 phút</span>
              <span class="material-symbols-outlined text-d5-workout text-light-on-surface-muted" aria-hidden="true">chevron_right</span>
            </div>
          </a>
          <a href="../workout-detail/WorkoutDetail.html?session=chan-vai" class="min-h-[56px] py-3 flex items-center justify-between gap-gutter-md">
            <span data-design-text-token="d5-body" class="font-body text-d5-body text-light-on-surface">Chân &amp; vai</span>
            <div class="flex items-center gap-gutter-sm">
              <span data-design-text-token="d5-support" class="font-body text-d5-support font-medium text-light-on-surface-muted tabular-nums">Thứ 4 · 52 phút</span>
              <span class="material-symbols-outlined text-d5-workout text-light-on-surface-muted" aria-hidden="true">chevron_right</span>
            </div>
          </a>
        </div>
      </section>

    </main>

    

  </div>`,
    script: "try {\n      const plan = JSON.parse(localStorage.getItem('phusa_demo_plan_exercises') || 'null');\n      if (Array.isArray(plan) && plan.length > 0) {\n        const meta = document.getElementById('d5-today-meta');\n        if (meta) meta.textContent = plan.length + ' bài · ' + Math.max(20, plan.length * 7 + 3) + ' phút';\n      }\n      const startBtn = document.getElementById('d5-start-btn');\n      const active = JSON.parse(localStorage.getItem('phusa_demo_active_session') || 'null');\n      if (startBtn && (!active || !active.startedAt)) {\n        startBtn.href = '../active-workout/ActiveWorkout.html?fresh=1';\n      }\n    } catch {}"
  },
  "qr-pass": {
    ...{"id":"qr-pass","dir":"qr-pass","file":"QRPass.html","label":"Mã QR thành viên","group":"Thành viên","mode":"member","hasNav":false,"url":"phusa.vn/ma-qr"},
    html: `<div class="app-shell qr-pass-shell flex flex-col relative overflow-hidden">

    <!-- Subtle Alluvial Sediment Textured Backdrop -->
    <svg aria-hidden="true" viewBox="0 0 390 844" fill="none" preserveAspectRatio="xMidYMid slice" class="absolute inset-0 w-full h-full pointer-events-none">
      <path d="M-40 120C60 72 150 164 260 110C330 76 385 96 430 82V880H-40V120Z" fill="#35251D" fill-opacity="0.58"/>
      <path d="M-40 280C76 230 168 332 280 274C348 238 394 262 430 248V880H-40V280Z" fill="#503626" fill-opacity="0.34"/>
      <path d="M-40 520C84 470 182 574 294 514C358 480 400 496 430 486V880H-40V520Z" fill="#986446" fill-opacity="0.18"/>
      <path d="M-40 724C58 692 140 766 232 730C312 698 372 722 430 704V880H-40V724Z" fill="#986446" fill-opacity="0.28"/>
      <path d="M-40 784C72 754 164 812 278 776C346 756 392 768 430 758V880H-40V784Z" fill="#180F0B" fill-opacity="0.46"/>
    </svg>

    <!-- Minimal Top Header -->
    <header class="relative z-10 shrink-0 px-4 pt-2.5 pb-2 flex items-center justify-between gap-3">
      <a
        href="../home-d5/HomeVariationD5.html"
        aria-label="Quay lại Trang chủ"
        class="min-h-[40px] px-2 -ml-1 rounded-full inline-flex items-center gap-1.5 text-warm-ivory/90 hover:text-warm-ivory hover:bg-warm-ivory/10 transition-colors"
      >
        <span class="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_back</span>
        <span class="font-section text-[14px] font-semibold leading-none">Mã QR thành viên</span>
      </a>

      <!-- Thin Countdown Ring Badge (tap to toggle expired preview) -->
      <button
        type="button"
        id="qr-top-ring-wrap"
        title="Đếm ngược làm mới mã (chạm để xem trạng thái hết hạn)"
        aria-label="Đếm ngược làm mới mã QR"
        class="relative w-10 h-10 rounded-full bg-warm-ivory/10 inline-flex items-center justify-center shrink-0 cursor-pointer hover:bg-warm-ivory/15"
      >
        <svg viewBox="0 0 36 36" class="w-10 h-10 -rotate-90" aria-hidden="true">
          <circle cx="18" cy="18" r="15" fill="none" stroke="#F8F5EF" stroke-opacity="0.18" stroke-width="2"></circle>
          <circle id="qr-ring-progress" cx="18" cy="18" r="15" fill="none" stroke="#A8B99A" stroke-width="2" stroke-linecap="round"></circle>
        </svg>
        <span id="qr-countdown-top" class="absolute text-[10px] font-bold text-warm-ivory tabular-nums leading-none">24s</span>
      </button>
    </header>

    <!-- Main Ticket Stage -->
    <main class="relative z-10 flex-1 min-h-0 px-4 pt-1 pb-4 flex flex-col justify-between gap-3">

      <!-- Dominant Full-Bleed Event-Ticket Pass (Warm copper with an ivory QR field) -->
      <section
        id="qr-ticket-card"
        aria-label="Thẻ vào cửa Phù Sa"
        class="qr-ticket-card flex-1 min-h-0 w-full px-5 pt-5 pb-4 flex flex-col justify-between overflow-hidden"
      >
        <!-- Ticket Headline Block -->
        <div class="shrink-0 flex flex-col gap-1.5">
          <div class="flex items-start justify-between gap-2">
            <h1 class="font-display text-[48px] leading-[0.9] tracking-[-0.045em] font-extrabold uppercase text-[#14100D]">PHÙ SA</h1>
            <svg viewBox="0 0 32 32" class="w-7 h-7 shrink-0 mt-1 text-[#14100D]" fill="none" aria-hidden="true">
              <path d="M4 11C8.5 7.5 13 7.5 16 11C19 14.5 23.5 14.5 28 11" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
              <path d="M4 17.5C8.5 14 13 14 16 17.5C19 21 23.5 21 28 17.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
              <path d="M8 23.5C11 21.5 13.5 21.5 16 23.5C18.5 25.5 21 25.5 24 23.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="flex items-center justify-between gap-2 pt-1 text-[11px] font-bold uppercase tracking-[0.055em] text-[#14100D]/80 tabular-nums border-t border-[#14100D]/15">
            <span>PREMIUM · CÒN 24 NGÀY</span>
            <span>Hạn 19/01/2027</span>
          </div>
        </div>

        <!-- Centered High-Contrast Scannable QR Stage -->
        <div id="qr-code-stage" class="qr-code-stage relative flex-1 min-h-0 flex flex-col items-center justify-center gap-2.5 my-2">
          <button
            type="button"
            id="demo-qr-btn"
            aria-label="Chạm mã để thử check-in"
            class="qr-svg-wrap relative p-4 rounded-xl bg-[#fffaf0] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14100D]"
          >
            <svg viewBox="0 0 210 210" class="w-[216px] h-[216px] text-[#14100D]" fill="currentColor" aria-label="Mã QR vào cửa Phù Sa">
              <!-- Finder patterns (quiet zone: 10px ivory margin) -->
              <path class="qr-mod" d="M10 10h54v54H10V10zm9 9v36h36V19H19zm9 9h18v18H28V28z"/>
              <path class="qr-mod" d="M146 10h54v54h-54V10zm9 9v36h36V19h-36zm9 9h18v18h-18V28z"/>
              <path class="qr-mod" d="M10 146h54v54H10v-54zm9 9v36h36v-36H19zm9 9h18v18H28v-18z"/>

              <!-- Timing & top data modules -->
              <rect class="qr-mod" x="74" y="10" width="9" height="9"/><rect class="qr-mod" x="92" y="10" width="9" height="9"/><rect class="qr-mod" x="110" y="10" width="18" height="9"/><rect class="qr-mod" x="132" y="10" width="9" height="9"/>
              <rect class="qr-mod" x="74" y="28" width="18" height="9"/><rect class="qr-mod" x="101" y="28" width="9" height="18"/><rect class="qr-mod" x="119" y="28" width="18" height="9"/>
              <rect class="qr-mod" x="83" y="46" width="9" height="18"/><rect class="qr-mod" x="119" y="46" width="9" height="9"/><rect class="qr-mod" x="132" y="46" width="9" height="18"/>
              <rect class="qr-mod" x="74" y="64" width="9" height="9"/><rect class="qr-mod" x="92" y="64" width="18" height="9"/><rect class="qr-mod" x="119" y="64" width="18" height="9"/>

              <!-- Left band -->
              <rect class="qr-mod" x="10" y="74" width="9" height="18"/><rect class="qr-mod" x="28" y="74" width="18" height="9"/><rect class="qr-mod" x="55" y="74" width="18" height="9"/>
              <rect class="qr-mod" x="19" y="92" width="18" height="9"/><rect class="qr-mod" x="46" y="92" width="9" height="18"/><rect class="qr-mod" x="64" y="92" width="9" height="9"/>
              <rect class="qr-mod" x="10" y="110" width="18" height="9"/><rect class="qr-mod" x="37" y="110" width="9" height="18"/><rect class="qr-mod" x="55" y="110" width="18" height="9"/>
              <rect class="qr-mod" x="19" y="128" width="9" height="9"/><rect class="qr-mod" x="46" y="128" width="18" height="9"/>

              <!-- Right band -->
              <rect class="qr-mod" x="137" y="74" width="18" height="9"/><rect class="qr-mod" x="164" y="74" width="9" height="18"/><rect class="qr-mod" x="182" y="74" width="18" height="9"/>
              <rect class="qr-mod" x="146" y="92" width="9" height="18"/><rect class="qr-mod" x="173" y="92" width="18" height="9"/>
              <rect class="qr-mod" x="137" y="110" width="18" height="9"/><rect class="qr-mod" x="164" y="110" width="9" height="9"/><rect class="qr-mod" x="182" y="110" width="9" height="18"/>
              <rect class="qr-mod" x="146" y="128" width="18" height="9"/><rect class="qr-mod" x="173" y="128" width="27" height="9"/>

              <!-- Center perimeter (leaves clean flat zone x=76..134, y=76..134 for emblem) -->
              <rect class="qr-mod" x="83" y="137" width="18" height="9"/><rect class="qr-mod" x="110" y="137" width="18" height="9"/>

              <!-- Bottom band -->
              <rect class="qr-mod" x="74" y="155" width="9" height="18"/><rect class="qr-mod" x="92" y="155" width="18" height="9"/><rect class="qr-mod" x="119" y="155" width="9" height="9"/><rect class="qr-mod" x="137" y="155" width="18" height="9"/><rect class="qr-mod" x="164" y="155" width="18" height="18"/><rect class="qr-mod" x="191" y="155" width="9" height="18"/>
              <rect class="qr-mod" x="83" y="173" width="9" height="9"/><rect class="qr-mod" x="101" y="173" width="18" height="9"/><rect class="qr-mod" x="128" y="173" width="18" height="9"/><rect class="qr-mod" x="155" y="173" width="9" height="18"/><rect class="qr-mod" x="182" y="173" width="9" height="9"/>
              <rect class="qr-mod" x="74" y="191" width="18" height="9"/><rect class="qr-mod" x="101" y="191" width="9" height="9"/><rect class="qr-mod" x="119" y="191" width="18" height="9"/><rect class="qr-mod" x="146" y="191" width="9" height="9"/><rect class="qr-mod" x="164" y="191" width="18" height="9"/><rect class="qr-mod" x="191" y="191" width="9" height="9"/>

              <!-- Clean center cutout & Phù Sa leaf/sediment emblem -->
              <rect x="81" y="81" width="48" height="48" rx="10" fill="#fffaf0"/>
              <g class="qr-mod" transform="translate(88, 88)" fill="none" stroke="#14100D" stroke-width="2.75" stroke-linecap="round">
                <path d="M4 11C9 7 14 7 17 11C20 15 25 15 30 11"/>
                <path d="M4 18C9 14 14 14 17 18C20 22 25 22 30 18"/>
                <path d="M8.5 24.5C11.5 22.3 14.3 22.3 17 24.5C19.7 26.7 22.5 26.7 25.5 24.5"/>
              </g>
            </svg>
          </button>

          <p class="text-[12px] font-semibold text-[#14100D]/80 tabular-nums text-center">
            Làm mới sau <strong id="qr-countdown" class="font-bold text-[#14100D]">24s</strong> · Độ sáng tự động
          </p>

          <!-- Expired State Overlay -->
          <div
            id="qr-expired-overlay"
            hidden
            class="absolute inset-0 z-20 flex items-center justify-center p-4"
          >
            <div class="bg-[#35251D] text-[#F8F5EF] rounded-2xl px-6 py-5 shadow-xl flex flex-col items-center gap-3 text-center max-w-[240px]">
              <span class="w-11 h-11 rounded-full bg-[#F8F5EF]/12 text-[#D49A73] inline-flex items-center justify-center">
                <span class="material-symbols-outlined text-[24px]" aria-hidden="true">schedule</span>
              </span>
              <div class="flex flex-col gap-0.5">
                <h2 class="font-section text-[16px] font-bold text-[#F8F5EF]">Mã đã hết hạn</h2>
                <p class="text-[12px] text-soft-sand/85">Tạo lại mã mới để tiếp tục vào cửa.</p>
              </div>
              <button
                type="button"
                id="qr-retry-btn"
                class="min-h-[42px] px-5 rounded-full bg-[#F8F5EF] text-[#35251D] font-label text-[13px] font-semibold inline-flex items-center gap-1.5 hover:bg-soft-sand cursor-pointer"
              >
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">refresh</span>
                <span>Thử lại</span>
              </button>
            </div>
          </div>

          <!-- Offline State Overlay -->
          <div
            id="qr-offline-overlay"
            hidden
            class="absolute inset-0 z-20 flex items-center justify-center p-4"
          >
            <div class="bg-[#35251D] text-[#F8F5EF] rounded-2xl px-6 py-5 shadow-xl flex flex-col items-center gap-3 text-center max-w-[240px]">
              <span class="w-11 h-11 rounded-full bg-[#F8F5EF]/12 text-soft-sand inline-flex items-center justify-center">
                <span class="material-symbols-outlined text-[24px]" aria-hidden="true">wifi_off</span>
              </span>
              <div class="flex flex-col gap-0.5">
                <h2 class="font-section text-[16px] font-bold text-[#F8F5EF]">Không có kết nối mạng</h2>
                <p class="text-[12px] text-soft-sand/85">Kiểm tra kết nối và thử lại.</p>
              </div>
              <button
                type="button"
                id="qr-offline-retry-btn"
                class="min-h-[42px] px-5 rounded-full bg-[#F8F5EF] text-[#35251D] font-label text-[13px] font-semibold inline-flex items-center gap-1.5 hover:bg-soft-sand cursor-pointer"
              >
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">refresh</span>
                <span>Thử lại</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Bottom Member Row -->
        <div class="shrink-0 flex items-end justify-between gap-3 pt-2 border-t border-[#14100D]/15">
          <div class="flex flex-col">
            <span class="font-section text-[15px] font-bold leading-tight text-[#14100D]">Hải</span>
            <span class="text-[12px] font-semibold text-[#14100D]/75 tabular-nums">PS-2026-0842</span>
          </div>
          <span class="text-[11px] font-semibold text-[#14100D]/65">Chạm mã để thử</span>
        </div>
      </section>

      <!-- Two Frosted-Glass Action Buttons Below Ticket (only glassmorphism on this screen) -->
      <div class="grid grid-cols-2 gap-3 shrink-0">
        <a
          href="../my-bookings/MyBookings.html"
          class="qr-glass-btn rounded-[20px] p-3.5 h-[84px] flex flex-col justify-between text-left"
        >
          <span class="material-symbols-outlined text-[22px] text-deep-earth" aria-hidden="true">calendar_month</span>
          <span class="font-section text-[14px] font-bold text-deep-earth leading-none">Lịch của tôi</span>
        </a>
        <a
          href="../renewal/Renewal.html"
          class="qr-glass-btn rounded-[20px] p-3.5 h-[84px] flex flex-col justify-between text-left"
        >
          <span class="material-symbols-outlined text-[22px] text-deep-earth" aria-hidden="true">autorenew</span>
          <span class="font-section text-[14px] font-bold text-deep-earth leading-none">Gia hạn</span>
        </a>
      </div>

    </main>
  </div>`,
    script: "const stage = document.getElementById('qr-code-stage');\n    const expiredOverlay = document.getElementById('qr-expired-overlay');\n    const offlineOverlay = document.getElementById('qr-offline-overlay');\n    const countdownEl = document.getElementById('qr-countdown');\n    const countdownTop = document.getElementById('qr-countdown-top');\n    const topRingBtn = document.getElementById('qr-top-ring-wrap');\n\n    let seconds = 24;\n    let isExpired = false;\n\n    function updateCountdownText() {\n      if (countdownEl) countdownEl.textContent = seconds + 's';\n      if (countdownTop) countdownTop.textContent = seconds + 's';\n    }\n\n    function setExpired(expired) {\n      isExpired = expired;\n      if (stage) stage.classList.toggle('is-expired', expired);\n      if (expiredOverlay) expiredOverlay.hidden = !expired;\n      if (offlineOverlay && expired) offlineOverlay.hidden = true;\n      if (!expired) {\n        seconds = 24;\n        updateCountdownText();\n      }\n    }\n\n    function setOffline(offline) {\n      if (offlineOverlay) offlineOverlay.hidden = !offline;\n      if (stage) stage.classList.toggle('is-expired', offline || isExpired);\n      if (expiredOverlay && offline) expiredOverlay.hidden = true;\n    }\n\n    if (!navigator.onLine) {\n      setOffline(true);\n    }\n\n    window.addEventListener('offline', () => setOffline(true));\n    window.addEventListener('online', () => {\n      setOffline(false);\n      setExpired(false);\n    });\n\n    document.getElementById('qr-retry-btn')?.addEventListener('click', () => setExpired(false));\n    document.getElementById('qr-offline-retry-btn')?.addEventListener('click', () => {\n      if (navigator.onLine) {\n        setOffline(false);\n        setExpired(false);\n      }\n    });\n\n    topRingBtn?.addEventListener('click', () => {\n      setExpired(!isExpired);\n    });\n\n    updateCountdownText();\n    setInterval(() => {\n      if (!isExpired && offlineOverlay && offlineOverlay.hidden) {\n        if (seconds > 1) {\n          seconds -= 1;\n          updateCountdownText();\n        } else {\n          seconds = 0;\n          updateCountdownText();\n          setExpired(true);\n        }\n      }\n    }, 1000);"
  },
};

// Keep opening, authentication, home and check-in synchronous. Secondary flows
// are loaded once per session, with a separate bundle for the desktop dashboard.
export const SCREENS = Object.assign(
  Object.create(null),
  Object.fromEntries(SCREEN_LIST.map(screen => [screen.id, screen])),
  initialScreens,
);

export async function loadScreenGroup(mode) {
  const { screens } = mode === 'admin' ? await import('./admin.js') : await import('./member.js');
  Object.assign(SCREENS, screens);
}
