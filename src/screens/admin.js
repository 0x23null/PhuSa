export const screens = {
  "admin-dashboard": {
    ...{"id":"admin-dashboard","dir":"admin-dashboard","file":"AdminDashboard.html","label":"Tổng quan","group":"Quản trị (Web)","mode":"admin","hasNav":false,"url":"admin.phusa.vn/tong-quan"},
    html: `<div class="min-h-full flex bg-light-surface">

    <!-- Sidebar -->
    <aside class="w-52 shrink-0 min-h-full bg-light-surface-dark text-light-on-surface-dark flex flex-col justify-between p-5">
      <div class="flex flex-col gap-8">
        <div class="flex flex-col gap-0.5">
          <span class="font-display text-2xl text-light-on-surface-dark">Phù Sa</span>
          <span class="text-xs font-medium text-soft-sand/80">Quản trị phòng tập</span>
        </div>

        <nav aria-label="Điều hướng quản trị" class="flex flex-col gap-1.5">
          <a href="../admin-dashboard/AdminDashboard.html" class="min-h-11 px-3.5 rounded-lg bg-light-surface text-light-surface-dark font-semibold text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" style="font-variation-settings: 'FILL' 1;" aria-hidden="true">dashboard</span>
            <span>Tổng quan</span>
          </a>
          <a href="../admin-members/AdminMembers.html" class="min-h-11 px-3.5 rounded-lg text-soft-sand hover:bg-light-surface-soil font-medium text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" aria-hidden="true">group</span>
            <span>Danh sách hội viên</span>
          </a>
          <a href="../admin-member-detail/AdminMemberDetail.html" class="min-h-11 px-3.5 rounded-lg text-soft-sand hover:bg-light-surface-soil font-medium text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" aria-hidden="true">person</span>
            <span>Chi tiết hội viên</span>
          </a>
          <a href="../admin-schedule/AdminSchedule.html" class="min-h-11 px-3.5 rounded-lg text-soft-sand hover:bg-light-surface-soil font-medium text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" aria-hidden="true">calendar_month</span>
            <span>Lịch lớp &amp; PT</span>
          </a>
          <a href="../admin-qr-scanner/AdminQRScanner.html" class="min-h-11 px-3.5 rounded-lg text-soft-sand hover:bg-light-surface-soil font-medium text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" aria-hidden="true">qr_code_scanner</span>
            <span>Lễ tân quét QR</span>
          </a>
        </nav>
      </div>

      <div class="pt-6 border-t border-light-surface-soil flex flex-col gap-1 text-xs text-soft-sand/80">
        <span class="font-semibold text-light-on-surface-dark">Cơ sở Thảo Điền</span>
        <span class="tabular-nums">Mở cửa: 05:30 – 22:00</span>
        <span>Lễ tân · Ca chiều</span>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 min-w-0 p-5 flex flex-col gap-3.5">
      <!-- Top Header + Filter Pills -->
      <header class="flex items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <h1 class="font-display text-2xl text-light-on-surface">Tổng quan hôm nay</h1>
          <div class="flex items-center gap-1.5" role="tablist" aria-label="Nhóm thẻ">
            <button type="button" data-filter="all" class="tile-filter min-h-9 px-3.5 rounded-full bg-light-surface-dark text-light-on-surface-dark text-xs font-semibold">Tất cả</button>
            <button type="button" data-filter="ops" class="tile-filter min-h-9 px-3.5 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-xs font-medium">Vận hành</button>
            <button type="button" data-filter="finance" class="tile-filter min-h-9 px-3.5 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-xs font-medium">Tài chính</button>
          </div>
        </div>

        <div class="flex items-center gap-2.5">
          <span class="text-xs font-medium text-light-on-surface-muted tabular-nums">Thứ Ba, 29/12 · 18:02</span>
          <a href="../admin-qr-scanner/AdminQRScanner.html" class="min-h-10 px-4 rounded-full bg-light-surface-dark text-light-on-surface-dark text-xs font-semibold inline-flex items-center gap-2 hover:bg-light-surface-soil">
            <span class="material-symbols-outlined text-base" aria-hidden="true">qr_code_scanner</span>
            <span>Quét QR lễ tân</span>
          </a>
        </div>
      </header>

      <!-- Asymmetric Editorial Square Tile Grid with Bento Visualizations -->
      <section aria-label="Lưới ô vuông tổng quan" class="grid grid-cols-12 grid-rows-3 gap-3.5 flex-1 min-h-[660px]">

        <!-- 1. Large 2x2 Square Hero Photo Tile (Cols 1-5, Rows 1-2) -->
        <article data-group="ops" data-gsap-card class="tile-card col-span-5 row-span-2 rounded-2xl overflow-hidden relative bg-light-surface-dark">
          <img src="./images/abcgym_strength_workout.webp" alt="Không gian tập luyện tại Phù Sa" class="w-full h-full object-cover">
          <div class="absolute inset-0 bg-gradient-to-t from-deep-earth/85 via-deep-earth/20 to-transparent"></div>

          <!-- Top-left floating pill -->
          <div class="absolute top-4 left-4">
            <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-light-surface-dark/90 text-light-on-surface-dark text-xs font-semibold">
              <img src="./images/member_avatar_hai.webp" alt="Cơ sở Thảo Điền" class="w-5 h-5 rounded-full object-cover">
              <span>Cơ sở Thảo Điền</span>
            </span>
          </div>

          <!-- Bottom overlay metrics -->
          <div class="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
            <div class="flex flex-col gap-0.5 min-w-0">
              <span class="text-xs font-medium text-soft-sand">Đang tập tại phòng</span>
              <div class="flex items-baseline gap-2">
                <span class="font-display text-4xl text-light-on-surface-dark tabular-nums">38</span>
                <span class="text-xs font-medium text-soft-sand/85 tabular-nums whitespace-nowrap">/ 50 chỗ · 18:00</span>
              </div>
            </div>
            <a href="../admin-qr-scanner/AdminQRScanner.html" class="shrink-0 min-h-9 px-3.5 rounded-full bg-natural-clay text-deep-earth text-xs font-bold inline-flex items-center gap-1 hover:bg-soft-sand whitespace-nowrap">
              <span>Check-in</span>
              <span class="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
            </a>
          </div>
        </article>

        <!-- Right 2x2 Bento Square Tiles Wrapper (Cols 6-12, Rows 1-2) -->
        <div class="col-span-7 row-span-2 grid grid-cols-2 grid-rows-2 gap-3.5 min-w-0">

        <!-- 2. Square Tile: Doanh thu hôm nay + Dual Spline Chart -->
        <article data-group="finance" data-gsap-card class="tile-card rounded-2xl bg-light-surface-dark text-light-on-surface-dark p-4 flex flex-col justify-between overflow-hidden min-w-0">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              <span class="w-7 h-7 rounded-lg bg-light-surface-soil text-natural-clay inline-flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-base" aria-hidden="true">bar_chart</span>
              </span>
              <span class="text-xs font-semibold text-light-on-surface-dark whitespace-nowrap">Doanh thu</span>
            </div>
            <a href="../admin-members/AdminMembers.html" class="text-[11px] font-medium text-soft-sand/80 hover:text-light-on-surface-dark whitespace-nowrap">Chi tiết</a>
          </div>

          <div class="flex items-baseline justify-between gap-2">
            <span class="font-display text-2xl text-light-on-surface-dark tabular-nums whitespace-nowrap">14,4 tr</span>
            <span class="text-[11px] text-sage-green font-medium tabular-nums whitespace-nowrap">+12% tuần</span>
          </div>

          <div class="w-full h-14">
            <svg viewBox="0 0 280 76" class="w-full h-full overflow-visible" aria-label="Biểu đồ doanh thu 7 ngày">
              <path d="M 4 62 C 42 44, 68 70, 108 48 C 148 28, 178 58, 218 38 C 244 26, 258 34, 270 30" fill="none" stroke="#503626" stroke-width="2" stroke-linecap="round"></path>
              <path d="M 4 68 C 36 52, 64 66, 100 44 C 138 24, 168 62, 206 42 C 236 26, 254 18, 270 14" fill="none" stroke="#D49A73" stroke-width="2.5" stroke-linecap="round"></path>
              <line x1="270" y1="14" x2="270" y2="72" stroke="#D49A73" stroke-opacity="0.35" stroke-width="3.5" stroke-linecap="round"></line>
              <circle cx="270" cy="14" r="4.5" fill="#35251D" stroke="#D49A73" stroke-width="2.5"></circle>
            </svg>
          </div>
        </article>

        <!-- 3. Square Tile: Hội viên đang hoạt động + Ring Gauge -->
        <article data-group="ops" data-gsap-card class="tile-card rounded-2xl bg-natural-clay text-deep-earth p-4 flex flex-col justify-between overflow-hidden min-w-0">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-semibold text-deep-earth whitespace-nowrap">Hội viên hoạt động</span>
            <a href="../admin-members/AdminMembers.html" class="text-[11px] font-semibold text-deep-earth hover:underline whitespace-nowrap shrink-0">Xem thêm</a>
          </div>

          <div class="flex items-center gap-3 my-auto min-w-0">
            <div class="relative w-20 h-20 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 120 120" class="w-full h-full -rotate-90" aria-hidden="true">
                <circle cx="60" cy="60" r="46" fill="none" stroke="#F8F5EF" stroke-opacity="0.45" stroke-width="13"></circle>
                <circle cx="60" cy="60" r="46" fill="none" stroke="#35251D" stroke-width="13" stroke-linecap="round" stroke-dasharray="289" stroke-dashoffset="92"></circle>
              </svg>
              <span class="absolute font-display text-lg text-deep-earth tabular-nums">248</span>
            </div>

            <div class="flex-1 flex flex-col gap-2 text-xs min-w-0">
              <div class="flex items-center justify-between gap-1.5">
                <div class="flex items-center gap-1.5 min-w-0">
                  <span class="w-2.5 h-2.5 rounded-sm bg-light-surface-dark shrink-0"></span>
                  <span class="font-semibold text-deep-earth whitespace-nowrap">Premium</span>
                </div>
                <span class="font-bold text-deep-earth tabular-nums shrink-0">68%</span>
              </div>
              <div class="flex items-center justify-between gap-1.5">
                <div class="flex items-center gap-1.5 min-w-0">
                  <span class="w-2.5 h-2.5 rounded-sm bg-light-surface/85 shrink-0"></span>
                  <span class="font-medium text-deep-earth/90 whitespace-nowrap">Cơ bản</span>
                </div>
                <span class="font-semibold text-deep-earth/90 tabular-nums shrink-0">32%</span>
              </div>
            </div>
          </div>
        </article>

        <!-- 4. Square Tile: Chờ đối soát VietQR + Radial Dot Pattern -->
        <article data-group="finance" data-gsap-card class="tile-card rounded-2xl bg-light-surface-dark bento-petal-bg text-light-on-surface-dark p-4 flex flex-col justify-between overflow-hidden min-w-0">
          <div class="flex items-center justify-between gap-2">
            <span class="px-2.5 py-1 rounded-full border border-light-surface-soil text-[11px] font-semibold text-light-on-surface-dark whitespace-nowrap">
              Đối soát VietQR
            </span>
            <span id="sq-qr-badge" class="text-[11px] font-semibold text-natural-clay tabular-nums whitespace-nowrap shrink-0">3 chờ duyệt</span>
          </div>

          <div class="flex flex-col gap-0.5">
            <span id="sq-qr-sum" class="font-display text-2xl text-light-on-surface-dark tabular-nums whitespace-nowrap">7.200.000đ</span>
            <span id="sq-qr-names" class="text-[11px] text-soft-sand/80 truncate">Hải · Minh · Linh</span>
          </div>

          <button type="button" id="sq-reconcile-btn" class="w-full min-h-10 rounded-xl border border-light-surface-soil bg-light-surface-dark/90 hover:bg-light-surface-soil flex items-center justify-between px-3 text-xs font-semibold text-light-on-surface-dark">
            <span id="sq-reconcile-label" class="whitespace-nowrap">Xác nhận đối soát</span>
            <span class="w-7 h-7 rounded-lg bg-light-surface text-deep-earth inline-flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-base" aria-hidden="true">done_all</span>
            </span>
          </button>
        </article>

        <!-- 5. Square Tile: Sắp hết hạn + 3-Day Selector -->
        <article data-group="finance" data-gsap-card class="tile-card rounded-2xl bg-soft-sand text-deep-earth p-4 flex flex-col justify-between overflow-hidden min-w-0">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-semibold text-deep-earth whitespace-nowrap">Sắp hết hạn</span>
            <a href="../admin-members/AdminMembers.html" aria-label="Xem danh sách sắp hết hạn" class="w-8 h-8 rounded-full bg-light-surface-dark text-light-on-surface-dark inline-flex items-center justify-center hover:bg-light-surface-soil shrink-0">
              <span class="material-symbols-outlined text-base" aria-hidden="true">north_east</span>
            </a>
          </div>

          <div class="grid grid-cols-3 gap-2">
            <button type="button" data-day="t5" class="sq-day-btn py-1.5 rounded-xl border border-deep-earth/15 bg-light-surface/50 flex flex-col items-center">
              <span class="text-[10px] text-rich-soil">T5</span>
              <span class="font-display text-sm text-deep-earth tabular-nums">24</span>
            </button>
            <button type="button" data-day="t6" class="sq-day-btn py-1.5 rounded-xl bg-natural-clay text-deep-earth flex flex-col items-center shadow-sm">
              <span class="text-[10px] font-semibold text-deep-earth">T6</span>
              <span class="font-display text-sm text-deep-earth tabular-nums">25</span>
            </button>
            <button type="button" data-day="t7" class="sq-day-btn py-1.5 rounded-xl border border-deep-earth/15 bg-light-surface/50 flex flex-col items-center">
              <span class="text-[10px] text-rich-soil">T7</span>
              <span class="font-display text-sm text-deep-earth tabular-nums">26</span>
            </button>
          </div>

          <div class="flex items-baseline justify-between gap-2">
            <span id="sq-exp-count" class="font-display text-2xl text-deep-earth tabular-nums">11</span>
            <div class="flex items-baseline gap-1.5 text-right whitespace-nowrap">
              <span id="sq-exp-delta" class="text-xs font-bold text-deep-earth tabular-nums">-2 gói</span>
              <span class="text-[11px] text-rich-soil">· 7 ngày tới</span>
            </div>
          </div>
        </article>

        </div>

        <!-- 6. Bottom Full-Width Tile: Mức đông theo giờ + Y-axis + Hatched Peak (Cols 1-12, Row 3) -->
        <article data-group="ops" data-gsap-card class="tile-card col-span-12 row-span-1 rounded-2xl bg-light-surface-dark text-light-on-surface-dark p-4 flex flex-col justify-between overflow-hidden">
          <div class="flex items-center justify-between">
            <h2 class="font-section text-sm text-light-on-surface-dark">Mức đông theo giờ</h2>
            <span class="text-xs text-soft-sand/80 font-medium tabular-nums">Cao điểm 18:00</span>
          </div>

          <div class="flex items-end gap-3 flex-1 min-h-0 pt-3">
            <!-- Y-Axis -->
            <div class="flex flex-col justify-between h-full pb-5 text-[10px] text-soft-sand/60 tabular-nums">
              <span>50</span>
              <span>30</span>
              <span>15</span>
              <span>0</span>
            </div>

            <!-- 6 Bars -->
            <div class="flex-1 grid grid-cols-6 gap-3 items-end h-full">
              <div class="flex flex-col items-center gap-1.5 h-full justify-end">
                <div data-bar-grow class="w-full rounded-t-lg bg-light-surface-soil" style="height: 30%;"></div>
                <span class="text-[11px] text-soft-sand/75 tabular-nums">06:00</span>
              </div>
              <div class="flex flex-col items-center gap-1.5 h-full justify-end">
                <div data-bar-grow class="w-full rounded-t-lg bg-light-surface-soil" style="height: 22%;"></div>
                <span class="text-[11px] text-soft-sand/75 tabular-nums">10:00</span>
              </div>
              <div class="flex flex-col items-center gap-1.5 h-full justify-end">
                <div data-bar-grow class="w-full rounded-t-lg bg-light-surface-soil" style="height: 38%;"></div>
                <span class="text-[11px] text-soft-sand/75 tabular-nums">14:00</span>
              </div>
              <div class="flex flex-col items-center gap-1 h-full justify-end relative">
                <span class="px-2 py-0.5 rounded-full bg-soft-sand text-deep-earth text-[10px] font-bold tabular-nums whitespace-nowrap shadow-sm">
                  38 người
                </span>
                <div data-bar-grow class="w-full rounded-t-lg bento-hatch" style="height: 66%;"></div>
                <span class="text-[11px] font-semibold text-natural-clay tabular-nums">18:00</span>
              </div>
              <div class="flex flex-col items-center gap-1.5 h-full justify-end">
                <div data-bar-grow class="w-full rounded-t-lg bg-light-surface-soil" style="height: 54%;"></div>
                <span class="text-[11px] text-soft-sand/75 tabular-nums">20:00</span>
              </div>
              <div class="flex flex-col items-center gap-1.5 h-full justify-end">
                <div data-bar-grow class="w-full rounded-t-lg bg-light-surface-soil" style="height: 24%;"></div>
                <span class="text-[11px] text-soft-sand/75 tabular-nums">21:30</span>
              </div>
            </div>
          </div>
        </article>

      </section>
    </main>
  </div>`,
    script: "document.querySelectorAll('.tile-filter').forEach(btn => {\n      btn.addEventListener('click', () => {\n        const key = btn.dataset.filter;\n        document.querySelectorAll('.tile-filter').forEach(b => {\n          const active = b.dataset.filter === key;\n          b.className = active\n            ? 'tile-filter min-h-9 px-3.5 rounded-full bg-light-surface-dark text-light-on-surface-dark text-xs font-semibold'\n            : 'tile-filter min-h-9 px-3.5 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-xs font-medium';\n        });\n        document.querySelectorAll('.tile-card').forEach(card => {\n          const match = key === 'all' || card.dataset.group === key;\n          card.classList.toggle('opacity-35', !match);\n        });\n      });\n    });\n\n    const sqDayStats = {\n      t5: { count: '13', delta: '+1 gói' },\n      t6: { count: '11', delta: '-2 gói' },\n      t7: { count: '9', delta: '-2 gói' },\n    };\n\n    document.querySelectorAll('.sq-day-btn').forEach(btn => {\n      btn.addEventListener('click', () => {\n        const key = btn.dataset.day;\n        document.querySelectorAll('.sq-day-btn').forEach(b => {\n          const active = b.dataset.day === key;\n          b.className = active\n            ? 'sq-day-btn py-1.5 rounded-xl bg-natural-clay text-deep-earth flex flex-col items-center shadow-sm'\n            : 'sq-day-btn py-1.5 rounded-xl border border-deep-earth/15 bg-light-surface/50 flex flex-col items-center';\n        });\n        document.getElementById('sq-exp-count').textContent = sqDayStats[key].count;\n        document.getElementById('sq-exp-delta').textContent = sqDayStats[key].delta;\n      });\n    });\n\n    document.getElementById('sq-reconcile-btn').addEventListener('click', function () {\n      document.getElementById('sq-qr-badge').textContent = 'Đã đối soát';\n      document.getElementById('sq-qr-badge').className = 'text-[11px] font-semibold text-sage-green tabular-nums';\n      document.getElementById('sq-qr-sum').textContent = '0đ';\n      document.getElementById('sq-qr-names').textContent = 'Tất cả giao dịch đã khớp';\n      document.getElementById('sq-reconcile-label').textContent = 'Đã hoàn tất';\n      this.disabled = true;\n      this.classList.add('opacity-75');\n    });"
  },
  "admin-members": {
    ...{"id":"admin-members","dir":"admin-members","file":"AdminMembers.html","label":"Danh sách hội viên","group":"Quản trị (Web)","mode":"admin","hasNav":false,"url":"admin.phusa.vn/hoi-vien"},
    html: `<div class="min-h-full flex bg-light-surface">

    <!-- Sidebar -->
    <aside class="w-52 shrink-0 min-h-full bg-light-surface-dark text-light-on-surface-dark flex flex-col justify-between p-5">
      <div class="flex flex-col gap-8">
        <div class="flex flex-col gap-0.5">
          <span class="font-display text-2xl text-light-on-surface-dark">Phù Sa</span>
          <span class="text-xs font-medium text-soft-sand/80">Quản trị phòng tập</span>
        </div>

        <nav aria-label="Điều hướng quản trị" class="flex flex-col gap-1.5">
          <a href="../admin-dashboard/AdminDashboard.html" class="min-h-11 px-3.5 rounded-lg text-soft-sand hover:bg-light-surface-soil font-medium text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" aria-hidden="true">dashboard</span>
            <span>Tổng quan</span>
          </a>
          <a href="../admin-members/AdminMembers.html" class="min-h-11 px-3.5 rounded-lg bg-light-surface text-light-surface-dark font-semibold text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" style="font-variation-settings: 'FILL' 1;" aria-hidden="true">group</span>
            <span>Danh sách hội viên</span>
          </a>
          <a href="../admin-member-detail/AdminMemberDetail.html" class="min-h-11 px-3.5 rounded-lg text-soft-sand hover:bg-light-surface-soil font-medium text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" aria-hidden="true">person</span>
            <span>Chi tiết hội viên</span>
          </a>
          <a href="../admin-schedule/AdminSchedule.html" class="min-h-11 px-3.5 rounded-lg text-soft-sand hover:bg-light-surface-soil font-medium text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" aria-hidden="true">calendar_month</span>
            <span>Lịch lớp &amp; PT</span>
          </a>
          <a href="../admin-qr-scanner/AdminQRScanner.html" class="min-h-11 px-3.5 rounded-lg text-soft-sand hover:bg-light-surface-soil font-medium text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" aria-hidden="true">qr_code_scanner</span>
            <span>Lễ tân quét QR</span>
          </a>
        </nav>
      </div>

      <div class="pt-6 border-t border-light-surface-soil flex flex-col gap-1 text-xs text-soft-sand/80">
        <span class="font-semibold text-light-on-surface-dark">Cơ sở Thảo Điền</span>
        <span class="tabular-nums">Mở cửa: 05:30 – 22:00</span>
        <span>Lễ tân · Ca chiều</span>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 min-w-0 p-8 flex flex-col gap-6">
      <header class="flex items-center justify-between gap-4">
        <div class="flex flex-col gap-1">
          <h1 class="font-display text-3xl text-light-on-surface">Danh sách hội viên</h1>
          <p class="text-sm text-light-on-surface-muted tabular-nums">148 hội viên đã đăng ký · 124 thẻ đang hoạt động</p>
        </div>
        <a href="../admin-member-detail/AdminMemberDetail.html" class="min-h-11 px-5 rounded-full bg-light-surface-dark text-light-on-surface-dark text-sm font-semibold inline-flex items-center gap-2 hover:bg-light-surface-soil">
          <span>Mở hồ sơ Hải</span>
          <span class="material-symbols-outlined text-lg" aria-hidden="true">arrow_forward</span>
        </a>
      </header>

      <!-- Search & Filter Bar -->
      <section class="flex items-center justify-between gap-4 flex-wrap">
        <div class="relative w-80">
          <span class="material-symbols-outlined text-lg text-light-on-surface-muted absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true">search</span>
          <input id="member-search" type="search" placeholder="Tìm tên, mã hội viên, số điện thoại..." class="w-full min-h-11 pl-10 pr-4 rounded-lg border border-light-outline bg-light-surface text-sm text-light-on-surface focus:border-light-primary focus:ring-0">
        </div>

        <div class="flex items-center gap-2" role="group" aria-label="Lọc theo trạng thái gói">
          <button type="button" data-status="all" class="filter-chip min-h-10 px-4 rounded-full bg-light-surface-dark text-light-on-surface-dark text-xs font-semibold">Tất cả (8)</button>
          <button type="button" data-status="active" class="filter-chip min-h-10 px-4 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-xs font-medium hover:bg-light-surface-container/40">Đang hoạt động</button>
          <button type="button" data-status="expiring" class="filter-chip min-h-10 px-4 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-xs font-medium hover:bg-light-surface-container/40">Sắp hết hạn</button>
          <button type="button" data-status="frozen" class="filter-chip min-h-10 px-4 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-xs font-medium hover:bg-light-surface-container/40">Đang bảo lưu</button>
          <button type="button" data-status="expired" class="filter-chip min-h-10 px-4 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-xs font-medium hover:bg-light-surface-container/40">Hết hạn</button>
        </div>
      </section>

      <!-- Members Table -->
      <section class="rounded-lg border border-light-outline bg-light-surface overflow-hidden">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-light-outline bg-light-surface-container/35 text-xs font-semibold text-light-on-surface-muted uppercase tracking-wide">
              <th class="py-3.5 px-5">Hội viên</th>
              <th class="py-3.5 px-4">Gói tập</th>
              <th class="py-3.5 px-4">Hạn thẻ</th>
              <th class="py-3.5 px-4">Check-in gần nhất</th>
              <th class="py-3.5 px-4">Trạng thái</th>
              <th class="py-3.5 px-5 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody id="members-tbody" class="divide-y divide-light-outline/70 text-sm"></tbody>
        </table>
      </section>
    </main>
  </div>`,
    script: "const MEMBERS = [\n      { id: 'PS-2026-0842', name: 'Hải', phone: '0908 123 412', plan: 'Premium', expiry: '19/01/2027', lastCheckin: 'Hôm nay, 18:02', status: 'active', statusLabel: 'Đang hoạt động', detail: '../admin-member-detail/AdminMemberDetail.html' },\n      { id: 'PS-2026-0911', name: 'Nguyễn Minh Quân', phone: '0912 456 789', plan: 'Premium', expiry: '29/03/2027', lastCheckin: 'Hôm nay, 17:45', status: 'active', statusLabel: 'Đang hoạt động', detail: '../admin-member-detail/AdminMemberDetail.html' },\n      { id: 'PS-2026-0419', name: 'Trần Minh Tuấn', phone: '0903 881 204', plan: 'Tiêu chuẩn', expiry: '01/01/2027', lastCheckin: 'Hôm qua, 19:10', status: 'expiring', statusLabel: 'Sắp hết hạn', detail: '../admin-member-detail/AdminMemberDetail.html' },\n      { id: 'PS-2026-0520', name: 'Lê Thu Hà', phone: '0938 712 550', plan: 'Premium', expiry: '03/01/2027', lastCheckin: '27/12/2026, 07:30', status: 'expiring', statusLabel: 'Sắp hết hạn', detail: '../admin-member-detail/AdminMemberDetail.html' },\n      { id: 'PS-2026-0308', name: 'Phạm Quốc Bảo', phone: '0918 604 331', plan: 'Premium', expiry: '15/02/2027', lastCheckin: '10/12/2026, 18:15', status: 'frozen', statusLabel: 'Đang bảo lưu', detail: '../admin-member-detail/AdminMemberDetail.html' },\n      { id: 'PS-2026-0675', name: 'Võ Minh Anh', phone: '0909 224 891', plan: 'Tiêu chuẩn', expiry: '20/12/2026', lastCheckin: '19/12/2026, 18:40', status: 'expired', statusLabel: 'Hết hạn', detail: '../admin-member-detail/AdminMemberDetail.html' },\n      { id: 'PS-2026-0724', name: 'Phạm Thảo Vy', phone: '0977 315 620', plan: 'Tiêu chuẩn', expiry: '28/02/2027', lastCheckin: 'Hôm nay, 06:50', status: 'active', statusLabel: 'Đang hoạt động', detail: '../admin-member-detail/AdminMemberDetail.html' },\n      { id: 'PS-2026-0518', name: 'Đỗ Gia Hưng', phone: '0902 519 408', plan: 'Premium', expiry: '18/06/2027', lastCheckin: '26/12/2026, 17:55', status: 'active', statusLabel: 'Đang hoạt động', detail: '../admin-member-detail/AdminMemberDetail.html' },\n    ];\n\n    const BADGE_CLASS = {\n      active: 'bg-sage-green/25 text-dark-olive',\n      expiring: 'bg-light-surface-container text-rich-soil',\n      frozen: 'bg-light-surface-container/60 text-light-on-surface',\n      expired: 'bg-light-surface-dark text-light-on-surface-dark',\n    };\n\n    let currentStatus = 'all';\n    let searchTerm = '';\n\n    function renderTable() {\n      const tbody = document.getElementById('members-tbody');\n      tbody.innerHTML = '';\n      const filtered = MEMBERS.filter(m => {\n        const matchStatus = currentStatus === 'all' || m.status === currentStatus;\n        const q = searchTerm.trim().toLowerCase();\n        const matchSearch = !q || m.name.toLowerCase().includes(q) || m.id.toLowerCase().includes(q) || m.phone.includes(q);\n        return matchStatus && matchSearch;\n      });\n      filtered.forEach(m => {\n        const tr = document.createElement('tr');\n        tr.className = 'hover:bg-light-surface-container/20';\n        tr.innerHTML = `\n          <td class=\"py-3.5 px-5\">\n            <div class=\"flex flex-col\">\n              <span class=\"font-semibold text-light-on-surface\">${m.name}</span>\n              <span class=\"text-xs text-light-on-surface-muted tabular-nums\">${m.id} · ${m.phone}</span>\n            </div>\n          </td>\n          <td class=\"py-3.5 px-4 font-medium text-light-on-surface\">${m.plan}</td>\n          <td class=\"py-3.5 px-4 text-light-on-surface tabular-nums\">${m.expiry}</td>\n          <td class=\"py-3.5 px-4 text-light-on-surface-muted tabular-nums\">${m.lastCheckin}</td>\n          <td class=\"py-3.5 px-4\">\n            <span class=\"px-2.5 py-1 rounded-full text-xs font-semibold ${BADGE_CLASS[m.status]}\">${m.statusLabel}</span>\n          </td>\n          <td class=\"py-3.5 px-5 text-right\">\n            <a href=\"${m.detail}\" class=\"inline-flex items-center gap-1 text-xs font-semibold text-light-primary hover:underline\">\n              <span>Chi tiết</span>\n              <span class=\"material-symbols-outlined text-base\" aria-hidden=\"true\">chevron_right</span>\n            </a>\n          </td>\n        `;\n        tbody.appendChild(tr);\n      });\n    }\n\n    document.querySelectorAll('.filter-chip').forEach(btn => {\n      btn.addEventListener('click', () => {\n        currentStatus = btn.dataset.status;\n        document.querySelectorAll('.filter-chip').forEach(b => {\n          const on = b === btn;\n          b.className = on\n            ? 'filter-chip min-h-10 px-4 rounded-full bg-light-surface-dark text-light-on-surface-dark text-xs font-semibold'\n            : 'filter-chip min-h-10 px-4 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-xs font-medium hover:bg-light-surface-container/40';\n        });\n        renderTable();\n      });\n    });\n\n    document.getElementById('member-search').addEventListener('input', e => {\n      searchTerm = e.target.value;\n      renderTable();\n    });\n\n    renderTable();"
  },
  "admin-member-detail": {
    ...{"id":"admin-member-detail","dir":"admin-member-detail","file":"AdminMemberDetail.html","label":"Chi tiết hội viên","group":"Quản trị (Web)","mode":"admin","hasNav":false,"url":"admin.phusa.vn/hoi-vien/PS-2026-0842"},
    html: `<div class="min-h-full flex bg-light-surface">

    <!-- Sidebar -->
    <aside class="w-52 shrink-0 min-h-full bg-light-surface-dark text-light-on-surface-dark flex flex-col justify-between p-5">
      <div class="flex flex-col gap-8">
        <div class="flex flex-col gap-0.5">
          <span class="font-display text-2xl text-light-on-surface-dark">Phù Sa</span>
          <span class="text-xs font-medium text-soft-sand/80">Quản trị phòng tập</span>
        </div>

        <nav aria-label="Điều hướng quản trị" class="flex flex-col gap-1.5">
          <a href="../admin-dashboard/AdminDashboard.html" class="min-h-11 px-3.5 rounded-lg text-soft-sand hover:bg-light-surface-soil font-medium text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" aria-hidden="true">dashboard</span>
            <span>Tổng quan</span>
          </a>
          <a href="../admin-members/AdminMembers.html" class="min-h-11 px-3.5 rounded-lg text-soft-sand hover:bg-light-surface-soil font-medium text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" aria-hidden="true">group</span>
            <span>Danh sách hội viên</span>
          </a>
          <a href="../admin-member-detail/AdminMemberDetail.html" class="min-h-11 px-3.5 rounded-lg bg-light-surface text-light-surface-dark font-semibold text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" style="font-variation-settings: 'FILL' 1;" aria-hidden="true">person</span>
            <span>Chi tiết hội viên</span>
          </a>
          <a href="../admin-schedule/AdminSchedule.html" class="min-h-11 px-3.5 rounded-lg text-soft-sand hover:bg-light-surface-soil font-medium text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" aria-hidden="true">calendar_month</span>
            <span>Lịch lớp &amp; PT</span>
          </a>
          <a href="../admin-qr-scanner/AdminQRScanner.html" class="min-h-11 px-3.5 rounded-lg text-soft-sand hover:bg-light-surface-soil font-medium text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" aria-hidden="true">qr_code_scanner</span>
            <span>Lễ tân quét QR</span>
          </a>
        </nav>
      </div>

      <div class="pt-6 border-t border-light-surface-soil flex flex-col gap-1 text-xs text-soft-sand/80">
        <span class="font-semibold text-light-on-surface-dark">Cơ sở Thảo Điền</span>
        <span class="tabular-nums">Mở cửa: 05:30 – 22:00</span>
        <span>Lễ tân · Ca chiều</span>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 min-w-0 p-8 flex flex-col gap-6">
      <!-- Breadcrumb & Actions -->
      <header class="flex items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <a href="../admin-members/AdminMembers.html" class="w-10 h-10 rounded-full border border-light-outline bg-light-surface flex items-center justify-center hover:bg-light-surface-container/40" aria-label="Quay lại danh sách">
            <span class="material-symbols-outlined text-lg" aria-hidden="true">arrow_back</span>
          </a>
          <div class="flex flex-col">
            <h1 class="font-display text-2xl text-light-on-surface">Chi tiết hội viên</h1>
            <span class="text-xs text-light-on-surface-muted tabular-nums">ID: PS-2026-0842 · Tham gia 19/07/2026</span>
          </div>
        </div>

        <div class="flex items-center gap-2.5">
          <button type="button" id="action-freeze" class="min-h-10 px-4 rounded-full border border-light-outline bg-light-surface text-sm font-semibold text-light-on-surface hover:bg-light-surface-container/40 inline-flex items-center gap-1.5">
            <span class="material-symbols-outlined text-base" aria-hidden="true">pause_circle</span>
            <span>Bảo lưu</span>
          </button>
          <button type="button" id="action-extend" class="min-h-10 px-4 rounded-full bg-light-surface-dark text-light-on-surface-dark text-sm font-semibold hover:bg-light-surface-soil inline-flex items-center gap-1.5">
            <span class="material-symbols-outlined text-base" aria-hidden="true">add_circle</span>
            <span>Gia hạn (+30 ngày)</span>
          </button>
          <button type="button" id="action-edit" class="min-h-10 px-4 rounded-full border border-light-outline bg-light-surface text-sm font-semibold text-light-on-surface hover:bg-light-surface-container/40 inline-flex items-center gap-1.5">
            <span class="material-symbols-outlined text-base" aria-hidden="true">edit</span>
            <span>Chỉnh sửa</span>
          </button>
        </div>
      </header>

      <p id="action-feedback" hidden class="px-4 py-2.5 rounded-lg bg-sage-green/20 text-dark-olive text-sm font-medium"></p>

      <!-- Profile + Membership Row -->
      <div class="grid grid-cols-12 gap-6">
        <section class="col-span-7 rounded-lg border border-light-outline bg-light-surface p-6 flex items-center justify-between gap-6">
          <div class="flex items-center gap-5">
            <img src="./images/member_avatar_hai.webp" alt="Ảnh đại diện Hải" class="w-20 h-20 rounded-full object-cover border border-light-outline shrink-0">
            <div class="flex flex-col gap-1">
              <div class="flex items-center gap-2.5">
                <h2 class="font-display text-2xl text-light-on-surface">Hải</h2>
                <span id="member-status-badge" class="px-2.5 py-0.5 rounded-full bg-sage-green/25 text-dark-olive text-xs font-semibold">Đang hoạt động</span>
              </div>
              <span class="text-sm text-light-on-surface-muted tabular-nums">0908 123 412 · 174 cm · 68 kg · Mục tiêu: Tăng cơ</span>
              <span class="text-xs text-light-on-surface-muted tabular-nums">Giờ tập quen thuộc: 18:02 · Tuần này: 3/5 buổi · Squat 80 kg</span>
            </div>
          </div>
        </section>

        <section class="col-span-5 rounded-lg bg-light-surface-dark text-light-on-surface-dark p-6 flex flex-col justify-between gap-3">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-natural-clay">Gói Premium</span>
            <span id="card-expiry-text" class="text-xs font-medium text-soft-sand tabular-nums">Hạn 19/01/2027</span>
          </div>
          <div class="flex items-baseline gap-2.5 tabular-nums">
            <span id="card-days-left" class="font-display text-4xl text-light-on-surface-dark">24</span>
            <span class="text-sm text-soft-sand">ngày còn lại</span>
          </div>
        </section>
      </div>

      <!-- History Columns -->
      <div class="grid grid-cols-12 gap-6 flex-1 min-h-0">
        <!-- Check-in History -->
        <section class="col-span-6 rounded-lg border border-light-outline bg-light-surface p-6 flex flex-col gap-4">
          <div class="flex items-center justify-between">
            <h3 class="font-section text-lg text-light-on-surface">Lịch sử ra vào (Check-in)</h3>
            <span class="text-xs font-medium text-light-on-surface-muted tabular-nums">16 buổi tháng này</span>
          </div>
          <div class="flex flex-col divide-y divide-light-outline/70 text-sm tabular-nums">
            <div class="py-3 flex items-center justify-between">
              <div class="flex flex-col">
                <span class="font-medium text-light-on-surface">Hôm nay · Ngực &amp; tay sau</span>
                <span class="text-xs text-light-on-surface-muted">Quét QR cổng chính</span>
              </div>
              <span class="font-semibold text-dark-olive">18:02</span>
            </div>
            <div class="py-3 flex items-center justify-between">
              <div class="flex flex-col">
                <span class="font-medium text-light-on-surface">Thứ 6, 25/12 · Lưng &amp; tay trước</span>
                <span class="text-xs text-light-on-surface-muted">48 phút · Quét QR cổng chính</span>
              </div>
              <span class="font-semibold text-light-on-surface">18:05</span>
            </div>
            <div class="py-3 flex items-center justify-between">
              <div class="flex flex-col">
                <span class="font-medium text-light-on-surface">Thứ 4, 23/12 · Chân &amp; vai</span>
                <span class="text-xs text-light-on-surface-muted">52 phút · Squat 80 kg</span>
              </div>
              <span class="font-semibold text-light-on-surface">17:58</span>
            </div>
            <div class="py-3 flex items-center justify-between">
              <div class="flex flex-col">
                <span class="font-medium text-light-on-surface">Thứ 2, 21/12 · Ngực &amp; tay sau</span>
                <span class="text-xs text-light-on-surface-muted">45 phút · Quét QR cổng chính</span>
              </div>
              <span class="font-semibold text-light-on-surface">18:01</span>
            </div>
          </div>
        </section>

        <!-- Payment History -->
        <section class="col-span-6 rounded-lg border border-light-outline bg-light-surface p-6 flex flex-col gap-4">
          <div class="flex items-center justify-between">
            <h3 class="font-section text-lg text-light-on-surface">Lịch sử thanh toán</h3>
            <span class="text-xs font-medium text-light-on-surface-muted">VietQR &amp; Tại quầy</span>
          </div>
          <div id="payment-history-list" class="flex flex-col divide-y divide-light-outline/70 text-sm tabular-nums">
            <div class="py-3 flex items-center justify-between">
              <div class="flex flex-col">
                <span class="font-medium text-light-on-surface">Gói Premium · 3 tháng</span>
                <span class="text-xs text-light-on-surface-muted">19/10/2026 · VietQR · PS-QR-84210</span>
              </div>
              <span class="font-semibold text-light-on-surface">2.400.000đ</span>
            </div>
            <div class="py-3 flex items-center justify-between">
              <div class="flex flex-col">
                <span class="font-medium text-light-on-surface">Gói Premium · 3 tháng</span>
                <span class="text-xs text-light-on-surface-muted">19/07/2026 · VietQR · PS-QR-71004</span>
              </div>
              <span class="font-semibold text-light-on-surface">2.400.000đ</span>
            </div>
            <div class="py-3 flex items-center justify-between">
              <div class="flex flex-col">
                <span class="font-medium text-light-on-surface">Phí đăng ký thẻ thành viên</span>
                <span class="text-xs text-light-on-surface-muted">19/07/2026 · Tại quầy · PS-POS-102</span>
              </div>
              <span class="font-semibold text-light-on-surface">0đ</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  </div>`,
    script: "let daysLeft = 24;\n    let frozen = false;\n    const fb = document.getElementById('action-feedback');\n    const badge = document.getElementById('member-status-badge');\n\n    document.getElementById('action-freeze').addEventListener('click', () => {\n      frozen = !frozen;\n      badge.textContent = frozen ? 'Đang bảo lưu' : 'Đang hoạt động';\n      badge.className = frozen\n        ? 'px-2.5 py-0.5 rounded-full bg-light-surface-container text-rich-soil text-xs font-semibold'\n        : 'px-2.5 py-0.5 rounded-full bg-sage-green/25 text-dark-olive text-xs font-semibold';\n      fb.textContent = frozen ? 'Đã chuyển thẻ của Hải sang trạng thái bảo lưu.' : 'Đã mở lại thẻ đang hoạt động cho Hải.';\n      fb.hidden = false;\n    });\n\n    document.getElementById('action-extend').addEventListener('click', () => {\n      daysLeft += 30;\n      document.getElementById('card-days-left').textContent = String(daysLeft);\n      fb.textContent = `Đã cộng thêm 30 ngày vào gói Premium của Hải (${daysLeft} ngày còn lại).`;\n      fb.hidden = false;\n    });\n\n    document.getElementById('action-edit').addEventListener('click', () => {\n      fb.textContent = 'Đã mở chế độ chỉnh sửa thông tin hội viên (Hải · PS-2026-0842).';\n      fb.hidden = false;\n    });"
  },
  "admin-schedule": {
    ...{"id":"admin-schedule","dir":"admin-schedule","file":"AdminSchedule.html","label":"Lịch lớp & PT","group":"Quản trị (Web)","mode":"admin","hasNav":false,"url":"admin.phusa.vn/lich-lop"},
    html: `<div class="min-h-full flex bg-light-surface">

    <!-- Sidebar -->
    <aside class="w-52 shrink-0 min-h-full bg-light-surface-dark text-light-on-surface-dark flex flex-col justify-between p-5">
      <div class="flex flex-col gap-8">
        <div class="flex flex-col gap-0.5">
          <span class="font-display text-2xl text-light-on-surface-dark">Phù Sa</span>
          <span class="text-xs font-medium text-soft-sand/80">Quản trị phòng tập</span>
        </div>

        <nav aria-label="Điều hướng quản trị" class="flex flex-col gap-1.5">
          <a href="../admin-dashboard/AdminDashboard.html" class="min-h-11 px-3.5 rounded-lg text-soft-sand hover:bg-light-surface-soil font-medium text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" aria-hidden="true">dashboard</span>
            <span>Tổng quan</span>
          </a>
          <a href="../admin-members/AdminMembers.html" class="min-h-11 px-3.5 rounded-lg text-soft-sand hover:bg-light-surface-soil font-medium text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" aria-hidden="true">group</span>
            <span>Danh sách hội viên</span>
          </a>
          <a href="../admin-member-detail/AdminMemberDetail.html" class="min-h-11 px-3.5 rounded-lg text-soft-sand hover:bg-light-surface-soil font-medium text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" aria-hidden="true">person</span>
            <span>Chi tiết hội viên</span>
          </a>
          <a href="../admin-schedule/AdminSchedule.html" class="min-h-11 px-3.5 rounded-lg bg-light-surface text-light-surface-dark font-semibold text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" style="font-variation-settings: 'FILL' 1;" aria-hidden="true">calendar_month</span>
            <span>Lịch lớp &amp; PT</span>
          </a>
          <a href="../admin-qr-scanner/AdminQRScanner.html" class="min-h-11 px-3.5 rounded-lg text-soft-sand hover:bg-light-surface-soil font-medium text-sm flex items-center gap-3">
            <span class="material-symbols-outlined text-xl" aria-hidden="true">qr_code_scanner</span>
            <span>Lễ tân quét QR</span>
          </a>
        </nav>
      </div>

      <div class="pt-6 border-t border-light-surface-soil flex flex-col gap-1 text-xs text-soft-sand/80">
        <span class="font-semibold text-light-on-surface-dark">Cơ sở Thảo Điền</span>
        <span class="tabular-nums">Mở cửa: 05:30 – 22:00</span>
        <span>Lễ tân · Ca chiều</span>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 min-w-0 p-7 flex flex-col gap-5">
      <header class="flex items-center justify-between gap-4">
        <div class="flex flex-col gap-1">
          <h1 class="font-display text-3xl text-light-on-surface">Lịch lớp &amp; PT</h1>
          <p class="text-sm text-light-on-surface-muted tabular-nums">Tuần 28/12/2026 – 03/01/2027 · 14 lớp nhóm · 6 buổi PT hôm nay</p>
        </div>
        <div class="flex items-center gap-2.5">
          <span id="admin-notify-toast" hidden class="px-3.5 py-2 rounded-full bg-sage-green/25 text-dark-olive text-xs font-semibold">
            Đã huỷ lớp và gửi thông báo tới hội viên.
          </span>
        </div>
      </header>

      <!-- Main Layout: Weekly Schedule Grid (8 cols) + PT Sessions Today (4 cols) -->
      <div class="grid grid-cols-12 gap-5 flex-1 min-h-0">

        <!-- Weekly Class Schedule Grid -->
        <section class="col-span-8 rounded-lg border border-light-outline bg-light-surface p-5 flex flex-col gap-4 min-w-0">
          <div class="flex items-center justify-between gap-3">
            <h2 class="font-section text-lg text-light-on-surface">Lịch lớp trong tuần</h2>
            <div class="flex items-center gap-3 text-xs text-light-on-surface-muted">
              <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-sage-green"></span>Còn chỗ</span>
              <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-natural-clay"></span>Đã đầy / có danh sách chờ</span>
            </div>
          </div>

          <div class="grid grid-cols-4 gap-3">
            <!-- Mon -->
            <div class="rounded-lg border border-light-outline/80 bg-light-surface-container/20 p-3 flex flex-col gap-2.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-light-on-surface">Thứ 2 · 28/12</span>
              </div>
              <div class="rounded-md border border-light-outline bg-light-surface p-2.5 flex flex-col gap-1">
                <span class="text-[11px] font-semibold text-light-primary tabular-nums">07:00 – 08:00</span>
                <span class="font-section text-xs text-light-on-surface">Yoga sáng</span>
                <span class="text-[11px] text-light-on-surface-muted">Minh Anh · Studio 1</span>
                <span class="mt-1 text-[11px] font-semibold text-dark-olive tabular-nums">Đã đặt: 9/12</span>
              </div>
              <div class="rounded-md border border-light-outline bg-light-surface p-2.5 flex flex-col gap-1">
                <span class="text-[11px] font-semibold text-light-primary tabular-nums">19:45 – 20:45</span>
                <span class="font-section text-xs text-light-on-surface">Zumba</span>
                <span class="text-[11px] text-light-on-surface-muted">Bảo Ngọc · Studio 2</span>
                <span class="mt-1 text-[11px] font-semibold text-dark-olive tabular-nums">Đã đặt: 11/16</span>
              </div>
            </div>

            <!-- Tue -->
            <div class="rounded-lg border border-light-outline/80 bg-light-surface-container/20 p-3 flex flex-col gap-2.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-light-on-surface">Thứ 3 · 29/12</span>
              </div>
              <div class="rounded-md border border-light-outline bg-light-surface p-2.5 flex flex-col gap-1">
                <span class="text-[11px] font-semibold text-light-primary tabular-nums">12:00 – 13:00</span>
                <span class="font-section text-xs text-light-on-surface">Pilates thảm</span>
                <span class="text-[11px] text-light-on-surface-muted">Thảo Vy · Studio 2</span>
                <span class="mt-1 text-[11px] font-semibold text-rich-soil tabular-nums">12/12 · Chờ: 3</span>
              </div>
              <div class="rounded-md border border-light-outline bg-light-surface p-2.5 flex flex-col gap-1">
                <span class="text-[11px] font-semibold text-light-primary tabular-nums">18:30 – 19:30</span>
                <span class="font-section text-xs text-light-on-surface">Yoga phục hồi</span>
                <span class="text-[11px] text-light-on-surface-muted">Minh Anh · Studio 1</span>
                <span class="mt-1 text-[11px] font-semibold text-dark-olive tabular-nums">Đã đặt: 10/12</span>
              </div>
            </div>

            <!-- Thu -->
            <div class="rounded-lg border border-light-outline/80 bg-light-surface-container/20 p-3 flex flex-col gap-2.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-light-on-surface">Thứ 5 · 31/12</span>
              </div>
              <div id="admin-class-thu" class="rounded-md border border-light-outline bg-light-surface p-2.5 flex flex-col gap-1.5">
                <span class="text-[11px] font-semibold text-light-primary tabular-nums">18:30 – 19:30</span>
                <span class="font-section text-xs text-light-on-surface">Yoga phục hồi</span>
                <span class="text-[11px] text-light-on-surface-muted">Minh Anh · Studio 1</span>
                <span id="admin-class-thu-cap" class="text-[11px] font-semibold text-dark-olive tabular-nums">Đã đặt: 8/12 · Chờ: 0</span>
                <button type="button" id="admin-cancel-class-btn" class="mt-1 min-h-8 px-2.5 rounded-full border border-light-outline bg-light-surface text-[11px] font-semibold text-light-on-surface hover:bg-light-surface-container/60">
                  Huỷ lớp &amp; báo hội viên
                </button>
              </div>
              <div class="rounded-md border border-light-outline bg-light-surface p-2.5 flex flex-col gap-1">
                <span class="text-[11px] font-semibold text-light-primary tabular-nums">12:00 – 13:00</span>
                <span class="font-section text-xs text-light-on-surface">Pilates thảm</span>
                <span class="text-[11px] text-light-on-surface-muted">Thảo Vy · Studio 2</span>
                <span class="mt-1 text-[11px] font-semibold text-rich-soil tabular-nums">12/12 · Chờ: 3</span>
              </div>
            </div>

            <!-- Weekend -->
            <div class="rounded-lg border border-light-outline/80 bg-light-surface-container/20 p-3 flex flex-col gap-2.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-light-on-surface">Thứ 7 · 02/01</span>
              </div>
              <div class="rounded-md border border-light-outline bg-light-surface p-2.5 flex flex-col gap-1">
                <span class="text-[11px] font-semibold text-light-primary tabular-nums">08:00 – 09:00</span>
                <span class="font-section text-xs text-light-on-surface">Yoga sáng</span>
                <span class="text-[11px] text-light-on-surface-muted">Minh Anh · Studio 1</span>
                <span class="mt-1 text-[11px] font-semibold text-dark-olive tabular-nums">Đã đặt: 7/12</span>
              </div>
              <div class="rounded-md border border-light-outline bg-light-surface p-2.5 flex flex-col gap-1">
                <span class="text-[11px] font-semibold text-light-primary tabular-nums">17:30 – 18:30</span>
                <span class="font-section text-xs text-light-on-surface">Zumba</span>
                <span class="text-[11px] text-light-on-surface-muted">Bảo Ngọc · Studio 2</span>
                <span class="mt-1 text-[11px] font-semibold text-dark-olive tabular-nums">Đã đặt: 10/16</span>
              </div>
            </div>
          </div>
        </section>

        <!-- PT Sessions Today -->
        <section class="col-span-4 rounded-lg border border-light-outline bg-light-surface p-5 flex flex-col gap-4 min-w-0">
          <div class="flex items-center justify-between">
            <h2 class="font-section text-lg text-light-on-surface">Buổi PT hôm nay</h2>
            <span class="text-xs font-semibold text-light-primary tabular-nums">6 buổi</span>
          </div>

          <div class="flex flex-col divide-y divide-light-outline/70">
            <div class="py-3 flex items-center justify-between gap-2">
              <div class="flex flex-col">
                <span class="text-sm font-semibold text-light-on-surface">Nguyễn Minh Hải</span>
                <span class="text-xs text-light-on-surface-muted">PT Trần Quốc Anh · 09:00</span>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-sage-green/25 text-dark-olive text-xs font-semibold">Đã xác nhận</span>
            </div>

            <div class="py-3 flex items-center justify-between gap-2">
              <div class="flex flex-col">
                <span class="text-sm font-semibold text-light-on-surface">Lê Thu Hà</span>
                <span class="text-xs text-light-on-surface-muted">PT Nguyễn Mai Linh · 10:30</span>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-sage-green/25 text-dark-olive text-xs font-semibold">Đã check-in</span>
            </div>

            <div class="py-3 flex items-center justify-between gap-2">
              <div class="flex flex-col">
                <span class="text-sm font-semibold text-light-on-surface">Trần Quốc Bảo</span>
                <span class="text-xs text-light-on-surface-muted">PT Lê Đức Thắng · 17:00</span>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-light-surface-container text-light-on-surface text-xs font-semibold">Chờ đến</span>
            </div>

            <div class="py-3 flex items-center justify-between gap-2">
              <div class="flex flex-col">
                <span class="text-sm font-semibold text-light-on-surface">Phạm Gia Huy</span>
                <span class="text-xs text-light-on-surface-muted">PT Trần Quốc Anh · 18:30</span>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-light-surface-container text-light-on-surface text-xs font-semibold">Chờ đến</span>
            </div>
          </div>
        </section>

      </div>
    </main>
  </div>`,
    script: "const cancelClassBtn = document.getElementById('admin-cancel-class-btn');\n    const thuCap = document.getElementById('admin-class-thu-cap');\n    const notifyToast = document.getElementById('admin-notify-toast');\n    let classCancelled = false;\n\n    cancelClassBtn.addEventListener('click', () => {\n      classCancelled = !classCancelled;\n      if (classCancelled) {\n        thuCap.textContent = 'Đã huỷ · Đã báo 8 hội viên';\n        thuCap.className = 'text-[11px] font-semibold text-rich-soil';\n        cancelClassBtn.textContent = 'Khôi phục lớp';\n        notifyToast.hidden = false;\n      } else {\n        thuCap.textContent = 'Đã đặt: 8/12 · Chờ: 0';\n        thuCap.className = 'text-[11px] font-semibold text-dark-olive tabular-nums';\n        cancelClassBtn.textContent = 'Huỷ lớp & báo hội viên';\n        notifyToast.hidden = true;\n      }\n    });"
  },
  "admin-qr-scanner": {
    ...{"id":"admin-qr-scanner","dir":"admin-qr-scanner","file":"AdminQRScanner.html","label":"Lễ tân quét QR","group":"Quản trị (Web)","mode":"admin","hasNav":false,"url":"admin.phusa.vn/quet-qr"},
    html: `<div class="min-h-full flex flex-col bg-light-surface">

    <!-- Tablet / Kiosk Top Header -->
    <header class="px-8 py-5 border-b border-light-outline flex items-center justify-between gap-4 bg-light-surface">
      <div class="flex items-center gap-4">
        <a href="../admin-dashboard/AdminDashboard.html" class="min-h-10 px-4 rounded-full border border-light-outline bg-light-surface text-sm font-semibold text-light-on-surface hover:bg-light-surface-container/40 inline-flex items-center gap-1.5">
          <span class="material-symbols-outlined text-lg" aria-hidden="true">arrow_back</span>
          <span>Tổng quan</span>
        </a>
        <div class="flex items-baseline gap-2.5">
          <span class="font-display text-2xl text-light-on-surface">Phù Sa</span>
          <span class="text-sm font-medium text-light-on-surface-muted">Lễ tân quét QR · Cơ sở Thảo Điền</span>
        </div>
      </div>

      <div class="flex items-center gap-4 text-sm tabular-nums">
        <span class="text-light-on-surface-muted">Đã check-in hôm nay: <strong class="text-light-on-surface">142</strong></span>
        <span class="px-3 py-1 rounded-full bg-sage-green/25 text-dark-olive text-xs font-semibold">Máy quét sẵn sàng</span>
      </div>
    </header>

    <!-- Tablet 2-Column Scanner Workspace -->
    <main class="flex-1 px-8 py-8 flex items-center justify-center">
      <div class="w-full max-w-6xl grid grid-cols-12 gap-8 items-stretch">

        <!-- Left: Large QR Scan Area -->
        <section class="col-span-6 rounded-2xl bg-light-surface-dark text-light-on-surface-dark p-8 flex flex-col justify-between gap-6">
          <div class="flex items-center justify-between">
            <span class="text-sm font-semibold text-natural-clay">Khung quét mã QR thành viên</span>
            <span class="text-xs text-soft-sand tabular-nums">Camera trước · Tự động nhận diện</span>
          </div>

          <!-- Scan Viewfinder -->
          <div class="flex-1 min-h-72 rounded-xl bg-light-surface-soil/60 border border-natural-clay/35 flex flex-col items-center justify-center gap-4 p-6 relative">
            <div class="w-52 h-52 rounded-xl bg-light-surface p-4 flex items-center justify-center relative">
              <svg viewBox="0 0 140 140" class="w-40 h-40 text-charcoal" fill="currentColor" aria-label="Mã QR thành viên đang quét">
                <path d="M10 10h34v34H10V10zm6 6v22h22V16H16zm6 6h10v10H22V22z"></path>
                <path d="M96 10h34v34H96V10zm6 6v22h22V16h-22zm6 6h10v10h-10V22z"></path>
                <path d="M10 96h34v34H10V96zm6 6v22h22v-22H16zm6 6h10v10H22v-10z"></path>
                <rect x="52" y="14" width="8" height="8"></rect><rect x="68" y="14" width="12" height="8"></rect>
                <rect x="56" y="28" width="16" height="8"></rect><rect x="80" y="28" width="8" height="8"></rect>
                <rect x="14" y="54" width="12" height="8"></rect><rect x="34" y="54" width="16" height="8"></rect><rect x="60" y="54" width="8" height="8"></rect><rect x="76" y="54" width="16" height="8"></rect><rect x="104" y="54" width="12" height="8"></rect>
                <rect x="20" y="72" width="16" height="8"></rect><rect x="46" y="72" width="12" height="8"></rect><rect x="70" y="72" width="16" height="8"></rect><rect x="96" y="72" width="12" height="8"></rect><rect x="116" y="72" width="12" height="8"></rect>
                <rect x="54" y="96" width="12" height="8"></rect><rect x="74" y="96" width="12" height="8"></rect><rect x="98" y="96" width="16" height="8"></rect>
                <rect x="54" y="114" width="16" height="8"></rect><rect x="82" y="114" width="8" height="12"></rect><rect x="102" y="114" width="16" height="8"></rect>
              </svg>
            </div>
            <span class="text-sm text-soft-sand text-center">Đưa mã QR trên ứng dụng Phù Sa vào giữa khung</span>
          </div>

          <!-- Quick State Switcher for Reception Demo -->
          <div class="flex flex-col gap-2">
            <span class="text-xs font-medium text-soft-sand/80">Thử nhanh 3 trạng thái kết quả:</span>
            <div class="grid grid-cols-3 gap-2">
              <button type="button" data-scan="allowed" class="scan-demo-btn min-h-11 px-3 rounded-lg bg-light-surface text-light-surface-dark text-xs font-semibold">Được vào (Hải)</button>
              <button type="button" data-scan="expired" class="scan-demo-btn min-h-11 px-3 rounded-lg bg-light-surface-soil text-soft-sand text-xs font-medium hover:bg-light-surface-soil/80">Hết hạn</button>
              <button type="button" data-scan="frozen" class="scan-demo-btn min-h-11 px-3 rounded-lg bg-light-surface-soil text-soft-sand text-xs font-medium hover:bg-light-surface-soil/80">Đang bảo lưu</button>
            </div>
          </div>
        </section>

        <!-- Right: Big Result State Panel -->
        <section id="result-panel" class="col-span-6 rounded-2xl border-2 border-sage-green bg-light-surface p-8 flex flex-col justify-between gap-6">
          <div class="flex flex-col gap-6">
            <!-- Big Status Pill -->
            <div id="result-banner" class="rounded-xl bg-sage-green/25 px-6 py-5 flex items-center justify-between gap-4">
              <div class="flex items-center gap-4">
                <span id="result-icon" class="material-symbols-outlined text-4xl text-dark-olive" style="font-variation-settings: 'FILL' 1;" aria-hidden="true">check_circle</span>
                <div class="flex flex-col">
                  <span id="result-state-title" class="font-display text-3xl text-dark-olive">ĐƯỢC VÀO</span>
                  <span id="result-state-sub" class="text-sm font-medium text-dark-olive">Thẻ hợp lệ · Đã ghi nhận check-in lúc 18:02</span>
                </div>
              </div>
            </div>

            <!-- Member Name & Plan in Large Type -->
            <div class="flex flex-col gap-2 pt-2">
              <span id="result-member-id" class="text-sm font-semibold text-light-on-surface-muted tabular-nums">ID: PS-2026-0842</span>
              <h1 id="result-member-name" class="font-display text-5xl text-light-on-surface">Hải</h1>
              <p id="result-plan" class="font-section text-2xl text-light-primary">Gói Premium · Còn 24 ngày</p>
              <p id="result-expiry" class="text-base text-light-on-surface-muted tabular-nums">Hạn thẻ: 19/01/2027 · Tuần này: 3/5 buổi</p>
            </div>
          </div>

          <div class="pt-6 border-t border-light-outline flex items-center justify-between gap-4">
            <a href="../admin-member-detail/AdminMemberDetail.html" class="min-h-12 px-6 rounded-full border border-light-outline bg-light-surface text-sm font-semibold text-light-on-surface inline-flex items-center hover:bg-light-surface-container/40">
              Xem hồ sơ hội viên
            </a>
            <button type="button" id="result-primary-btn" class="min-h-12 px-7 rounded-full bg-light-surface-dark text-light-on-surface-dark text-sm font-semibold hover:bg-light-surface-soil">
              Xác nhận mở cổng
            </button>
          </div>
        </section>

      </div>
    </main>
  </div>`,
    script: "const STATES = {\n      allowed: {\n        border: 'border-sage-green',\n        bannerBg: 'bg-sage-green/25',\n        icon: 'check_circle',\n        iconColor: 'text-dark-olive',\n        title: 'ĐƯỢC VÀO',\n        sub: 'Thẻ hợp lệ · Đã ghi nhận check-in lúc 18:02',\n        id: 'ID: PS-2026-0842',\n        name: 'Hải',\n        plan: 'Gói Premium · Còn 24 ngày',\n        planColor: 'text-light-primary',\n        expiry: 'Hạn thẻ: 19/01/2027 · Tuần này: 3/5 buổi',\n        cta: 'Xác nhận mở cổng',\n      },\n      expired: {\n        border: 'border-light-surface-dark',\n        bannerBg: 'bg-light-surface-dark',\n        icon: 'cancel',\n        iconColor: 'text-natural-clay',\n        title: 'HẾT HẠN',\n        sub: 'Thẻ đã quá hạn sử dụng · Cần gia hạn trước khi vào',\n        id: 'ID: PS-2026-0675',\n        name: 'Võ Minh Anh',\n        plan: 'Gói Tiêu chuẩn · Hết hạn',\n        planColor: 'text-rich-soil',\n        expiry: 'Đã hết hạn ngày 20/12/2026',\n        cta: 'Gia hạn tại quầy',\n      },\n      frozen: {\n        border: 'border-light-primary',\n        bannerBg: 'bg-light-surface-container',\n        icon: 'pause_circle',\n        iconColor: 'text-rich-soil',\n        title: 'ĐANG BẢO LƯU',\n        sub: 'Thẻ đang tạm ngưng theo yêu cầu hội viên',\n        id: 'ID: PS-2026-0308',\n        name: 'Phạm Quốc Bảo',\n        plan: 'Gói Premium · Đang bảo lưu',\n        planColor: 'text-rich-soil',\n        expiry: 'Bảo lưu đến 15/01/2027 · Còn 36 ngày',\n        cta: 'Mở lại thẻ ngay',\n      },\n    };\n\n    function applyState(key) {\n      const s = STATES[key];\n      const panel = document.getElementById('result-panel');\n      panel.className = `col-span-6 rounded-2xl border-2 ${s.border} bg-light-surface p-8 flex flex-col justify-between gap-6`;\n      const banner = document.getElementById('result-banner');\n      banner.className = `rounded-xl ${s.bannerBg} px-6 py-5 flex items-center justify-between gap-4`;\n      const icon = document.getElementById('result-icon');\n      icon.textContent = s.icon;\n      icon.className = `material-symbols-outlined text-4xl ${s.iconColor}`;\n      const title = document.getElementById('result-state-title');\n      title.textContent = s.title;\n      title.className = `font-display text-3xl ${key === 'expired' ? 'text-light-on-surface-dark' : s.iconColor}`;\n      const sub = document.getElementById('result-state-sub');\n      sub.textContent = s.sub;\n      sub.className = `text-sm font-medium ${key === 'expired' ? 'text-soft-sand' : s.iconColor}`;\n\n      document.getElementById('result-member-id').textContent = s.id;\n      document.getElementById('result-member-name').textContent = s.name;\n      const planEl = document.getElementById('result-plan');\n      planEl.textContent = s.plan;\n      planEl.className = `font-section text-2xl ${s.planColor}`;\n      document.getElementById('result-expiry').textContent = s.expiry;\n      document.getElementById('result-primary-btn').textContent = s.cta;\n    }\n\n    document.querySelectorAll('.scan-demo-btn').forEach(btn => {\n      btn.addEventListener('click', () => {\n        document.querySelectorAll('.scan-demo-btn').forEach(b => {\n          const on = b === btn;\n          b.className = on\n            ? 'scan-demo-btn min-h-11 px-3 rounded-lg bg-light-surface text-light-surface-dark text-xs font-semibold'\n            : 'scan-demo-btn min-h-11 px-3 rounded-lg bg-light-surface-soil text-soft-sand text-xs font-medium hover:bg-light-surface-soil/80';\n        });\n        applyState(btn.dataset.scan);\n      });\n    });"
  }
};
