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
    <img src="data:image/webp;base64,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" alt="" aria-hidden="true" class="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none">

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
            src="./images/member_avatar_hai.jpg"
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
            src="./images/abcgym_strength_workout.jpg"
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
