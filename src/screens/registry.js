import avatar from '../../apps/mobile/assets/images/member_avatar_hai.webp';
import gymPhoto from '../../apps/mobile/assets/images/abcgym_strength_workout.webp';
import memberQr from '../../apps/mobile/assets/qr/member-demo.png';
import { mountQrPass } from './qrPass.js';
import { auth, register, recovery, mountAccount } from './account.js';
import { brand } from '../brand/index.js';
import { onboarding } from './onboarding.js';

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
    "label": "Đặt lịch",
    "group": "Đặt lịch & Tập luyện",
    "mode": "member",
    "hasNav": true,
    "navTab": "class-schedule",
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
    "navTab": "class-schedule",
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
    "navTab": "class-schedule",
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
    "navTab": "class-schedule",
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
    "navTab": "profile-tab",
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
    "id": "feedback",
    "dir": "feedback",
    "file": "Feedback.html",
    "label": "Góp ý & báo lỗi",
    "group": "Tài khoản & Thanh toán",
    "mode": "member",
    "hasNav": false,
    "url": "phusa.vn/gop-y"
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
    "id": "staff-workspace",
    "dir": "staff-workspace",
    "file": "Staff.html",
    "label": "Ca làm việc · Nhân sự",
    "group": "Xác thực",
    "mode": "member",
    "hasNav": false,
    "url": "phusa.vn/nhan-su"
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
    "id": "admin-staff",
    "dir": "admin-staff",
    "file": "AdminStaff.html",
    "label": "Nhân sự",
    "group": "Quản trị (Web)",
    "mode": "admin",
    "hasNav": false,
    "url": "admin.phusa.vn/nhan-su"
  },
  ...[
    ['admin-sales', 'AdminSales.html', 'Kinh doanh', 'kinh-doanh'],
    ['admin-lockers', 'AdminLockers.html', 'Tủ đồ', 'tu-do'],
  ].map(([id,file,label,path]) => ({
    id, dir:id, file, label, group:'Quản trị (Web)', mode:'admin', hasNav:false, url:'admin.phusa.vn/' + path,
  })),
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
    html: auth,
    mount: mountAccount,
  },
  "register": {
    ...{"id":"register","dir":"register","file":"Register.html","label":"Đăng ký","group":"Xác thực","mode":"member","hasNav":false,"url":"phusa.vn/dang-ky"},
    html: register,
    mount: mountAccount,
  },
  "forgot-pin": {
    ...{"id":"forgot-pin","dir":"forgot-pin","file":"ForgotPin.html","label":"Quên mật khẩu","group":"Xác thực","mode":"member","hasNav":false,"url":"phusa.vn/quen-mat-khau"},
    html: recovery,
    mount: mountAccount,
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
      >Chào <span data-profile-name>Hải</span>.</h1>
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
            src="${avatar}"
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
            src="${gymPhoto}" fetchpriority="high"
            alt="Không gian tập tạ và máy kéo cáp dưới ánh nắng tự nhiên tại Phù Sa"
            class="w-full h-full object-cover"
          >
        </div>

        <!-- Overlapping Physical-Style Membership Pass (inset 12px, -64px overlap, straight) -->
        <article
          data-component-id="card-membership-d5"
          data-component-type="card"
          data-component-variant="elevated"
          class="relative -mt-16 mx-3 overflow-hidden bg-light-surface-dark text-light-on-surface-dark rounded-lg p-gutter-lg flex flex-col gap-gutter-md shadow-lg"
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

          <!-- Weekly progress shortcut -->
          <a href="#progress-tab" class="weekly-shortcut relative flex flex-col gap-gutter-sm pt-gutter-xs">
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
              <span data-week-label data-design-text-token="d5-support" class="font-body text-d5-support font-medium text-soft-sand">buổi tuần này</span>
              <span class="weekly-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
                  <path d="M5 19 19 5 M6 5H19V18" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
            </div>

            <div id="weekly-segments" class="grid gap-1.5"></div>
          </a>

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

      <!-- 03C — Live Gym Occupancy Module (Aligned with Stitch AssistantHub & WorkoutTab data) -->
      <section aria-label="Mật độ phòng" data-gsap-card class="rounded-lg border border-light-outline bg-light-surface p-4 flex flex-col gap-3">
        <h3 class="font-section text-[15px] text-light-on-surface">Mật độ phòng</h3>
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
    script: `try {
      const active = JSON.parse(localStorage.getItem('phusa_demo_active_session') || 'null');
      const running = active?.exercises?.length;
      const routine = running ? active : JSON.parse(localStorage.getItem('phusa_demo_plan') || 'null');
      const plan = routine?.exercises || JSON.parse(localStorage.getItem('phusa_demo_plan_exercises') || 'null');
      if (Array.isArray(plan) && plan.length) {
        const title = document.getElementById('d5-today-title');
        if (routine?.title) {
          title.textContent = routine.title;
          title.style.overflowWrap = 'anywhere';
        }
        document.getElementById('d5-today-meta').textContent =
          plan.length + ' bài · ' + Math.max(20, plan.length * 7 + 3) + ' phút';
      }
      const startBtn = document.getElementById('d5-start-btn');
      if (running) startBtn.firstElementChild.textContent = 'Tiếp tục';
      else startBtn.href = '../active-workout/ActiveWorkout.html?fresh=1';
    } catch {}`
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
        title="Thử hết hạn hoặc làm mới mã"
        aria-label="Đếm ngược làm mới mã QR"
        class="relative w-10 h-10 rounded-full bg-warm-ivory/10 inline-flex items-center justify-center shrink-0 cursor-pointer hover:bg-warm-ivory/15"
      >
        <svg viewBox="0 0 36 36" class="w-10 h-10 -rotate-90" aria-hidden="true">
          <circle cx="18" cy="18" r="15" fill="none" stroke="#F8F5EF" stroke-opacity="0.18" stroke-width="2"></circle>
          <circle id="qr-ring-progress" cx="18" cy="18" r="15" fill="none" stroke="#99BFB1" stroke-width="2" stroke-linecap="round"></circle>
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
            <h1 class="qr-brand">${brand}</h1>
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
            <img src="${memberQr}" width="216" height="216" alt="Mã QR hội viên bản thử" draggable="false" />
          </button>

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
                <p class="text-[12px] text-soft-sand/85">Làm mới mã để thử lại.</p>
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
            <span data-profile-name class="font-section text-[15px] font-bold leading-tight text-[#14100D]">Hải</span>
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
    mount: mountQrPass,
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
