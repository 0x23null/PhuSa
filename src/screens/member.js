export const screens = {
  "notifications": {
    ...{"id":"notifications","dir":"notifications","file":"Notifications.html","label":"Thông báo","group":"Thành viên","mode":"member","hasNav":false,"url":"phusa.vn/thong-bao"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative">

    <!-- Header -->
    <header class="shrink-0 px-gutter-lg pt-gutter-xl pb-gutter-md flex items-center justify-between gap-gutter-md">
      <a
        href="../home-d5/HomeVariationD5.html"
        aria-label="Quay lại"
        class="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline bg-light-surface text-light-on-surface hover:bg-light-surface-container transition-colors"
      >
        <span class="material-symbols-outlined text-d5-workout" aria-hidden="true">arrow_back</span>
      </a>
      <h1 class="font-section text-d5-section text-light-on-surface">Thông báo</h1>
      <button
        id="mark-all-btn"
        type="button"
        class="min-h-[44px] px-2 inline-flex items-center text-[13px] font-semibold text-light-primary hover:underline disabled:opacity-45 disabled:no-underline"
      >Đọc hết</button>
    </header>

    <main class="app-main px-gutter-lg pb-10 flex flex-col gap-gutter-xl">

      <!-- Today / Priority -->
      <section class="flex flex-col gap-gutter-sm">
        <div class="flex items-center justify-between">
          <h2 class="text-d5-support font-semibold text-light-on-surface-muted">Hôm nay</h2>
          <span id="unread-count" class="text-[12px] font-semibold text-light-primary tabular-nums">2 chưa đọc</span>
        </div>

        <div id="notif-today-list" class="flex flex-col gap-2.5">
          <!-- Today's Workout Plan -->
          <button
            type="button"
            data-notif-id="today-plan"
            data-unread="true"
            data-title="Lịch tập hôm nay: Ngực & tay sau"
            data-time="07:30 · Hôm nay"
            data-body="Buổi tập gồm 6 bài (ước tính 45 phút). Bạn có thể bắt đầu ngay hoặc điều chỉnh thứ tự bài trong giáo án."
            data-cta-label="Mở buổi tập"
            data-cta-href="../workout-tab/WorkoutTab.html"
            class="notif-row w-full text-left p-gutter-md rounded-lg bg-light-surface-dark text-light-on-surface-dark flex items-start gap-3.5 shadow-sm transition-opacity"
          >
            <div class="w-10 h-10 rounded-full bg-light-surface-soil text-natural-clay flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-[20px]" aria-hidden="true">fitness_center</span>
            </div>
            <div class="flex flex-col gap-1 flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2">
                <span class="font-semibold text-light-on-surface-dark truncate">Ngực &amp; tay sau</span>
                <div class="flex items-center gap-2 shrink-0">
                  <span class="text-[12px] font-medium text-soft-sand tabular-nums">07:30</span>
                  <span class="unread-dot w-2 h-2 rounded-full bg-natural-clay" aria-label="Chưa đọc"></span>
                </div>
              </div>
              <p class="text-d5-support font-medium text-soft-sand line-clamp-1">6 bài · 45 phút · Sẵn sàng tập</p>
            </div>
          </button>

          <!-- Gym Hours -->
          <button
            type="button"
            data-notif-id="gym-hours"
            data-unread="true"
            data-title="Giờ mở cửa Phù Sa hôm nay"
            data-time="06:00 · Hôm nay"
            data-body="Phòng tập mở cửa từ 05:30 đến 22:00. Dịp Tết Dương lịch (01/01/2027) mở cửa 07:00 – 19:00."
            data-cta-label="Hiện mã QR vào cửa"
            data-cta-href="../qr-pass/QRPass.html"
            class="notif-row w-full text-left p-gutter-md rounded-lg border border-light-outline bg-light-surface-container/45 flex items-start gap-3.5 transition-colors hover:bg-light-surface-container/70"
          >
            <div class="w-10 h-10 rounded-full bg-light-surface-container text-light-primary flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-[20px]" aria-hidden="true">schedule</span>
            </div>
            <div class="flex flex-col gap-1 flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2">
                <span class="font-semibold text-light-on-surface truncate">Giờ mở cửa 05:30 – 22:00</span>
                <div class="flex items-center gap-2 shrink-0">
                  <span class="text-[12px] font-medium text-light-on-surface-muted tabular-nums">06:00</span>
                  <span class="unread-dot w-2 h-2 rounded-full bg-light-primary" aria-label="Chưa đọc"></span>
                </div>
              </div>
              <p class="text-d5-support font-medium text-light-on-surface-muted line-clamp-1">Tết Dương lịch 01/01 mở 07:00 – 19:00</p>
            </div>
          </button>
        </div>
      </section>

      <!-- Earlier -->
      <section class="flex flex-col gap-gutter-sm">
        <h2 class="text-d5-support font-semibold text-light-on-surface-muted">Trước đó</h2>

        <div class="flex flex-col divide-y divide-light-outline/70">
          <button
            type="button"
            data-notif-id="checkin-fri"
            data-unread="false"
            data-title="Hoàn thành buổi Lưng & tay trước"
            data-time="Thứ 6 · 18:52"
            data-body="Bạn đã tập 48 phút với tổng khối lượng 3.420 kg. Đạt 3/5 buổi mục tiêu tuần này."
            data-cta-label="Xem chi tiết buổi tập"
            data-cta-href="../workout-detail/WorkoutDetail.html?session=pull"
            class="notif-row w-full text-left py-4 flex items-start gap-3.5 hover:bg-light-surface-container/20 transition-colors"
          >
            <div class="w-10 h-10 rounded-full bg-light-surface-container/70 text-dark-olive flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-[20px]" aria-hidden="true">check_circle</span>
            </div>
            <div class="flex flex-col gap-1 flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2">
                <span class="font-semibold text-light-on-surface truncate">Hoàn thành Lưng &amp; tay trước</span>
                <span class="text-[12px] font-medium text-light-on-surface-muted tabular-nums shrink-0">Thứ 6</span>
              </div>
              <p class="text-d5-support font-medium text-light-on-surface-muted line-clamp-1">48 phút · Đạt 3/5 buổi tuần này</p>
            </div>
          </button>

          <button
            type="button"
            data-notif-id="cable-maint"
            data-unread="false"
            data-title="Bảo trì khu máy kéo cáp tầng 1"
            data-time="24/12/2026"
            data-body="Khu vực máy kéo cáp tầng 1 bảo trì định kỳ từ 13:00 – 15:00 thứ Ba. Các khu tập tạ đơn và máy khối khác hoạt động bình thường."
            data-cta-label="Đã hiểu"
            data-cta-href=""
            class="notif-row w-full text-left py-4 flex items-start gap-3.5 hover:bg-light-surface-container/20 transition-colors"
          >
            <div class="w-10 h-10 rounded-full bg-light-surface-container/70 text-light-on-surface flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-[20px]" aria-hidden="true">build</span>
            </div>
            <div class="flex flex-col gap-1 flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2">
                <span class="font-semibold text-light-on-surface truncate">Bảo trì máy kéo cáp tầng 1</span>
                <span class="text-[12px] font-medium text-light-on-surface-muted tabular-nums shrink-0">24/12</span>
              </div>
              <p class="text-d5-support font-medium text-light-on-surface-muted line-clamp-1">13:00 – 15:00 thứ Ba · Khu khác mở bình thường</p>
            </div>
          </button>
        </div>
      </section>

    </main>

    <!-- Detail Bottom Sheet -->
    <div id="notif-sheet" hidden class="sheet-scrim absolute inset-0 z-40 flex items-end justify-center bg-light-on-surface/45">
      <div class="sheet-panel w-full max-w-md bg-light-surface rounded-t-[28px] p-gutter-lg pb-8 flex flex-col gap-gutter-md shadow-xl">
        <div class="flex items-start justify-between gap-3">
          <div class="flex flex-col gap-1">
            <span id="sheet-time" class="text-[12px] font-semibold text-light-on-surface-muted tabular-nums"></span>
            <h2 id="sheet-title" class="font-section text-d5-section text-light-on-surface"></h2>
          </div>
          <button id="sheet-close" type="button" aria-label="Đóng" class="w-11 h-11 rounded-full border border-light-outline flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">close</span>
          </button>
        </div>
        <p id="sheet-body" class="text-d5-body text-light-on-surface-muted leading-relaxed"></p>
        <div class="flex items-center gap-2.5 pt-1">
          <button id="sheet-toggle-read" type="button" class="min-h-[48px] px-4 rounded-full border border-light-outline text-d5-button text-light-on-surface hover:bg-light-surface-container/50 transition-colors">
            Đánh dấu chưa đọc
          </button>
          <a id="sheet-cta" href="../workout-tab/WorkoutTab.html" class="flex-1 min-h-[48px] inline-flex items-center justify-center rounded-full bg-light-surface-dark text-light-on-surface-dark px-5 text-d5-button hover:opacity-95 transition-opacity">
            Mở buổi tập
          </a>
        </div>
      </div>
    </div>

  </div>`,
    script: "const STORAGE_KEY = 'phusa_demo_notif_read';\n    const rows = Array.from(document.querySelectorAll('.notif-row'));\n    const markAllBtn = document.getElementById('mark-all-btn');\n    const unreadCountEl = document.getElementById('unread-count');\n\n    const sheet = document.getElementById('notif-sheet');\n    const sheetTitle = document.getElementById('sheet-title');\n    const sheetTime = document.getElementById('sheet-time');\n    const sheetBody = document.getElementById('sheet-body');\n    const sheetCta = document.getElementById('sheet-cta');\n    const sheetToggleRead = document.getElementById('sheet-toggle-read');\n    const sheetClose = document.getElementById('sheet-close');\n\n    let activeRow = null;\n\n    function loadReadMap() {\n      try {\n        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');\n      } catch {\n        return {};\n      }\n    }\n\n    function saveReadMap(map) {\n      try {\n        localStorage.setItem(STORAGE_KEY, JSON.stringify(map));\n      } catch {}\n    }\n\n    function applyRowState(row, isUnread) {\n      row.dataset.unread = isUnread ? 'true' : 'false';\n      const dot = row.querySelector('.unread-dot');\n      if (dot) dot.hidden = !isUnread;\n\n      if (row.dataset.notifId === 'gym-hours') {\n        row.classList.toggle('bg-light-surface-container/45', isUnread);\n        row.classList.toggle('bg-light-surface', !isUnread);\n      }\n    }\n\n    function refreshUnreadSummary() {\n      const count = rows.filter(r => r.dataset.unread === 'true').length;\n      unreadCountEl.textContent = count > 0 ? `${count} chưa đọc` : 'Đã đọc hết';\n      unreadCountEl.classList.toggle('text-light-primary', count > 0);\n      unreadCountEl.classList.toggle('text-light-on-surface-muted', count === 0);\n      markAllBtn.disabled = count === 0;\n    }\n\n    // Hydrate from localStorage\n    const saved = loadReadMap();\n    rows.forEach(row => {\n      const id = row.dataset.notifId;\n      const isUnread = id in saved ? !saved[id] : row.dataset.unread === 'true';\n      applyRowState(row, isUnread);\n    });\n    refreshUnreadSummary();\n\n    function setRead(row, isRead) {\n      applyRowState(row, !isRead);\n      const map = loadReadMap();\n      map[row.dataset.notifId] = isRead;\n      saveReadMap(map);\n      refreshUnreadSummary();\n    }\n\n    markAllBtn.addEventListener('click', () => {\n      const map = loadReadMap();\n      rows.forEach(row => {\n        applyRowState(row, false);\n        map[row.dataset.notifId] = true;\n      });\n      saveReadMap(map);\n      refreshUnreadSummary();\n    });\n\n    rows.forEach(row => {\n      row.addEventListener('click', () => {\n        activeRow = row;\n        setRead(row, true);\n        sheetTitle.textContent = row.dataset.title;\n        sheetTime.textContent = row.dataset.time;\n        sheetBody.textContent = row.dataset.body;\n\n        const href = row.dataset.ctaHref;\n        const label = row.dataset.ctaLabel || 'Đóng';\n        sheetCta.textContent = label;\n        if (href) {\n          sheetCta.setAttribute('href', href);\n          sheetCta.onclick = null;\n        } else {\n          sheetCta.setAttribute('href', '#');\n          sheetCta.onclick = e => {\n            e.preventDefault();\n            sheet.hidden = true;\n          };\n        }\n\n        sheetToggleRead.textContent = 'Đánh dấu chưa đọc';\n        sheet.hidden = false;\n      });\n    });\n\n    sheetToggleRead.addEventListener('click', () => {\n      if (!activeRow) return;\n      const currentlyUnread = activeRow.dataset.unread === 'true';\n      setRead(activeRow, currentlyUnread);\n      sheet.hidden = true;\n    });\n\n    sheetClose.addEventListener('click', () => {\n      sheet.hidden = true;\n    });\n\n    sheet.addEventListener('click', e => {\n      if (e.target === sheet) sheet.hidden = true;\n    });"
  },
  "assistant-hub": {
    ...{"id":"assistant-hub","dir":"assistant-hub","file":"AssistantHub.html","label":"Trợ lý","group":"Thành viên","mode":"member","hasNav":false,"navTab":"assistant-hub","url":"phusa.vn/tro-ly"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative">

    <!-- Top Bar (inspired by clean reference: compact side actions + centered status pill) -->
    <header class="shrink-0 px-gutter-lg pt-gutter-xl pb-2 flex items-center justify-between gap-2">
      <a href="javascript:history.back()" aria-label="Quay lại" class="w-10 h-10 rounded-full border border-light-outline bg-light-surface text-light-on-surface inline-flex items-center justify-center hover:bg-light-surface-container/50">
        <span class="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_back</span>
      </a>



      <button type="button" id="reset-chat-btn" aria-label="Cuộc trò chuyện mới" class="w-10 h-10 rounded-xl border border-light-outline bg-light-surface text-light-on-surface inline-flex items-center justify-center hover:bg-light-surface-container/50">
        <span class="material-symbols-outlined text-[19px]" aria-hidden="true">edit_square</span>
      </button>
    </header>

    <main class="app-main px-gutter-lg pt-2 pb-[124px] flex flex-col gap-5">

      <!-- Centered Phù Sa Emblem & Greeting -->
      <section class="pt-2 pb-1 flex flex-col items-center text-center gap-2.5">
        <div class="w-11 h-11 rounded-2xl bg-light-surface-dark text-natural-clay inline-flex items-center justify-center shadow-sm" aria-hidden="true">
          <!-- Phù Sa Alluvial Emblem: layered river flow & fertile silt strata -->
          <svg viewBox="0 0 32 32" class="w-6 h-6" fill="none">
            <path d="M5 11.5C8.5 8.5 12.5 8.5 16 11.5C19.5 14.5 23.5 14.5 27 11.5" stroke="#F8F5EF" stroke-width="2.4" stroke-linecap="round"></path>
            <path d="M5 17.5C8.5 14.5 12.5 14.5 16 17.5C19.5 20.5 23.5 20.5 27 17.5" stroke="#D49A73" stroke-width="2.4" stroke-linecap="round"></path>
            <path d="M8 23.2C10.8 21.2 13.4 21.2 16 23.2C18.6 25.2 21.2 25.2 24 23.2" stroke="#A8B99A" stroke-width="2.2" stroke-linecap="round"></path>
          </svg>
        </div>
        <h1 class="font-display text-2xl text-light-on-surface">Chào Hải.</h1>
      </section>

      <!-- Quick-Ask Chips -->
      <section aria-label="Câu hỏi nhanh" class="shrink-0 flex gap-2 overflow-x-auto pb-0.5">
        <button type="button" data-q="Phòng đang đông không?" class="qa-chip shrink-0 min-h-9 px-3.5 rounded-full bg-light-surface-dark text-light-on-surface-dark text-xs font-medium">
          Phòng đang đông không?
        </button>
        <button type="button" data-q="Gói của tôi còn bao nhiêu ngày?" class="qa-chip shrink-0 min-h-9 px-3.5 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-xs font-medium hover:bg-light-surface-container/50">
          Gói của tôi còn bao nhiêu ngày?
        </button>
        <button type="button" data-q="Giờ nào vắng?" class="qa-chip shrink-0 min-h-9 px-3.5 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-xs font-medium hover:bg-light-surface-container/50">
          Giờ nào vắng?
        </button>
        <button type="button" data-q="Tết phòng mở mấy giờ?" class="qa-chip shrink-0 min-h-9 px-3.5 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-xs font-medium hover:bg-light-surface-container/50">
          Tết phòng mở mấy giờ?
        </button>
      </section>

      <!-- Editorial Chat Thread (User pill + Unboxed Assistant response) -->
      <section id="assistant-thread" aria-label="Hội thoại trợ lý" class="flex flex-col gap-3.5">
        <!-- User bubble -->
        <div class="flex justify-end">
          <div id="qa-user-msg" class="max-w-[82%] rounded-2xl rounded-br-sm bg-light-surface-container/80 border border-light-outline/60 text-light-on-surface px-3.5 py-2.5 text-sm leading-snug">
            Phòng đang đông không?
          </div>
        </div>

        <!-- Assistant editorial response -->
        <div class="flex flex-col items-start gap-2.5 pr-2">
          <p id="qa-bot-msg" class="text-sm leading-relaxed text-light-on-surface">
            Hiện tại đang khá đông (17 người đang tập). Cao điểm khoảng 18:00, từ 20:30 sẽ vắng hơn.
          </p>
          <div id="qa-bot-action-wrap">
            <a id="qa-bot-action" href="../home-d5/HomeVariationD5.html" class="inline-flex items-center gap-1.5 min-h-9 px-3.5 rounded-full bg-light-surface text-light-on-surface border border-light-outline text-xs font-semibold hover:bg-light-surface-container/50">
              <span>Xem mức đông</span>
              <span class="material-symbols-outlined text-[15px]" aria-hidden="true">arrow_forward</span>
            </a>
          </div>
        </div>
      </section>

      <!-- Three Contextual AI Summary Cards -->
      <section aria-label="Tổng hợp theo ngữ cảnh" class="flex flex-col gap-2 pt-1">
        <h2 class="font-section text-sm text-light-on-surface">Tổng hợp hôm nay</h2>

        <!-- Card 1: Mức đông hôm nay -->
        <a href="../home-d5/HomeVariationD5.html" class="rounded-xl border border-light-outline bg-light-surface px-4 py-3 flex items-center justify-between gap-3 hover:bg-light-surface-container/35">
          <div class="flex flex-col gap-0.5 min-w-0">
            <span class="text-xs font-semibold text-light-surface-soil">Mức đông hôm nay</span>
            <span class="font-section text-sm text-light-on-surface">Đang khá đông · vắng hơn lúc 20:30</span>
          </div>
          <span class="material-symbols-outlined text-[20px] text-light-on-surface-muted shrink-0" aria-hidden="true">chevron_right</span>
        </a>

        <!-- Card 2: Gợi ý tăng tạ -->
        <a href="../active-workout/ActiveWorkout.html" class="rounded-xl border border-light-outline bg-light-surface px-4 py-3 flex items-center justify-between gap-3 hover:bg-light-surface-container/35">
          <div class="flex flex-col gap-0.5 min-w-0">
            <span class="text-xs font-semibold text-light-surface-soil">Gợi ý tăng tạ</span>
            <span class="font-section text-sm text-light-on-surface">Đẩy tạ đơn ghế dốc trên: thử 25 kg</span>
          </div>
          <span class="material-symbols-outlined text-[20px] text-light-on-surface-muted shrink-0" aria-hidden="true">chevron_right</span>
        </a>

        <!-- Card 3: Tóm tắt tuần -->
        <a href="../progress-tab/ProgressTab.html" class="rounded-xl border border-light-outline bg-light-surface px-4 py-3 flex items-center justify-between gap-3 hover:bg-light-surface-container/35">
          <div class="flex flex-col gap-0.5 min-w-0">
            <span class="text-xs font-semibold text-dark-olive">Tóm tắt tuần</span>
            <span class="font-section text-sm text-light-on-surface tabular-nums">3/5 buổi · Khối lượng lưng +8%</span>
          </div>
          <span class="material-symbols-outlined text-[20px] text-light-on-surface-muted shrink-0" aria-hidden="true">chevron_right</span>
        </a>
      </section>

    </main>

    <!-- Bottom Two-Row Composer Card (above 5-tab nav, inspired by chatbox-ref) -->
    <div class="absolute bottom-0 left-0 right-0 px-gutter-lg pt-3 pb-4 bg-gradient-to-t from-light-surface via-light-surface to-light-surface/0 z-10">
      <form id="assistant-form" class="rounded-3xl bg-light-surface border border-light-outline px-4 pt-3 pb-2.5 shadow-sm flex flex-col gap-2">
        <input id="assistant-input" type="text" placeholder="Hỏi trợ lý…" aria-label="Hỏi trợ lý" class="w-full bg-transparent border-0 p-0 text-sm text-light-on-surface placeholder:text-light-on-surface-muted focus:ring-0">
        <div class="flex items-center justify-between gap-2 pt-0.5">
          <button type="button" id="quick-attach-btn" aria-label="Gợi ý nhanh" class="w-9 h-9 rounded-full border border-light-outline/80 bg-light-surface-container/35 text-light-on-surface inline-flex items-center justify-center hover:bg-light-surface-container/70">
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
          </button>

          <div class="flex items-center gap-1.5">
            <button type="button" id="voice-btn" aria-label="Nhập giọng nói" class="w-9 h-9 rounded-full text-light-on-surface-muted inline-flex items-center justify-center hover:bg-light-surface-container/50 hover:text-light-on-surface">
              <span class="material-symbols-outlined text-[19px]" aria-hidden="true">mic</span>
            </button>
            <button type="submit" aria-label="Gửi câu hỏi" class="w-9 h-9 rounded-full bg-light-surface-dark text-light-on-surface-dark inline-flex items-center justify-center shrink-0 hover:bg-light-surface-soil shadow-sm">
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_upward</span>
            </button>
          </div>
        </div>
      </form>
    </div>



  </div>`,
    script: "const qaMap = {\n      'Phòng đang đông không?': {\n        answer: 'Hiện tại đang khá đông (17 người đang tập). Cao điểm khoảng 18:00, từ 20:30 sẽ vắng hơn.',\n        cta: 'Xem mức đông',\n        href: '../home-d5/HomeVariationD5.html',\n      },\n      'Gói của tôi còn bao nhiêu ngày?': {\n        answer: 'Gói Premium của Hải còn 24 ngày, hết hạn ngày 19/01/2027.',\n        cta: 'Xem thẻ thành viên',\n        href: '../profile-tab/ProfileTab.html',\n      },\n      'Giờ nào vắng?': {\n        answer: 'Khung giờ vắng nhất hôm nay là trước 16:00 và sau 20:30 (giảm khoảng 40% so với 18:00).',\n        cta: 'Xem mức đông',\n        href: '../home-d5/HomeVariationD5.html',\n      },\n      'Tết phòng mở mấy giờ?': {\n        answer: 'Lịch mở cửa dịp Tết được lễ tân cập nhật tại quầy và mục Thông báo của phòng tập.',\n        cta: 'Xem thông báo',\n        href: '../notifications/Notifications.html',\n      },\n    };\n\n    function showAnswer(question) {\n      document.getElementById('qa-user-msg').textContent = question;\n      const hit = qaMap[question];\n      const botMsg = document.getElementById('qa-bot-msg');\n      const actionWrap = document.getElementById('qa-bot-action-wrap');\n      const actionLink = document.getElementById('qa-bot-action');\n\n      if (hit) {\n        botMsg.textContent = hit.answer;\n        actionLink.href = hit.href;\n        actionLink.querySelector('span').textContent = hit.cta;\n        actionWrap.hidden = false;\n      } else {\n        botMsg.textContent = 'Câu hỏi này nằm ngoài dữ liệu phòng tập và hồ sơ của bạn. Bạn vui lòng hỏi lễ tân để được hỗ trợ trực tiếp.';\n        actionWrap.hidden = true;\n      }\n\n      const thread = document.getElementById('assistant-thread');\n      thread.classList.remove('calm-rise');\n      void thread.offsetWidth;\n      thread.classList.add('calm-rise');\n    }\n\n    document.querySelectorAll('.qa-chip').forEach(btn => {\n      btn.addEventListener('click', () => {\n        const q = btn.dataset.q;\n        document.querySelectorAll('.qa-chip').forEach(b => {\n          const on = b.dataset.q === q;\n          b.className = on\n            ? 'qa-chip shrink-0 min-h-9 px-3.5 rounded-full bg-light-surface-dark text-light-on-surface-dark text-xs font-medium'\n            : 'qa-chip shrink-0 min-h-9 px-3.5 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-xs font-medium hover:bg-light-surface-container/50';\n        });\n        showAnswer(q);\n      });\n    });\n\n    document.getElementById('assistant-form').addEventListener('submit', e => {\n      e.preventDefault();\n      const input = document.getElementById('assistant-input');\n      const val = input.value.trim();\n      if (!val) return;\n      showAnswer(val);\n      input.value = '';\n    });\n\n    document.getElementById('reset-chat-btn').addEventListener('click', () => {\n      showAnswer('Phòng đang đông không?');\n    });\n\n    document.getElementById('quick-attach-btn').addEventListener('click', () => {\n      document.getElementById('assistant-input').focus();\n    });"
  },
  "class-schedule": {
    ...{"id":"class-schedule","dir":"class-schedule","file":"ClassSchedule.html","label":"Lịch lớp","group":"Đặt lịch & Tập luyện","mode":"member","hasNav":true,"navTab":"workout-tab","url":"phusa.vn/lich-lop"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative">

    <!-- Header -->
    <header class="shrink-0 px-gutter-lg pt-gutter-xl pb-gutter-sm flex flex-col gap-3">
      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <a href="../home-d5/HomeVariationD5.html" aria-label="Quay lại" class="w-10 h-10 rounded-full border border-light-outline bg-light-surface inline-flex items-center justify-center hover:bg-light-surface-container/50">
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_back</span>
          </a>
          <h1 class="font-display text-2xl text-light-on-surface">Đặt lịch</h1>
        </div>
        <a href="../my-bookings/MyBookings.html" class="min-h-10 px-3.5 rounded-full border border-light-outline bg-light-surface text-xs font-semibold text-light-on-surface inline-flex items-center gap-1.5 hover:bg-light-surface-container/50">
          <span class="material-symbols-outlined text-[16px]" aria-hidden="true">event_note</span>
          <span>Lịch của tôi</span>
        </a>
      </div>

      <!-- Booking Type Switch: Lớp nhóm / PT 1:1 -->
      <div class="p-1 rounded-full bg-light-surface-container/70 grid grid-cols-2 gap-1">
        <a href="#classes" aria-current="page" class="min-h-10 rounded-full bg-light-surface-dark text-light-on-surface-dark text-xs font-semibold inline-flex items-center justify-center">
          Lịch lớp
        </a>
        <a href="../pt-booking/PTBooking.html" class="min-h-10 rounded-full text-light-on-surface text-xs font-medium inline-flex items-center justify-center hover:bg-light-surface/60">
          PT 1:1
        </a>
      </div>
    </header>

    <main class="app-main px-gutter-lg pb-28 flex flex-col gap-4">

      <!-- Day Selector (This Week) -->
      <section aria-label="Chọn ngày trong tuần" class="grid grid-cols-7 gap-1">
        <button type="button" data-day="T2" class="cs-day-btn min-h-14 rounded-lg border border-light-outline bg-light-surface flex flex-col items-center justify-center gap-0.5 text-light-on-surface hover:bg-light-surface-container/40">
          <span class="text-[11px] font-medium text-light-on-surface-muted">T2</span>
          <span class="text-sm font-bold tabular-nums">28</span>
        </button>
        <button type="button" data-day="T3" class="cs-day-btn min-h-14 rounded-lg border border-light-outline bg-light-surface flex flex-col items-center justify-center gap-0.5 text-light-on-surface hover:bg-light-surface-container/40">
          <span class="text-[11px] font-medium text-light-on-surface-muted">T3</span>
          <span class="text-sm font-bold tabular-nums">29</span>
        </button>
        <button type="button" data-day="T4" class="cs-day-btn min-h-14 rounded-lg border border-light-outline bg-light-surface flex flex-col items-center justify-center gap-0.5 text-light-on-surface hover:bg-light-surface-container/40">
          <span class="text-[11px] font-medium text-light-on-surface-muted">T4</span>
          <span class="text-sm font-bold tabular-nums">30</span>
        </button>
        <button type="button" data-day="T5" class="cs-day-btn min-h-14 rounded-lg bg-light-surface-dark text-light-on-surface-dark flex flex-col items-center justify-center gap-0.5">
          <span class="text-[11px] font-medium text-soft-sand">T5</span>
          <span class="text-sm font-bold tabular-nums">31</span>
        </button>
        <button type="button" data-day="T6" class="cs-day-btn min-h-14 rounded-lg border border-light-outline bg-light-surface flex flex-col items-center justify-center gap-0.5 text-light-on-surface hover:bg-light-surface-container/40">
          <span class="text-[11px] font-medium text-light-on-surface-muted">T6</span>
          <span class="text-sm font-bold tabular-nums">01</span>
        </button>
        <button type="button" data-day="T7" class="cs-day-btn min-h-14 rounded-lg border border-light-outline bg-light-surface flex flex-col items-center justify-center gap-0.5 text-light-on-surface hover:bg-light-surface-container/40">
          <span class="text-[11px] font-medium text-light-on-surface-muted">T7</span>
          <span class="text-sm font-bold tabular-nums">02</span>
        </button>
        <button type="button" data-day="CN" class="cs-day-btn min-h-14 rounded-lg border border-light-outline bg-light-surface flex flex-col items-center justify-center gap-0.5 text-light-on-surface hover:bg-light-surface-container/40">
          <span class="text-[11px] font-medium text-light-on-surface-muted">CN</span>
          <span class="text-sm font-bold tabular-nums">03</span>
        </button>
      </section>

      <!-- Filter Chips -->
      <section aria-label="Lọc bộ môn" class="shrink-0 flex gap-2 overflow-x-auto pb-0.5">
        <button type="button" data-cat="all" class="cs-cat-btn shrink-0 min-h-10 px-4 rounded-full bg-light-surface-dark text-light-on-surface-dark text-xs font-semibold">
          Tất cả
        </button>
        <button type="button" data-cat="yoga" class="cs-cat-btn shrink-0 min-h-10 px-4 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-xs font-medium hover:bg-light-surface-container/40">
          Yoga
        </button>
        <button type="button" data-cat="pilates" class="cs-cat-btn shrink-0 min-h-10 px-4 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-xs font-medium hover:bg-light-surface-container/40">
          Pilates
        </button>
        <button type="button" data-cat="dance" class="cs-cat-btn shrink-0 min-h-10 px-4 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-xs font-medium hover:bg-light-surface-container/40">
          Nhảy
        </button>
      </section>

      <!-- Class List -->
      <section aria-label="Danh sách lớp học" id="cs-class-list" class="flex flex-col gap-3">
        <!-- Yoga sáng -->
        <a href="../class-detail/ClassDetail.html" data-cat="yoga" class="cs-class-card rounded-lg border border-light-outline bg-light-surface p-4 flex items-center justify-between gap-3 hover:bg-light-surface-container/30">
          <div class="flex flex-col gap-1 min-w-0">
            <div class="flex items-center gap-2">
              <span class="text-xs font-semibold text-light-primary tabular-nums">07:00 – 08:00</span>
              <span class="px-2 py-0.5 rounded-full bg-sage-green/25 text-dark-olive text-[11px] font-semibold tabular-nums">Còn 5/12 chỗ</span>
            </div>
            <h2 class="font-section text-base text-light-on-surface">Yoga sáng</h2>
            <p class="text-xs text-light-on-surface-muted">HLV Minh Anh · Studio 1</p>
          </div>
          <span class="material-symbols-outlined text-[20px] text-light-on-surface-muted shrink-0" aria-hidden="true">chevron_right</span>
        </a>

        <!-- Pilates thảm (Full + Waitlist) -->
        <div data-cat="pilates" class="cs-class-card rounded-lg border border-light-outline bg-light-surface-container/25 p-4 flex flex-col gap-3">
          <div class="flex items-start justify-between gap-3">
            <div class="flex flex-col gap-1 min-w-0">
              <div class="flex items-center gap-2">
                <span class="text-xs font-semibold text-light-on-surface-muted tabular-nums">12:00 – 13:00</span>
                <span id="waitlist-badge" class="px-2 py-0.5 rounded-full bg-light-surface-container text-light-on-surface text-[11px] font-semibold">Đã đầy</span>
              </div>
              <h2 class="font-section text-base text-light-on-surface">Pilates thảm</h2>
              <p class="text-xs text-light-on-surface-muted">HLV Thảo Vy · Studio 2 · 12/12 chỗ</p>
            </div>
          </div>
          <button type="button" id="waitlist-btn" class="w-full min-h-10 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-xs font-semibold hover:bg-light-surface-container/50">
            Vào danh sách chờ
          </button>
        </div>

        <!-- Yoga phục hồi -->
        <a href="../class-detail/ClassDetail.html" data-cat="yoga" class="cs-class-card rounded-lg border border-light-outline bg-light-surface p-4 flex items-center justify-between gap-3 hover:bg-light-surface-container/30">
          <div class="flex flex-col gap-1 min-w-0">
            <div class="flex items-center gap-2">
              <span class="text-xs font-semibold text-light-primary tabular-nums">18:30 – 19:30</span>
              <span class="px-2 py-0.5 rounded-full bg-sage-green/25 text-dark-olive text-[11px] font-semibold tabular-nums">Còn 4/12 chỗ</span>
            </div>
            <h2 class="font-section text-base text-light-on-surface">Yoga phục hồi</h2>
            <p class="text-xs text-light-on-surface-muted">HLV Minh Anh · Studio 1</p>
          </div>
          <span class="material-symbols-outlined text-[20px] text-light-on-surface-muted shrink-0" aria-hidden="true">chevron_right</span>
        </a>

        <!-- Zumba -->
        <a href="../class-detail/ClassDetail.html" data-cat="dance" class="cs-class-card rounded-lg border border-light-outline bg-light-surface p-4 flex items-center justify-between gap-3 hover:bg-light-surface-container/30">
          <div class="flex flex-col gap-1 min-w-0">
            <div class="flex items-center gap-2">
              <span class="text-xs font-semibold text-light-primary tabular-nums">19:45 – 20:45</span>
              <span class="px-2 py-0.5 rounded-full bg-sage-green/25 text-dark-olive text-[11px] font-semibold tabular-nums">Còn 6/16 chỗ</span>
            </div>
            <h2 class="font-section text-base text-light-on-surface">Zumba</h2>
            <p class="text-xs text-light-on-surface-muted">HLV Bảo Ngọc · Studio 2</p>
          </div>
          <span class="material-symbols-outlined text-[20px] text-light-on-surface-muted shrink-0" aria-hidden="true">chevron_right</span>
        </a>
      </section>

    </main>



  </div>`,
    script: "document.querySelectorAll('.cs-day-btn').forEach(btn => {\n      btn.addEventListener('click', () => {\n        document.querySelectorAll('.cs-day-btn').forEach(b => {\n          const on = b === btn;\n          b.className = on\n            ? 'cs-day-btn min-h-14 rounded-lg bg-light-surface-dark text-light-on-surface-dark flex flex-col items-center justify-center gap-0.5'\n            : 'cs-day-btn min-h-14 rounded-lg border border-light-outline bg-light-surface flex flex-col items-center justify-center gap-0.5 text-light-on-surface hover:bg-light-surface-container/40';\n          const daySpan = b.querySelector('span:first-child');\n          if (daySpan) {\n            daySpan.className = on ? 'text-[11px] font-medium text-soft-sand' : 'text-[11px] font-medium text-light-on-surface-muted';\n          }\n        });\n      });\n    });\n\n    document.querySelectorAll('.cs-cat-btn').forEach(btn => {\n      btn.addEventListener('click', () => {\n        const cat = btn.dataset.cat;\n        document.querySelectorAll('.cs-cat-btn').forEach(b => {\n          const on = b === btn;\n          b.className = on\n            ? 'cs-cat-btn shrink-0 min-h-10 px-4 rounded-full bg-light-surface-dark text-light-on-surface-dark text-xs font-semibold'\n            : 'cs-cat-btn shrink-0 min-h-10 px-4 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-xs font-medium hover:bg-light-surface-container/40';\n        });\n        document.querySelectorAll('.cs-class-card').forEach(card => {\n          card.hidden = cat !== 'all' && card.dataset.cat !== cat;\n        });\n      });\n    });\n\n    const waitlistBtn = document.getElementById('waitlist-btn');\n    const waitlistBadge = document.getElementById('waitlist-badge');\n    let onWaitlist = false;\n    waitlistBtn.addEventListener('click', () => {\n      onWaitlist = !onWaitlist;\n      if (onWaitlist) {\n        waitlistBtn.textContent = 'Đã vào danh sách chờ';\n        waitlistBtn.className = 'w-full min-h-10 rounded-full bg-sage-green/25 text-dark-olive text-xs font-semibold';\n        waitlistBadge.textContent = 'Đang chờ · #4';\n        waitlistBadge.className = 'px-2 py-0.5 rounded-full bg-sage-green/25 text-dark-olive text-[11px] font-semibold';\n      } else {\n        waitlistBtn.textContent = 'Vào danh sách chờ';\n        waitlistBtn.className = 'w-full min-h-10 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-xs font-semibold hover:bg-light-surface-container/50';\n        waitlistBadge.textContent = 'Đã đầy';\n        waitlistBadge.className = 'px-2 py-0.5 rounded-full bg-light-surface-container text-light-on-surface text-[11px] font-semibold';\n      }\n    });"
  },
  "class-detail": {
    ...{"id":"class-detail","dir":"class-detail","file":"ClassDetail.html","label":"Chi tiết lớp","group":"Đặt lịch & Tập luyện","mode":"member","hasNav":true,"navTab":"workout-tab","url":"phusa.vn/chi-tiet-lop"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative">

    <!-- Contextual Header -->
    <header class="shrink-0 px-gutter-lg pt-gutter-xl pb-gutter-sm flex items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <a href="../class-schedule/ClassSchedule.html" aria-label="Quay lại lịch lớp" class="w-10 h-10 rounded-full border border-light-outline bg-light-surface inline-flex items-center justify-center hover:bg-light-surface-container/50">
          <span class="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_back</span>
        </a>
        <h1 class="font-section text-lg text-light-on-surface">Chi tiết lớp</h1>
      </div>
      <a href="../my-bookings/MyBookings.html" class="text-xs font-semibold text-light-primary hover:underline">Lịch của tôi</a>
    </header>

    <main class="app-main px-gutter-lg pb-28 flex flex-col gap-4">

      <!-- Class Hero Card -->
      <section class="rounded-lg bg-light-surface-dark text-light-on-surface-dark p-5 flex flex-col gap-3">
        <div class="flex items-center justify-between gap-2">
          <span class="px-2.5 py-1 rounded-full bg-light-surface-soil text-soft-sand text-xs font-semibold">Yoga</span>
          <span id="cd-spots-badge" class="px-2.5 py-1 rounded-full bg-sage-green/20 text-sage-green text-xs font-semibold tabular-nums">Còn 4/12 chỗ</span>
        </div>
        <div class="flex flex-col gap-1">
          <h2 class="font-display text-2xl text-light-on-surface-dark">Yoga phục hồi</h2>
          <p class="text-sm text-soft-sand tabular-nums">Thứ 5 · 18:30 – 19:30</p>
        </div>
      </section>

      <!-- Confirmed State Banner (Toggled on booking) -->
      <section id="cd-confirmed-banner" hidden class="rounded-lg border border-sage-green/60 bg-sage-green/20 p-4 flex items-center justify-between gap-3">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="material-symbols-outlined text-[20px] text-dark-olive shrink-0" aria-hidden="true">check_circle</span>
          <div class="flex flex-col">
            <span class="text-sm font-semibold text-dark-olive">Đã đặt chỗ</span>
            <span class="text-xs text-light-on-surface">Đã thêm vào Lịch của tôi · Hải</span>
          </div>
        </div>
        <button type="button" id="cd-cancel-btn" class="shrink-0 min-h-9 px-3 rounded-full border border-light-outline bg-light-surface text-xs font-semibold text-light-on-surface hover:bg-light-surface-container/50">
          Huỷ đặt
        </button>
      </section>

      <!-- Key Details -->
      <section class="rounded-lg border border-light-outline bg-light-surface divide-y divide-light-outline/70">
        <div class="px-4 py-3 flex items-center justify-between gap-3">
          <span class="text-xs text-light-on-surface-muted">Huấn luyện viên</span>
          <span class="text-sm font-semibold text-light-on-surface">HLV Minh Anh</span>
        </div>
        <div class="px-4 py-3 flex items-center justify-between gap-3">
          <span class="text-xs text-light-on-surface-muted">Phòng tập</span>
          <span class="text-sm font-semibold text-light-on-surface">Phòng Studio 1</span>
        </div>
        <div class="px-4 py-3 flex items-center justify-between gap-3">
          <span class="text-xs text-light-on-surface-muted">Trình độ</span>
          <span class="text-sm font-semibold text-light-on-surface">Mọi cấp độ</span>
        </div>
        <div class="px-4 py-3 flex items-center justify-between gap-3">
          <span class="text-xs text-light-on-surface-muted">Chỗ trống</span>
          <span id="cd-spots-text" class="text-sm font-semibold text-dark-olive tabular-nums">Còn 4/12 chỗ</span>
        </div>
      </section>

      <!-- What to Bring & Cancellation Rule -->
      <section class="rounded-lg border border-light-outline bg-light-surface-container/30 p-4 flex flex-col gap-3">
        <div class="flex flex-col gap-1">
          <span class="text-xs font-semibold text-light-surface-soil">Chuẩn bị khi đến lớp</span>
          <p class="text-xs leading-snug text-light-on-surface">Thảm tập cá nhân hoặc dùng thảm có sẵn tại phòng, khăn thấm mồ hôi và bình nước cá nhân.</p>
        </div>
        <div class="pt-2 border-t border-light-outline/70 flex items-center gap-2">
          <span class="material-symbols-outlined text-[18px] text-light-on-surface-muted" aria-hidden="true">info</span>
          <span class="text-xs font-medium text-light-on-surface">Huỷ miễn phí trước 2 giờ so với giờ bắt đầu.</span>
        </div>
      </section>

      <!-- Primary Action -->
      <div class="pt-1 flex flex-col gap-2">
        <button type="button" id="cd-book-btn" class="w-full min-h-12 rounded-full bg-light-surface-dark text-light-on-surface-dark font-label text-sm font-semibold hover:bg-light-surface-soil">
          Đặt chỗ
        </button>
        <a id="cd-my-bookings-link" hidden href="../my-bookings/MyBookings.html" class="w-full min-h-11 rounded-full border border-light-outline bg-light-surface text-light-on-surface font-label text-sm font-semibold inline-flex items-center justify-center hover:bg-light-surface-container/50">
          Xem trong Lịch của tôi
        </a>
      </div>

    </main>



  </div>`,
    script: "const bookBtn = document.getElementById('cd-book-btn');\n    const cancelBtn = document.getElementById('cd-cancel-btn');\n    const confirmedBanner = document.getElementById('cd-confirmed-banner');\n    const myBookingsLink = document.getElementById('cd-my-bookings-link');\n    const spotsBadge = document.getElementById('cd-spots-badge');\n    const spotsText = document.getElementById('cd-spots-text');\n\n    function setBooked(isBooked) {\n      confirmedBanner.hidden = !isBooked;\n      myBookingsLink.hidden = !isBooked;\n      bookBtn.hidden = isBooked;\n      spotsBadge.textContent = isBooked ? 'Đã đặt · Còn 3/12 chỗ' : 'Còn 4/12 chỗ';\n      spotsText.textContent = isBooked ? 'Còn 3/12 chỗ' : 'Còn 4/12 chỗ';\n    }\n\n    bookBtn.addEventListener('click', () => setBooked(true));\n    cancelBtn.addEventListener('click', () => setBooked(false));"
  },
  "pt-booking": {
    ...{"id":"pt-booking","dir":"pt-booking","file":"PTBooking.html","label":"PT 1:1","group":"Đặt lịch & Tập luyện","mode":"member","hasNav":true,"navTab":"workout-tab","url":"phusa.vn/pt"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative">

    <!-- Header -->
    <header class="shrink-0 px-gutter-lg pt-gutter-xl pb-gutter-sm flex flex-col gap-3">
      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <a href="../home-d5/HomeVariationD5.html" aria-label="Quay lại" class="w-10 h-10 rounded-full border border-light-outline bg-light-surface inline-flex items-center justify-center hover:bg-light-surface-container/50">
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_back</span>
          </a>
          <h1 class="font-display text-2xl text-light-on-surface">Đặt lịch</h1>
        </div>
        <a href="../my-bookings/MyBookings.html" class="min-h-10 px-3.5 rounded-full border border-light-outline bg-light-surface text-xs font-semibold text-light-on-surface inline-flex items-center gap-1.5 hover:bg-light-surface-container/50">
          <span class="material-symbols-outlined text-[16px]" aria-hidden="true">event_note</span>
          <span>Lịch của tôi</span>
        </a>
      </div>

      <!-- Booking Type Switch: Lịch lớp / PT 1:1 -->
      <div class="p-1 rounded-full bg-light-surface-container/70 grid grid-cols-2 gap-1">
        <a href="../class-schedule/ClassSchedule.html" class="min-h-10 rounded-full text-light-on-surface text-xs font-medium inline-flex items-center justify-center hover:bg-light-surface/60">
          Lịch lớp
        </a>
        <a href="#pt" aria-current="page" class="min-h-10 rounded-full bg-light-surface-dark text-light-on-surface-dark text-xs font-semibold inline-flex items-center justify-center">
          PT 1:1
        </a>
      </div>
    </header>

    <main class="app-main px-gutter-lg pb-28 flex flex-col gap-4">

      <!-- Remaining PT Package Card -->
      <section class="rounded-lg bg-light-surface-dark text-light-on-surface-dark px-4 py-3 flex items-center justify-between gap-3">
        <div class="flex flex-col gap-0.5 min-w-0">
          <span class="text-xs font-medium text-soft-sand">Gói tập cá nhân · Hải</span>
          <span id="pt-package-count" class="font-section text-base text-light-on-surface-dark tabular-nums">Còn 6/10 buổi PT</span>
          <span class="text-[11px] font-medium text-soft-sand/85 tabular-nums">Hết hạn 19/01/2027</span>
        </div>
        <a href="../pt-packages/PTPackages.html" class="shrink-0 min-h-[38px] px-3.5 rounded-full bg-natural-clay text-deep-earth text-xs font-bold inline-flex items-center hover:bg-soft-sand">
          Mua thêm
        </a>
      </section>

      <!-- PT List -->
      <section aria-label="Danh sách huấn luyện viên" class="flex flex-col gap-2.5">
        <h2 class="font-section text-sm text-light-on-surface">Huấn luyện viên cá nhân</h2>

        <!-- PT 1 (Selected for detail view) -->
        <button type="button" data-pt="Trần Quốc Anh" class="pt-card w-full text-left rounded-lg border-2 border-light-primary bg-light-surface-container/30 p-3.5 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <span class="w-11 h-11 rounded-full bg-light-surface-dark text-light-on-surface-dark font-section text-sm inline-flex items-center justify-center shrink-0">QA</span>
            <div class="flex flex-col gap-0.5 min-w-0">
              <div class="flex items-center gap-2">
                <span class="font-section text-sm text-light-on-surface">Trần Quốc Anh</span>
                <span class="text-xs font-semibold text-light-surface-soil tabular-nums">4.9 ★</span>
              </div>
              <span class="text-xs text-light-on-surface-muted">Sức mạnh &amp; kỹ thuật Squat</span>
              <span class="text-xs font-medium text-dark-olive tabular-nums">650.000đ/buổi · Trống T7 09:00</span>
            </div>
          </div>
          <span class="material-symbols-outlined text-[20px] text-light-primary shrink-0" aria-hidden="true">expand_more</span>
        </button>

        <!-- PT 2 -->
        <button type="button" data-pt="Nguyễn Mai Linh" class="pt-card w-full text-left rounded-lg border border-light-outline bg-light-surface p-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container/30">
          <div class="flex items-center gap-3 min-w-0">
            <span class="w-11 h-11 rounded-full bg-light-surface-container text-light-on-surface font-section text-sm inline-flex items-center justify-center shrink-0">ML</span>
            <div class="flex flex-col gap-0.5 min-w-0">
              <div class="flex items-center gap-2">
                <span class="font-section text-sm text-light-on-surface">Nguyễn Mai Linh</span>
                <span class="text-xs font-semibold text-light-surface-soil tabular-nums">4.8 ★</span>
              </div>
              <span class="text-xs text-light-on-surface-muted">Cơ lõi &amp; phục hồi tư thế</span>
              <span class="text-xs font-medium text-light-on-surface-muted tabular-nums">600.000đ/buổi · Trống T6 17:00</span>
            </div>
          </div>
          <span class="material-symbols-outlined text-[20px] text-light-on-surface-muted shrink-0" aria-hidden="true">chevron_right</span>
        </button>

        <!-- PT 3 -->
        <button type="button" data-pt="Lê Đức Thắng" class="pt-card w-full text-left rounded-lg border border-light-outline bg-light-surface p-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container/30">
          <div class="flex items-center gap-3 min-w-0">
            <span class="w-11 h-11 rounded-full bg-light-surface-container text-light-on-surface font-section text-sm inline-flex items-center justify-center shrink-0">ĐT</span>
            <div class="flex flex-col gap-0.5 min-w-0">
              <div class="flex items-center gap-2">
                <span class="font-section text-sm text-light-on-surface">Lê Đức Thắng</span>
                <span class="text-xs font-semibold text-light-surface-soil tabular-nums">4.9 ★</span>
              </div>
              <span class="text-xs text-light-on-surface-muted">Tăng cơ &amp; sức bền</span>
              <span class="text-xs font-medium text-light-on-surface-muted tabular-nums">650.000đ/buổi · Trống CN 10:00</span>
            </div>
          </div>
          <span class="material-symbols-outlined text-[20px] text-light-on-surface-muted shrink-0" aria-hidden="true">chevron_right</span>
        </button>
      </section>

      <!-- Selected PT Detail & Time Slots -->
      <section aria-label="Chọn khung giờ PT" class="rounded-lg border border-light-outline bg-light-surface p-4 flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <h3 id="pt-detail-name" class="font-section text-sm text-light-on-surface">Lịch trống · Trần Quốc Anh</h3>
          <span class="text-xs text-light-on-surface-muted">60 phút / buổi</span>
        </div>

        <!-- Day Selector -->
        <div class="grid grid-cols-4 gap-2">
          <button type="button" class="pt-day-btn min-h-10 rounded-full border border-light-outline bg-light-surface text-xs font-medium text-light-on-surface">T5 · 31/12</button>
          <button type="button" class="pt-day-btn min-h-10 rounded-full border border-light-outline bg-light-surface text-xs font-medium text-light-on-surface">T6 · 01/01</button>
          <button type="button" class="pt-day-btn min-h-10 rounded-full bg-light-surface-dark text-xs font-semibold text-light-on-surface-dark">T7 · 02/01</button>
          <button type="button" class="pt-day-btn min-h-10 rounded-full border border-light-outline bg-light-surface text-xs font-medium text-light-on-surface">CN · 03/01</button>
        </div>

        <!-- Time Slots: Available (sage) & Booked (muted) -->
        <div class="grid grid-cols-3 gap-2">
          <button type="button" disabled class="min-h-10 rounded-lg bg-light-surface-container/50 text-xs font-medium text-light-on-surface-muted line-through tabular-nums cursor-not-allowed">07:30</button>
          <button type="button" data-slot="09:00" class="pt-slot-btn min-h-10 rounded-lg border-2 border-dark-olive bg-sage-green/25 text-xs font-semibold text-dark-olive tabular-nums">09:00</button>
          <button type="button" data-slot="10:30" class="pt-slot-btn min-h-10 rounded-lg border border-sage-green bg-sage-green/15 text-xs font-semibold text-dark-olive tabular-nums">10:30</button>
          <button type="button" disabled class="min-h-10 rounded-lg bg-light-surface-container/50 text-xs font-medium text-light-on-surface-muted line-through tabular-nums cursor-not-allowed">15:00</button>
          <button type="button" data-slot="17:00" class="pt-slot-btn min-h-10 rounded-lg border border-sage-green bg-sage-green/15 text-xs font-semibold text-dark-olive tabular-nums">17:00</button>
          <button type="button" data-slot="18:30" class="pt-slot-btn min-h-10 rounded-lg border border-sage-green bg-sage-green/15 text-xs font-semibold text-dark-olive tabular-nums">18:30</button>
        </div>

        <div id="pt-booked-note" hidden class="rounded-lg bg-sage-green/20 px-3 py-2 text-xs font-semibold text-dark-olive">
          Đã đặt buổi PT lúc 09:00 Thứ 7 với Trần Quốc Anh.
        </div>

        <button type="button" id="pt-book-btn" class="w-full min-h-12 rounded-full bg-light-surface-dark text-light-on-surface-dark font-label text-sm font-semibold hover:bg-light-surface-soil">
          Đặt buổi PT
        </button>
      </section>

    </main>



  </div>`,
    script: "let selectedPt = 'Trần Quốc Anh';\n    let selectedSlot = '09:00';\n\n    document.querySelectorAll('.pt-card').forEach(card => {\n      card.addEventListener('click', () => {\n        selectedPt = card.dataset.pt;\n        document.getElementById('pt-detail-name').textContent = `Lịch trống · ${selectedPt}`;\n        document.querySelectorAll('.pt-card').forEach(c => {\n          const on = c === card;\n          c.className = on\n            ? 'pt-card w-full text-left rounded-lg border-2 border-light-primary bg-light-surface-container/30 p-3.5 flex items-center justify-between gap-3'\n            : 'pt-card w-full text-left rounded-lg border border-light-outline bg-light-surface p-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container/30';\n        });\n      });\n    });\n\n    document.querySelectorAll('.pt-day-btn').forEach(btn => {\n      btn.addEventListener('click', () => {\n        document.querySelectorAll('.pt-day-btn').forEach(b => {\n          const on = b === btn;\n          b.className = on\n            ? 'pt-day-btn min-h-10 rounded-full bg-light-surface-dark text-xs font-semibold text-light-on-surface-dark'\n            : 'pt-day-btn min-h-10 rounded-full border border-light-outline bg-light-surface text-xs font-medium text-light-on-surface';\n        });\n      });\n    });\n\n    document.querySelectorAll('.pt-slot-btn').forEach(btn => {\n      btn.addEventListener('click', () => {\n        selectedSlot = btn.dataset.slot;\n        document.querySelectorAll('.pt-slot-btn').forEach(b => {\n          const on = b === btn;\n          b.className = on\n            ? 'pt-slot-btn min-h-10 rounded-lg border-2 border-dark-olive bg-sage-green/25 text-xs font-semibold text-dark-olive tabular-nums'\n            : 'pt-slot-btn min-h-10 rounded-lg border border-sage-green bg-sage-green/15 text-xs font-semibold text-dark-olive tabular-nums';\n        });\n      });\n    });\n\n    document.getElementById('pt-book-btn').addEventListener('click', () => {\n      const note = document.getElementById('pt-booked-note');\n      note.textContent = `Đã đặt buổi PT lúc ${selectedSlot} với ${selectedPt}.`;\n      note.hidden = false;\n      document.getElementById('pt-package-count').textContent = 'Còn 5/10 buổi PT';\n      document.getElementById('pt-book-btn').textContent = 'Đã đặt buổi PT';\n    });"
  },
  "my-bookings": {
    ...{"id":"my-bookings","dir":"my-bookings","file":"MyBookings.html","label":"Lịch của tôi","group":"Đặt lịch & Tập luyện","mode":"member","hasNav":true,"navTab":"workout-tab","url":"phusa.vn/lich-cua-toi"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative">

    <!-- Contextual Header -->
    <header class="shrink-0 px-gutter-lg pt-gutter-xl pb-gutter-sm flex items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <a href="../class-schedule/ClassSchedule.html" aria-label="Quay lại đặt lịch" class="w-10 h-10 rounded-full border border-light-outline bg-light-surface inline-flex items-center justify-center hover:bg-light-surface-container/50">
          <span class="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_back</span>
        </a>
        <h1 class="font-display text-2xl text-light-on-surface">Lịch của tôi</h1>
      </div>
      <a href="../class-schedule/ClassSchedule.html" class="min-h-10 px-3.5 rounded-full bg-light-surface-dark text-light-on-surface-dark text-xs font-semibold inline-flex items-center gap-1 hover:bg-light-surface-soil">
        <span class="material-symbols-outlined text-[16px]" aria-hidden="true">add</span>
        <span>Đặt thêm</span>
      </a>
    </header>

    <main class="app-main px-gutter-lg pb-28 flex flex-col gap-5">

      <!-- Upcoming Bookings -->
      <section aria-label="Lịch sắp tới" class="flex flex-col gap-3">
        <h2 class="font-section text-base text-light-on-surface">Sắp tới</h2>

        <!-- Booking 1: Yoga phục hồi -->
        <article class="mb-booking-card rounded-lg border border-light-outline bg-light-surface p-4 flex flex-col gap-3">
          <div class="flex items-start justify-between gap-3">
            <div class="flex flex-col gap-1 min-w-0">
              <span class="text-xs font-semibold text-light-primary tabular-nums">Thứ 5 · 18:30 – 19:30</span>
              <h3 class="font-section text-base text-light-on-surface">Yoga phục hồi</h3>
              <p class="text-xs text-light-on-surface-muted">Phòng Studio 1 · HLV Minh Anh</p>
            </div>
            <span class="mb-status px-2.5 py-1 rounded-full bg-sage-green/25 text-dark-olive text-[11px] font-semibold shrink-0">Đã đặt chỗ</span>
          </div>
          <div class="pt-2 border-t border-light-outline/70 flex items-center justify-between gap-2">
            <span class="text-xs text-light-on-surface-muted">Huỷ miễn phí trước 2 giờ</span>
            <button type="button" class="mb-cancel-btn min-h-9 px-3.5 rounded-full border border-light-outline bg-light-surface text-xs font-semibold text-light-on-surface hover:bg-light-surface-container/50">
              Huỷ đặt
            </button>
          </div>
        </article>

        <!-- Booking 2: PT -->
        <article class="mb-booking-card rounded-lg border border-light-outline bg-light-surface p-4 flex flex-col gap-3">
          <div class="flex items-start justify-between gap-3">
            <div class="flex flex-col gap-1 min-w-0">
              <span class="text-xs font-semibold text-light-primary tabular-nums">Thứ 7 · 09:00 – 10:00</span>
              <h3 class="font-section text-base text-light-on-surface">PT 1:1 · Trần Quốc Anh</h3>
              <p class="text-xs text-light-on-surface-muted">Khu tạ tự do · Còn 6/10 buổi PT</p>
            </div>
            <span class="mb-status px-2.5 py-1 rounded-full bg-sage-green/25 text-dark-olive text-[11px] font-semibold shrink-0">Đã xác nhận</span>
          </div>
          <div class="pt-2 border-t border-light-outline/70 flex items-center justify-between gap-2">
            <span class="text-xs text-light-on-surface-muted">Huỷ miễn phí trước 2 giờ</span>
            <button type="button" class="mb-cancel-btn min-h-9 px-3.5 rounded-full border border-light-outline bg-light-surface text-xs font-semibold text-light-on-surface hover:bg-light-surface-container/50">
              Huỷ đặt
            </button>
          </div>
        </article>
      </section>

      <!-- Past Bookings -->
      <section aria-label="Lịch đã qua" class="flex flex-col gap-2.5">
        <h2 class="font-section text-base text-light-on-surface">Đã qua</h2>

        <div class="rounded-lg border border-light-outline bg-light-surface divide-y divide-light-outline/70">
          <div class="px-4 py-3 flex items-center justify-between gap-3">
            <div class="flex flex-col gap-0.5 min-w-0">
              <span class="font-section text-sm text-light-on-surface">Yoga sáng</span>
              <span class="text-xs text-light-on-surface-muted tabular-nums">Thứ 3, 22/12 · 07:00</span>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-sage-green/25 text-dark-olive text-[11px] font-semibold shrink-0">Đã tham gia</span>
          </div>

          <div class="px-4 py-3 flex items-center justify-between gap-3">
            <div class="flex flex-col gap-0.5 min-w-0">
              <span class="font-section text-sm text-light-on-surface">Pilates thảm</span>
              <span class="text-xs text-light-on-surface-muted tabular-nums">Chủ nhật, 20/12 · 09:30</span>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-light-surface-container text-light-on-surface text-[11px] font-semibold shrink-0">Vắng mặt</span>
          </div>
        </div>
      </section>

    </main>



  </div>`,
    script: "document.querySelectorAll('.mb-cancel-btn').forEach(btn => {\n      btn.addEventListener('click', () => {\n        const card = btn.closest('.mb-booking-card');\n        const status = card.querySelector('.mb-status');\n        status.textContent = 'Đã huỷ';\n        status.className = 'mb-status px-2.5 py-1 rounded-full bg-light-surface-container text-light-on-surface text-[11px] font-semibold shrink-0';\n        btn.disabled = true;\n        btn.textContent = 'Đã huỷ đặt';\n        btn.className = 'mb-cancel-btn min-h-9 px-3.5 rounded-full bg-light-surface-container/60 text-xs font-medium text-light-on-surface-muted cursor-not-allowed';\n      });\n    });"
  },
  "workout-tab": {
    ...{"id":"workout-tab","dir":"workout-tab","file":"WorkoutTab.html","label":"Tập luyện","group":"Đặt lịch & Tập luyện","mode":"member","hasNav":true,"navTab":"workout-tab","url":"phusa.vn/tap-luyen"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative">

    <!-- Header -->
    <header class="shrink-0 px-gutter-lg pt-gutter-xl pb-gutter-md flex items-center justify-between gap-gutter-md">
      <h1 class="font-display text-d5-greeting text-light-on-surface">Tập luyện</h1>
      <div class="flex items-center gap-2">
        <a href="../workout-plan/WorkoutPlan.html" class="min-h-[44px] px-3.5 rounded-full border border-light-outline bg-light-surface text-d5-support font-semibold text-light-on-surface inline-flex items-center gap-1.5 hover:bg-light-surface-container">
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">edit_note</span>
          <span>Giáo án</span>
        </a>
        <button type="button" id="open-schedule-btn" aria-label="Lịch tập tuần" class="w-11 h-11 rounded-full border border-light-outline bg-light-surface text-light-on-surface inline-flex items-center justify-center hover:bg-light-surface-container">
          <span class="material-symbols-outlined text-[20px]" aria-hidden="true">calendar_today</span>
        </button>
      </div>
    </header>

    <main class="app-main px-gutter-lg pb-nav-clearance flex flex-col gap-gutter-xl">

      <!-- Today's Workout Card -->
      <section class="shrink-0 relative overflow-hidden bg-light-surface-dark text-light-on-surface-dark rounded-lg p-gutter-lg flex flex-col gap-gutter-md shadow-md">
        <svg aria-hidden="true" viewBox="0 0 330 180" fill="none" class="absolute inset-0 w-full h-full pointer-events-none opacity-60">
          <path d="M-16 36C68 12 142 70 228 34C282 12 316 24 350 16" stroke="#503626" stroke-width="1.5"></path>
          <path d="M-16 124C80 96 164 158 254 120C302 98 330 110 350 102" stroke="#D49A73" stroke-width="1"></path>
        </svg>
        <div class="relative flex items-center justify-between">
          <span class="text-[13px] font-semibold text-natural-clay">Hôm nay · Thứ 7</span>
          <span id="wt-summary-meta" class="text-[13px] font-medium text-soft-sand tabular-nums">6 bài · 18 hiệp · 45 phút</span>
        </div>
        <h2 id="wt-plan-title" class="relative font-display text-[26px] leading-tight font-bold text-light-on-surface-dark">Ngực &amp; tay sau</h2>
        <div class="relative pt-1">
          <a id="wt-start-btn" href="../active-workout/ActiveWorkout.html?fresh=1" class="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-light-surface text-light-surface-dark rounded-full px-gutter-lg py-3 font-label text-d5-button hover:bg-light-surface-container">
            <span>Bắt đầu</span>
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_forward</span>
          </a>
        </div>
      </section>

      <!-- Class & PT Booking Entry Point -->
      <section aria-label="Đặt lịch lớp và PT" class="shrink-0">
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

      <!-- Exercises List -->
      <section class="shrink-0 flex flex-col gap-gutter-sm">
        <div class="flex items-center justify-between">
          <h3 class="font-section text-d5-section text-light-on-surface">Danh sách bài tập</h3>
          <a href="../workout-plan/WorkoutPlan.html" class="text-d5-support font-semibold text-light-primary hover:underline">Chỉnh giáo án</a>
        </div>

        <div id="wt-exercise-list" class="flex flex-col divide-y divide-light-outline/70"><button type="button" class="w-full py-3.5 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container/30 transition-colors">
          <div class="flex items-baseline gap-3 min-w-0">
            <span class="text-[13px] font-bold text-light-primary tabular-nums w-5 shrink-0">01</span>
            <div class="flex flex-col gap-0.5 min-w-0">
              <span class="font-section text-[15px] font-bold text-light-on-surface leading-snug">Đẩy tạ đòn ghế phẳng</span>
              <span class="text-[13px] font-medium text-light-on-surface-muted tabular-nums">4 hiệp × 8–10 lần</span>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <span class="font-semibold text-[15px] text-light-on-surface tabular-nums whitespace-nowrap">60 kg</span>
            <span class="material-symbols-outlined text-light-on-surface-muted text-[20px]" aria-hidden="true">chevron_right</span>
          </div>
        </button><button type="button" class="w-full py-3.5 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container/30 transition-colors">
          <div class="flex items-baseline gap-3 min-w-0">
            <span class="text-[13px] font-bold text-light-primary tabular-nums w-5 shrink-0">02</span>
            <div class="flex flex-col gap-0.5 min-w-0">
              <span class="font-section text-[15px] font-bold text-light-on-surface leading-snug">Đẩy tạ đơn ghế dốc trên</span>
              <span class="text-[13px] font-medium text-light-on-surface-muted tabular-nums">3 hiệp × 10–12 lần</span>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <span class="font-semibold text-[15px] text-light-on-surface tabular-nums whitespace-nowrap">22 kg</span>
            <span class="material-symbols-outlined text-light-on-surface-muted text-[20px]" aria-hidden="true">chevron_right</span>
          </div>
        </button><button type="button" class="w-full py-3.5 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container/30 transition-colors">
          <div class="flex items-baseline gap-3 min-w-0">
            <span class="text-[13px] font-bold text-light-primary tabular-nums w-5 shrink-0">03</span>
            <div class="flex flex-col gap-0.5 min-w-0">
              <span class="font-section text-[15px] font-bold text-light-on-surface leading-snug">Ép ngực với máy cáp</span>
              <span class="text-[13px] font-medium text-light-on-surface-muted tabular-nums">3 hiệp × 12–15 lần</span>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <span class="font-semibold text-[15px] text-light-on-surface tabular-nums whitespace-nowrap">15 kg</span>
            <span class="material-symbols-outlined text-light-on-surface-muted text-[20px]" aria-hidden="true">chevron_right</span>
          </div>
        </button><button type="button" class="w-full py-3.5 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container/30 transition-colors">
          <div class="flex items-baseline gap-3 min-w-0">
            <span class="text-[13px] font-bold text-light-primary tabular-nums w-5 shrink-0">04</span>
            <div class="flex flex-col gap-0.5 min-w-0">
              <span class="font-section text-[15px] font-bold text-light-on-surface leading-snug">Xà kép tập ngực &amp; tay sau</span>
              <span class="text-[13px] font-medium text-light-on-surface-muted tabular-nums">3 hiệp × 10 lần</span>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <span class="font-semibold text-[15px] text-light-on-surface tabular-nums whitespace-nowrap">Không tạ</span>
            <span class="material-symbols-outlined text-light-on-surface-muted text-[20px]" aria-hidden="true">chevron_right</span>
          </div>
        </button><button type="button" class="w-full py-3.5 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container/30 transition-colors">
          <div class="flex items-baseline gap-3 min-w-0">
            <span class="text-[13px] font-bold text-light-primary tabular-nums w-5 shrink-0">05</span>
            <div class="flex flex-col gap-0.5 min-w-0">
              <span class="font-section text-[15px] font-bold text-light-on-surface leading-snug">Kéo cáp dây thừng tay sau</span>
              <span class="text-[13px] font-medium text-light-on-surface-muted tabular-nums">3 hiệp × 12 lần</span>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <span class="font-semibold text-[15px] text-light-on-surface tabular-nums whitespace-nowrap">20 kg</span>
            <span class="material-symbols-outlined text-light-on-surface-muted text-[20px]" aria-hidden="true">chevron_right</span>
          </div>
        </button><button type="button" class="w-full py-3.5 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container/30 transition-colors">
          <div class="flex items-baseline gap-3 min-w-0">
            <span class="text-[13px] font-bold text-light-primary tabular-nums w-5 shrink-0">06</span>
            <div class="flex flex-col gap-0.5 min-w-0">
              <span class="font-section text-[15px] font-bold text-light-on-surface leading-snug">Duỗi tay sau qua đầu</span>
              <span class="text-[13px] font-medium text-light-on-surface-muted tabular-nums">2 hiệp × 12–15 lần</span>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <span class="font-semibold text-[15px] text-light-on-surface tabular-nums whitespace-nowrap">14 kg</span>
            <span class="material-symbols-outlined text-light-on-surface-muted text-[20px]" aria-hidden="true">chevron_right</span>
          </div>
        </button></div>
      </section>

    </main>

    <!-- Weekly Schedule Sheet -->
    <div id="schedule-sheet" hidden class="sheet-scrim absolute inset-0 z-50 flex items-end justify-center bg-charcoal/45">
      <div class="sheet-panel w-full max-w-md max-h-[82vh] overflow-y-auto bg-light-surface rounded-t-[28px] p-gutter-lg pb-6 flex flex-col gap-3 shadow-xl">
        <div class="flex items-center justify-between">
          <h2 class="font-section text-d5-section text-light-on-surface">Lịch tập tuần</h2>
          <button type="button" id="close-schedule-btn" aria-label="Đóng" class="w-10 h-10 rounded-full hover:bg-light-surface-container flex items-center justify-center">
            <span class="material-symbols-outlined text-[22px]" aria-hidden="true">close</span>
          </button>
        </div>
        <div class="flex flex-col divide-y divide-light-outline/70 text-[13px]">
          <div class="py-1.5 flex items-center justify-between"><span class="font-medium">Thứ 2</span><span class="text-dark-olive font-semibold">Ngực &amp; tay sau · Đã tập</span></div>
          <div class="py-1.5 flex items-center justify-between"><span class="font-medium">Thứ 3</span><span class="text-light-on-surface-muted font-medium">Ngày nghỉ</span></div>
          <div class="py-1.5 flex items-center justify-between"><span class="font-medium">Thứ 4</span><span class="text-dark-olive font-semibold">Chân &amp; vai · Đã tập</span></div>
          <div class="py-1.5 flex items-center justify-between"><span class="font-medium">Thứ 5</span><span class="text-light-on-surface-muted font-medium">Ngày nghỉ</span></div>
          <div class="py-1.5 flex items-center justify-between"><span class="font-medium">Thứ 6</span><span class="text-dark-olive font-semibold">Lưng &amp; tay trước · Đã tập</span></div>
          <div class="py-1.5 flex items-center justify-between"><span class="font-semibold text-light-primary">Thứ 7 · Hôm nay</span><span class="font-semibold text-light-primary">Ngực &amp; tay sau</span></div>
          <div class="py-1.5 flex items-center justify-between"><span class="font-medium">Chủ nhật</span><span class="text-light-on-surface-muted font-medium">Ngày nghỉ</span></div>
        </div>

        <div class="pt-2.5 border-t border-light-outline/70 flex flex-col gap-2">
          <div class="flex items-center justify-between">
            <h3 class="text-[14px] font-semibold text-light-on-surface">Lượt vào theo giờ</h3>
            <span class="text-[12px] font-medium text-light-on-surface-muted">Dữ liệu mẫu</span>
          </div>
          <div id="wt-hourly-bars" class="grid grid-cols-5 gap-2 items-end"></div>
          <div class="flex items-center justify-between gap-2 text-[12px] tabular-nums">
            <span id="wt-hourly-detail" class="font-semibold text-light-on-surface">20:30 · 15 lượt</span>
            <span class="px-2.5 py-0.5 rounded-full bg-sage-green/25 text-dark-olive font-semibold">Ít lượt vào hơn lúc 20:30</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Exercise Detail / Edit Sheet -->
    <div id="ex-sheet" class="sheet-scrim absolute inset-0 z-50 flex items-end justify-center bg-charcoal/45" hidden>
      <div class="sheet-panel w-full max-w-md bg-light-surface rounded-t-[28px] p-gutter-xl flex flex-col gap-gutter-md shadow-xl">
        <div class="flex items-center justify-between">
          <h2 id="ex-sheet-title" class="font-section text-d5-section text-light-on-surface">Xà kép tập ngực &amp; tay sau</h2>
          <button type="button" id="close-ex-btn" aria-label="Đóng" class="w-10 h-10 rounded-full hover:bg-light-surface-container flex items-center justify-center">
            <span class="material-symbols-outlined text-[22px]" aria-hidden="true">close</span>
          </button>
        </div>
        <div class="grid grid-cols-3 gap-2.5">
          <label class="flex flex-col gap-1">
            <span class="text-[13px] font-medium text-light-on-surface-muted">Số hiệp</span>
            <input id="ex-edit-sets" type="number" min="1" max="10" class="w-full min-h-[44px] px-3 rounded-sm border border-light-outline bg-light-surface font-semibold tabular-nums">
          </label>
          <label class="flex flex-col gap-1">
            <span class="text-[13px] font-medium text-light-on-surface-muted">Số lần</span>
            <input id="ex-edit-reps" type="text" class="w-full min-h-[44px] px-3 rounded-sm border border-light-outline bg-light-surface font-semibold tabular-nums">
          </label>
          <label class="flex flex-col gap-1">
            <span class="text-[13px] font-medium text-light-on-surface-muted">Mức tạ (kg)</span>
            <input id="ex-edit-weight" type="number" step="2.5" min="0" class="w-full min-h-[44px] px-3 rounded-sm border border-light-outline bg-light-surface font-semibold tabular-nums">
          </label>
        </div>
        <button type="button" id="save-ex-btn" class="w-full min-h-[48px] rounded-full bg-light-primary text-light-on-primary font-label text-d5-button hover:bg-light-surface-dark">
          Lưu thay đổi
        </button>
      </div>
    </div>



  </div>




<iframe data-snapdom-internal aria-hidden="true" style="position: absolute; left: -9999px; top: 0px; width: 0px; height: 0px; border: 0px; visibility: hidden; pointer-events: none;"></iframe>`,
    script: "const defaultPlan = {\n      title: 'Ngực & tay sau',\n      exercises: [\n        { name: 'Đẩy tạ đòn ghế phẳng', muscle: 'Ngực', sets: 4, reps: '8–10', weight: 60 },\n        { name: 'Đẩy tạ đơn ghế dốc trên', muscle: 'Ngực', sets: 3, reps: '10–12', weight: 22 },\n        { name: 'Ép ngực với máy cáp', muscle: 'Ngực', sets: 3, reps: '12–15', weight: 15 },\n        { name: 'Xà kép tập ngực & tay sau', muscle: 'Ngực · Tay sau', sets: 3, reps: '10', weight: 0 },\n        { name: 'Kéo cáp dây thừng tay sau', muscle: 'Tay sau', sets: 3, reps: '12', weight: 20 },\n        { name: 'Duỗi tay sau qua đầu', muscle: 'Tay sau', sets: 2, reps: '12–15', weight: 14 },\n      ],\n    };\n\n    let plan = defaultPlan;\n    try {\n      const saved = localStorage.getItem('phusa_demo_plan');\n      if (saved) plan = JSON.parse(saved);\n    } catch (_) {}\n\n    const listEl = document.getElementById('wt-exercise-list');\n    const titleEl = document.getElementById('wt-plan-title');\n    const metaEl = document.getElementById('wt-summary-meta');\n    let editingIndex = 0;\n\n    function renderList() {\n      titleEl.textContent = plan.title;\n      const totalSets = plan.exercises.reduce((s, e) => s + Number(e.sets || 0), 0);\n      const estMins = Math.max(20, plan.exercises.length * 7 + 3);\n      metaEl.textContent = `${plan.exercises.length} bài · ${totalSets} hiệp · ${estMins} phút`;\n\n      listEl.innerHTML = '';\n\n      plan.exercises.forEach((ex, i) => {\n        const btn = document.createElement('button');\n        btn.type = 'button';\n        btn.className = 'w-full py-3.5 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container/30 transition-colors';\n        const numLabel = String(i + 1).padStart(2, '0');\n        const weightLabel = ex.weight > 0 ? `${ex.weight} kg` : 'Tự trọng';\n        btn.innerHTML = `\n          <div class=\"flex items-baseline gap-3 min-w-0\">\n            <span class=\"text-[13px] font-bold text-light-primary tabular-nums w-5 shrink-0\">${numLabel}</span>\n            <div class=\"flex flex-col gap-0.5 min-w-0\">\n              <span class=\"font-section text-[15px] font-bold text-light-on-surface leading-snug\">${ex.name}</span>\n              <span class=\"text-[13px] font-medium text-light-on-surface-muted tabular-nums\">${ex.sets} hiệp × ${ex.reps} lần</span>\n            </div>\n          </div>\n          <div class=\"flex items-center gap-1.5 shrink-0\">\n            <span class=\"font-semibold text-[15px] text-light-on-surface tabular-nums whitespace-nowrap\">${weightLabel}</span>\n            <span class=\"material-symbols-outlined text-light-on-surface-muted text-[20px]\" aria-hidden=\"true\">chevron_right</span>\n          </div>\n        `;\n        btn.addEventListener('click', () => openExSheet(i));\n        listEl.appendChild(btn);\n      });\n    }\n\n    const HOURLY_CHECKINS = [\n      { hour: '06', full: '06:00', count: 18 },\n      { hour: '12', full: '12:00', count: 16 },\n      { hour: '16', full: '16:00', count: 24 },\n      { hour: '18', full: '18:00', count: 42 },\n      { hour: '20:30', full: '20:30', count: 15 },\n    ];\n    let selectedHour = '20:30';\n\n    function renderHourlyBars() {\n      const wrap = document.getElementById('wt-hourly-bars');\n      const detail = document.getElementById('wt-hourly-detail');\n      if (!wrap) return;\n      const maxCount = Math.max(...HOURLY_CHECKINS.map(h => h.count));\n      wrap.innerHTML = '';\n      HOURLY_CHECKINS.forEach(item => {\n        const isSel = item.hour === selectedHour;\n        const barPx = Math.max(10, Math.round((item.count / maxCount) * 52));\n        const btn = document.createElement('button');\n        btn.type = 'button';\n        btn.className = 'flex flex-col items-center gap-1 min-h-[44px] justify-end group';\n        btn.innerHTML = `\n          <div class=\"w-full flex items-end justify-center px-1.5 border-b border-light-outline/80\" style=\"height: 56px;\">\n            <div class=\"w-full rounded-t-sm transition-colors ${isSel ? 'bg-dark-olive' : 'bg-light-surface-container group-hover:bg-light-primary/60'}\" style=\"height: ${barPx}px;\"></div>\n          </div>\n          <span class=\"text-[11px] tabular-nums ${isSel ? 'font-bold text-dark-olive' : 'font-medium text-light-on-surface-muted'}\">${item.hour}</span>\n        `;\n        btn.addEventListener('click', () => {\n          selectedHour = item.hour;\n          if (detail) detail.textContent = `${item.full} · ${item.count} lượt`;\n          renderHourlyBars();\n        });\n        wrap.appendChild(btn);\n      });\n      const current = HOURLY_CHECKINS.find(h => h.hour === selectedHour) || HOURLY_CHECKINS[4];\n      if (detail) detail.textContent = `${current.full} · ${current.count} lượt`;\n    }\n\n    const scheduleSheet = document.getElementById('schedule-sheet');\n    const exSheet = document.getElementById('ex-sheet');\n    const floatingNav = document.getElementById('wt-floating-nav');\n    function syncFloatingNav() {\n      if (!floatingNav) return;\n      const anyOpen = !scheduleSheet.hidden || !exSheet.hidden;\n      floatingNav.hidden = anyOpen;\n    }\n\n    function openScheduleSheet() {\n      renderHourlyBars();\n      scheduleSheet.hidden = false;\n      syncFloatingNav();\n    }\n    document.getElementById('open-schedule-btn').addEventListener('click', openScheduleSheet);\n    const scheduleStripBtn = document.getElementById('open-schedule-strip');\n    if (scheduleStripBtn) scheduleStripBtn.addEventListener('click', openScheduleSheet);\n    document.getElementById('close-schedule-btn').addEventListener('click', () => {\n      scheduleSheet.hidden = true;\n      syncFloatingNav();\n    });\n\n    function openExSheet(idx) {\n      editingIndex = idx;\n      const ex = plan.exercises[idx];\n      document.getElementById('ex-sheet-title').textContent = ex.name;\n      document.getElementById('ex-edit-sets').value = ex.sets;\n      document.getElementById('ex-edit-reps').value = ex.reps;\n      document.getElementById('ex-edit-weight').value = ex.weight;\n      exSheet.hidden = false;\n      syncFloatingNav();\n    }\n    document.getElementById('close-ex-btn').addEventListener('click', () => {\n      exSheet.hidden = true;\n      syncFloatingNav();\n    });\n    document.getElementById('save-ex-btn').addEventListener('click', () => {\n      plan.exercises[editingIndex].sets = Math.max(1, parseInt(document.getElementById('ex-edit-sets').value || 3, 10));\n      plan.exercises[editingIndex].reps = document.getElementById('ex-edit-reps').value || '10';\n      plan.exercises[editingIndex].weight = Math.max(0, parseFloat(document.getElementById('ex-edit-weight').value || 0));\n      localStorage.setItem('phusa_demo_plan', JSON.stringify(plan));\n      exSheet.hidden = true;\n      syncFloatingNav();\n      renderList();\n    });\n\n    try {\n      const active = JSON.parse(localStorage.getItem('phusa_demo_active_session') || 'null');\n      const startBtn = document.getElementById('wt-start-btn');\n      if (startBtn && (!active || !active.startedAt)) {\n        startBtn.href = '../active-workout/ActiveWorkout.html?fresh=1';\n      }\n    } catch {}\n\n    renderList();"
  },
  "workout-plan": {
    ...{"id":"workout-plan","dir":"workout-plan","file":"WorkoutPlan.html","label":"Giáo án","group":"Đặt lịch & Tập luyện","mode":"member","hasNav":false,"url":"phusa.vn/giao-an"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative">

    <!-- Header -->
    <header class="shrink-0 px-gutter-lg pt-gutter-xl pb-gutter-md flex items-center justify-between gap-gutter-md">
      <a
        href="../workout-tab/WorkoutTab.html"
        aria-label="Quay lại"
        class="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline bg-light-surface text-light-on-surface hover:bg-light-surface-container"
      >
        <span class="material-symbols-outlined text-d5-workout" aria-hidden="true">arrow_back</span>
      </a>
      <h1 class="font-section text-d5-section text-light-on-surface">Giáo án</h1>
      <button
        type="button"
        id="new-plan-btn"
        class="min-h-[40px] px-3.5 rounded-full border border-light-outline bg-light-surface text-d5-support font-semibold text-light-on-surface inline-flex items-center gap-1 hover:bg-light-surface-container"
      >
        <span class="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
        <span>Tạo mới</span>
      </button>
    </header>

    <main class="app-main px-gutter-lg pb-6 flex flex-col gap-gutter-xl">
      <div class="flex items-center justify-between gap-2">
        <button type="button" id="open-ai-plan-btn" class="min-h-[40px] px-3.5 rounded-full bg-light-surface-dark text-light-on-surface-dark text-[13px] font-semibold inline-flex items-center gap-1.5 hover:bg-light-surface-soil">
          <svg class="w-3.5 h-3.5 shrink-0 text-natural-clay" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.2L9.65 6.35L14.8 8L9.65 9.65L8 14.8L6.35 9.65L1.2 8L6.35 6.35L8 1.2Z"/></svg>
          <span>Gợi ý giáo án</span>
        </button>
        <span class="text-[12px] font-medium text-light-on-surface-muted">Tạo nhanh theo mục tiêu</span>
      </div>

      <!-- Saved Routines -->
      <section class="flex flex-col gap-gutter-sm">
        <div class="flex items-center justify-between">
          <h2 class="font-section text-d5-section text-light-on-surface">Giáo án đã lưu</h2>
          <span class="text-d5-support font-medium text-light-on-surface-muted tabular-nums">3 giáo án</span>
        </div>
        <div class="shrink-0 flex gap-2.5 overflow-x-auto pb-1">
          <button type="button" data-routine="nguc" class="routine-pill shrink-0 min-h-[44px] px-4 rounded-full bg-light-surface-dark text-light-on-surface-dark text-[14px] font-semibold">Ngực &amp; tay sau</button>
          <button type="button" data-routine="lung" class="routine-pill shrink-0 min-h-[44px] px-4 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-[14px] font-medium">Lưng &amp; tay trước</button>
          <button type="button" data-routine="chan" class="routine-pill shrink-0 min-h-[44px] px-4 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-[14px] font-medium">Chân &amp; vai</button>
        </div>
      </section>

      <!-- Weekly Goal Selector -->
      <section class="flex items-center justify-between py-3 border-y border-light-outline/70">
        <div class="flex flex-col">
          <span class="font-body text-d5-body text-light-on-surface">Mục tiêu mỗi tuần</span>
          <span class="text-d5-support font-medium text-light-on-surface-muted">Hiển thị trên thẻ trang chủ</span>
        </div>
        <div class="inline-flex items-center gap-2">
          <button type="button" id="goal-minus" aria-label="Giảm mục tiêu" class="w-10 h-10 rounded-full border border-light-outline flex items-center justify-center font-semibold hover:bg-light-surface-container">−</button>
          <span id="goal-val" class="w-12 text-center font-display text-[18px] font-bold tabular-nums">5</span>
          <button type="button" id="goal-plus" aria-label="Tăng mục tiêu" class="w-10 h-10 rounded-full border border-light-outline flex items-center justify-center font-semibold hover:bg-light-surface-container">+</button>
        </div>
      </section>

      <!-- Plan Title & Exercises Editor -->
      <section class="flex flex-col gap-gutter-md">
        <div class="flex flex-col gap-1.5">
          <label for="plan-title-input" class="text-d5-support font-medium text-light-on-surface-muted">Tên buổi tập</label>
          <input id="plan-title-input" type="text" value="Ngực & tay sau" class="w-full min-h-[48px] px-4 rounded-md border border-light-outline bg-light-surface font-section text-[18px] font-semibold text-light-on-surface focus:border-light-primary focus:ring-0">
        </div>

        <div class="flex items-center justify-between pt-1">
          <h3 class="font-section text-d5-section text-light-on-surface">Bài tập trong giáo án</h3>
          <button type="button" id="open-picker-btn" class="text-[14px] font-semibold text-light-primary inline-flex items-center gap-1 hover:underline">
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">add_circle</span>
            <span>Thêm bài</span>
          </button>
        </div>

        <div id="plan-exercise-list" class="flex flex-col divide-y divide-light-outline/80"></div>
      </section>

    </main>

    <!-- Fixed Bottom Action Bar Inside Shell -->
    <div class="shrink-0 w-full bg-light-surface/95 backdrop-blur border-t border-light-outline px-gutter-lg py-3 flex items-center gap-3 z-20">
      <button type="button" id="save-plan-btn" class="flex-1 min-h-[48px] rounded-full border border-light-outline bg-light-surface text-light-on-surface font-label text-d5-button hover:bg-light-surface-container">
        Lưu giáo án
      </button>
      <button type="button" id="save-start-btn" class="flex-1 min-h-[48px] rounded-full bg-light-primary text-light-on-primary font-label text-d5-button inline-flex items-center justify-center gap-1.5 hover:bg-light-surface-dark">
        <span>Lưu &amp; bắt đầu</span>
        <span class="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
      </button>
    </div>

    <!-- AI Plan Suggestion Sheet (AI · Mô phỏng) -->
    <div id="ai-plan-sheet" hidden class="sheet-scrim absolute inset-0 z-40 flex items-end justify-center bg-charcoal/45">
      <div class="sheet-panel w-full max-w-md bg-light-surface rounded-t-[28px] p-gutter-xl flex flex-col gap-gutter-md shadow-xl max-h-[82vh]">
        <div class="flex items-start justify-between gap-2">
          <div class="flex flex-col gap-0.5">
            <span class="text-[11px] font-semibold text-light-primary inline-flex items-center gap-1">
              <svg class="w-3 h-3 shrink-0" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.2L9.65 6.35L14.8 8L9.65 9.65L8 14.8L6.35 9.65L1.2 8L6.35 6.35L8 1.2Z"/></svg>
              <span>AI · Mô phỏng</span>
            </span>
            <h2 class="font-section text-d5-section text-light-on-surface">Gợi ý giáo án</h2>
          </div>
          <button type="button" id="close-ai-plan-btn" aria-label="Đóng" class="w-10 h-10 rounded-full hover:bg-light-surface-container flex items-center justify-center">
            <span class="material-symbols-outlined text-[22px]" aria-hidden="true">close</span>
          </button>
        </div>

        <div id="ai-plan-form" class="flex flex-col gap-3.5">
          <div class="flex flex-col gap-1.5">
            <span class="text-[12px] font-semibold text-light-on-surface-muted">Nhóm cơ mục tiêu</span>
            <div class="grid grid-cols-3 gap-2">
              <button type="button" data-ai-area="full" class="ai-area-btn min-h-[40px] px-2 rounded-full bg-light-surface-dark text-light-on-surface-dark text-[13px] font-semibold">Toàn thân</button>
              <button type="button" data-ai-area="upper" class="ai-area-btn min-h-[40px] px-2 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-[13px] font-medium">Thân trên</button>
              <button type="button" data-ai-area="lower" class="ai-area-btn min-h-[40px] px-2 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-[13px] font-medium">Thân dưới</button>
            </div>
          </div>

          <div class="flex flex-col gap-1.5">
            <span class="text-[12px] font-semibold text-light-on-surface-muted">Thiết bị</span>
            <div class="grid grid-cols-2 gap-2">
              <button type="button" data-ai-equip="gym" class="ai-equip-btn min-h-[40px] px-3 rounded-full bg-light-surface-dark text-light-on-surface-dark text-[13px] font-semibold">Phòng gym</button>
              <button type="button" data-ai-equip="db" class="ai-equip-btn min-h-[40px] px-3 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-[13px] font-medium">Tạ đơn</button>
            </div>
          </div>

          <div class="flex flex-col gap-1.5">
            <span class="text-[12px] font-semibold text-light-on-surface-muted">Thời lượng</span>
            <div class="grid grid-cols-3 gap-2">
              <button type="button" data-ai-dur="20" class="ai-dur-btn min-h-[40px] px-2 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-[13px] font-medium tabular-nums">20 phút</button>
              <button type="button" data-ai-dur="30" class="ai-dur-btn min-h-[40px] px-2 rounded-full bg-light-surface-dark text-light-on-surface-dark text-[13px] font-semibold tabular-nums">30 phút</button>
              <button type="button" data-ai-dur="45" class="ai-dur-btn min-h-[40px] px-2 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-[13px] font-medium tabular-nums">45 phút</button>
            </div>
          </div>

          <button type="button" id="ai-generate-btn" class="w-full min-h-[48px] mt-1 rounded-full bg-light-primary text-light-on-primary font-label text-d5-button inline-flex items-center justify-center gap-2 hover:bg-light-surface-dark">
            <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.2L9.65 6.35L14.8 8L9.65 9.65L8 14.8L6.35 9.65L1.2 8L6.35 6.35L8 1.2Z"/></svg>
            <span>Tạo gợi ý</span>
          </button>
        </div>

        <div id="ai-plan-loading" hidden class="py-8 flex flex-col items-center justify-center gap-2.5 text-center">
          <svg class="w-6 h-6 text-light-primary animate-pulse" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.2L9.65 6.35L14.8 8L9.65 9.65L8 14.8L6.35 9.65L1.2 8L6.35 6.35L8 1.2Z"/></svg>
          <span class="text-[14px] font-medium text-light-on-surface-muted">Đang sắp xếp bài tập phù hợp…</span>
        </div>

        <div id="ai-plan-preview" hidden class="flex flex-col gap-3 min-h-0">
          <div class="flex items-center justify-between gap-2">
            <span id="ai-preview-title" class="font-section text-[16px] font-bold text-light-on-surface truncate">Toàn thân · Phòng gym · 30 phút</span>
            <button type="button" id="ai-back-options-btn" class="text-[13px] font-semibold text-light-primary shrink-0 hover:underline">Chọn lại</button>
          </div>
          <div id="ai-preview-list" class="flex flex-col divide-y divide-light-outline/70 overflow-y-auto max-h-[38vh] pr-1"></div>
          <button type="button" id="ai-use-plan-btn" class="w-full min-h-[48px] rounded-full bg-light-surface-dark text-light-on-surface-dark font-label text-d5-button hover:bg-light-surface-soil">
            Dùng giáo án
          </button>
        </div>
      </div>
    </div>

    <!-- Searchable Exercise Picker Sheet -->
    <div id="picker-sheet" hidden class="sheet-scrim absolute inset-0 z-40 flex items-end justify-center bg-charcoal/45">
      <div class="sheet-panel w-full max-w-md bg-light-surface rounded-t-[28px] p-gutter-xl flex flex-col gap-gutter-md shadow-xl max-h-[75vh]">
        <div class="flex items-center justify-between">
          <h2 class="font-section text-d5-section text-light-on-surface">Chọn bài tập</h2>
          <button type="button" id="close-picker-btn" aria-label="Đóng" class="w-10 h-10 rounded-full hover:bg-light-surface-container flex items-center justify-center">
            <span class="material-symbols-outlined text-[22px]" aria-hidden="true">close</span>
          </button>
        </div>
        <input id="picker-search" type="search" placeholder="Tìm bài tập (ví dụ: Đẩy tạ, Kéo cáp...)" class="w-full min-h-[44px] px-4 rounded-full border border-light-outline bg-light-surface text-d5-body focus:border-light-primary focus:ring-0">
        <div id="picker-list" class="flex flex-col divide-y divide-light-outline/70 overflow-y-auto"></div>
      </div>
    </div>

  </div>`,
    script: "const routines = {\n      nguc: {\n        title: 'Ngực & tay sau',\n        exercises: [\n          { name: 'Đẩy tạ đòn ghế phẳng', sets: 4, reps: '8–10', weight: 60 },\n          { name: 'Đẩy tạ đơn ghế dốc trên', sets: 3, reps: '10–12', weight: 22 },\n          { name: 'Ép ngực với máy cáp', sets: 3, reps: '12–15', weight: 15 },\n          { name: 'Xà kép tập ngực & tay sau', sets: 3, reps: '10', weight: 0 },\n          { name: 'Kéo cáp dây thừng tay sau', sets: 3, reps: '12', weight: 20 },\n          { name: 'Duỗi tay sau qua đầu', sets: 2, reps: '12–15', weight: 14 },\n        ],\n      },\n      lung: {\n        title: 'Lưng & tay trước',\n        exercises: [\n          { name: 'Kéo xà rộng tay', sets: 4, reps: '8–10', weight: 55 },\n          { name: 'Chèo tạ đòn cúi người', sets: 4, reps: '8–10', weight: 65 },\n          { name: 'Kéo cáp ngồi hẹp tay', sets: 3, reps: '10–12', weight: 50 },\n          { name: 'Cuốn tạ đòn tay trước', sets: 3, reps: '10', weight: 25 },\n          { name: 'Cuốn tạ đơn kiểu búa', sets: 3, reps: '12', weight: 14 },\n        ],\n      },\n      chan: {\n        title: 'Chân & vai',\n        exercises: [\n          { name: 'Squat tạ đòn', sets: 4, reps: '8', weight: 80 },\n          { name: 'Đạp đùi máy nghiêng', sets: 3, reps: '12', weight: 120 },\n          { name: 'Đẩy vai tạ đơn ngồi', sets: 4, reps: '10', weight: 20 },\n          { name: 'Dang tay tạ đơn vai giữa', sets: 3, reps: '15', weight: 10 },\n          { name: 'Nhón bắp chân đứng', sets: 3, reps: '15', weight: 60 },\n        ],\n      },\n    };\n\n    const library = [\n      { name: 'Đẩy tạ đòn ghế phẳng', sets: 4, reps: '8–10', weight: 60 },\n      { name: 'Đẩy tạ đơn ghế dốc trên', sets: 3, reps: '10–12', weight: 22 },\n      { name: 'Ép ngực với máy cáp', sets: 3, reps: '12–15', weight: 15 },\n      { name: 'Kéo xà rộng tay', sets: 4, reps: '8–10', weight: 55 },\n      { name: 'Chèo tạ đơn một tay', sets: 3, reps: '10', weight: 24 },\n      { name: 'Squat tạ đòn', sets: 4, reps: '8', weight: 80 },\n      { name: 'Deadlift Romania', sets: 3, reps: '8–10', weight: 70 },\n      { name: 'Đẩy vai tạ đơn ngồi', sets: 4, reps: '10', weight: 20 },\n      { name: 'Kéo cáp dây thừng tay sau', sets: 3, reps: '12', weight: 20 },\n      { name: 'Cuốn tạ đòn tay trước', sets: 3, reps: '10', weight: 25 },\n    ];\n\n    let activeKey = 'nguc';\n    let currentExercises = JSON.parse(JSON.stringify(routines.nguc.exercises));\n    let goal = parseInt(localStorage.getItem('phusa_demo_goal') || '5', 10);\n\n    const listEl = document.getElementById('plan-exercise-list');\n    const titleInput = document.getElementById('plan-title-input');\n    const goalVal = document.getElementById('goal-val');\n    goalVal.textContent = goal;\n\n    function renderExercises() {\n      listEl.innerHTML = '';\n      currentExercises.forEach((ex, idx) => {\n        const row = document.createElement('div');\n        row.className = 'py-3.5 flex flex-col gap-2.5';\n        row.innerHTML = `\n          <div class=\"flex items-center justify-between gap-2\">\n            <span class=\"font-body text-d5-body font-medium text-light-on-surface\">${idx + 1}. ${ex.name}</span>\n            <button type=\"button\" data-del=\"${idx}\" aria-label=\"Xóa bài\" class=\"w-9 h-9 rounded-full text-light-on-surface-muted hover:bg-light-surface-container flex items-center justify-center\">\n              <span class=\"material-symbols-outlined text-[18px]\">delete</span>\n            </button>\n          </div>\n          <div class=\"grid grid-cols-3 gap-2 text-[13px]\">\n            <label class=\"flex items-center justify-between px-2.5 py-1.5 rounded-sm border border-light-outline\">\n              <span class=\"text-light-on-surface-muted\">Hiệp</span>\n              <input type=\"number\" min=\"1\" max=\"10\" value=\"${ex.sets}\" data-field=\"sets\" data-idx=\"${idx}\" class=\"w-10 text-right font-semibold bg-transparent border-0 p-0 focus:ring-0 tabular-nums\">\n            </label>\n            <label class=\"flex items-center justify-between px-2.5 py-1.5 rounded-sm border border-light-outline\">\n              <span class=\"text-light-on-surface-muted\">Lần</span>\n              <input type=\"text\" value=\"${ex.reps}\" data-field=\"reps\" data-idx=\"${idx}\" class=\"w-16 text-right font-semibold bg-transparent border-0 p-0 focus:ring-0 tabular-nums\">\n            </label>\n            <label class=\"flex items-center justify-between px-2.5 py-1.5 rounded-sm border border-light-outline\">\n              <span class=\"text-light-on-surface-muted\">kg</span>\n              <input type=\"number\" step=\"2.5\" min=\"0\" value=\"${ex.weight}\" data-field=\"weight\" data-idx=\"${idx}\" class=\"w-11 text-right font-semibold bg-transparent border-0 p-0 focus:ring-0 tabular-nums\">\n            </label>\n          </div>\n        `;\n        listEl.appendChild(row);\n      });\n\n      listEl.querySelectorAll('[data-del]').forEach(btn => {\n        btn.addEventListener('click', () => {\n          currentExercises.splice(parseInt(btn.dataset.del, 10), 1);\n          renderExercises();\n        });\n      });\n\n      listEl.querySelectorAll('input[data-field]').forEach(inp => {\n        inp.addEventListener('change', () => {\n          const idx = parseInt(inp.dataset.idx, 10);\n          const field = inp.dataset.field;\n          currentExercises[idx][field] = field === 'reps' ? inp.value : parseFloat(inp.value || 0);\n        });\n      });\n    }\n\n    document.querySelectorAll('.routine-pill').forEach(pill => {\n      pill.addEventListener('click', () => {\n        activeKey = pill.dataset.routine;\n        document.querySelectorAll('.routine-pill').forEach(p => {\n          const on = p.dataset.routine === activeKey;\n          p.className = on\n            ? 'routine-pill shrink-0 min-h-[44px] px-4 rounded-full bg-light-surface-dark text-light-on-surface-dark text-[14px] font-semibold'\n            : 'routine-pill shrink-0 min-h-[44px] px-4 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-[14px] font-medium';\n        });\n        titleInput.value = routines[activeKey].title;\n        currentExercises = JSON.parse(JSON.stringify(routines[activeKey].exercises));\n        renderExercises();\n      });\n    });\n\n    document.getElementById('new-plan-btn').addEventListener('click', () => {\n      titleInput.value = 'Giáo án mới';\n      currentExercises = [{ name: 'Đẩy tạ đòn ghế phẳng', sets: 3, reps: '10', weight: 50 }];\n      renderExercises();\n      titleInput.focus();\n    });\n\n    document.getElementById('goal-minus').addEventListener('click', () => {\n      goal = Math.max(1, goal - 1);\n      goalVal.textContent = goal;\n    });\n    document.getElementById('goal-plus').addEventListener('click', () => {\n      goal = Math.min(7, goal + 1);\n      goalVal.textContent = goal;\n    });\n\n    const pickerSheet = document.getElementById('picker-sheet');\n    const pickerList = document.getElementById('picker-list');\n    const pickerSearch = document.getElementById('picker-search');\n\n    function renderPicker(q = '') {\n      const term = q.trim().toLowerCase();\n      pickerList.innerHTML = '';\n      library\n        .filter(item => item.name.toLowerCase().includes(term))\n        .forEach(item => {\n          const btn = document.createElement('button');\n          btn.type = 'button';\n          btn.className = 'w-full py-3.5 flex items-center justify-between text-left hover:bg-light-surface-container/40 px-1';\n          btn.innerHTML = `\n            <span class=\"font-body text-d5-body text-light-on-surface\">${item.name}</span>\n            <span class=\"text-[13px] font-semibold text-light-primary\">+ Thêm</span>\n          `;\n          btn.addEventListener('click', () => {\n            currentExercises.push({ ...item });\n            renderExercises();\n            pickerSheet.hidden = true;\n          });\n          pickerList.appendChild(btn);\n        });\n    }\n\n    document.getElementById('open-picker-btn').addEventListener('click', () => {\n      pickerSearch.value = '';\n      renderPicker('');\n      pickerSheet.hidden = false;\n    });\n    document.getElementById('close-picker-btn').addEventListener('click', () => {\n      pickerSheet.hidden = true;\n    });\n    pickerSearch.addEventListener('input', () => renderPicker(pickerSearch.value));\n\n    function persistPlan() {\n      localStorage.setItem('phusa_demo_goal', String(goal));\n      localStorage.setItem('phusa_demo_plan', JSON.stringify({\n        title: titleInput.value || 'Buổi tập hôm nay',\n        exercises: currentExercises,\n      }));\n    }\n\n    document.getElementById('save-plan-btn').addEventListener('click', () => {\n      persistPlan();\n      window.location.href = '../workout-tab/WorkoutTab.html';\n    });\n    document.getElementById('save-start-btn').addEventListener('click', () => {\n      persistPlan();\n      try { localStorage.removeItem('phusa_demo_active_session'); } catch {}\n      window.location.href = '../active-workout/ActiveWorkout.html?fresh=1';\n    });\n\n    // AI Plan Suggestion (AI · Mô phỏng)\n    const AI_PLAN_TEMPLATES = {\n      full: {\n        label: 'Toàn thân',\n        gym: [\n          { name: 'Squat tạ đòn', sets: 4, reps: '8', weight: 75 },\n          { name: 'Đẩy tạ đòn ghế phẳng', sets: 3, reps: '8–10', weight: 55 },\n          { name: 'Kéo cáp ngồi hẹp tay', sets: 3, reps: '10–12', weight: 50 },\n          { name: 'Đẩy vai tạ đơn ngồi', sets: 3, reps: '10', weight: 18 },\n          { name: 'Plank giữ thăng bằng', sets: 3, reps: '45 giây', weight: 0 },\n        ],\n        db: [\n          { name: 'Goblet Squat tạ đơn', sets: 4, reps: '10–12', weight: 22 },\n          { name: 'Đẩy tạ đơn ghế phẳng', sets: 3, reps: '10', weight: 20 },\n          { name: 'Chèo tạ đơn một tay', sets: 3, reps: '10–12', weight: 22 },\n          { name: 'Đẩy vai tạ đơn đứng', sets: 3, reps: '10', weight: 14 },\n          { name: 'Deadlift Romania tạ đơn', sets: 3, reps: '10', weight: 24 },\n        ],\n      },\n      upper: {\n        label: 'Thân trên',\n        gym: [\n          { name: 'Đẩy tạ đòn ghế phẳng', sets: 4, reps: '8–10', weight: 60 },\n          { name: 'Kéo xà rộng tay', sets: 4, reps: '8–10', weight: 55 },\n          { name: 'Đẩy vai tạ đơn ngồi', sets: 3, reps: '10', weight: 20 },\n          { name: 'Kéo cáp dây thừng tay sau', sets: 3, reps: '12', weight: 20 },\n          { name: 'Cuốn tạ đòn tay trước', sets: 3, reps: '10', weight: 25 },\n        ],\n        db: [\n          { name: 'Đẩy tạ đơn ghế dốc trên', sets: 4, reps: '10–12', weight: 22 },\n          { name: 'Chèo tạ đơn hai tay', sets: 4, reps: '10', weight: 20 },\n          { name: 'Dang tay tạ đơn vai giữa', sets: 3, reps: '12–15', weight: 10 },\n          { name: 'Duỗi tay sau qua đầu', sets: 3, reps: '12', weight: 14 },\n          { name: 'Cuốn tạ đơn kiểu búa', sets: 3, reps: '12', weight: 14 },\n        ],\n      },\n      lower: {\n        label: 'Thân dưới',\n        gym: [\n          { name: 'Squat tạ đòn', sets: 4, reps: '8', weight: 80 },\n          { name: 'Deadlift Romania', sets: 3, reps: '8–10', weight: 70 },\n          { name: 'Đạp đùi máy nghiêng', sets: 3, reps: '12', weight: 120 },\n          { name: 'Gập đùi sau nằm máy', sets: 3, reps: '12', weight: 40 },\n          { name: 'Nhón bắp chân đứng', sets: 3, reps: '15', weight: 60 },\n        ],\n        db: [\n          { name: 'Goblet Squat tạ đơn', sets: 4, reps: '10–12', weight: 24 },\n          { name: 'Deadlift Romania tạ đơn', sets: 4, reps: '10', weight: 24 },\n          { name: 'Chùng chân tạ đơn tại chỗ', sets: 3, reps: '10/chân', weight: 16 },\n          { name: 'Nâng hông tạ đơn', sets: 3, reps: '12', weight: 26 },\n          { name: 'Nhón bắp chân cầm tạ đơn', sets: 3, reps: '15', weight: 20 },\n        ],\n      },\n    };\n\n    let aiArea = 'full';\n    let aiEquip = 'gym';\n    let aiDur = '30';\n    let aiPreviewExercises = [];\n    let aiTimer = null;\n\n    const aiSheet = document.getElementById('ai-plan-sheet');\n    const aiForm = document.getElementById('ai-plan-form');\n    const aiLoading = document.getElementById('ai-plan-loading');\n    const aiPreview = document.getElementById('ai-plan-preview');\n    const aiPreviewTitle = document.getElementById('ai-preview-title');\n    const aiPreviewList = document.getElementById('ai-preview-list');\n\n    function syncAiPills(selector, attr, activeVal) {\n      document.querySelectorAll(selector).forEach(btn => {\n        const on = btn.dataset[attr] === activeVal;\n        btn.className = on\n          ? btn.className.replace(/border border-light-outline bg-light-surface text-light-on-surface|font-medium/g, '').trim() + ' bg-light-surface-dark text-light-on-surface-dark font-semibold'\n          : btn.className.replace(/bg-light-surface-dark text-light-on-surface-dark|font-semibold/g, '').trim() + ' border border-light-outline bg-light-surface text-light-on-surface font-medium';\n      });\n    }\n\n    function buildAiDraft() {\n      const tpl = AI_PLAN_TEMPLATES[aiArea] || AI_PLAN_TEMPLATES.full;\n      const base = tpl[aiEquip] || tpl.gym;\n      const count = aiDur === '20' ? 3 : aiDur === '45' ? 5 : 4;\n      aiPreviewExercises = base.slice(0, count).map(ex => ({\n        ...ex,\n        sets: aiDur === '20' ? Math.max(2, ex.sets - 1) : ex.sets,\n      }));\n      const equipLabel = aiEquip === 'db' ? 'Tạ đơn' : 'Phòng gym';\n      aiPreviewTitle.textContent = `${tpl.label} · ${equipLabel} · ${aiDur} phút`;\n      aiPreviewList.innerHTML = '';\n      aiPreviewExercises.forEach((ex, idx) => {\n        const row = document.createElement('div');\n        row.className = 'py-2.5 flex items-center justify-between gap-2';\n        row.innerHTML = `\n          <span class=\"font-body text-[14px] font-medium text-light-on-surface min-w-0 truncate\">${idx + 1}. ${ex.name}</span>\n          <div class=\"flex items-center gap-1.5 shrink-0 text-[12px]\">\n            <input type=\"number\" min=\"1\" max=\"10\" value=\"${ex.sets}\" data-ai-idx=\"${idx}\" data-ai-field=\"sets\" aria-label=\"Số hiệp\" class=\"w-11 px-1.5 py-1 rounded-sm border border-light-outline bg-light-surface text-center font-semibold tabular-nums\">\n            <span class=\"text-light-on-surface-muted\">×</span>\n            <input type=\"text\" value=\"${ex.reps}\" data-ai-idx=\"${idx}\" data-ai-field=\"reps\" aria-label=\"Số lần\" class=\"w-16 px-1.5 py-1 rounded-sm border border-light-outline bg-light-surface text-center font-semibold tabular-nums\">\n          </div>\n        `;\n        aiPreviewList.appendChild(row);\n      });\n      aiPreviewList.querySelectorAll('input').forEach(inp => {\n        inp.addEventListener('change', () => {\n          const i = parseInt(inp.dataset.aiIdx, 10);\n          const f = inp.dataset.aiField;\n          aiPreviewExercises[i][f] = f === 'reps' ? inp.value : Math.max(1, parseInt(inp.value || '1', 10));\n        });\n      });\n    }\n\n    document.querySelectorAll('.ai-area-btn').forEach(btn => {\n      btn.addEventListener('click', () => {\n        aiArea = btn.dataset.aiArea;\n        syncAiPills('.ai-area-btn', 'aiArea', aiArea);\n      });\n    });\n    document.querySelectorAll('.ai-equip-btn').forEach(btn => {\n      btn.addEventListener('click', () => {\n        aiEquip = btn.dataset.aiEquip;\n        syncAiPills('.ai-equip-btn', 'aiEquip', aiEquip);\n      });\n    });\n    document.querySelectorAll('.ai-dur-btn').forEach(btn => {\n      btn.addEventListener('click', () => {\n        aiDur = btn.dataset.aiDur;\n        syncAiPills('.ai-dur-btn', 'aiDur', aiDur);\n      });\n    });\n\n    document.getElementById('open-ai-plan-btn').addEventListener('click', () => {\n      clearTimeout(aiTimer);\n      aiForm.hidden = false;\n      aiLoading.hidden = true;\n      aiPreview.hidden = true;\n      aiSheet.hidden = false;\n    });\n\n    document.getElementById('close-ai-plan-btn').addEventListener('click', () => {\n      clearTimeout(aiTimer);\n      aiSheet.hidden = true;\n    });\n\n    document.getElementById('ai-generate-btn').addEventListener('click', () => {\n      clearTimeout(aiTimer);\n      aiForm.hidden = true;\n      aiPreview.hidden = true;\n      aiLoading.hidden = false;\n      const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 80 : 420;\n      aiTimer = setTimeout(() => {\n        buildAiDraft();\n        aiLoading.hidden = true;\n        aiPreview.hidden = false;\n      }, delay);\n    });\n\n    document.getElementById('ai-back-options-btn').addEventListener('click', () => {\n      aiPreview.hidden = true;\n      aiForm.hidden = false;\n    });\n\n    document.getElementById('ai-use-plan-btn').addEventListener('click', () => {\n      const tpl = AI_PLAN_TEMPLATES[aiArea] || AI_PLAN_TEMPLATES.full;\n      activeKey = 'custom';\n      document.querySelectorAll('.routine-pill').forEach(p => {\n        p.className = 'routine-pill shrink-0 min-h-[44px] px-4 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-[14px] font-medium';\n      });\n      titleInput.value = `${tpl.label} · ${aiDur} phút`;\n      currentExercises = JSON.parse(JSON.stringify(aiPreviewExercises));\n      renderExercises();\n      aiSheet.hidden = true;\n    });\n\n    renderExercises();"
  },
  "active-workout": {
    ...{"id":"active-workout","dir":"active-workout","file":"ActiveWorkout.html","label":"Đang tập","group":"Đặt lịch & Tập luyện","mode":"member","hasNav":false,"url":"phusa.vn/dang-tap"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative">

    <div id="active-surface" class="flex-1 min-h-0 flex flex-col overflow-hidden">
    <!-- Top Session Bar -->
    <header class="shrink-0 px-gutter-lg pt-gutter-xl pb-gutter-md flex items-center justify-between gap-gutter-md">
      <button
        type="button"
        id="minimize-btn"
        aria-label="Thu gọn buổi tập"
        class="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline bg-light-surface text-light-on-surface hover:bg-light-surface-container"
      >
        <span class="material-symbols-outlined text-d5-workout" aria-hidden="true">expand_more</span>
      </button>
      <div class="flex flex-col items-center">
        <span id="session-title" class="text-[12px] font-semibold text-light-on-surface-muted">Ngực &amp; tay sau</span>
        <span id="elapsed-timer" class="font-display text-[18px] font-bold text-light-on-surface tabular-nums">00:00</span>
      </div>
      <button
        type="button"
        id="finish-btn"
        class="min-h-[44px] px-4 rounded-full bg-light-surface-dark text-light-on-surface-dark text-[14px] font-semibold inline-flex items-center justify-center hover:bg-light-surface-soil"
      >
        Kết thúc
      </button>
    </header>

    <!-- Exercise Progress Bar -->
    <div class="shrink-0 px-gutter-lg pb-gutter-md">
      <div class="flex items-center justify-between text-[13px] font-medium text-light-on-surface-muted mb-2 tabular-nums">
        <span id="ex-progress-label">Bài 1 / 6</span>
        <span id="set-progress-label">Hiệp 1 / 4</span>
      </div>
      <div id="ex-progress-bars" class="grid grid-cols-6 gap-1.5"></div>
    </div>

    <main class="app-main px-gutter-lg pb-8 flex flex-col gap-gutter-lg">

      <!-- Rest Countdown Banner (Visible after logging a set) -->
      <section id="rest-banner" hidden class="rounded-lg bg-light-surface-container border border-light-outline p-4 flex flex-col gap-2.5">
        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-light-surface-dark text-light-on-surface-dark flex items-center justify-center font-display font-bold tabular-nums" id="rest-sec">60s</div>
            <div class="flex flex-col">
              <span class="font-semibold text-light-on-surface">Nghỉ giữa hiệp</span>
              <span class="text-[13px] font-medium text-light-on-surface-muted">Chuẩn bị cho hiệp tiếp theo</span>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" id="rest-add-btn" class="min-h-[38px] px-3 rounded-full border border-light-outline bg-light-surface text-[13px] font-semibold hover:bg-light-surface-container tabular-nums">+15s</button>
            <button type="button" id="rest-skip-btn" class="min-h-[38px] px-3 rounded-full bg-light-surface-dark text-light-on-surface-dark text-[13px] font-semibold">Bỏ qua</button>
          </div>
        </div>
        <div class="h-1 w-full rounded-full bg-light-outline/60 overflow-hidden">
          <div id="rest-bar" class="h-full bg-light-primary rounded-full" style="width:100%; transition: width 950ms linear;"></div>
        </div>
      </section>

      <!-- Current Exercise Card -->
      <section class="bg-light-surface-dark text-light-on-surface-dark rounded-lg p-gutter-xl flex flex-col gap-gutter-md shadow-md">
        <div class="flex items-start justify-between gap-2">
          <div class="flex flex-col gap-1">
            <span class="text-[13px] font-semibold text-natural-clay">Đang thực hiện</span>
            <h1 id="cur-ex-name" class="font-display text-[24px] leading-[30px] tracking-[-0.4px] font-bold text-light-on-surface-dark">Đẩy tạ đòn ghế phẳng</h1>
            <span id="cur-ex-target" class="text-d5-support font-medium text-soft-sand tabular-nums">Mục tiêu: 4 hiệp × 8–10 lần</span>
          </div>
          <button type="button" id="open-switch-btn" class="shrink-0 min-h-[36px] px-3 rounded-full border border-light-surface-soil text-[12px] font-semibold text-soft-sand hover:bg-light-surface-soil">Đổi bài</button>
        </div>

        <div class="flex items-center justify-end">
          <button type="button" id="open-quick-log-btn" class="min-h-[36px] px-3 rounded-full bg-light-surface-soil/90 text-natural-clay text-[13px] font-semibold inline-flex items-center gap-1.5 hover:bg-light-surface-soil">
            <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.2L9.65 6.35L14.8 8L9.65 9.65L8 14.8L6.35 9.65L1.2 8L6.35 6.35L8 1.2Z"/></svg>
            <span>Nhập nhanh</span>
          </button>
        </div>

        <!-- Sets List -->
        <div id="sets-container" class="flex flex-col gap-2"></div>

        <!-- Add Set & Undo Row -->
        <div class="flex items-center justify-between pt-1">
          <button type="button" id="add-set-btn" class="min-h-[40px] px-3 rounded-full text-[13px] font-semibold text-natural-clay hover:bg-light-surface-soil inline-flex items-center gap-1">
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
            <span>Thêm hiệp</span>
          </button>
          <button type="button" id="undo-set-btn" class="min-h-[40px] px-3 rounded-full text-[13px] font-medium text-soft-sand hover:bg-light-surface-soil inline-flex items-center gap-1">
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">undo</span>
            <span>Hoàn tác hiệp</span>
          </button>
        </div>
      </section>

      <!-- Next Exercise Quick Switch -->
      <button type="button" id="next-ex-btn" class="w-full p-gutter-md rounded-md border border-light-outline bg-light-surface flex items-center justify-between text-left hover:bg-light-surface-container/35">
        <div class="flex flex-col gap-0.5">
          <span class="text-[12px] font-medium text-light-on-surface-muted">Bài tiếp theo</span>
          <span id="next-ex-name" class="font-body text-d5-body font-medium text-light-on-surface">Đẩy tạ đơn ghế dốc trên</span>
        </div>
        <span class="material-symbols-outlined text-light-on-surface-muted" aria-hidden="true">chevron_right</span>
      </button>

    </main>
    </div>

    <!-- Minimized Dock + Floating Workout Pill -->
    <div id="minimized-dock" hidden class="absolute inset-0 z-30 bg-light-surface flex flex-col justify-between p-gutter-lg">
      <div class="pt-gutter-md flex items-center justify-between gap-3">
        <span class="text-[13px] font-medium text-light-on-surface-muted">Đang tạm thu gọn buổi tập</span>
        <a href="../workout-tab/WorkoutTab.html" class="min-h-[40px] px-3.5 rounded-full border border-light-outline bg-light-surface text-[13px] font-semibold text-light-on-surface inline-flex items-center gap-1 hover:bg-light-surface-container">
          <span>Về Tập luyện</span>
          <span class="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span>
        </a>
      </div>

      <button
        type="button"
        id="expand-pill-btn"
        aria-label="Mở lại buổi tập đang diễn ra"
        class="pill-enter w-full rounded-full bg-light-surface-dark text-light-on-surface-dark px-4 py-3 shadow-lg flex items-center justify-between gap-3 text-left hover:bg-light-surface-soil"
      >
        <div class="flex items-center gap-3 min-w-0">
          <span class="w-2.5 h-2.5 rounded-full bg-sage-green shrink-0 animate-pulse"></span>
          <div class="flex flex-col min-w-0">
            <span id="pill-session-title" class="font-section text-[14px] font-bold text-light-on-surface-dark truncate">Ngực &amp; tay sau</span>
            <span id="pill-ex-sub" class="text-[12px] font-medium text-soft-sand truncate">Đẩy tạ đòn ghế phẳng · Bài 1/6</span>
          </div>
        </div>
        <div class="flex items-center gap-2.5 shrink-0">
          <span id="pill-timer" class="font-display text-[15px] font-bold text-natural-clay tabular-nums">00:00</span>
          <span class="w-9 h-9 rounded-full bg-light-surface-soil text-light-on-surface-dark inline-flex items-center justify-center">
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">expand_less</span>
          </span>
        </div>
      </button>
    </div>

    <!-- Quick Log Sheet (AI · Mô phỏng) -->
    <div id="quick-log-sheet" hidden class="sheet-scrim absolute inset-0 z-40 flex items-end justify-center bg-charcoal/45">
      <div class="sheet-panel w-full max-w-md bg-light-surface rounded-t-[28px] p-gutter-xl flex flex-col gap-gutter-md shadow-xl">
        <div class="flex items-start justify-between gap-2">
          <div class="flex flex-col gap-0.5">
            <span class="text-[11px] font-semibold text-light-primary inline-flex items-center gap-1">
              <svg class="w-3 h-3 shrink-0" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.2L9.65 6.35L14.8 8L9.65 9.65L8 14.8L6.35 9.65L1.2 8L6.35 6.35L8 1.2Z"/></svg>
              <span>AI · Mô phỏng</span>
            </span>
            <h2 class="font-section text-d5-section text-light-on-surface">Nhập nhanh hiệp tập</h2>
          </div>
          <button type="button" id="close-quick-log-btn" aria-label="Đóng" class="w-10 h-10 rounded-full hover:bg-light-surface-container flex items-center justify-center">
            <span class="material-symbols-outlined text-[22px]" aria-hidden="true">close</span>
          </button>
        </div>

        <input id="quick-log-input" type="text" placeholder="Ví dụ: bench 60kg 10 lần" class="w-full min-h-[48px] px-4 rounded-md border border-light-outline bg-light-surface text-d5-body text-light-on-surface focus:border-light-primary focus:ring-0">

        <div class="flex flex-wrap gap-2">
          <button type="button" data-quick-ex="60 kg × 10" class="quick-ex-chip min-h-[36px] px-3 rounded-full border border-light-outline bg-light-surface-container/35 text-[13px] font-medium text-light-on-surface hover:bg-light-surface-container">60 kg × 10</button>
          <button type="button" data-quick-ex="62,5 kg × 8" class="quick-ex-chip min-h-[36px] px-3 rounded-full border border-light-outline bg-light-surface-container/35 text-[13px] font-medium text-light-on-surface hover:bg-light-surface-container">62,5 kg × 8</button>
        </div>

        <div class="p-3.5 rounded-md bg-light-surface-container/40 border border-light-outline flex flex-col gap-2.5">
          <div class="flex items-center justify-between gap-2">
            <span id="ql-ex-name" class="text-[13px] font-semibold text-light-on-surface truncate">Đẩy tạ đòn ghế phẳng</span>
            <span id="ql-status" class="text-[12px] font-medium text-dark-olive shrink-0">Sẵn sàng ghi</span>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <label class="flex flex-col gap-1">
              <span class="text-[12px] font-medium text-light-on-surface-muted">Mức tạ (kg)</span>
              <input id="ql-weight" type="number" step="0.5" min="0" class="w-full min-h-[42px] px-3 rounded-sm border border-light-outline bg-light-surface font-semibold tabular-nums">
            </label>
            <label class="flex flex-col gap-1">
              <span class="text-[12px] font-medium text-light-on-surface-muted">Số lần</span>
              <input id="ql-reps" type="number" min="1" class="w-full min-h-[42px] px-3 rounded-sm border border-light-outline bg-light-surface font-semibold tabular-nums">
            </label>
          </div>
        </div>

        <button type="button" id="quick-log-confirm-btn" class="w-full min-h-[48px] rounded-full bg-light-primary text-light-on-primary font-label text-d5-button hover:bg-light-surface-dark disabled:opacity-45">
          Ghi hiệp
        </button>
      </div>
    </div>

    <!-- Exercise Switcher Sheet -->
    <div id="switch-sheet" hidden class="sheet-scrim absolute inset-0 z-40 flex items-end justify-center bg-charcoal/45">
      <div class="sheet-panel w-full max-w-md bg-light-surface rounded-t-[28px] p-gutter-xl flex flex-col gap-gutter-md shadow-xl max-h-[75vh]">
        <div class="flex items-center justify-between">
          <h2 class="font-section text-d5-section text-light-on-surface">Chuyển bài tập</h2>
          <button type="button" id="close-switch-btn" aria-label="Đóng" class="w-10 h-10 rounded-full hover:bg-light-surface-container flex items-center justify-center">
            <span class="material-symbols-outlined text-[22px]" aria-hidden="true">close</span>
          </button>
        </div>
        <div id="switch-list" class="flex flex-col divide-y divide-light-outline/70 overflow-y-auto"></div>
      </div>
    </div>

    <!-- Finish Confirmation & Summary Sheet -->
    <div id="finish-sheet" hidden class="sheet-scrim absolute inset-0 z-40 flex items-end justify-center bg-charcoal/45">
      <div class="sheet-panel w-full max-w-md bg-light-surface rounded-t-[28px] p-gutter-xl flex flex-col gap-gutter-md shadow-xl">
        <div class="flex items-center justify-between">
          <h2 class="font-section text-[22px] font-bold text-light-on-surface">Hoàn thành buổi tập?</h2>
          <button type="button" id="close-finish-btn" aria-label="Đóng" class="w-10 h-10 rounded-full hover:bg-light-surface-container flex items-center justify-center">
            <span class="material-symbols-outlined text-[22px]" aria-hidden="true">close</span>
          </button>
        </div>
        <div class="p-4 rounded-md bg-light-surface-container/45 border border-light-outline grid grid-cols-3 gap-2 text-center tabular-nums">
          <div><div class="text-[12px] text-light-on-surface-muted font-medium">Thời gian</div><div id="sum-time" class="font-bold text-[17px]">45:00</div></div>
          <div><div class="text-[12px] text-light-on-surface-muted font-medium">Hiệp đã tập</div><div id="sum-sets" class="font-bold text-[17px]">18/18</div></div>
          <div><div class="text-[12px] text-light-on-surface-muted font-medium">Tổng tạ</div><div id="sum-vol" class="font-bold text-[17px]">4.340 kg</div></div>
        </div>
        <button type="button" id="save-session-btn" class="w-full min-h-[48px] rounded-full bg-light-primary text-light-on-primary font-label text-d5-button hover:bg-light-surface-dark">
          Lưu buổi tập
        </button>
      </div>
    </div>

  </div>`,
    script: "const defaultExercises = [\n      { name: 'Đẩy tạ đòn ghế phẳng', target: '4 hiệp × 8–10 lần', sets: [\n        { weight: 60, reps: 10, done: false, prev: '60 kg × 10' },\n        { weight: 60, reps: 10, done: false, prev: '60 kg × 10' },\n        { weight: 60, reps: 9, done: false, prev: '60 kg × 9' },\n        { weight: 60, reps: 8, done: false, prev: '60 kg × 8' },\n      ]},\n      { name: 'Đẩy tạ đơn ghế dốc trên', target: '3 hiệp × 10–12 lần', sets: [\n        { weight: 22, reps: 12, done: false, prev: '20 kg × 12' },\n        { weight: 22, reps: 10, done: false, prev: '20 kg × 10' },\n        { weight: 22, reps: 10, done: false, prev: '20 kg × 10' },\n      ]},\n      { name: 'Ép ngực với máy cáp', target: '3 hiệp × 12–15 lần', sets: [\n        { weight: 15, reps: 15, done: false, prev: '15 kg × 14' },\n        { weight: 15, reps: 12, done: false, prev: '15 kg × 12' },\n        { weight: 15, reps: 12, done: false, prev: '15 kg × 12' },\n      ]},\n      { name: 'Xà kép tập ngực & tay sau', target: '3 hiệp × 10 lần', sets: [\n        { weight: 0, reps: 10, done: false, prev: '9 lần' },\n        { weight: 0, reps: 10, done: false, prev: '9 lần' },\n        { weight: 0, reps: 8, done: false, prev: '8 lần' },\n      ]},\n      { name: 'Kéo cáp dây thừng tay sau', target: '3 hiệp × 12 lần', sets: [\n        { weight: 20, reps: 12, done: false, prev: '18 kg × 12' },\n        { weight: 20, reps: 12, done: false, prev: '18 kg × 12' },\n        { weight: 20, reps: 10, done: false, prev: '18 kg × 10' },\n      ]},\n      { name: 'Duỗi tay sau qua đầu', target: '2 hiệp × 12–15 lần', sets: [\n        { weight: 14, reps: 15, done: false, prev: '14 kg × 12' },\n        { weight: 14, reps: 12, done: false, prev: '14 kg × 12' },\n      ]},\n    ];\n\n    function buildFromPlan(plan) {\n      return (plan.exercises || []).map(ex => {\n        const count = Math.max(1, parseInt(ex.sets || 3, 10));\n        const baseReps = parseInt(String(ex.reps || '10').replace(/[^\\d].*/, ''), 10) || 10;\n        const w = Number(ex.weight || 0);\n        const sets = Array.from({ length: count }, () => ({\n          weight: w,\n          reps: baseReps,\n          done: false,\n          prev: w > 0 ? `${w} kg × ${baseReps}` : `${baseReps} lần`,\n        }));\n        return { name: ex.name, target: `${count} hiệp × ${ex.reps} lần`, sets };\n      });\n    }\n\n    const params = new URLSearchParams(window.location.search);\n    const isFresh = params.get('fresh') === '1';\n\n    let sessionTitle = 'Ngực & tay sau';\n    let exercises = defaultExercises;\n    let curEx = 0;\n    let elapsedSec = 0;\n\n    try {\n      const savedActive = !isFresh && JSON.parse(localStorage.getItem('phusa_demo_active_session') || 'null');\n      if (savedActive && Array.isArray(savedActive.exercises) && savedActive.exercises.length > 0) {\n        sessionTitle = savedActive.title || sessionTitle;\n        exercises = savedActive.exercises;\n        curEx = savedActive.curEx || 0;\n        elapsedSec = savedActive.elapsedSec || 0;\n      } else {\n        const savedPlan = JSON.parse(localStorage.getItem('phusa_demo_plan') || 'null');\n        if (savedPlan && Array.isArray(savedPlan.exercises) && savedPlan.exercises.length > 0) {\n          sessionTitle = savedPlan.title || sessionTitle;\n          exercises = buildFromPlan(savedPlan);\n        }\n      }\n    } catch {}\n\n    document.getElementById('session-title').textContent = sessionTitle;\n\n    function persistActiveSession() {\n      try {\n        localStorage.setItem('phusa_demo_active_session', JSON.stringify({\n          title: sessionTitle,\n          curEx,\n          elapsedSec,\n          startedAt: Date.now(),\n          exercises,\n        }));\n      } catch {}\n    }\n\n    let restTimer = null;\n    let restLeft = 60;\n    let restTotal = 60;\n\n    const timerEl = document.getElementById('elapsed-timer');\n    const pillTimerEl = document.getElementById('pill-timer');\n    function updateTimerText() {\n      const m = String(Math.floor(elapsedSec / 60)).padStart(2, '0');\n      const s = String(elapsedSec % 60).padStart(2, '0');\n      const t = m + ':' + s;\n      timerEl.textContent = t;\n      if (pillTimerEl) pillTimerEl.textContent = t;\n    }\n    updateTimerText();\n    setInterval(() => {\n      elapsedSec += 1;\n      updateTimerText();\n    }, 1000);\n\n    function startRest() {\n      clearInterval(restTimer);\n      restTotal = 60;\n      restLeft = 60;\n      const banner = document.getElementById('rest-banner');\n      const secEl = document.getElementById('rest-sec');\n      const barEl = document.getElementById('rest-bar');\n      banner.hidden = false;\n      secEl.textContent = restLeft + 's';\n      barEl.style.width = '100%';\n      restTimer = setInterval(() => {\n        if (restLeft > 1) {\n          restLeft -= 1;\n          secEl.textContent = restLeft + 's';\n          barEl.style.width = Math.max(0, Math.round((restLeft / restTotal) * 100)) + '%';\n        } else {\n          clearInterval(restTimer);\n          banner.hidden = true;\n        }\n      }, 1000);\n    }\n\n    document.getElementById('rest-add-btn').addEventListener('click', () => {\n      restLeft += 15;\n      restTotal = Math.max(restTotal, restLeft);\n      document.getElementById('rest-sec').textContent = restLeft + 's';\n      document.getElementById('rest-bar').style.width = Math.min(100, Math.round((restLeft / restTotal) * 100)) + '%';\n    });\n    document.getElementById('rest-skip-btn').addEventListener('click', () => {\n      clearInterval(restTimer);\n      document.getElementById('rest-banner').hidden = true;\n    });\n\n    function renderWorkout() {\n      const ex = exercises[curEx];\n      document.getElementById('cur-ex-name').textContent = ex.name;\n      document.getElementById('cur-ex-target').textContent = 'Mục tiêu: ' + ex.target;\n      document.getElementById('ex-progress-label').textContent = `Bài ${curEx + 1} / ${exercises.length}`;\n\n      const firstOpen = ex.sets.findIndex(s => !s.done);\n      const activeIdx = firstOpen === -1 ? ex.sets.length - 1 : firstOpen;\n      document.getElementById('set-progress-label').textContent = `Hiệp ${activeIdx + 1} / ${ex.sets.length}`;\n\n      const bars = document.getElementById('ex-progress-bars');\n      bars.className = `grid gap-1.5`;\n      bars.style.gridTemplateColumns = `repeat(${exercises.length}, minmax(0, 1fr))`;\n      bars.innerHTML = '';\n      exercises.forEach((_, idx) => {\n        const span = document.createElement('span');\n        span.className = 'h-1.5 rounded-full transition-colors duration-200 ' + (idx <= curEx ? 'bg-light-primary' : 'bg-light-outline');\n        bars.appendChild(span);\n      });\n\n      const nextEx = exercises[(curEx + 1) % exercises.length];\n      document.getElementById('next-ex-name').textContent = nextEx.name;\n\n      const container = document.getElementById('sets-container');\n      container.innerHTML = '';\n\n      ex.sets.forEach((st, idx) => {\n        if (st.done) {\n          const row = document.createElement('div');\n          row.className = 'px-4 py-3 rounded-md bg-light-surface-soil/70 flex items-center justify-between';\n          row.innerHTML = `\n            <div class=\"flex items-center gap-3\">\n              <span class=\"w-5 h-5 rounded-full bg-sage-green text-deep-earth inline-flex items-center justify-center shrink-0\">\n                <svg class=\"check-draw w-3.5 h-3.5\" viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 10.5l3.2 3.2L15 7\"/>\n                </svg>\n              </span>\n              <span class=\"font-medium text-soft-sand tabular-nums\">Hiệp ${idx + 1}</span>\n            </div>\n            <span class=\"font-semibold text-light-on-surface-dark tabular-nums\">${st.weight} kg × ${st.reps} lần</span>\n          `;\n          container.appendChild(row);\n        } else if (idx === activeIdx) {\n          const card = document.createElement('div');\n          card.className = 'p-4 rounded-md bg-light-surface text-light-on-surface flex flex-col gap-3.5';\n          card.innerHTML = `\n            <div class=\"flex items-center justify-between\">\n              <span class=\"font-semibold text-light-primary tabular-nums\">Hiệp ${idx + 1} · Hiện tại</span>\n              <span class=\"text-[13px] font-medium text-light-on-surface-muted tabular-nums\">Lần trước: ${st.prev}</span>\n            </div>\n            <div class=\"grid grid-cols-2 gap-3\">\n              <label class=\"flex flex-col gap-1\">\n                <span class=\"text-[13px] font-medium text-light-on-surface-muted\">Mức tạ (kg)</span>\n                <div class=\"flex items-center justify-between border border-light-outline rounded-sm px-2 h-12\">\n                  <button type=\"button\" data-step=\"w-\" class=\"w-9 h-9 rounded-full hover:bg-light-surface-container font-semibold\">−</button>\n                  <input id=\"active-weight\" type=\"number\" step=\"2.5\" value=\"${st.weight}\" class=\"w-14 text-center font-display text-[20px] font-bold bg-transparent border-0 p-0 focus:ring-0 tabular-nums\">\n                  <button type=\"button\" data-step=\"w+\" class=\"w-9 h-9 rounded-full hover:bg-light-surface-container font-semibold\">+</button>\n                </div>\n              </label>\n              <label class=\"flex flex-col gap-1\">\n                <span class=\"text-[13px] font-medium text-light-on-surface-muted\">Số lần</span>\n                <div class=\"flex items-center justify-between border border-light-outline rounded-sm px-2 h-12\">\n                  <button type=\"button\" data-step=\"r-\" class=\"w-9 h-9 rounded-full hover:bg-light-surface-container font-semibold\">−</button>\n                  <input id=\"active-reps\" type=\"number\" value=\"${st.reps}\" class=\"w-12 text-center font-display text-[20px] font-bold bg-transparent border-0 p-0 focus:ring-0 tabular-nums\">\n                  <button type=\"button\" data-step=\"r+\" class=\"w-9 h-9 rounded-full hover:bg-light-surface-container font-semibold\">+</button>\n                </div>\n              </label>\n            </div>\n            <button type=\"button\" id=\"log-set-btn\" class=\"w-full min-h-[48px] rounded-full bg-light-primary text-light-on-primary font-label text-d5-button inline-flex items-center justify-center gap-2 hover:bg-light-surface-dark transition-colors\">\n              <span class=\"material-symbols-outlined text-[20px]\">check</span>\n              <span>Hoàn thành hiệp ${idx + 1}</span>\n            </button>\n          `;\n          container.appendChild(card);\n\n          card.querySelector('[data-step=\"w-\"]').addEventListener('click', () => {\n            const inp = document.getElementById('active-weight');\n            inp.value = Math.max(0, parseFloat(inp.value || 0) - 2.5);\n          });\n          card.querySelector('[data-step=\"w+\"]').addEventListener('click', () => {\n            const inp = document.getElementById('active-weight');\n            inp.value = parseFloat(inp.value || 0) + 2.5;\n          });\n          card.querySelector('[data-step=\"r-\"]').addEventListener('click', () => {\n            const inp = document.getElementById('active-reps');\n            inp.value = Math.max(1, parseInt(inp.value || 1, 10) - 1);\n          });\n          card.querySelector('[data-step=\"r+\"]').addEventListener('click', () => {\n            const inp = document.getElementById('active-reps');\n            inp.value = parseInt(inp.value || 0, 10) + 1;\n          });\n          card.querySelector('#log-set-btn').addEventListener('click', () => {\n            logActiveSet(\n              parseFloat(document.getElementById('active-weight').value || 0),\n              parseInt(document.getElementById('active-reps').value || 1, 10)\n            );\n          });\n        } else {\n          const upcoming = document.createElement('div');\n          upcoming.className = 'px-4 py-3 rounded-md border border-light-surface-soil flex items-center justify-between text-soft-sand/85';\n          upcoming.innerHTML = `<span class=\"font-medium tabular-nums\">Hiệp ${idx + 1}</span><span class=\"text-[13px] font-medium tabular-nums\">${st.weight} kg × ${st.reps} lần</span>`;\n          container.appendChild(upcoming);\n        }\n      });\n    }\n\n    function logActiveSet(weight, reps) {\n      const ex = exercises[curEx];\n      if (!ex) return;\n      const firstOpen = ex.sets.findIndex(s => !s.done);\n      const activeIdx = firstOpen === -1 ? ex.sets.length - 1 : firstOpen;\n      const st = ex.sets[activeIdx];\n      st.weight = Math.max(0, Number(weight) || 0);\n      st.reps = Math.max(1, parseInt(reps, 10) || 1);\n      st.done = true;\n      persistActiveSession();\n      startRest();\n      renderWorkout();\n    }\n\n    function parseQuickSetInput(raw, fallbackWeight) {\n      const txt = String(raw || '').trim().toLowerCase();\n      if (!txt) return null;\n      const nums = txt.match(/\\d+(?:[.,]\\d+)?/g);\n      if (!nums || nums.length === 0) return null;\n      if (nums.length >= 2) {\n        const w = parseFloat(nums[0].replace(',', '.'));\n        const r = parseInt(nums[1].replace(',', '.'), 10);\n        if (Number.isFinite(w) && w >= 0 && w <= 500 && Number.isFinite(r) && r >= 1 && r <= 100) {\n          return { weight: w, reps: r };\n        }\n        return null;\n      }\n      if (/(lần|lan|rep|cái|cai)/.test(txt)) {\n        const r = parseInt(nums[0].replace(',', '.'), 10);\n        if (Number.isFinite(r) && r >= 1 && r <= 100) {\n          return { weight: Math.max(0, Number(fallbackWeight) || 0), reps: r };\n        }\n      }\n      return null;\n    }\n\n    const quickLogSheet = document.getElementById('quick-log-sheet');\n    const quickLogInput = document.getElementById('quick-log-input');\n    const qlWeight = document.getElementById('ql-weight');\n    const qlReps = document.getElementById('ql-reps');\n    const qlStatus = document.getElementById('ql-status');\n    const qlConfirmBtn = document.getElementById('quick-log-confirm-btn');\n\n    function validateQuickPreview() {\n      const w = parseFloat(qlWeight.value);\n      const r = parseInt(qlReps.value, 10);\n      const valid = Number.isFinite(w) && w >= 0 && Number.isFinite(r) && r >= 1;\n      qlConfirmBtn.disabled = !valid;\n      qlStatus.textContent = valid ? 'Sẵn sàng ghi' : 'Nhập tạ & số lần';\n      qlStatus.classList.toggle('text-dark-olive', valid);\n      qlStatus.classList.toggle('text-light-primary', !valid);\n      return valid;\n    }\n\n    function syncQuickInput(raw) {\n      const ex = exercises[curEx];\n      const firstOpen = ex.sets.findIndex(s => !s.done);\n      const st = ex.sets[firstOpen === -1 ? ex.sets.length - 1 : firstOpen];\n      const parsed = parseQuickSetInput(raw, st ? st.weight : 0);\n      if (parsed) {\n        qlWeight.value = parsed.weight;\n        qlReps.value = parsed.reps;\n      } else if (!String(raw || '').trim()) {\n        qlWeight.value = st ? st.weight : 0;\n        qlReps.value = st ? st.reps : 10;\n      } else {\n        qlWeight.value = '';\n        qlReps.value = '';\n      }\n      validateQuickPreview();\n    }\n\n    document.getElementById('open-quick-log-btn').addEventListener('click', () => {\n      const ex = exercises[curEx];\n      const firstOpen = ex.sets.findIndex(s => !s.done);\n      const st = ex.sets[firstOpen === -1 ? ex.sets.length - 1 : firstOpen];\n      document.getElementById('ql-ex-name').textContent = ex.name;\n      if (!quickLogInput.value.trim()) {\n        qlWeight.value = st ? st.weight : 0;\n        qlReps.value = st ? st.reps : 10;\n      } else {\n        syncQuickInput(quickLogInput.value);\n      }\n      validateQuickPreview();\n      quickLogSheet.hidden = false;\n    });\n    document.getElementById('close-quick-log-btn').addEventListener('click', () => { quickLogSheet.hidden = true; });\n    quickLogSheet.addEventListener('click', e => { if (e.target === quickLogSheet) quickLogSheet.hidden = true; });\n    quickLogInput.addEventListener('input', () => syncQuickInput(quickLogInput.value));\n    qlWeight.addEventListener('input', validateQuickPreview);\n    qlReps.addEventListener('input', validateQuickPreview);\n    document.querySelectorAll('.quick-ex-chip').forEach(chip => {\n      chip.addEventListener('click', () => {\n        quickLogInput.value = chip.dataset.quickEx;\n        syncQuickInput(quickLogInput.value);\n      });\n    });\n    qlConfirmBtn.addEventListener('click', () => {\n      if (!validateQuickPreview()) return;\n      const w = parseFloat(qlWeight.value);\n      const r = parseInt(qlReps.value, 10);\n      quickLogInput.value = '';\n      quickLogSheet.hidden = true;\n      logActiveSet(w, r);\n    });\n\n    document.getElementById('add-set-btn').addEventListener('click', () => {\n      const sets = exercises[curEx].sets;\n      const last = sets[sets.length - 1];\n      sets.push({ weight: last.weight, reps: last.reps, done: false, prev: last.prev });\n      persistActiveSession();\n      renderWorkout();\n    });\n\n    document.getElementById('undo-set-btn').addEventListener('click', () => {\n      const sets = exercises[curEx].sets;\n      for (let i = sets.length - 1; i >= 0; i--) {\n        if (sets[i].done) {\n          sets[i].done = false;\n          break;\n        }\n      }\n      persistActiveSession();\n      renderWorkout();\n    });\n\n    document.getElementById('next-ex-btn').addEventListener('click', () => {\n      curEx = (curEx + 1) % exercises.length;\n      persistActiveSession();\n      renderWorkout();\n    });\n\n    const switchSheet = document.getElementById('switch-sheet');\n    const switchList = document.getElementById('switch-list');\n    document.getElementById('open-switch-btn').addEventListener('click', () => {\n      switchList.innerHTML = '';\n      exercises.forEach((ex, i) => {\n        const btn = document.createElement('button');\n        btn.type = 'button';\n        btn.className = 'w-full py-3.5 flex items-center justify-between text-left hover:bg-light-surface-container/40 px-1';\n        btn.innerHTML = `<span class=\"font-body text-d5-body ${i === curEx ? 'font-bold text-light-primary' : 'text-light-on-surface'}\">${i + 1}. ${ex.name}</span><span class=\"text-[13px] text-light-on-surface-muted tabular-nums\">${ex.sets.filter(s => s.done).length}/${ex.sets.length} hiệp</span>`;\n        btn.addEventListener('click', () => {\n          curEx = i;\n          switchSheet.hidden = true;\n          persistActiveSession();\n          renderWorkout();\n        });\n        switchList.appendChild(btn);\n      });\n      switchSheet.hidden = false;\n    });\n    document.getElementById('close-switch-btn').addEventListener('click', () => { switchSheet.hidden = true; });\n\n    const activeSurface = document.getElementById('active-surface');\n    const minimizedDock = document.getElementById('minimized-dock');\n    const expandPillBtn = document.getElementById('expand-pill-btn');\n\n    document.getElementById('minimize-btn').addEventListener('click', () => {\n      persistActiveSession();\n      const ex = exercises[curEx];\n      document.getElementById('pill-session-title').textContent = sessionTitle;\n      document.getElementById('pill-ex-sub').textContent = `${ex ? ex.name : ''} · Bài ${curEx + 1}/${exercises.length}`;\n      minimizedDock.hidden = false;\n      expandPillBtn.classList.remove('pill-enter');\n      void expandPillBtn.offsetWidth;\n      expandPillBtn.classList.add('pill-enter');\n      activeSurface.classList.remove('is-expanding');\n      activeSurface.classList.add('is-collapsing');\n      setTimeout(() => {\n        activeSurface.classList.remove('is-collapsing');\n        activeSurface.hidden = true;\n      }, 440);\n    });\n\n    expandPillBtn.addEventListener('click', () => {\n      minimizedDock.hidden = true;\n      activeSurface.hidden = false;\n      activeSurface.classList.remove('is-collapsing', 'is-expanding');\n      void activeSurface.offsetWidth;\n      activeSurface.classList.add('is-expanding');\n    });\n\n    const finishSheet = document.getElementById('finish-sheet');\n    document.getElementById('finish-btn').addEventListener('click', () => {\n      let doneSets = 0;\n      let totalSets = 0;\n      let totalVol = 0;\n      exercises.forEach(ex => ex.sets.forEach(s => {\n        totalSets += 1;\n        if (s.done) {\n          doneSets += 1;\n          totalVol += s.weight * s.reps;\n        }\n      }));\n      const hasLogged = doneSets > 0;\n      const displayTime = hasLogged && elapsedSec >= 60 ? timerEl.textContent : '45:00';\n      const displaySets = hasLogged ? `${doneSets}/${totalSets}` : `${totalSets}/${totalSets}`;\n      const displayVol = hasLogged && totalVol > 0 ? totalVol.toLocaleString('vi-VN') + ' kg' : '4.340 kg';\n      document.getElementById('sum-time').textContent = displayTime;\n      document.getElementById('sum-sets').textContent = displaySets;\n      document.getElementById('sum-vol').textContent = displayVol;\n      finishSheet.hidden = false;\n    });\n    document.getElementById('close-finish-btn').addEventListener('click', () => { finishSheet.hidden = true; });\n    document.getElementById('save-session-btn').addEventListener('click', () => {\n      let doneSets = 0;\n      let totalVol = 0;\n      exercises.forEach(ex => ex.sets.forEach(s => {\n        if (s.done) {\n          doneSets += 1;\n          totalVol += s.weight * s.reps;\n        }\n      }));\n      try {\n        localStorage.removeItem('phusa_demo_active_session');\n        const history = JSON.parse(localStorage.getItem('phusa_demo_completed_sessions') || '[]');\n        history.unshift({\n          title: sessionTitle,\n          duration: timerEl.textContent,\n          sets: doneSets,\n          volume: totalVol,\n          date: 'Hôm nay',\n          exercises: exercises.filter(ex => ex.sets.some(s => s.done)),\n        });\n        localStorage.setItem('phusa_demo_completed_sessions', JSON.stringify(history.slice(0, 10)));\n      } catch {}\n      window.location.href = '../progress-tab/ProgressTab.html';\n    });\n\n    renderWorkout();"
  },
  "workout-detail": {
    ...{"id":"workout-detail","dir":"workout-detail","file":"WorkoutDetail.html","label":"Chi tiết buổi tập","group":"Đặt lịch & Tập luyện","mode":"member","hasNav":false,"url":"phusa.vn/chi-tiet-buoi-tap"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative">

    <!-- Header -->
    <header class="shrink-0 px-gutter-lg pt-gutter-xl pb-gutter-md flex items-center justify-between gap-gutter-md">
      <a
        href="javascript:history.back()"
        aria-label="Quay lại"
        class="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline bg-light-surface text-light-on-surface hover:bg-light-surface-container"
      >
        <span class="material-symbols-outlined text-d5-workout" aria-hidden="true">arrow_back</span>
      </a>
      <h1 class="font-section text-d5-section text-light-on-surface">Chi tiết buổi tập</h1>
      <div class="w-11 h-11" aria-hidden="true"></div>
    </header>

    <main class="app-main px-gutter-lg pb-6 flex flex-col gap-gutter-xl">

      <!-- Summary Card -->
      <section class="relative overflow-hidden bg-light-surface-dark text-light-on-surface-dark rounded-lg p-gutter-lg flex flex-col gap-gutter-md shadow-md">
        <svg aria-hidden="true" viewBox="0 0 330 160" fill="none" class="absolute inset-0 w-full h-full pointer-events-none opacity-60">
          <path d="M-16 36C68 12 142 70 228 34C282 12 316 24 350 16" stroke="#503626" stroke-width="1.5"/>
          <path d="M-16 120C80 92 164 152 254 116C302 94 330 106 350 98" stroke="#D49A73" stroke-width="1"/>
        </svg>
        <div class="relative flex flex-col gap-1">
          <span id="wd-date" class="text-d5-support font-semibold text-natural-clay tabular-nums">Thứ 6 · 25/12/2026</span>
          <h2 id="wd-title" class="font-display text-[26px] leading-[32px] font-bold text-light-on-surface-dark">Lưng &amp; tay trước</h2>
        </div>
        <div class="relative grid grid-cols-3 gap-2 pt-2 border-t border-light-surface-soil tabular-nums">
          <div class="flex flex-col">
            <span class="text-[12px] font-medium text-soft-sand">Thời lượng</span>
            <span id="wd-duration" class="font-section text-[18px] font-bold">48 phút</span>
          </div>
          <div class="flex flex-col">
            <span class="text-[12px] font-medium text-soft-sand">Số bài</span>
            <span id="wd-count" class="font-section text-[18px] font-bold">4 bài</span>
          </div>
          <div class="flex flex-col">
            <span class="text-[12px] font-medium text-soft-sand">Tổng tạ</span>
            <span id="wd-volume" class="font-section text-[18px] font-bold">4.620 kg</span>
          </div>
        </div>
      </section>

      <!-- Exercise Breakdown with Previous Comparison -->
      <section class="flex flex-col gap-gutter-sm">
        <h3 class="font-section text-d5-section text-light-on-surface">Chi tiết từng bài</h3>
        <div id="wd-exercises" class="flex flex-col divide-y divide-light-outline/80"></div>
      </section>

    </main>

    <!-- Fixed Bottom Actions Inside Shell -->
    <div class="shrink-0 w-full bg-light-surface/95 backdrop-blur border-t border-light-outline px-gutter-lg py-3 flex items-center gap-3 z-20">
      <button type="button" id="wd-save-btn" class="flex-1 min-h-[48px] rounded-full border border-light-outline bg-light-surface text-light-on-surface font-label text-d5-button hover:bg-light-surface-container">
        Lưu vào lịch sử
      </button>
      <a href="../active-workout/ActiveWorkout.html?fresh=1" class="flex-1 min-h-[48px] rounded-full bg-light-primary text-light-on-primary font-label text-d5-button inline-flex items-center justify-center gap-1.5 hover:bg-light-surface-dark">
        <span>Tập lại buổi này</span>
        <span class="material-symbols-outlined text-[18px]" aria-hidden="true">replay</span>
      </a>
    </div>

  </div>`,
    script: "const sessions = {\n      'lung-tay-truoc': {\n        title: 'Lưng & tay trước',\n        date: 'Thứ 6 · 25/12/2026',\n        duration: '48 phút',\n        exercises: [\n          { name: 'Kéo xà rộng tay', sets: 4, reps: 10, kg: 55, prev: 'Lần trước: 52,5 kg' },\n          { name: 'Chèo tạ đòn cúi người', sets: 3, reps: 10, kg: 50, prev: 'Lần trước: 47,5 kg' },\n          { name: 'Cuốn tạ đòn EZ', sets: 3, reps: 10, kg: 20, prev: 'Lần trước: 20 kg' },\n          { name: 'Kéo mặt dây thừng', sets: 4, reps: 8, kg: 10, prev: 'Lần trước: 10 kg' },\n        ],\n      },\n      'chan-vai': {\n        title: 'Chân & vai',\n        date: 'Thứ 4 · 23/12/2026',\n        duration: '52 phút',\n        exercises: [\n          { name: 'Squat tạ đòn', sets: 4, reps: 8, kg: 80, prev: 'Lần trước: 75 kg' },\n          { name: 'Đạp đùi máy nghiêng', sets: 3, reps: 10, kg: 80, prev: 'Lần trước: 75 kg' },\n          { name: 'Đẩy vai tạ đơn ngồi', sets: 4, reps: 10, kg: 16, prev: 'Lần trước: 14 kg' },\n          { name: 'Dang tay tạ đơn vai giữa', sets: 3, reps: 10, kg: 8, prev: 'Lần trước: 8 kg' },\n        ],\n      },\n      'nguc-tay-sau': {\n        title: 'Ngực & tay sau',\n        date: 'Thứ 2 · 21/12/2026',\n        duration: '45 phút',\n        exercises: [\n          { name: 'Đẩy tạ đòn ghế phẳng', sets: 4, reps: 10, kg: 60, prev: 'Lần trước: 57,5 kg' },\n          { name: 'Đẩy tạ đơn ghế dốc trên', sets: 3, reps: 10, kg: 22, prev: 'Lần trước: 20 kg' },\n          { name: 'Ép ngực với máy cáp', sets: 4, reps: 10, kg: 20, prev: 'Lần trước: 18 kg' },\n          { name: 'Kéo cáp dây thừng tay sau', sets: 4, reps: 12, kg: 10, prev: 'Lần trước: 10 kg' },\n        ],\n      },\n    };\n\n    const params = new URLSearchParams(window.location.search);\n    const key = params.get('session') || 'lung-tay-truoc';\n    const data = sessions[key] || sessions['lung-tay-truoc'];\n\n    const totalVolume = data.exercises.reduce((sum, ex) => sum + ex.sets * ex.reps * ex.kg, 0);\n\n    document.getElementById('wd-date').textContent = data.date;\n    document.getElementById('wd-title').textContent = data.title;\n    document.getElementById('wd-duration').textContent = data.duration;\n    document.getElementById('wd-count').textContent = `${data.exercises.length} bài`;\n    document.getElementById('wd-volume').textContent = `${totalVolume.toLocaleString('vi-VN')} kg`;\n\n    const exWrap = document.getElementById('wd-exercises');\n    data.exercises.forEach((ex, i) => {\n      const subVol = ex.sets * ex.reps * ex.kg;\n      const row = document.createElement('div');\n      row.className = 'py-3.5 flex items-center justify-between gap-gutter-md';\n      row.innerHTML = `\n        <div class=\"flex flex-col gap-0.5\">\n          <span class=\"font-body text-d5-body font-medium text-light-on-surface\">${i + 1}. ${ex.name}</span>\n          <span class=\"text-d5-support font-medium text-light-on-surface-muted tabular-nums\">${ex.sets} × ${ex.reps} lần · ${ex.kg} kg (${subVol.toLocaleString('vi-VN')} kg)</span>\n        </div>\n        <span class=\"text-[13px] font-medium text-dark-olive tabular-nums shrink-0\">${ex.prev}</span>\n      `;\n      exWrap.appendChild(row);\n    });\n\n    const saveBtn = document.getElementById('wd-save-btn');\n    saveBtn.addEventListener('click', () => {\n      saveBtn.textContent = 'Đã lưu vào lịch sử';\n      saveBtn.classList.add('text-dark-olive', 'border-sage-green');\n      setTimeout(() => {\n        window.location.href = '../progress-tab/ProgressTab.html';\n      }, 500);\n    });"
  },
  "progress-tab": {
    ...{"id":"progress-tab","dir":"progress-tab","file":"ProgressTab.html","label":"Tiến độ","group":"Đặt lịch & Tập luyện","mode":"member","hasNav":true,"navTab":"progress-tab","url":"phusa.vn/tien-do"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative">

    <!-- Header -->
    <header class="shrink-0 px-gutter-lg pt-gutter-xl pb-gutter-md flex items-center justify-between gap-gutter-md">
      <h1 class="font-display text-d5-greeting text-light-on-surface">Tiến độ</h1>
      <span class="px-3 py-1.5 rounded-full bg-light-surface-container/70 text-[13px] font-semibold text-light-on-surface tabular-nums">Tháng 12/2026</span>
    </header>

    <main class="app-main px-gutter-lg pb-nav-clearance flex flex-col gap-gutter-xl">

      <!-- Monthly Summary & Week Dec 21-27 (Demo Sat 26/12/2026) -->
      <section class="bg-light-surface-dark text-light-on-surface-dark rounded-lg p-gutter-lg flex flex-col gap-gutter-md shadow-md">
        <div class="flex items-end justify-between gap-gutter-md">
          <div class="flex flex-col gap-1">
            <span class="text-d5-support font-medium text-soft-sand">Số buổi tháng này</span>
            <div class="flex items-baseline gap-2 tabular-nums">
              <span class="font-display text-d5-hero text-light-on-surface-dark">16</span>
              <span class="text-d5-support font-medium text-natural-clay">buổi</span>
            </div>
          </div>
          <div class="text-right flex flex-col gap-0.5 tabular-nums">
            <span class="text-[13px] font-medium text-soft-sand">Tổng thời gian</span>
            <span class="font-section text-d5-workout text-light-on-surface-dark">12 giờ 40 phút</span>
          </div>
        </div>

        <!-- Weekly Calendar Dec 21–27 -->
        <div class="pt-3 border-t border-light-surface-soil flex flex-col gap-2.5">
          <div class="flex items-center justify-between text-[13px] font-medium text-soft-sand tabular-nums">
            <span>Tuần 21/12 – 27/12</span>
            <span>3 / 5 buổi</span>
          </div>
          <div class="grid grid-cols-7 gap-1.5 text-center">
            <div class="flex flex-col items-center gap-1.5">
              <span class="text-[12px] font-medium text-soft-sand">T2</span>
              <span class="w-9 h-9 rounded-full bg-sage-green text-charcoal text-[13px] font-bold inline-flex items-center justify-center" title="21/12 Đã tập">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">check</span>
              </span>
            </div>
            <div class="flex flex-col items-center gap-1.5">
              <span class="text-[12px] font-medium text-soft-sand">T3</span>
              <span class="w-9 h-9 rounded-full bg-light-surface-soil text-soft-sand/75 text-[13px] font-medium inline-flex items-center justify-center tabular-nums">22</span>
            </div>
            <div class="flex flex-col items-center gap-1.5">
              <span class="text-[12px] font-medium text-soft-sand">T4</span>
              <span class="w-9 h-9 rounded-full bg-sage-green text-charcoal text-[13px] font-bold inline-flex items-center justify-center" title="23/12 Đã tập">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">check</span>
              </span>
            </div>
            <div class="flex flex-col items-center gap-1.5">
              <span class="text-[12px] font-medium text-soft-sand">T5</span>
              <span class="w-9 h-9 rounded-full bg-light-surface-soil text-soft-sand/75 text-[13px] font-medium inline-flex items-center justify-center tabular-nums">24</span>
            </div>
            <div class="flex flex-col items-center gap-1.5">
              <span class="text-[12px] font-medium text-soft-sand">T6</span>
              <span class="w-9 h-9 rounded-full bg-sage-green text-charcoal text-[13px] font-bold inline-flex items-center justify-center" title="25/12 Đã tập">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">check</span>
              </span>
            </div>
            <div class="flex flex-col items-center gap-1.5">
              <span class="text-[12px] font-semibold text-natural-clay">T7</span>
              <span class="w-9 h-9 rounded-full border-2 border-natural-clay text-light-on-surface-dark text-[13px] font-bold inline-flex items-center justify-center tabular-nums" title="Hôm nay 26/12">26</span>
            </div>
            <div class="flex flex-col items-center gap-1.5">
              <span class="text-[12px] font-medium text-soft-sand">CN</span>
              <span class="w-9 h-9 rounded-full bg-light-surface-soil/50 text-soft-sand/60 text-[13px] font-medium inline-flex items-center justify-center tabular-nums">27</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Weekly Volume Chart (Proportional heights from zero) -->
      <section class="flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between">
          <h2 class="font-section text-d5-section text-light-on-surface">Khối lượng tạ theo tuần</h2>
          <span class="text-d5-support font-medium text-light-on-surface-muted tabular-nums">Đơn vị: tấn</span>
        </div>

        <div class="p-gutter-lg rounded-lg border border-light-outline bg-light-surface flex flex-col gap-gutter-md">
          <div class="flex items-baseline justify-between">
            <span class="font-display text-[28px] font-bold text-light-on-surface tabular-nums">14,8 tấn</span>
            <span class="text-[13px] font-semibold text-dark-olive tabular-nums">+8% so với tuần trước</span>
          </div>

          <!-- Proportional Bar Chart (from 0 to 16t max scale -> 11.2=70%, 12.9=80.6%, 13.7=85.6%, 14.8=92.5%) -->
          <div class="grid grid-cols-4 gap-3 pt-2">
            <div class="flex flex-col items-center gap-1.5">
              <span class="text-[12px] font-medium text-light-on-surface-muted tabular-nums">11,2</span>
              <div class="w-full h-28 flex items-end border-b border-light-outline">
                <div data-bar-grow class="w-full rounded-t-sm bg-light-surface-container" style="height: 70%;"></div>
              </div>
              <span class="text-[12px] font-medium text-light-on-surface-muted">Tuần 1</span>
            </div>
            <div class="flex flex-col items-center gap-1.5">
              <span class="text-[12px] font-medium text-light-on-surface-muted tabular-nums">12,9</span>
              <div class="w-full h-28 flex items-end border-b border-light-outline">
                <div data-bar-grow class="w-full rounded-t-sm bg-light-surface-container" style="height: 80.6%;"></div>
              </div>
              <span class="text-[12px] font-medium text-light-on-surface-muted">Tuần 2</span>
            </div>
            <div class="flex flex-col items-center gap-1.5">
              <span class="text-[12px] font-medium text-light-on-surface-muted tabular-nums">13,7</span>
              <div class="w-full h-28 flex items-end border-b border-light-outline">
                <div data-bar-grow class="w-full rounded-t-sm bg-light-surface-container" style="height: 85.6%;"></div>
              </div>
              <span class="text-[12px] font-medium text-light-on-surface-muted">Tuần 3</span>
            </div>
            <div class="flex flex-col items-center gap-1.5">
              <span class="text-[12px] font-semibold text-light-primary tabular-nums">14,8</span>
              <div class="w-full h-28 flex items-end border-b border-light-outline">
                <div data-bar-grow class="w-full rounded-t-sm bg-light-primary" style="height: 92.5%;"></div>
              </div>
              <span class="text-[12px] font-semibold text-light-on-surface">Tuần này</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Interactive Exercise Strength Trend -->
      <section class="flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-section text-d5-section text-light-on-surface">Xu hướng sức mạnh</h2>
        </div>

        <div class="shrink-0 flex gap-2 overflow-x-auto pb-1">
          <button type="button" data-trend="bench" class="trend-btn shrink-0 min-h-[38px] px-3.5 rounded-full bg-light-surface-dark text-light-on-surface-dark text-[13px] font-semibold">Đẩy tạ đòn</button>
          <button type="button" data-trend="squat" class="trend-btn shrink-0 min-h-[38px] px-3.5 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-[13px] font-medium">Squat tạ đòn</button>
          <button type="button" data-trend="row" class="trend-btn shrink-0 min-h-[38px] px-3.5 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-[13px] font-medium">Chèo tạ đòn</button>
        </div>

        <div class="p-gutter-lg rounded-lg border border-light-outline bg-light-surface flex flex-col gap-3">
          <div class="flex items-baseline justify-between">
            <span id="trend-current" class="font-display text-[26px] font-bold text-light-on-surface tabular-nums">60 kg</span>
            <span id="trend-delta" class="text-[13px] font-semibold text-dark-olive tabular-nums">+5 kg trong 4 tuần</span>
          </div>
          <div id="trend-bars" class="grid grid-cols-4 gap-3 pt-1"></div>
        </div>
      </section>

      <!-- Workout History (Links to Workout Detail; 4.620 + 5.840 + 4.340 = 14.800 kg) -->
      <section class="flex flex-col gap-gutter-sm">
        <h2 class="font-section text-d5-section text-light-on-surface">Lịch sử tập luyện</h2>
        <div id="history-list" class="flex flex-col divide-y divide-light-outline/70">
          <a href="../workout-detail/WorkoutDetail.html?session=lung-tay-truoc" class="py-3.5 flex items-center justify-between gap-gutter-md hover:bg-light-surface-container/30">
            <div class="flex flex-col gap-0.5">
              <span class="font-body text-d5-body text-light-on-surface">Lưng &amp; tay trước</span>
              <span class="text-d5-support font-medium text-light-on-surface-muted tabular-nums">Thứ 6, 25/12 · 48 phút · 4 bài</span>
            </div>
            <div class="flex items-center gap-1.5">
              <span class="text-[13px] font-semibold text-light-on-surface tabular-nums">4.620 kg</span>
              <span class="material-symbols-outlined text-light-on-surface-muted text-[20px]" aria-hidden="true">chevron_right</span>
            </div>
          </a>
          <a href="../workout-detail/WorkoutDetail.html?session=chan-vai" class="py-3.5 flex items-center justify-between gap-gutter-md hover:bg-light-surface-container/30">
            <div class="flex flex-col gap-0.5">
              <span class="font-body text-d5-body text-light-on-surface">Chân &amp; vai</span>
              <span class="text-d5-support font-medium text-light-on-surface-muted tabular-nums">Thứ 4, 23/12 · 52 phút · 4 bài</span>
            </div>
            <div class="flex items-center gap-1.5">
              <span class="text-[13px] font-semibold text-light-on-surface tabular-nums">5.840 kg</span>
              <span class="material-symbols-outlined text-light-on-surface-muted text-[20px]" aria-hidden="true">chevron_right</span>
            </div>
          </a>
          <a href="../workout-detail/WorkoutDetail.html?session=nguc-tay-sau" class="py-3.5 flex items-center justify-between gap-gutter-md hover:bg-light-surface-container/30">
            <div class="flex flex-col gap-0.5">
              <span class="font-body text-d5-body text-light-on-surface">Ngực &amp; tay sau</span>
              <span class="text-d5-support font-medium text-light-on-surface-muted tabular-nums">Thứ 2, 21/12 · 45 phút · 4 bài</span>
            </div>
            <div class="flex items-center gap-1.5">
              <span class="text-[13px] font-semibold text-light-on-surface tabular-nums">4.340 kg</span>
              <span class="material-symbols-outlined text-light-on-surface-muted text-[20px]" aria-hidden="true">chevron_right</span>
            </div>
          </a>
        </div>
      </section>

    </main>



  </div>`,
    script: "const trendData = {\n      bench: {\n        current: '60 kg',\n        delta: '+5 kg trong 4 tuần',\n        points: [\n          { label: '05/12', val: 55, text: '55' },\n          { label: '12/12', val: 57.5, text: '57,5' },\n          { label: '19/12', val: 57.5, text: '57,5' },\n          { label: '26/12', val: 60, text: '60' },\n        ],\n      },\n      squat: {\n        current: '80 kg',\n        delta: '+10 kg trong 4 tuần',\n        points: [\n          { label: '02/12', val: 70, text: '70' },\n          { label: '09/12', val: 75, text: '75' },\n          { label: '16/12', val: 77.5, text: '77,5' },\n          { label: '23/12', val: 80, text: '80' },\n        ],\n      },\n      row: {\n        current: '65 kg',\n        delta: '+7,5 kg trong 4 tuần',\n        points: [\n          { label: '04/12', val: 57.5, text: '57,5' },\n          { label: '11/12', val: 60, text: '60' },\n          { label: '18/12', val: 62.5, text: '62,5' },\n          { label: '25/12', val: 65, text: '65' },\n        ],\n      },\n    };\n\n    function renderTrend(key) {\n      const d = trendData[key];\n      document.getElementById('trend-current').textContent = d.current;\n      document.getElementById('trend-delta').textContent = d.delta;\n      const maxVal = Math.max(...d.points.map(p => p.val));\n      const wrap = document.getElementById('trend-bars');\n      wrap.innerHTML = '';\n\n      d.points.forEach((p, idx) => {\n        const pct = Math.round((p.val / (maxVal * 1.08)) * 100);\n        const isLast = idx === d.points.length - 1;\n        const col = document.createElement('div');\n        col.className = 'flex flex-col items-center gap-1.5';\n        col.innerHTML = `\n          <span class=\"text-[12px] ${isLast ? 'font-semibold text-light-primary' : 'font-medium text-light-on-surface-muted'} tabular-nums\">${p.text}</span>\n          <div class=\"w-full h-20 flex items-end border-b border-light-outline\">\n            <div class=\"w-full rounded-t-sm ${isLast ? 'bg-light-primary' : 'bg-light-surface-container'}\" style=\"height: ${pct}%;\"></div>\n          </div>\n          <span class=\"text-[12px] ${isLast ? 'font-semibold text-light-on-surface' : 'font-medium text-light-on-surface-muted'} tabular-nums\">${p.label}</span>\n        `;\n        wrap.appendChild(col);\n      });\n    }\n\n    document.querySelectorAll('.trend-btn').forEach(btn => {\n      btn.addEventListener('click', () => {\n        const key = btn.dataset.trend;\n        document.querySelectorAll('.trend-btn').forEach(b => {\n          const on = b.dataset.trend === key;\n          b.className = on\n            ? 'trend-btn shrink-0 min-h-[38px] px-3.5 rounded-full bg-light-surface-dark text-light-on-surface-dark text-[13px] font-semibold'\n            : 'trend-btn shrink-0 min-h-[38px] px-3.5 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-[13px] font-medium';\n        });\n        renderTrend(key);\n      });\n    });\n\n    renderTrend('bench');"
  },
  "profile-tab": {
    ...{"id":"profile-tab","dir":"profile-tab","file":"ProfileTab.html","label":"Cá nhân","group":"Tài khoản & Thanh toán","mode":"member","hasNav":true,"navTab":"profile-tab","url":"phusa.vn/ca-nhan"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative">

    <!-- Header -->
    <header class="shrink-0 px-gutter-lg pt-gutter-xl pb-gutter-md flex items-center justify-between gap-gutter-md">
      <h1 class="font-display text-d5-greeting text-light-on-surface">Cá nhân</h1>
      <a
        href="../notifications/Notifications.html"
        aria-label="Thông báo"
        class="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline bg-light-surface text-light-on-surface hover:bg-light-surface-container"
      >
        <span class="material-symbols-outlined text-d5-workout" aria-hidden="true">notifications</span>
      </a>
    </header>

    <main class="app-main px-gutter-lg pb-nav-clearance flex flex-col gap-gutter-xl">

      <!-- Member Info Row -->
      <section class="shrink-0 flex items-center justify-between gap-gutter-md">
        <div class="flex items-center gap-gutter-md">
          <img
            src="./images/member_avatar_hai.webp"
            alt="Ảnh đại diện Hải"
            class="w-16 h-16 rounded-full object-cover border border-light-outline shrink-0"
          >
          <div class="flex flex-col gap-0.5">
            <h2 class="font-section text-[22px] font-bold text-light-on-surface">Hải</h2>
            <span class="text-d5-support font-medium text-light-on-surface-muted tabular-nums">ID: PS-2026-0842 · <span id="body-metrics-label">174 cm · 68 kg</span></span>
          </div>
        </div>
        <button type="button" id="open-edit-btn" class="min-h-[40px] px-3.5 rounded-full border border-light-outline text-[13px] font-semibold text-light-on-surface hover:bg-light-surface-container">
          Sửa
        </button>
      </section>

      <!-- Membership Plan Card -->
      <section class="shrink-0 relative overflow-hidden bg-light-surface-dark text-light-on-surface-dark rounded-lg p-gutter-lg flex flex-col gap-gutter-md shadow-md">
        <svg aria-hidden="true" viewBox="0 0 330 200" fill="none" class="absolute inset-0 w-full h-full pointer-events-none opacity-60">
          <path d="M-16 40C68 14 142 74 228 36C282 14 316 28 350 18" stroke="#503626" stroke-width="1.5"/>
          <path d="M-16 140C80 112 164 176 254 136C302 114 330 126 350 118" stroke="#D49A73" stroke-width="1"/>
        </svg>

        <div class="relative flex items-center justify-between">
          <span class="text-d5-support font-semibold text-natural-clay">Gói Premium</span>
          <span class="px-2.5 py-1 rounded-full bg-sage-green/20 text-sage-green text-[12px] font-semibold">Đang hoạt động</span>
        </div>

        <div class="relative flex items-center gap-3 tabular-nums">
          <span class="font-display text-d5-hero text-light-on-surface-dark leading-none">24</span>
          <div id="profile-expiry-text" class="flex flex-col gap-0.5">
            <span class="text-[15px] font-semibold text-light-on-surface-dark leading-tight">ngày còn lại</span>
            <span class="text-[13px] font-medium text-soft-sand/85 leading-tight">Hạn 19/01/2027</span>
          </div>
        </div>

        <div class="relative flex items-center gap-3 pt-1">
          <a
            href="../renewal/Renewal.html"
            class="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 bg-light-surface text-light-surface-dark rounded-full px-5 font-label text-d5-button hover:bg-light-surface-container"
          >
            <span>Gia hạn</span>
          </a>
          <a
            href="../qr-pass/QRPass.html"
            class="flex-1 min-h-[48px] px-4 inline-flex items-center justify-center gap-2 rounded-full border border-light-surface-soil text-soft-sand font-label text-d5-button hover:bg-light-surface-soil"
          >
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">qr_code_2</span>
            <span>Hiện mã QR</span>
          </a>
        </div>
      </section>

      <!-- Payment History (Tap to Receipt Detail) -->
      <section class="shrink-0 flex flex-col gap-gutter-sm">
        <h3 class="font-section text-d5-section text-light-on-surface">Lịch sử thanh toán</h3>
        <div class="flex flex-col divide-y divide-light-outline/70">
          <button type="button" data-receipt="0" class="receipt-row w-full py-3.5 flex items-center justify-between gap-gutter-md text-left hover:bg-light-surface-container/30">
            <div class="flex flex-col gap-0.5">
              <span class="font-body text-d5-body text-light-on-surface">Gói Premium · 3 tháng</span>
              <span class="text-d5-support font-medium text-light-on-surface-muted tabular-nums">19/10/2026 · VietQR</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="font-semibold text-light-on-surface tabular-nums">2.400.000đ</span>
              <span class="material-symbols-outlined text-light-on-surface-muted text-[20px]" aria-hidden="true">chevron_right</span>
            </div>
          </button>

          <button type="button" data-receipt="1" class="receipt-row w-full py-3.5 flex items-center justify-between gap-gutter-md text-left hover:bg-light-surface-container/30">
            <div class="flex flex-col gap-0.5">
              <span class="font-body text-d5-body text-light-on-surface">Gói Premium · 1 tháng</span>
              <span class="text-d5-support font-medium text-light-on-surface-muted tabular-nums">19/09/2026 · VietQR</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="font-semibold text-light-on-surface tabular-nums">900.000đ</span>
              <span class="material-symbols-outlined text-light-on-surface-muted text-[20px]" aria-hidden="true">chevron_right</span>
            </div>
          </button>
        </div>
      </section>

      <!-- Account Actions -->
      <section class="shrink-0 flex flex-col divide-y divide-light-outline/70 border-t border-light-outline/70">
        <button type="button" id="open-visits-btn" class="w-full min-h-[52px] py-3 flex items-center justify-between text-left hover:bg-light-surface-container/30">
          <span class="font-body text-d5-body text-light-on-surface">Lịch sử ra vào phòng tập</span>
          <span class="material-symbols-outlined text-light-on-surface-muted" aria-hidden="true">chevron_right</span>
        </button>
        <button type="button" id="open-notif-btn" class="w-full min-h-[52px] py-3 flex items-center justify-between text-left hover:bg-light-surface-container/30">
          <span class="font-body text-d5-body text-light-on-surface">Cài đặt thông báo</span>
          <span class="material-symbols-outlined text-light-on-surface-muted" aria-hidden="true">chevron_right</span>
        </button>
        <div class="min-h-[52px] py-3 flex items-center justify-between">
          <span class="font-body text-d5-body text-light-on-surface">Giờ mở cửa Phù Sa</span>
          <span class="text-d5-support font-medium text-light-on-surface-muted tabular-nums">05:30 – 22:00</span>
        </div>
        <a href="../auth/Auth.html" class="min-h-[52px] py-3 flex items-center justify-between text-light-primary font-semibold hover:bg-light-surface-container/30">
          <span>Đăng xuất</span>
          <span class="material-symbols-outlined text-[20px]" aria-hidden="true">logout</span>
        </a>
      </section>

    </main>

    <!-- Edit Profile Sheet -->
    <div id="edit-sheet" hidden class="sheet-scrim absolute inset-0 z-40 flex items-end justify-center bg-charcoal/45">
      <div class="sheet-panel w-full max-w-md bg-light-surface rounded-t-[28px] p-gutter-xl flex flex-col gap-gutter-md shadow-xl">
        <div class="flex items-center justify-between">
          <h2 class="font-section text-d5-section text-light-on-surface">Chỉ số cơ thể</h2>
          <button type="button" class="close-sheet w-10 h-10 rounded-full hover:bg-light-surface-container flex items-center justify-center"><span class="material-symbols-outlined">close</span></button>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <label class="flex flex-col gap-1">
            <span class="text-[13px] font-medium text-light-on-surface-muted">Chiều cao (cm)</span>
            <input id="input-height" type="number" value="174" class="min-h-[46px] px-3 rounded-sm border border-light-outline bg-light-surface font-semibold tabular-nums">
          </label>
          <label class="flex flex-col gap-1">
            <span class="text-[13px] font-medium text-light-on-surface-muted">Cân nặng (kg)</span>
            <input id="input-weight" type="number" value="68" class="min-h-[46px] px-3 rounded-sm border border-light-outline bg-light-surface font-semibold tabular-nums">
          </label>
        </div>
        <button type="button" id="save-profile-btn" class="w-full min-h-[48px] rounded-full bg-light-primary text-light-on-primary font-label text-d5-button">Lưu thông tin</button>
      </div>
    </div>

    <!-- Visit History Sheet -->
    <div id="visits-sheet" hidden class="sheet-scrim absolute inset-0 z-40 flex items-end justify-center bg-charcoal/45">
      <div class="sheet-panel w-full max-w-md bg-light-surface rounded-t-[28px] p-gutter-xl flex flex-col gap-gutter-md shadow-xl">
        <div class="flex items-center justify-between">
          <h2 class="font-section text-d5-section text-light-on-surface">Lịch sử ra vào</h2>
          <button type="button" class="close-sheet w-10 h-10 rounded-full hover:bg-light-surface-container flex items-center justify-center"><span class="material-symbols-outlined">close</span></button>
        </div>
        <div class="flex flex-col divide-y divide-light-outline/70 text-[15px] tabular-nums">
          <div class="py-3 flex justify-between"><span class="font-medium">Thứ 6, 25/12/2026</span><span class="text-dark-olive font-semibold">Vào 18:02</span></div>
          <div class="py-3 flex justify-between"><span class="font-medium">Thứ 4, 23/12/2026</span><span class="text-dark-olive font-semibold">Vào 17:45</span></div>
          <div class="py-3 flex justify-between"><span class="font-medium">Thứ 2, 21/12/2026</span><span class="text-dark-olive font-semibold">Vào 18:15</span></div>
        </div>
      </div>
    </div>

    <!-- Receipt Detail Sheet -->
    <div id="receipt-sheet" hidden class="sheet-scrim absolute inset-0 z-40 flex items-end justify-center bg-charcoal/45">
      <div class="sheet-panel w-full max-w-md bg-light-surface rounded-t-[28px] p-gutter-xl flex flex-col gap-gutter-md shadow-xl">
        <div class="flex items-center justify-between">
          <h2 class="font-section text-d5-section text-light-on-surface">Biên lai thanh toán</h2>
          <button type="button" class="close-sheet w-10 h-10 rounded-full hover:bg-light-surface-container flex items-center justify-center"><span class="material-symbols-outlined">close</span></button>
        </div>
        <div id="receipt-body" class="p-4 rounded-md bg-light-surface-container/40 border border-light-outline flex flex-col gap-2 text-[14px] tabular-nums"></div>
      </div>
    </div>

    <!-- Notification Settings Sheet -->
    <div id="notif-sheet" hidden class="sheet-scrim absolute inset-0 z-40 flex items-end justify-center bg-charcoal/45">
      <div class="sheet-panel w-full max-w-md bg-light-surface rounded-t-[28px] p-gutter-xl flex flex-col gap-gutter-md shadow-xl">
        <div class="flex items-center justify-between">
          <h2 class="font-section text-d5-section text-light-on-surface">Cài đặt thông báo</h2>
          <button type="button" class="close-sheet w-10 h-10 rounded-full hover:bg-light-surface-container flex items-center justify-center"><span class="material-symbols-outlined">close</span></button>
        </div>
        <label class="py-2 flex items-center justify-between cursor-pointer">
          <span class="font-body text-d5-body">Nhắc lịch tập hằng ngày</span>
          <input type="checkbox" checked class="w-5 h-5 rounded text-light-primary focus:ring-0">
        </label>
        <label class="py-2 flex items-center justify-between cursor-pointer">
          <span class="font-body text-d5-body">Thông báo bảo trì phòng tập</span>
          <input type="checkbox" checked class="w-5 h-5 rounded text-light-primary focus:ring-0">
        </label>
        <label class="py-2 flex items-center justify-between cursor-pointer">
          <span class="font-body text-d5-body">Nhắc gia hạn trước 7 ngày</span>
          <input type="checkbox" checked class="w-5 h-5 rounded text-light-primary focus:ring-0">
        </label>
      </div>
    </div>



  </div>`,
    script: "const receipts = [\n      { title: 'Gói Premium · 3 tháng', date: '19/10/2026', code: 'PS-QR-77210', amount: '2.400.000đ', method: 'VietQR' },\n      { title: 'Gói Premium · 1 tháng', date: '19/09/2026', code: 'PS-QR-61804', amount: '900.000đ', method: 'VietQR' },\n    ];\n\n    const hStored = localStorage.getItem('phusa_demo_height') || '174';\n    const wStored = localStorage.getItem('phusa_demo_weight') || '68';\n    document.getElementById('input-height').value = hStored;\n    document.getElementById('input-weight').value = wStored;\n    document.getElementById('body-metrics-label').textContent = `${hStored} cm · ${wStored} kg`;\n\n    document.querySelectorAll('.close-sheet').forEach(btn => {\n      btn.addEventListener('click', () => {\n        btn.closest('.sheet-scrim').hidden = true;\n      });\n    });\n\n    document.getElementById('open-edit-btn').addEventListener('click', () => { document.getElementById('edit-sheet').hidden = false; });\n    document.getElementById('save-profile-btn').addEventListener('click', () => {\n      const h = document.getElementById('input-height').value || '174';\n      const w = document.getElementById('input-weight').value || '68';\n      localStorage.setItem('phusa_demo_height', h);\n      localStorage.setItem('phusa_demo_weight', w);\n      document.getElementById('body-metrics-label').textContent = `${h} cm · ${w} kg`;\n      document.getElementById('edit-sheet').hidden = true;\n    });\n\n    document.getElementById('open-visits-btn').addEventListener('click', () => { document.getElementById('visits-sheet').hidden = false; });\n    document.getElementById('open-notif-btn').addEventListener('click', () => { document.getElementById('notif-sheet').hidden = false; });\n\n    document.querySelectorAll('.receipt-row').forEach(row => {\n      row.addEventListener('click', () => {\n        const r = receipts[parseInt(row.dataset.receipt, 10)];\n        document.getElementById('receipt-body').innerHTML = `\n          <div class=\"flex justify-between\"><span class=\"text-light-on-surface-muted\">Gói</span><span class=\"font-semibold\">${r.title}</span></div>\n          <div class=\"flex justify-between\"><span class=\"text-light-on-surface-muted\">Ngày</span><span class=\"font-semibold\">${r.date}</span></div>\n          <div class=\"flex justify-between\"><span class=\"text-light-on-surface-muted\">Mã giao dịch</span><span class=\"font-semibold\">${r.code}</span></div>\n          <div class=\"flex justify-between\"><span class=\"text-light-on-surface-muted\">Phương thức</span><span class=\"font-semibold\">${r.method}</span></div>\n          <div class=\"flex justify-between pt-2 border-t border-light-outline\"><span class=\"text-light-on-surface-muted\">Tổng cộng</span><span class=\"font-bold\">${r.amount}</span></div>\n        `;\n        document.getElementById('receipt-sheet').hidden = false;\n      });\n    });"
  },
  "renewal": {
    ...{"id":"renewal","dir":"renewal","file":"Renewal.html","label":"Gia hạn (VietQR)","group":"Tài khoản & Thanh toán","mode":"member","hasNav":false,"url":"phusa.vn/gia-han"},
    html: `<div class="app-shell paywall-shell flex flex-col max-w-md mx-auto relative overflow-hidden">

    <!-- Top Header: Centered Premium label + 44x44 Close -->
    <header class="shrink-0 relative z-10 px-5 pt-3 pb-1 flex items-center justify-between">
      <div class="w-11 h-11" aria-hidden="true"></div>
      <span id="rn-header-label" class="text-[12px] font-semibold uppercase tracking-[0.14em] text-soft-sand">Premium</span>
      <button
        type="button"
        id="rn-back-btn"
        aria-label="Đóng"
        class="w-11 h-11 rounded-full bg-[#443025] border border-soft-sand/20 text-warm-ivory inline-flex items-center justify-center hover:bg-[#503626]"
      >
        <span id="rn-back-icon" class="material-symbols-outlined text-[21px]" aria-hidden="true">close</span>
      </button>
    </header>

    <main class="app-main px-5 pb-[112px] flex flex-col gap-4">

      <!-- STEP 1: Deep Earth Premium Paywall -->
      <section id="rn-step-select" class="flex flex-col gap-4">

        <!-- Signature Looping Natural Clay Sediment Line + Centered Phù Sa Badge -->
        <div class="relative -mx-5 h-[94px] flex items-center justify-center overflow-hidden" aria-hidden="true">
          <svg viewBox="0 0 390 94" class="absolute inset-0 w-full h-full" fill="none" preserveAspectRatio="xMidYMid slice">
            <path class="paywall-stream-echo" d="M-8 62 C62 84, 124 20, 195 50 C266 80, 326 24, 398 48" stroke="#986446" stroke-opacity="0.55" stroke-width="2.5" stroke-linecap="round"/>
            <path class="paywall-stream-main" d="M-8 50 C58 24, 118 82, 166 56 C182 47, 174 28, 195 28 C216 28, 208 47, 224 56 C272 82, 332 22, 398 48" stroke="#D49A73" stroke-width="5" stroke-linecap="round"/>
          </svg>
          <div class="paywall-emblem-badge relative z-10 w-[52px] h-[52px] rounded-2xl bg-[#35251D] border-2 border-[#D49A73] flex items-center justify-center shadow-lg">
            <svg viewBox="0 0 32 32" class="w-7 h-7" fill="none">
              <path d="M5 11.5C8.5 8.5 12.5 8.5 16 11.5C19.5 14.5 23.5 14.5 27 11.5" stroke="#F8F5EF" stroke-width="2.4" stroke-linecap="round"/>
              <path d="M5 17.5C8.5 14.5 12.5 14.5 16 17.5C19.5 20.5 23.5 20.5 27 17.5" stroke="#D49A73" stroke-width="2.4" stroke-linecap="round"/>
              <path d="M8 23.2C10.8 21.2 13.4 21.2 16 23.2C18.6 25.2 21.2 25.2 24 23.2" stroke="#A8B99A" stroke-width="2.2" stroke-linecap="round"/>
            </svg>
          </div>
        </div>

        <!-- Benefit Headline & Sub-line -->
        <div class="flex flex-col items-center text-center gap-1.5 px-1">
          <h1 class="font-display text-[26px] leading-[32px] tracking-[-0.025em] font-bold text-warm-ivory text-balance">Tập đều hơn, thấy rõ tiến bộ</h1>
          <p class="font-body text-[14px] leading-[20px] text-soft-sand max-w-[320px]">Premium mở khóa đặt lớp ưu tiên, gói PT và trợ lý theo dõi tiến độ.</p>
        </div>

        <!-- Swipeable Benefit Slides (no auto-advance) -->
        <div id="rn-benefit-stage" class="rounded-2xl bg-[#443025] border border-soft-sand/15 px-4 py-3.5 flex flex-col gap-3">
          <div class="min-h-[44px] flex items-center justify-center">
            <div class="pw-benefit-slide flex items-center gap-3 w-full" data-b-idx="0">
              <span class="w-10 h-10 rounded-xl bg-[#D49A73]/18 text-[#D49A73] inline-flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-[21px]" aria-hidden="true">self_improvement</span>
              </span>
              <span class="font-section text-[14px] leading-snug text-warm-ivory">Ưu tiên giữ chỗ lớp Yoga giờ cao điểm</span>
            </div>
            <div class="pw-benefit-slide flex items-center gap-3 w-full" data-b-idx="1" hidden>
              <span class="w-10 h-10 rounded-xl bg-[#D49A73]/18 text-[#D49A73] inline-flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-[21px]" aria-hidden="true">fitness_center</span>
              </span>
              <span class="font-section text-[14px] leading-snug text-warm-ivory">2 buổi PT mỗi tháng</span>
            </div>
            <div class="pw-benefit-slide flex items-center gap-3 w-full" data-b-idx="2" hidden>
              <span class="w-10 h-10 rounded-xl bg-[#D49A73]/18 text-[#D49A73] inline-flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-[21px]" aria-hidden="true">pause_circle</span>
              </span>
              <span class="font-section text-[14px] leading-snug text-warm-ivory">Bảo lưu tối đa 14 ngày</span>
            </div>
            <div class="pw-benefit-slide flex items-center gap-3 w-full" data-b-idx="3" hidden>
              <span class="w-10 h-10 rounded-xl bg-[#D49A73]/18 text-[#D49A73] inline-flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-[21px]" aria-hidden="true">trending_up</span>
              </span>
              <span class="font-section text-[14px] leading-snug text-warm-ivory">Trợ lý nhắc lịch và gợi ý tăng tạ</span>
            </div>
          </div>

          <div class="flex items-center justify-center gap-1" role="tablist" aria-label="Quyền lợi Premium">
            <button type="button" data-rn-bdot="0" aria-label="Quyền lợi 1" class="min-w-[36px] min-h-[28px] inline-flex items-center justify-center">
              <span class="rn-bdot-bar block h-1.5 w-6 rounded-full bg-[#D49A73] transition-all"></span>
            </button>
            <button type="button" data-rn-bdot="1" aria-label="Quyền lợi 2" class="min-w-[36px] min-h-[28px] inline-flex items-center justify-center">
              <span class="rn-bdot-bar block h-1.5 w-1.5 rounded-full bg-soft-sand/35 transition-all"></span>
            </button>
            <button type="button" data-rn-bdot="2" aria-label="Quyền lợi 3" class="min-w-[36px] min-h-[28px] inline-flex items-center justify-center">
              <span class="rn-bdot-bar block h-1.5 w-1.5 rounded-full bg-soft-sand/35 transition-all"></span>
            </button>
            <button type="button" data-rn-bdot="3" aria-label="Quyền lợi 4" class="min-w-[36px] min-h-[28px] inline-flex items-center justify-center">
              <span class="rn-bdot-bar block h-1.5 w-1.5 rounded-full bg-soft-sand/35 transition-all"></span>
            </button>
          </div>
        </div>

        <!-- Three Pricing Cards in a Row (3 tháng pre-selected) -->
        <div id="plan-options" class="paywall-plan-grid pt-2.5" role="radiogroup" aria-label="Chọn thời hạn Premium">
          <button type="button" role="radio" aria-checked="false" data-months="1" data-price="890.000đ" data-per="890.000đ/th" data-end="19/02/2027" data-ref="PHUSA PS0842 1M" class="plan-card paywall-plan-card">
            <span class="pw-check-wrap absolute top-2 right-2 w-[18px] h-[18px] rounded-full inline-flex items-center justify-center">
              <svg viewBox="0 0 16 16" class="w-3 h-3" fill="none"><path class="pw-check-stroke" d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
            <span class="font-display text-[36px] leading-[1] font-extrabold tabular-nums mt-1">1</span>
            <span class="text-[11px] font-semibold">tháng</span>
            <span class="font-body text-[12.5px] font-bold tabular-nums mt-2 whitespace-nowrap">890.000đ</span>
            <span class="pw-muted text-[10.5px] font-medium tabular-nums whitespace-nowrap">890.000đ/th</span>
            <span class="pw-neutral-pill mt-2 px-2 py-0.5 rounded-full text-[10px] font-semibold">Linh hoạt</span>
          </button>

          <button type="button" role="radio" aria-checked="true" data-months="3" data-price="2.400.000đ" data-per="800.000đ/th" data-end="19/04/2027" data-ref="PHUSA PS0842 3M" class="plan-card paywall-plan-card is-selected">
            <span class="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-warm-ivory text-deep-earth text-[10px] font-bold whitespace-nowrap shadow-sm">Phổ biến</span>
            <span class="pw-check-wrap absolute top-2 right-2 w-[18px] h-[18px] rounded-full inline-flex items-center justify-center">
              <svg viewBox="0 0 16 16" class="w-3 h-3" fill="none"><path class="pw-check-stroke" d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
            <span class="font-display text-[36px] leading-[1] font-extrabold tabular-nums mt-1">3</span>
            <span class="text-[11px] font-semibold">tháng</span>
            <span class="font-body text-[12.5px] font-bold tabular-nums mt-2 whitespace-nowrap">2.400.000đ</span>
            <span class="pw-muted text-[10.5px] font-medium tabular-nums whitespace-nowrap">800.000đ/th</span>
            <span class="pw-save-pill mt-2 px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums">-10%</span>
          </button>

          <button type="button" role="radio" aria-checked="false" data-months="6" data-price="4.200.000đ" data-per="700.000đ/th" data-end="19/07/2027" data-ref="PHUSA PS0842 6M" class="plan-card paywall-plan-card">
            <span class="pw-check-wrap absolute top-2 right-2 w-[18px] h-[18px] rounded-full inline-flex items-center justify-center">
              <svg viewBox="0 0 16 16" class="w-3 h-3" fill="none"><path class="pw-check-stroke" d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
            <span class="font-display text-[36px] leading-[1] font-extrabold tabular-nums mt-1">6</span>
            <span class="text-[11px] font-semibold">tháng</span>
            <span class="font-body text-[12.5px] font-bold tabular-nums mt-2 whitespace-nowrap">4.200.000đ</span>
            <span class="pw-muted text-[10.5px] font-medium tabular-nums whitespace-nowrap">700.000đ/th</span>
            <span class="pw-save-pill mt-2 px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums">-21%</span>
          </button>
        </div>

        <!-- Included Perks List + Compare Link -->
        <div class="rounded-2xl bg-[#443025]/85 border border-soft-sand/15 p-4 flex flex-col gap-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[12px] font-semibold text-soft-sand">Bao gồm trong gói đã chọn</span>
            <button type="button" id="open-compare-btn" class="text-[12px] font-semibold text-[#D49A73] underline underline-offset-2 hover:text-warm-ivory">
              So sánh gói
            </button>
          </div>
          <ul id="rn-perks-list" class="flex flex-col gap-1.5 text-[13px] text-warm-ivory">
            <li class="flex items-center gap-2"><span class="material-symbols-outlined text-[16px] text-sage-green" aria-hidden="true">check_circle</span><span>Toàn quyền vào phòng không giới hạn</span></li>
            <li class="flex items-center gap-2"><span class="material-symbols-outlined text-[16px] text-sage-green" aria-hidden="true">check_circle</span><span>Ưu tiên giữ chỗ lớp Yoga &amp; Pilates</span></li>
            <li class="flex items-center gap-2"><span class="material-symbols-outlined text-[16px] text-sage-green" aria-hidden="true">check_circle</span><span id="rn-perk-dynamic">6 buổi PT trong kỳ + bảo lưu tối đa 14 ngày</span></li>
          </ul>
        </div>

        <!-- Fully Legible Legal Text (never faded) -->
        <div class="flex flex-col items-center text-center gap-2 px-1">
          <p id="rn-legal-summary" class="font-body text-[12px] leading-[18px] text-soft-sand tabular-nums">
            Thanh toán 2.400.000đ một lần qua VietQR · Gia hạn đến 19/04/2027. Hủy hoặc bảo lưu bất kỳ lúc nào tại mục Cá nhân trước ngày hết hạn.
          </p>
          <button type="button" id="rn-restore-btn" class="min-h-[40px] px-3 text-[12px] font-semibold text-warm-ivory underline decoration-soft-sand/70 underline-offset-2 hover:text-[#D49A73]">
            Khôi phục giao dịch
          </button>
          <p id="rn-restore-msg" hidden class="text-[12px] font-semibold text-sage-green">Thẻ Premium hiện đang đồng bộ đến 19/01/2027.</p>
        </div>

      </section>

      <!-- STEP 2: Demo VietQR Payment -->
      <section id="rn-step-vietqr" hidden class="flex flex-col gap-5 pt-2">
        <div class="bg-[#443025] border border-soft-sand/15 text-warm-ivory rounded-2xl p-5 flex flex-col items-center gap-4 shadow-lg">
          <div class="w-full flex items-center justify-between">
            <span class="text-[13px] font-medium text-soft-sand">Mã VietQR mô phỏng</span>
            <span id="qr-total" class="text-[14px] font-bold text-[#D49A73] tabular-nums">2.400.000đ</span>
          </div>

          <div class="w-full bg-light-surface rounded-xl p-5 flex flex-col items-center gap-3">
            <div class="p-3 bg-white rounded-sm border border-light-outline/60">
              <svg viewBox="0 0 140 140" class="w-40 h-40 text-charcoal" fill="currentColor" aria-label="Mã VietQR mô phỏng">
                <path d="M10 10h34v34H10V10zm6 6v22h22V16H16zm6 6h10v10H22V22z"/>
                <path d="M96 10h34v34H96V10zm6 6v22h22V16h-22zm6 6h10v10h-10V22z"/>
                <path d="M10 96h34v34H10V96zm6 6v22h22v-22H16zm6 6h10v10H22v-10z"/>
                <rect x="52" y="14" width="8" height="8"/><rect x="68" y="14" width="12" height="8"/>
                <rect x="56" y="28" width="16" height="8"/><rect x="80" y="28" width="8" height="8"/>
                <rect x="14" y="54" width="12" height="8"/><rect x="34" y="54" width="16" height="8"/><rect x="60" y="54" width="8" height="8"/><rect x="76" y="54" width="16" height="8"/><rect x="104" y="54" width="12" height="8"/>
                <rect x="20" y="72" width="16" height="8"/><rect x="46" y="72" width="12" height="8"/><rect x="70" y="72" width="16" height="8"/><rect x="96" y="72" width="12" height="8"/><rect x="116" y="72" width="12" height="8"/>
                <rect x="54" y="96" width="12" height="8"/><rect x="74" y="96" width="12" height="8"/><rect x="98" y="96" width="16" height="8"/>
                <rect x="54" y="114" width="16" height="8"/><rect x="82" y="114" width="8" height="12"/><rect x="102" y="114" width="16" height="8"/>
              </svg>
            </div>
            <span class="text-[12.5px] font-medium text-rich-soil text-center">Giao dịch mô phỏng · Không phát sinh chuyển khoản thật</span>
          </div>

          <div class="w-full flex flex-col gap-2.5 text-[14px]">
            <div class="flex items-center justify-between">
              <span class="text-soft-sand font-medium">Ngân hàng</span>
              <span class="font-semibold text-warm-ivory">Techcombank (Demo)</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-soft-sand font-medium">Mã giao dịch</span>
              <span class="font-semibold text-warm-ivory tabular-nums">DEMO-0842</span>
            </div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-soft-sand font-medium">Nội dung CK</span>
              <button type="button" id="copy-ref-btn" class="inline-flex items-center gap-1.5 font-semibold text-[#D49A73] hover:underline tabular-nums">
                <span id="ref-code">PHUSA PS0842 3M</span>
                <span class="material-symbols-outlined text-[16px]" aria-hidden="true">content_copy</span>
              </button>
            </div>
            <p id="copy-toast" hidden class="text-[12px] font-medium text-sage-green text-right">Đã sao chép mã tham chiếu</p>
          </div>
        </div>

        <button type="button" id="to-pending-btn" class="paywall-cta w-full">
          Chuyển khoản thành công demo
        </button>
      </section>

      <!-- STEP 3: Pending Reconciliation -->
      <section id="rn-step-pending" hidden class="bg-[#443025] border border-soft-sand/15 rounded-2xl p-6 flex flex-col items-center text-center gap-4 mt-4">
        <div class="w-14 h-14 rounded-full bg-[#D49A73]/20 text-[#D49A73] flex items-center justify-center">
          <span class="material-symbols-outlined text-[30px]" aria-hidden="true">hourglass_top</span>
        </div>
        <div class="flex flex-col items-center gap-2 w-full">
          <span class="px-3 py-1 rounded-full bg-soft-sand/15 text-soft-sand text-[12px] font-semibold">Đang đối soát VietQR…</span>
          <h2 class="font-section text-[22px] font-bold text-warm-ivory">Đang xác nhận giao dịch</h2>
          <p id="pending-desc" class="font-body text-[14px] font-medium text-soft-sand tabular-nums">Hệ thống đang đối soát khoản 2.400.000đ.</p>
          <div class="pending-silt-track mt-1" aria-hidden="true">
            <div class="pending-silt-bar"></div>
          </div>
        </div>
        <div class="w-full flex flex-col gap-2.5 pt-2">
          <button type="button" id="confirm-success-btn" class="paywall-cta w-full">
            Hoàn tất đối soát
          </button>
          <button type="button" id="retry-qr-btn" class="w-full min-h-[48px] rounded-full border border-soft-sand/30 text-warm-ivory text-[14px] font-semibold hover:bg-white/10">
            Thử lại mã VietQR
          </button>
          <a href="../payment-failed/PaymentFailed.html" class="w-full min-h-[40px] rounded-full text-soft-sand text-[13px] font-medium inline-flex items-center justify-center hover:text-warm-ivory">Mô phỏng lỗi thanh toán</a>
        </div>
      </section>

      <!-- STEP 4 fallback container (hidden; sediment reveal overlay handles success) -->
      <section id="rn-step-success" hidden></section>

    </main>

    <!-- Sticky Bottom CTA (Step 1 only) -->
    <div id="rn-sticky-footer" class="paywall-sticky-bar shrink-0 absolute bottom-0 left-0 right-0 z-20 px-5 pt-3.5 pb-4">
      <button type="button" id="to-vietqr-btn" class="paywall-cta w-full">
        <span>Tiếp tục thanh toán</span>
      </button>
    </div>

    <!-- Compare Plans Bottom Sheet -->
    <div id="compare-sheet" hidden class="sheet-scrim absolute inset-0 z-40 flex items-end justify-center bg-charcoal/55">
      <div class="sheet-panel w-full max-w-md bg-light-surface text-deep-earth rounded-t-[28px] p-6 flex flex-col gap-4 shadow-xl">
        <div class="flex items-center justify-between">
          <h2 class="font-display text-[20px] font-bold">So sánh gói</h2>
          <button type="button" id="close-compare-btn" aria-label="Đóng" class="w-11 h-11 rounded-full hover:bg-soft-sand/50 inline-flex items-center justify-center">
            <span class="material-symbols-outlined text-[22px]" aria-hidden="true">close</span>
          </button>
        </div>
        <div class="divide-y divide-light-outline text-[13.5px]">
          <div class="py-2.5 flex items-center justify-between gap-2 font-semibold text-rich-soil">
            <span>Quyền lợi</span><span class="w-16 text-center">Cơ bản</span><span class="w-16 text-center text-deep-earth">Premium</span>
          </div>
          <div class="py-2.5 flex items-center justify-between gap-2">
            <span>Vào phòng bằng QR</span><span class="w-16 text-center text-dark-olive font-bold">✓</span><span class="w-16 text-center text-dark-olive font-bold">✓</span>
          </div>
          <div class="py-2.5 flex items-center justify-between gap-2">
            <span>Ưu tiên lớp Yoga</span><span class="w-16 text-center text-rich-soil">—</span><span class="w-16 text-center text-dark-olive font-bold">✓</span>
          </div>
          <div class="py-2.5 flex items-center justify-between gap-2">
            <span>2 buổi PT / tháng</span><span class="w-16 text-center text-rich-soil">—</span><span class="w-16 text-center text-dark-olive font-bold">✓</span>
          </div>
          <div class="py-2.5 flex items-center justify-between gap-2">
            <span>Bảo lưu tối đa</span><span class="w-16 text-center text-rich-soil">7 ngày</span><span class="w-16 text-center font-semibold">14 ngày</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Renewal Success Overlay Trigger (upgraded by main.js to GSAP Sediment Fluid Reveal) -->
    <div id="silt-liquid-overlay" hidden class="silt-overlay" role="dialog" aria-modal="true" aria-labelledby="silt-title">
      <div class="silt-content">
        <h2 id="silt-title">Đã gia hạn thêm 3 tháng</h2>
        <p id="silt-desc">Thẻ Premium của Hải có hiệu lực đến 19/04/2027.</p>
      </div>
    </div>

  </div>`,
    script: "const siltOverlay = document.getElementById('silt-liquid-overlay');\n    const siltTitle = document.getElementById('silt-title');\n    const siltDesc = document.getElementById('silt-desc');\n    const stickyFooter = document.getElementById('rn-sticky-footer');\n    const headerLabel = document.getElementById('rn-header-label');\n    const backIcon = document.getElementById('rn-back-icon');\n    const viewport = document.getElementById('screen-viewport') || document;\n    const steps = {\n      select: document.getElementById('rn-step-select'),\n      vietqr: document.getElementById('rn-step-vietqr'),\n      pending: document.getElementById('rn-step-pending'),\n      success: document.getElementById('rn-step-success'),\n    };\n    const perkText = { '1': '2 buổi PT trong kỳ + bảo lưu tối đa 7 ngày', '3': '6 buổi PT trong kỳ + bảo lưu tối đa 14 ngày', '6': '12 buổi PT trong kỳ + bảo lưu tối đa 14 ngày' };\n    let currentStep = 'select';\n    let selected = { months: '3', price: '2.400.000đ', end: '19/04/2027', ref: 'PHUSA PS0842 3M' };\n\n    function goStep(key) {\n      currentStep = key;\n      Object.entries(steps).forEach(([k, el]) => { el.hidden = k !== key; });\n      if (stickyFooter) stickyFooter.hidden = key !== 'select';\n      if (headerLabel) headerLabel.textContent = key === 'select' ? 'Premium' : (key === 'vietqr' ? 'Thanh toán VietQR' : 'Đối soát');\n      if (backIcon) backIcon.textContent = key === 'select' ? 'close' : 'arrow_back';\n    }\n\n    document.getElementById('rn-back-btn').addEventListener('click', () => {\n      if (currentStep === 'vietqr') goStep('select');\n      else if (currentStep === 'pending') goStep('vietqr');\n      else window.location.href = '../profile-tab/ProfileTab.html';\n    });\n\n    // Swipeable Benefit Slides (no auto-advance)\n    const bSlides = Array.from(document.querySelectorAll('.pw-benefit-slide'));\n    const bDots = Array.from(document.querySelectorAll('.rn-bdot-bar'));\n    let bIdx = 0;\n    function showBenefit(nextIdx) {\n      const dir = nextIdx >= bIdx ? 1 : -1;\n      bIdx = Math.max(0, Math.min(bSlides.length - 1, nextIdx));\n      bSlides.forEach((s, i) => { s.hidden = i !== bIdx; });\n      bDots.forEach((d, i) => {\n        const on = i === bIdx;\n        d.className = on\n          ? 'rn-bdot-bar block h-1.5 w-6 rounded-full bg-[#D49A73] transition-all'\n          : 'rn-bdot-bar block h-1.5 w-1.5 rounded-full bg-soft-sand/35 transition-all';\n      });\n      viewport.dispatchEvent(new CustomEvent('phusa:paywall-benefit', { detail: { index: bIdx, direction: dir } }));\n    }\n    document.querySelectorAll('[data-rn-bdot]').forEach(btn => {\n      btn.addEventListener('click', () => showBenefit(Number(btn.dataset.rnBdot)));\n    });\n    let bsx = null;\n    const bStage = document.getElementById('rn-benefit-stage');\n    bStage.addEventListener('touchstart', (e) => { bsx = e.touches[0].clientX; }, { passive: true });\n    bStage.addEventListener('touchend', (e) => {\n      if (bsx === null) return;\n      const dx = e.changedTouches[0].clientX - bsx;\n      bsx = null;\n      if (Math.abs(dx) < 35) return;\n      if (dx < 0 && bIdx < bSlides.length - 1) showBenefit(bIdx + 1);\n      else if (dx > 0 && bIdx > 0) showBenefit(bIdx - 1);\n    }, { passive: true });\n\n    // Plan Cards\n    document.querySelectorAll('.plan-card').forEach(card => {\n      card.addEventListener('click', () => {\n        selected = {\n          months: card.dataset.months,\n          price: card.dataset.price,\n          end: card.dataset.end,\n          ref: card.dataset.ref,\n        };\n        document.querySelectorAll('.plan-card').forEach(c => {\n          const on = c === card;\n          c.classList.toggle('is-selected', on);\n          c.setAttribute('aria-checked', String(on));\n        });\n        document.getElementById('rn-perk-dynamic').textContent = perkText[selected.months] || perkText['3'];\n        document.getElementById('rn-legal-summary').textContent = `Thanh toán ${selected.price} một lần qua VietQR · Gia hạn đến ${selected.end}. Hủy hoặc bảo lưu bất kỳ lúc nào tại mục Cá nhân trước ngày hết hạn.`;\n        viewport.dispatchEvent(new CustomEvent('phusa:paywall-plan', { detail: { card } }));\n      });\n    });\n\n    // Compare sheet & restore purchase\n    const compareSheet = document.getElementById('compare-sheet');\n    document.getElementById('open-compare-btn').addEventListener('click', () => { compareSheet.hidden = false; });\n    document.getElementById('close-compare-btn').addEventListener('click', () => { compareSheet.hidden = true; });\n    document.getElementById('rn-restore-btn').addEventListener('click', () => {\n      document.getElementById('rn-restore-msg').hidden = false;\n    });\n\n    document.getElementById('to-vietqr-btn').addEventListener('click', () => {\n      document.getElementById('qr-total').textContent = selected.price;\n      document.getElementById('ref-code').textContent = selected.ref;\n      document.getElementById('copy-toast').hidden = true;\n      goStep('vietqr');\n    });\n\n    document.getElementById('copy-ref-btn').addEventListener('click', () => {\n      if (navigator.clipboard) navigator.clipboard.writeText(selected.ref).catch(() => {});\n      document.getElementById('copy-toast').hidden = false;\n    });\n\n    let pendingTimer = null;\n    function completeRenewalSuccess() {\n      clearTimeout(pendingTimer);\n      siltTitle.textContent = `Đã gia hạn thêm ${selected.months} tháng`;\n      siltDesc.textContent = `Thẻ Premium của Hải có hiệu lực đến ${selected.end}.`;\n      siltOverlay.hidden = false;\n    }\n\n    document.getElementById('to-pending-btn').addEventListener('click', () => {\n      clearTimeout(pendingTimer);\n      document.getElementById('pending-desc').textContent = `Hệ thống đang đối soát khoản ${selected.price}.`;\n      goStep('pending');\n      pendingTimer = setTimeout(() => {\n        if (currentStep === 'pending') completeRenewalSuccess();\n      }, 1900);\n    });\n\n    document.getElementById('retry-qr-btn').addEventListener('click', () => {\n      clearTimeout(pendingTimer);\n      goStep('vietqr');\n    });\n\n    document.getElementById('confirm-success-btn').addEventListener('click', completeRenewalSuccess);"
  },
  "pt-packages": {
    ...{"id":"pt-packages","dir":"pt-packages","file":"PTPackages.html","label":"Gói PT","group":"Tài khoản & Thanh toán","mode":"member","hasNav":false,"url":"phusa.vn/goi-pt"},
    html: `<div class="app-shell paywall-shell flex flex-col max-w-md mx-auto relative overflow-hidden">

    <!-- Top Header: Centered Gói PT 1:1 label + 44x44 Close -->
    <header class="shrink-0 relative z-10 px-5 pt-3 pb-1 flex items-center justify-between">
      <div class="w-11 h-11" aria-hidden="true"></div>
      <span id="ptp-header-label" class="text-[12px] font-semibold uppercase tracking-[0.14em] text-soft-sand">Gói PT 1:1</span>
      <button
        type="button"
        id="ptp-back-btn"
        aria-label="Đóng"
        class="w-11 h-11 rounded-full bg-[#443025] border border-soft-sand/20 text-warm-ivory inline-flex items-center justify-center hover:bg-[#503626]"
      >
        <span id="ptp-back-icon" class="material-symbols-outlined text-[21px]" aria-hidden="true">close</span>
      </button>
    </header>

    <main class="app-main px-5 pb-[112px] flex flex-col gap-4">

      <!-- STEP 1: Deep Earth PT Package Paywall -->
      <section id="ptp-step-select" class="flex flex-col gap-4">

        <!-- Signature Looping Natural Clay Sediment Line + Centered Phù Sa Badge -->
        <div class="relative -mx-5 h-[94px] flex items-center justify-center overflow-hidden" aria-hidden="true">
          <svg viewBox="0 0 390 94" class="absolute inset-0 w-full h-full" fill="none" preserveAspectRatio="xMidYMid slice">
            <path class="paywall-stream-echo" d="M-8 62 C62 84, 124 20, 195 50 C266 80, 326 24, 398 48" stroke="#986446" stroke-opacity="0.55" stroke-width="2.5" stroke-linecap="round"/>
            <path class="paywall-stream-main" d="M-8 50 C58 24, 118 82, 166 56 C182 47, 174 28, 195 28 C216 28, 208 47, 224 56 C272 82, 332 22, 398 48" stroke="#D49A73" stroke-width="5" stroke-linecap="round"/>
          </svg>
          <div class="paywall-emblem-badge relative z-10 w-[52px] h-[52px] rounded-2xl bg-[#35251D] border-2 border-[#D49A73] flex items-center justify-center shadow-lg">
            <svg viewBox="0 0 32 32" class="w-7 h-7" fill="none">
              <path d="M5 11.5C8.5 8.5 12.5 8.5 16 11.5C19.5 14.5 23.5 14.5 27 11.5" stroke="#F8F5EF" stroke-width="2.4" stroke-linecap="round"/>
              <path d="M5 17.5C8.5 14.5 12.5 14.5 16 17.5C19.5 20.5 23.5 20.5 27 17.5" stroke="#D49A73" stroke-width="2.4" stroke-linecap="round"/>
              <path d="M8 23.2C10.8 21.2 13.4 21.2 16 23.2C18.6 25.2 21.2 25.2 24 23.2" stroke="#A8B99A" stroke-width="2.2" stroke-linecap="round"/>
            </svg>
          </div>
        </div>

        <!-- Benefit Headline & Sub-line -->
        <div class="flex flex-col items-center text-center gap-1.5 px-1">
          <h1 class="font-display text-[26px] leading-[32px] tracking-[-0.025em] font-bold text-warm-ivory text-balance">Tập đúng kỹ thuật, tiến bộ bền vững</h1>
          <p class="font-body text-[14px] leading-[20px] text-soft-sand max-w-[320px]">Đồng hành 1:1 cùng huấn luyện viên Phù Sa theo mục tiêu riêng của bạn.</p>
        </div>

        <!-- Swipeable Benefit Slides (no auto-advance) -->
        <div id="ptp-benefit-stage" class="rounded-2xl bg-[#443025] border border-soft-sand/15 px-4 py-3.5 flex flex-col gap-3">
          <div class="min-h-[44px] flex items-center justify-center">
            <div class="pw-benefit-slide flex items-center gap-3 w-full" data-b-idx="0">
              <span class="w-10 h-10 rounded-xl bg-[#D49A73]/18 text-[#D49A73] inline-flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-[21px]" aria-hidden="true">assignment</span>
              </span>
              <span class="font-section text-[14px] leading-snug text-warm-ivory">Đánh giá chỉ số cơ thể và giáo án cá nhân hóa</span>
            </div>
            <div class="pw-benefit-slide flex items-center gap-3 w-full" data-b-idx="1" hidden>
              <span class="w-10 h-10 rounded-xl bg-[#D49A73]/18 text-[#D49A73] inline-flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-[21px]" aria-hidden="true">accessibility_new</span>
              </span>
              <span class="font-section text-[14px] leading-snug text-warm-ivory">Chỉnh tư thế Squat, Deadlift an toàn từng hiệp</span>
            </div>
            <div class="pw-benefit-slide flex items-center gap-3 w-full" data-b-idx="2" hidden>
              <span class="w-10 h-10 rounded-xl bg-[#D49A73]/18 text-[#D49A73] inline-flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-[21px]" aria-hidden="true">event_available</span>
              </span>
              <span class="font-section text-[14px] leading-snug text-warm-ivory">Đặt lịch linh hoạt với huấn luyện viên yêu thích</span>
            </div>
            <div class="pw-benefit-slide flex items-center gap-3 w-full" data-b-idx="3" hidden>
              <span class="w-10 h-10 rounded-xl bg-[#D49A73]/18 text-[#D49A73] inline-flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-[21px]" aria-hidden="true">pause_circle</span>
              </span>
              <span class="font-section text-[14px] leading-snug text-warm-ivory">Bảo lưu buổi tập tối đa 30 ngày khi bận</span>
            </div>
          </div>

          <div class="flex items-center justify-center gap-1" role="tablist" aria-label="Quyền lợi gói PT">
            <button type="button" data-ptp-bdot="0" aria-label="Quyền lợi 1" class="min-w-[36px] min-h-[28px] inline-flex items-center justify-center">
              <span class="ptp-bdot-bar block h-1.5 w-6 rounded-full bg-[#D49A73] transition-all"></span>
            </button>
            <button type="button" data-ptp-bdot="1" aria-label="Quyền lợi 2" class="min-w-[36px] min-h-[28px] inline-flex items-center justify-center">
              <span class="ptp-bdot-bar block h-1.5 w-1.5 rounded-full bg-soft-sand/35 transition-all"></span>
            </button>
            <button type="button" data-ptp-bdot="2" aria-label="Quyền lợi 3" class="min-w-[36px] min-h-[28px] inline-flex items-center justify-center">
              <span class="ptp-bdot-bar block h-1.5 w-1.5 rounded-full bg-soft-sand/35 transition-all"></span>
            </button>
            <button type="button" data-ptp-bdot="3" aria-label="Quyền lợi 4" class="min-w-[36px] min-h-[28px] inline-flex items-center justify-center">
              <span class="ptp-bdot-bar block h-1.5 w-1.5 rounded-full bg-soft-sand/35 transition-all"></span>
            </button>
          </div>
        </div>

        <!-- Three PT Session Packages (10 buổi pre-selected) -->
        <div id="ptp-plan-options" class="paywall-plan-grid pt-2.5" role="radiogroup" aria-label="Chọn số buổi PT">
          <button type="button" role="radio" aria-checked="false" data-sessions="5" data-price="3.250.000đ" data-exp="30 ngày" data-ref="PHUSA PT0842 5B" class="ptp-plan-card paywall-plan-card">
            <span class="pw-check-wrap absolute top-2 right-2 w-[18px] h-[18px] rounded-full inline-flex items-center justify-center">
              <svg viewBox="0 0 16 16" class="w-3 h-3" fill="none"><path class="pw-check-stroke" d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
            <span class="font-display text-[36px] leading-[1] font-extrabold tabular-nums mt-1">5</span>
            <span class="text-[11px] font-semibold">buổi</span>
            <span class="font-body text-[12px] font-bold tabular-nums mt-2 whitespace-nowrap">3.250.000đ</span>
            <span class="pw-muted text-[10px] font-medium tabular-nums whitespace-nowrap">650.000đ/b</span>
            <span class="pw-neutral-pill mt-2 px-2 py-0.5 rounded-full text-[10px] font-semibold">Làm quen</span>
          </button>

          <button type="button" role="radio" aria-checked="true" data-sessions="10" data-price="5.900.000đ" data-exp="60 ngày" data-ref="PHUSA PT0842 10B" class="ptp-plan-card paywall-plan-card is-selected">
            <span class="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-warm-ivory text-deep-earth text-[10px] font-bold whitespace-nowrap shadow-sm">Phổ biến</span>
            <span class="pw-check-wrap absolute top-2 right-2 w-[18px] h-[18px] rounded-full inline-flex items-center justify-center">
              <svg viewBox="0 0 16 16" class="w-3 h-3" fill="none"><path class="pw-check-stroke" d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
            <span class="font-display text-[36px] leading-[1] font-extrabold tabular-nums mt-1">10</span>
            <span class="text-[11px] font-semibold">buổi</span>
            <span class="font-body text-[12px] font-bold tabular-nums mt-2 whitespace-nowrap">5.900.000đ</span>
            <span class="pw-muted text-[10px] font-medium tabular-nums whitespace-nowrap">590.000đ/b</span>
            <span class="pw-save-pill mt-2 px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums">-9%</span>
          </button>

          <button type="button" role="radio" aria-checked="false" data-sessions="20" data-price="10.800.000đ" data-exp="120 ngày" data-ref="PHUSA PT0842 20B" class="ptp-plan-card paywall-plan-card">
            <span class="pw-check-wrap absolute top-2 right-2 w-[18px] h-[18px] rounded-full inline-flex items-center justify-center">
              <svg viewBox="0 0 16 16" class="w-3 h-3" fill="none"><path class="pw-check-stroke" d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
            <span class="font-display text-[36px] leading-[1] font-extrabold tabular-nums mt-1">20</span>
            <span class="text-[11px] font-semibold">buổi</span>
            <span class="font-body text-[11.5px] font-bold tabular-nums mt-2 whitespace-nowrap">10.800.000đ</span>
            <span class="pw-muted text-[10px] font-medium tabular-nums whitespace-nowrap">540.000đ/b</span>
            <span class="pw-save-pill mt-2 px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums">-17%</span>
          </button>
        </div>

        <!-- Included Perks -->
        <div class="rounded-2xl bg-[#443025]/85 border border-soft-sand/15 p-4 flex flex-col gap-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[12px] font-semibold text-soft-sand">Bao gồm trong gói PT</span>
            <button type="button" id="ptp-open-compare" class="text-[12px] font-semibold text-[#D49A73] underline underline-offset-2 hover:text-warm-ivory">
              So sánh gói
            </button>
          </div>
          <ul class="flex flex-col gap-1.5 text-[13px] text-warm-ivory">
            <li class="flex items-center gap-2"><span class="material-symbols-outlined text-[16px] text-sage-green" aria-hidden="true">check_circle</span><span>Mỗi buổi 60 phút kèm trực tiếp 1:1</span></li>
            <li class="flex items-center gap-2"><span class="material-symbols-outlined text-[16px] text-sage-green" aria-hidden="true">check_circle</span><span>Đổi lịch miễn phí trước giờ tập 2 tiếng</span></li>
            <li class="flex items-center gap-2"><span class="material-symbols-outlined text-[16px] text-sage-green" aria-hidden="true">check_circle</span><span id="ptp-perk-dynamic">Hạn sử dụng 60 ngày · Bảo lưu tối đa 30 ngày</span></li>
          </ul>
        </div>

        <!-- Legible Legal Text -->
        <div class="flex flex-col items-center text-center gap-2 px-1">
          <p id="ptp-legal-summary" class="font-body text-[12px] leading-[18px] text-soft-sand tabular-nums">
            Thanh toán 5.900.000đ một lần qua VietQR cho 10 buổi PT 1:1 · Thời hạn sử dụng 60 ngày. Liên hệ lễ tân để đổi huấn luyện viên hoặc bảo lưu.
          </p>
          <button type="button" id="ptp-restore-btn" class="min-h-[40px] px-3 text-[12px] font-semibold text-warm-ivory underline decoration-soft-sand/70 underline-offset-2 hover:text-[#D49A73]">
            Khôi phục giao dịch
          </button>
          <p id="ptp-restore-msg" hidden class="text-[12px] font-semibold text-sage-green">Đang còn 6/10 buổi PT trong tài khoản.</p>
        </div>

      </section>

      <!-- STEP 2: VietQR -->
      <section id="ptp-step-vietqr" hidden class="flex flex-col gap-5 pt-2">
        <div class="bg-[#443025] border border-soft-sand/15 text-warm-ivory rounded-2xl p-5 flex flex-col items-center gap-4 shadow-lg">
          <div class="w-full flex items-center justify-between">
            <span class="text-[13px] font-medium text-soft-sand">Mã VietQR mô phỏng</span>
            <span id="ptp-qr-total" class="text-[14px] font-bold text-[#D49A73] tabular-nums">5.900.000đ</span>
          </div>
          <div class="w-full bg-light-surface rounded-xl p-5 flex flex-col items-center gap-3">
            <div class="p-3 bg-white rounded-sm border border-light-outline/60">
              <svg viewBox="0 0 140 140" class="w-40 h-40 text-charcoal" fill="currentColor" aria-label="Mã VietQR mô phỏng">
                <path d="M10 10h34v34H10V10zm6 6v22h22V16H16zm6 6h10v10H22V22z"/>
                <path d="M96 10h34v34H96V10zm6 6v22h22V16h-22zm6 6h10v10h-10V22z"/>
                <path d="M10 96h34v34H10V96zm6 6v22h22v-22H16zm6 6h10v10H22v-10z"/>
                <rect x="52" y="14" width="8" height="8"/><rect x="68" y="14" width="12" height="8"/>
                <rect x="56" y="28" width="16" height="8"/><rect x="80" y="28" width="8" height="8"/>
                <rect x="14" y="54" width="12" height="8"/><rect x="34" y="54" width="16" height="8"/><rect x="60" y="54" width="8" height="8"/><rect x="76" y="54" width="16" height="8"/><rect x="104" y="54" width="12" height="8"/>
                <rect x="20" y="72" width="16" height="8"/><rect x="46" y="72" width="12" height="8"/><rect x="70" y="72" width="16" height="8"/><rect x="96" y="72" width="12" height="8"/><rect x="116" y="72" width="12" height="8"/>
                <rect x="54" y="96" width="12" height="8"/><rect x="74" y="96" width="12" height="8"/><rect x="98" y="96" width="16" height="8"/>
                <rect x="54" y="114" width="16" height="8"/><rect x="82" y="114" width="8" height="12"/><rect x="102" y="114" width="16" height="8"/>
              </svg>
            </div>
            <span class="text-[12.5px] font-medium text-rich-soil text-center">Giao dịch mô phỏng · Không phát sinh chuyển khoản thật</span>
          </div>
          <div class="w-full flex flex-col gap-2.5 text-[14px]">
            <div class="flex items-center justify-between"><span class="text-soft-sand font-medium">Ngân hàng</span><span class="font-semibold text-warm-ivory">Techcombank (Demo)</span></div>
            <div class="flex items-center justify-between"><span class="text-soft-sand font-medium">Nội dung CK</span><button type="button" id="ptp-copy-ref" class="inline-flex items-center gap-1.5 font-semibold text-[#D49A73] hover:underline tabular-nums"><span id="ptp-ref-code">PHUSA PT0842 10B</span><span class="material-symbols-outlined text-[16px]" aria-hidden="true">content_copy</span></button></div>
            <p id="ptp-copy-toast" hidden class="text-[12px] font-medium text-sage-green text-right">Đã sao chép mã tham chiếu</p>
          </div>
        </div>
        <button type="button" id="ptp-to-pending-btn" class="paywall-cta w-full">Chuyển khoản thành công demo</button>
      </section>

      <!-- STEP 3: Pending -->
      <section id="ptp-step-pending" hidden class="bg-[#443025] border border-soft-sand/15 rounded-2xl p-6 flex flex-col items-center text-center gap-4 mt-4">
        <div class="w-14 h-14 rounded-full bg-[#D49A73]/20 text-[#D49A73] flex items-center justify-center">
          <span class="material-symbols-outlined text-[30px]" aria-hidden="true">hourglass_top</span>
        </div>
        <div class="flex flex-col items-center gap-2 w-full">
          <span class="px-3 py-1 rounded-full bg-soft-sand/15 text-soft-sand text-[12px] font-semibold">Đang đối soát VietQR…</span>
          <h2 class="font-section text-[22px] font-bold text-warm-ivory">Đang xác nhận giao dịch</h2>
          <p id="ptp-pending-desc" class="font-body text-[14px] font-medium text-soft-sand tabular-nums">Hệ thống đang đối soát khoản 5.900.000đ.</p>
          <div class="pending-silt-track mt-1" aria-hidden="true"><div class="pending-silt-bar"></div></div>
        </div>
        <div class="w-full flex flex-col gap-2.5 pt-2">
          <button type="button" id="ptp-confirm-btn" class="paywall-cta w-full">Hoàn tất đối soát</button>
          <button type="button" id="ptp-retry-btn" class="w-full min-h-[48px] rounded-full border border-soft-sand/30 text-warm-ivory text-[14px] font-semibold hover:bg-white/10">Thử lại mã VietQR</button>
        </div>
      </section>

    </main>

    <!-- Sticky CTA -->
    <div id="ptp-sticky-footer" class="paywall-sticky-bar shrink-0 absolute bottom-0 left-0 right-0 z-20 px-5 pt-3.5 pb-4">
      <button type="button" id="ptp-to-vietqr-btn" class="paywall-cta w-full">
        <span>Tiếp tục thanh toán</span>
      </button>
    </div>

    <!-- Compare Sheet -->
    <div id="ptp-compare-sheet" hidden class="sheet-scrim absolute inset-0 z-40 flex items-end justify-center bg-charcoal/55">
      <div class="sheet-panel w-full max-w-md bg-light-surface text-deep-earth rounded-t-[28px] p-6 flex flex-col gap-4 shadow-xl">
        <div class="flex items-center justify-between">
          <h2 class="font-display text-[20px] font-bold">So sánh gói PT</h2>
          <button type="button" id="ptp-close-compare" aria-label="Đóng" class="w-11 h-11 rounded-full hover:bg-soft-sand/50 inline-flex items-center justify-center">
            <span class="material-symbols-outlined text-[22px]" aria-hidden="true">close</span>
          </button>
        </div>
        <div class="divide-y divide-light-outline text-[13.5px]">
          <div class="py-2.5 flex items-center justify-between font-semibold text-rich-soil"><span>Gói</span><span class="w-24 text-right">Đơn giá/buổi</span><span class="w-16 text-right">Hạn</span></div>
          <div class="py-2.5 flex items-center justify-between tabular-nums"><span>5 buổi</span><span class="w-24 text-right">650.000đ</span><span class="w-16 text-right">30 ngày</span></div>
          <div class="py-2.5 flex items-center justify-between tabular-nums font-semibold"><span>10 buổi · Phổ biến</span><span class="w-24 text-right text-dark-olive">590.000đ</span><span class="w-16 text-right">60 ngày</span></div>
          <div class="py-2.5 flex items-center justify-between tabular-nums"><span>20 buổi</span><span class="w-24 text-right text-dark-olive">540.000đ</span><span class="w-16 text-right">120 ngày</span></div>
        </div>
      </div>
    </div>

    <!-- Sediment Success Overlay Trigger -->
    <div id="silt-liquid-overlay" hidden class="silt-overlay" role="dialog" aria-modal="true" aria-labelledby="silt-title">
      <div class="silt-content">
        <h2 id="silt-title">Đã cộng 10 buổi PT 1:1</h2>
        <p id="silt-desc">Gói PT của Hải đã sẵn sàng đặt lịch tại Phù Sa.</p>
      </div>
    </div>

  </div>`,
    script: "const siltOverlay = document.getElementById('silt-liquid-overlay');\n    const siltTitle = document.getElementById('silt-title');\n    const siltDesc = document.getElementById('silt-desc');\n    const stickyFooter = document.getElementById('ptp-sticky-footer');\n    const headerLabel = document.getElementById('ptp-header-label');\n    const backIcon = document.getElementById('ptp-back-icon');\n    const viewport = document.getElementById('screen-viewport') || document;\n    const steps = {\n      select: document.getElementById('ptp-step-select'),\n      vietqr: document.getElementById('ptp-step-vietqr'),\n      pending: document.getElementById('ptp-step-pending'),\n    };\n    let currentStep = 'select';\n    let selected = { sessions: '10', price: '5.900.000đ', exp: '60 ngày', ref: 'PHUSA PT0842 10B' };\n\n    function goStep(key) {\n      currentStep = key;\n      Object.entries(steps).forEach(([k, el]) => { el.hidden = k !== key; });\n      if (stickyFooter) stickyFooter.hidden = key !== 'select';\n      if (headerLabel) headerLabel.textContent = key === 'select' ? 'Gói PT 1:1' : (key === 'vietqr' ? 'Thanh toán VietQR' : 'Đối soát');\n      if (backIcon) backIcon.textContent = key === 'select' ? 'close' : 'arrow_back';\n    }\n\n    document.getElementById('ptp-back-btn').addEventListener('click', () => {\n      if (currentStep === 'vietqr') goStep('select');\n      else if (currentStep === 'pending') goStep('vietqr');\n      else window.location.href = '../pt-booking/PTBooking.html';\n    });\n\n    const bSlides = Array.from(document.querySelectorAll('.pw-benefit-slide'));\n    const bDots = Array.from(document.querySelectorAll('.ptp-bdot-bar'));\n    let bIdx = 0;\n    function showBenefit(nextIdx) {\n      const dir = nextIdx >= bIdx ? 1 : -1;\n      bIdx = Math.max(0, Math.min(bSlides.length - 1, nextIdx));\n      bSlides.forEach((s, i) => { s.hidden = i !== bIdx; });\n      bDots.forEach((d, i) => {\n        const on = i === bIdx;\n        d.className = on\n          ? 'ptp-bdot-bar block h-1.5 w-6 rounded-full bg-[#D49A73] transition-all'\n          : 'ptp-bdot-bar block h-1.5 w-1.5 rounded-full bg-soft-sand/35 transition-all';\n      });\n      viewport.dispatchEvent(new CustomEvent('phusa:paywall-benefit', { detail: { index: bIdx, direction: dir } }));\n    }\n    document.querySelectorAll('[data-ptp-bdot]').forEach(btn => {\n      btn.addEventListener('click', () => showBenefit(Number(btn.dataset.ptpBdot)));\n    });\n    let bsx = null;\n    const bStage = document.getElementById('ptp-benefit-stage');\n    bStage.addEventListener('touchstart', (e) => { bsx = e.touches[0].clientX; }, { passive: true });\n    bStage.addEventListener('touchend', (e) => {\n      if (bsx === null) return;\n      const dx = e.changedTouches[0].clientX - bsx;\n      bsx = null;\n      if (Math.abs(dx) < 35) return;\n      if (dx < 0 && bIdx < bSlides.length - 1) showBenefit(bIdx + 1);\n      else if (dx > 0 && bIdx > 0) showBenefit(bIdx - 1);\n    }, { passive: true });\n\n    document.querySelectorAll('.ptp-plan-card').forEach(card => {\n      card.addEventListener('click', () => {\n        selected = {\n          sessions: card.dataset.sessions,\n          price: card.dataset.price,\n          exp: card.dataset.exp,\n          ref: card.dataset.ref,\n        };\n        document.querySelectorAll('.ptp-plan-card').forEach(c => {\n          const on = c === card;\n          c.classList.toggle('is-selected', on);\n          c.setAttribute('aria-checked', String(on));\n        });\n        document.getElementById('ptp-perk-dynamic').textContent = `Hạn sử dụng ${selected.exp} · Bảo lưu tối đa 30 ngày`;\n        document.getElementById('ptp-legal-summary').textContent = `Thanh toán ${selected.price} một lần qua VietQR cho ${selected.sessions} buổi PT 1:1 · Thời hạn sử dụng ${selected.exp}. Liên hệ lễ tân để đổi huấn luyện viên hoặc bảo lưu.`;\n        viewport.dispatchEvent(new CustomEvent('phusa:paywall-plan', { detail: { card } }));\n      });\n    });\n\n    const compareSheet = document.getElementById('ptp-compare-sheet');\n    document.getElementById('ptp-open-compare').addEventListener('click', () => { compareSheet.hidden = false; });\n    document.getElementById('ptp-close-compare').addEventListener('click', () => { compareSheet.hidden = true; });\n    document.getElementById('ptp-restore-btn').addEventListener('click', () => { document.getElementById('ptp-restore-msg').hidden = false; });\n\n    document.getElementById('ptp-to-vietqr-btn').addEventListener('click', () => {\n      document.getElementById('ptp-qr-total').textContent = selected.price;\n      document.getElementById('ptp-ref-code').textContent = selected.ref;\n      document.getElementById('ptp-copy-toast').hidden = true;\n      goStep('vietqr');\n    });\n\n    document.getElementById('ptp-copy-ref').addEventListener('click', () => {\n      if (navigator.clipboard) navigator.clipboard.writeText(selected.ref).catch(() => {});\n      document.getElementById('ptp-copy-toast').hidden = false;\n    });\n\n    let pendingTimer = null;\n    function completeSuccess() {\n      clearTimeout(pendingTimer);\n      siltTitle.textContent = `Đã cộng ${selected.sessions} buổi PT 1:1`;\n      siltDesc.textContent = `Gói PT của Hải đã sẵn sàng đặt lịch (${selected.exp}).`;\n      siltOverlay.hidden = false;\n    }\n    document.getElementById('ptp-to-pending-btn').addEventListener('click', () => {\n      clearTimeout(pendingTimer);\n      document.getElementById('ptp-pending-desc').textContent = `Hệ thống đang đối soát khoản ${selected.price}.`;\n      goStep('pending');\n      pendingTimer = setTimeout(() => { if (currentStep === 'pending') completeSuccess(); }, 1900);\n    });\n    document.getElementById('ptp-retry-btn').addEventListener('click', () => { clearTimeout(pendingTimer); goStep('vietqr'); });\n    document.getElementById('ptp-confirm-btn').addEventListener('click', completeSuccess);"
  },
  "payment-failed": {
    ...{"id":"payment-failed","dir":"payment-failed","file":"PaymentFailed.html","label":"Thanh toán thất bại","group":"Tài khoản & Thanh toán","mode":"member","hasNav":false,"url":"phusa.vn/thanh-toan-that-bai"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative">

    <header class="shrink-0 px-gutter-lg pt-gutter-xl pb-gutter-md flex items-center justify-between gap-gutter-md">
      <a href="../renewal/Renewal.html" aria-label="Quay lại" class="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline bg-light-surface text-light-on-surface hover:bg-light-surface-container">
        <span class="material-symbols-outlined text-d5-workout" aria-hidden="true">arrow_back</span>
      </a>
      <h1 class="font-section text-d5-section text-light-on-surface">Thanh toán</h1>
      <div class="w-11 h-11" aria-hidden="true"></div>
    </header>

    <main class="app-main px-gutter-lg pb-8 flex flex-col justify-between gap-gutter-xl">
      <div class="flex flex-col gap-gutter-lg pt-4">
        <div class="w-14 h-14 rounded-full bg-light-surface-container text-alluvial-brown flex items-center justify-center">
          <span class="material-symbols-outlined text-[28px]" aria-hidden="true">error_outline</span>
        </div>

        <div class="flex flex-col gap-2">
          <h2 class="font-display text-[28px] leading-[34px] text-light-on-surface">Thanh toán chưa hoàn tất</h2>
          <p class="font-body text-d5-body text-light-on-surface-muted">Giao dịch VietQR đã hết thời gian xác nhận hoặc bị ngắt kết nối ngân hàng. Tài khoản của bạn chưa bị trừ tiền.</p>
        </div>

        <section class="rounded-lg bg-light-surface-container/25 border border-light-outline p-gutter-lg flex flex-col gap-2.5 text-[14px] tabular-nums">
          <div class="flex items-center justify-between">
            <span class="text-light-on-surface-muted">Gói đã chọn</span>
            <span class="font-semibold text-light-on-surface">Premium · 3 tháng</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-light-on-surface-muted">Số tiền</span>
            <span class="font-semibold text-light-on-surface">2.400.000đ</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-light-on-surface-muted">Lý do</span>
            <span class="font-semibold text-rich-soil">Hết hạn mã VietQR</span>
          </div>
        </section>
      </div>

      <div class="flex flex-col gap-3">
        <a href="../renewal/Renewal.html" class="w-full min-h-[48px] rounded-full bg-light-surface-dark text-light-on-surface-dark font-label text-d5-button inline-flex items-center justify-center gap-2 hover:bg-light-surface-soil">
          <span class="material-symbols-outlined text-[20px]" aria-hidden="true">qr_code_2</span>
          <span>Thử lại với VietQR</span>
        </a>
        <button type="button" id="contact-reception-btn" class="w-full min-h-[48px] rounded-full border border-light-outline bg-light-surface text-light-on-surface font-label text-d5-button hover:bg-light-surface-container">
          Liên hệ lễ tân
        </button>
        <p id="reception-note" hidden class="text-[13px] font-medium text-dark-olive text-center tabular-nums">
          Quầy lễ tân Phù Sa: 028 3822 0842 (06:00 – 22:00)
        </p>
      </div>
    </main>

  </div>`,
    script: "document.getElementById('contact-reception-btn').addEventListener('click', function () {\n      document.getElementById('reception-note').hidden = false;\n    });"
  },
  "settings": {
    ...{"id":"settings","dir":"settings","file":"Settings.html","label":"Cài đặt","group":"Tài khoản & Thanh toán","mode":"member","hasNav":false,"url":"phusa.vn/cai-dat"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative">

    <header class="shrink-0 px-gutter-lg pt-gutter-xl pb-gutter-md flex items-center justify-between gap-gutter-md">
      <a href="../profile-tab/ProfileTab.html" aria-label="Quay lại" class="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline bg-light-surface text-light-on-surface hover:bg-light-surface-container">
        <span class="material-symbols-outlined text-d5-workout" aria-hidden="true">arrow_back</span>
      </a>
      <h1 class="font-section text-d5-section text-light-on-surface">Cài đặt</h1>
      <div class="w-11 h-11" aria-hidden="true"></div>
    </header>

    <main class="app-main px-gutter-lg pb-10 flex flex-col gap-gutter-xl">
      <!-- Notifications -->
      <section class="flex flex-col gap-gutter-sm">
        <h2 class="font-section text-d5-section text-light-on-surface">Thông báo</h2>
        <div class="flex flex-col divide-y divide-light-outline/70">
          <div class="py-3.5 flex items-center justify-between gap-3">
            <div class="flex flex-col gap-0.5">
              <span class="font-body text-d5-body text-light-on-surface">Nhắc lịch tập</span>
              <span class="text-[13px] text-light-on-surface-muted">Nhắc trước giờ tập quen thuộc 30 phút</span>
            </div>
            <button type="button" role="switch" aria-checked="true" class="setting-toggle w-12 h-7 rounded-full bg-light-surface-dark p-1 flex items-center justify-end transition-colors">
              <span class="w-5 h-5 rounded-full bg-light-surface"></span>
            </button>
          </div>
          <div class="py-3.5 flex items-center justify-between gap-3">
            <div class="flex flex-col gap-0.5">
              <span class="font-body text-d5-body text-light-on-surface">Mức đông phòng tập</span>
              <span class="text-[13px] text-light-on-surface-muted">Báo khung giờ vắng hơn trong ngày</span>
            </div>
            <button type="button" role="switch" aria-checked="true" class="setting-toggle w-12 h-7 rounded-full bg-light-surface-dark p-1 flex items-center justify-end transition-colors">
              <span class="w-5 h-5 rounded-full bg-light-surface"></span>
            </button>
          </div>
          <div class="py-3.5 flex items-center justify-between gap-3">
            <div class="flex flex-col gap-0.5">
              <span class="font-body text-d5-body text-light-on-surface">Gia hạn &amp; hóa đơn</span>
              <span class="text-[13px] text-light-on-surface-muted">Nhắc trước khi gói tập hết hạn 7 ngày</span>
            </div>
            <button type="button" role="switch" aria-checked="true" class="setting-toggle w-12 h-7 rounded-full bg-light-surface-dark p-1 flex items-center justify-end transition-colors">
              <span class="w-5 h-5 rounded-full bg-light-surface"></span>
            </button>
          </div>
        </div>
      </section>

      <!-- Quiet Hours & Language -->
      <section class="flex flex-col gap-gutter-sm">
        <h2 class="font-section text-d5-section text-light-on-surface">Chung</h2>
        <div class="flex flex-col divide-y divide-light-outline/70">
          <div class="py-3.5 flex items-center justify-between gap-3">
            <div class="flex flex-col gap-0.5">
              <span class="font-body text-d5-body text-light-on-surface">Giờ yên lặng</span>
              <span class="text-[13px] text-light-on-surface-muted tabular-nums">22:00 – 06:30</span>
            </div>
            <button type="button" role="switch" aria-checked="true" class="setting-toggle w-12 h-7 rounded-full bg-light-surface-dark p-1 flex items-center justify-end transition-colors">
              <span class="w-5 h-5 rounded-full bg-light-surface"></span>
            </button>
          </div>
          <button type="button" id="lang-btn" class="py-3.5 flex items-center justify-between gap-3 text-left">
            <span class="font-body text-d5-body text-light-on-surface">Ngôn ngữ</span>
            <span id="lang-val" class="text-[14px] font-medium text-light-on-surface-muted">Tiếng Việt</span>
          </button>
        </div>
      </section>

      <!-- Logout -->
      <section class="pt-2">
        <a href="../auth/Auth.html" class="w-full min-h-[48px] rounded-full border border-light-outline bg-light-surface text-light-primary font-label text-d5-button inline-flex items-center justify-center hover:bg-light-surface-container">
          Đăng xuất
        </a>
      </section>
    </main>

  </div>`,
    script: "document.querySelectorAll('.setting-toggle').forEach(btn => {\n      btn.addEventListener('click', () => {\n        const on = btn.getAttribute('aria-checked') === 'true';\n        btn.setAttribute('aria-checked', String(!on));\n        btn.className = !on\n          ? 'setting-toggle w-12 h-7 rounded-full bg-light-surface-dark p-1 flex items-center justify-end transition-colors'\n          : 'setting-toggle w-12 h-7 rounded-full bg-light-outline p-1 flex items-center justify-start transition-colors';\n      });\n    });\n    document.getElementById('lang-btn').addEventListener('click', () => {\n      const el = document.getElementById('lang-val');\n      el.textContent = el.textContent === 'Tiếng Việt' ? 'English' : 'Tiếng Việt';\n    });"
  },
  "edit-profile": {
    ...{"id":"edit-profile","dir":"edit-profile","file":"EditProfile.html","label":"Sửa hồ sơ","group":"Tài khoản & Thanh toán","mode":"member","hasNav":false,"url":"phusa.vn/sua-ho-so"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative">

    <header class="shrink-0 px-gutter-lg pt-gutter-xl pb-gutter-md flex items-center justify-between gap-gutter-md">
      <a href="../profile-tab/ProfileTab.html" aria-label="Quay lại" class="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline bg-light-surface text-light-on-surface hover:bg-light-surface-container">
        <span class="material-symbols-outlined text-d5-workout" aria-hidden="true">arrow_back</span>
      </a>
      <h1 class="font-section text-d5-section text-light-on-surface">Sửa hồ sơ</h1>
      <div class="w-11 h-11" aria-hidden="true"></div>
    </header>

    <main class="app-main px-gutter-lg pb-8 flex flex-col justify-between gap-gutter-xl">
      <form id="edit-profile-form" class="flex flex-col gap-gutter-md">
        <div class="flex items-center gap-4 pb-2">
          <img src="./images/member_avatar_hai.webp" alt="Ảnh đại diện Hải" class="w-16 h-16 rounded-full object-cover border border-light-outline shrink-0">
          <div class="flex flex-col">
            <span class="font-section text-[16px] text-light-on-surface">Hải</span>
            <span class="text-[13px] text-light-on-surface-muted tabular-nums">ID: PS-2026-0842 · Premium</span>
          </div>
        </div>

        <div class="flex flex-col gap-1.5">
          <label for="ep-name" class="text-d5-support font-medium text-light-on-surface">Tên hiển thị</label>
          <input id="ep-name" type="text" value="Hải" class="w-full min-h-[48px] px-4 rounded-md border border-light-outline bg-light-surface text-light-on-surface text-d5-body focus:border-light-primary focus:ring-0">
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="flex flex-col gap-1.5">
            <label for="ep-height" class="text-d5-support font-medium text-light-on-surface">Chiều cao (cm)</label>
            <input id="ep-height" type="number" min="120" max="220" value="174" class="w-full min-h-[48px] px-4 rounded-md border border-light-outline bg-light-surface text-light-on-surface text-d5-body tabular-nums focus:border-light-primary focus:ring-0">
          </div>
          <div class="flex flex-col gap-1.5">
            <label for="ep-weight" class="text-d5-support font-medium text-light-on-surface">Cân nặng (kg)</label>
            <input id="ep-weight" type="number" min="35" max="200" value="68" class="w-full min-h-[48px] px-4 rounded-md border border-light-outline bg-light-surface text-light-on-surface text-d5-body tabular-nums focus:border-light-primary focus:ring-0">
          </div>
        </div>

        <div class="flex flex-col gap-1.5">
          <span class="text-d5-support font-medium text-light-on-surface">Mục tiêu chính</span>
          <div class="grid grid-cols-3 gap-2">
            <button type="button" data-goal="Tăng cơ" class="goal-chip min-h-[44px] px-3 rounded-full bg-light-surface-dark text-light-on-surface-dark text-[13px] font-semibold">Tăng cơ</button>
            <button type="button" data-goal="Giữ dáng" class="goal-chip min-h-[44px] px-3 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-[13px] font-medium">Giữ dáng</button>
            <button type="button" data-goal="Sức bền" class="goal-chip min-h-[44px] px-3 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-[13px] font-medium">Sức bền</button>
          </div>
        </div>

        <p id="ep-saved" hidden class="text-[13px] font-semibold text-dark-olive">Đã lưu thông tin hồ sơ.</p>

        <button type="submit" class="w-full min-h-[48px] mt-3 rounded-full bg-light-surface-dark text-light-on-surface-dark font-label text-d5-button hover:bg-light-surface-soil">
          Lưu thay đổi
        </button>
      </form>
    </main>

  </div>`,
    script: "document.querySelectorAll('.goal-chip').forEach(btn => {\n      btn.addEventListener('click', () => {\n        document.querySelectorAll('.goal-chip').forEach(b => {\n          const on = b === btn;\n          b.className = on\n            ? 'goal-chip min-h-[44px] px-3 rounded-full bg-light-surface-dark text-light-on-surface-dark text-[13px] font-semibold'\n            : 'goal-chip min-h-[44px] px-3 rounded-full border border-light-outline bg-light-surface text-light-on-surface text-[13px] font-medium';\n        });\n      });\n    });\n\n    document.getElementById('edit-profile-form').addEventListener('submit', function (e) {\n      e.preventDefault();\n      document.getElementById('ep-saved').hidden = false;\n    });"
  },
  "home-edge-states": {
    ...{"id":"home-edge-states","dir":"home-edge-states","file":"HomeEdgeStates.html","label":"Trạng thái thẻ & lịch tập","group":"Tài khoản & Thanh toán","mode":"member","hasNav":true,"navTab":"home-d5","url":"phusa.vn/trang-thai-the"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative">

    <!-- Designer Edge State Selector Bar (Preview Only) -->
    <div class="shrink-0 px-gutter-lg pt-gutter-md">
      <div role="tablist" aria-label="Trạng thái đặc biệt Trang chủ" class="grid grid-cols-4 gap-1 p-1 rounded-full bg-light-surface-container/60 border border-light-outline">
        <button type="button" data-edge-tab="expiring" class="edge-tab-btn min-h-[36px] rounded-full text-[11px] font-semibold transition-colors bg-light-surface-dark text-light-on-surface-dark">&lt; 7 ngày</button>
        <button type="button" data-edge-tab="expired" class="edge-tab-btn min-h-[36px] rounded-full text-[11px] font-medium transition-colors text-light-on-surface-muted">Hết hạn</button>
        <button type="button" data-edge-tab="frozen" class="edge-tab-btn min-h-[36px] rounded-full text-[11px] font-medium transition-colors text-light-on-surface-muted">Bảo lưu</button>
        <button type="button" data-edge-tab="noworkout" class="edge-tab-btn min-h-[36px] rounded-full text-[11px] font-medium transition-colors text-light-on-surface-muted">Nghỉ tập</button>
      </div>
    </div>

    <!-- Header -->
    <header class="shrink-0 px-gutter-lg pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md">
      <h1 class="font-display text-d5-greeting text-light-on-surface">Chào Hải.</h1>
      <div class="flex items-center gap-gutter-sm">
        <a
          href="../notifications/Notifications.html"
          aria-label="Thông báo"
          class="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline bg-light-surface text-light-on-surface hover:bg-light-surface-container transition-colors"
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

      <!-- Overlapping Hero + Membership Card -->
      <section class="relative flex flex-col">
        <div class="gym-photo rounded-lg overflow-hidden h-60">
          <img
            src="./images/abcgym_strength_workout.webp"
            alt="Không gian tập tạ tại Phù Sa"
            class="w-full h-full object-cover"
          >
        </div>

        <!-- Straight Dark Membership Card -->
        <article class="relative -mt-16 mx-3 overflow-hidden bg-light-surface-dark text-light-on-surface-dark rounded-lg p-gutter-lg flex flex-col gap-gutter-md shadow-lg">
          <svg aria-hidden="true" viewBox="0 0 330 210" fill="none" class="absolute inset-0 w-full h-full pointer-events-none opacity-65">
            <path d="M-16 40C68 14 142 74 228 36C282 14 316 28 350 18" stroke="#503626" stroke-width="1.5"/>
            <path d="M-16 112C72 84 156 150 244 108C296 84 326 98 350 88" stroke="#503626" stroke-width="2"/>
            <path d="M-16 170C88 142 174 198 264 162C308 144 334 154 350 146" stroke="#D49A73" stroke-width="0.9"/>
          </svg>

          <!-- Top Row -->
          <div class="relative flex flex-col gap-1">
            <span class="font-label text-d5-support font-semibold text-soft-sand">Phù Sa</span>
            <p id="edge-expiry-line" class="font-body text-d5-support font-semibold text-[#F0B48A] tabular-nums">
              <span class="text-natural-clay font-semibold">Premium</span> · Còn 5 ngày · Hạn 03/01/2027
            </p>
          </div>

          <!-- Middle Row -->
          <div class="relative flex flex-col gap-gutter-sm pt-gutter-xs">
            <div class="flex items-baseline gap-gutter-sm">
              <div class="inline-flex items-baseline tabular-nums">
                <span class="font-display text-d5-hero text-light-on-surface-dark">3</span>
                <span class="font-display text-d5-denom text-soft-sand/75">/5</span>
              </div>
              <span class="font-body text-d5-support font-medium text-soft-sand">buổi tuần này</span>
            </div>

            <div class="grid grid-cols-5 gap-1.5">
              <span class="h-1.5 rounded-full bg-sage-green"></span>
              <span class="h-1.5 rounded-full bg-sage-green"></span>
              <span class="h-1.5 rounded-full bg-sage-green"></span>
              <span class="h-1.5 rounded-full bg-light-surface-soil"></span>
              <span class="h-1.5 rounded-full bg-light-surface-soil"></span>
            </div>
          </div>

          <!-- Card Actions (Dynamic per Edge State) -->
          <div id="edge-actions-expiring" class="relative pt-gutter-xs flex items-center gap-2.5">
            <a href="../qr-pass/QRPass.html" class="flex-1 min-h-[48px] inline-flex items-center justify-center gap-1.5 bg-light-surface text-light-surface-dark rounded-full px-4 py-3 font-label text-d5-button hover:bg-light-surface-container transition-colors">
              <span class="material-symbols-outlined text-[20px]" aria-hidden="true">qr_code_2</span>
              <span>Hiện mã QR</span>
            </a>
            <a href="../renewal/Renewal.html" class="min-h-[48px] inline-flex items-center justify-center bg-natural-clay text-on-accent rounded-full px-5 py-3 font-label text-d5-button hover:opacity-90 transition-opacity">
              <span>Gia hạn</span>
            </a>
          </div>

          <div id="edge-actions-normal" hidden class="relative pt-gutter-xs">
            <a href="../qr-pass/QRPass.html" class="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-light-surface text-light-surface-dark rounded-full px-gutter-lg py-3 font-label text-d5-button hover:bg-light-surface-container transition-colors">
              <span class="material-symbols-outlined text-[20px]" aria-hidden="true">qr_code_2</span>
              <span>Hiện mã QR</span>
            </a>
          </div>

          <div id="edge-actions-expired" hidden class="relative pt-gutter-xs">
            <a href="../renewal/Renewal.html" class="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-natural-clay text-on-accent rounded-full px-gutter-lg py-3 font-label text-d5-button hover:opacity-90 transition-opacity">
              <span>Gia hạn ngay</span>
              <span class="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_forward</span>
            </a>
          </div>

          <div id="edge-actions-frozen" hidden class="relative pt-gutter-xs">
            <button id="frozen-info-btn" type="button" class="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-light-surface-soil text-soft-sand rounded-full px-gutter-lg py-3 font-label text-d5-button hover:bg-light-surface-soil/80 transition-colors">
              <span class="material-symbols-outlined text-[20px]" aria-hidden="true">ac_unit</span>
              <span>Thẻ đang bảo lưu</span>
            </button>
          </div>
        </article>
      </section>

      <!-- Today's Workout Row (Dynamic for No-Workout Edge State) -->
      <section id="edge-workout-default" class="flex items-center justify-between gap-gutter-md pt-gutter-xs">
        <div class="flex flex-col gap-gutter-xs">
          <h2 class="font-section text-d5-workout text-light-on-surface">Ngực &amp; tay sau</h2>
          <span class="font-body text-d5-support font-medium text-light-on-surface-muted tabular-nums">6 bài · 45 phút</span>
        </div>
        <a
          href="../active-workout/ActiveWorkout.html"
          class="shrink-0 min-h-[48px] inline-flex items-center justify-center gap-1.5 bg-light-primary text-light-on-primary rounded-full px-gutter-lg py-3 font-label text-d5-button hover:bg-light-surface-dark transition-colors"
        >
          <span>Bắt đầu</span>
          <span class="material-symbols-outlined text-d5-body" aria-hidden="true">arrow_forward</span>
        </a>
      </section>

      <section id="edge-workout-none" hidden class="flex items-center justify-between gap-gutter-md pt-gutter-xs">
        <div class="flex flex-col gap-gutter-xs">
          <h2 class="font-section text-d5-workout text-light-on-surface">Hôm nay không có lịch tập</h2>
          <span class="font-body text-d5-support font-medium text-light-on-surface-muted">Ngày nghỉ phục hồi cơ bắp</span>
        </div>
        <a
          href="../workout-tab/WorkoutTab.html"
          class="shrink-0 min-h-[48px] inline-flex items-center justify-center bg-light-surface-container text-light-surface-dark rounded-full px-gutter-lg py-3 font-label text-d5-button hover:bg-light-outline transition-colors"
        >
          <span>Chọn bài</span>
        </a>
      </section>

      <!-- Recent Activity -->
      <section class="flex flex-col gap-gutter-sm pt-gutter-xs">
        <h3 class="font-section text-d5-section text-light-on-surface">Gần đây</h3>
        <div class="flex flex-col divide-y divide-light-outline/70">
          <a href="../workout-detail/WorkoutDetail.html?session=pull" class="min-h-[56px] py-3 flex items-center justify-between gap-gutter-md">
            <span class="font-body text-d5-body text-light-on-surface">Lưng &amp; tay trước</span>
            <div class="flex items-center gap-gutter-sm">
              <span class="font-body text-d5-support font-medium text-light-on-surface-muted tabular-nums">Thứ 6 · 48 phút</span>
              <span class="material-symbols-outlined text-d5-workout text-light-on-surface-muted" aria-hidden="true">chevron_right</span>
            </div>
          </a>
          <a href="../workout-detail/WorkoutDetail.html?session=legs" class="min-h-[56px] py-3 flex items-center justify-between gap-gutter-md">
            <span class="font-body text-d5-body text-light-on-surface">Chân &amp; vai</span>
            <div class="flex items-center gap-gutter-sm">
              <span class="font-body text-d5-support font-medium text-light-on-surface-muted tabular-nums">Thứ 4 · 52 phút</span>
              <span class="material-symbols-outlined text-d5-workout text-light-on-surface-muted" aria-hidden="true">chevron_right</span>
            </div>
          </a>
        </div>
      </section>

    </main>



    <!-- Frozen Status Sheet -->
    <div id="frozen-sheet" hidden class="sheet-scrim absolute inset-0 z-40 flex items-end justify-center bg-light-on-surface/45">
      <div class="sheet-panel w-full max-w-md bg-light-surface rounded-t-[28px] p-gutter-lg pb-8 flex flex-col gap-gutter-md shadow-xl">
        <div class="flex items-center justify-between">
          <h2 class="font-section text-d5-section text-light-on-surface">Thẻ đang bảo lưu</h2>
          <button id="frozen-close" type="button" aria-label="Đóng" class="w-11 h-11 rounded-full border border-light-outline flex items-center justify-center">
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">close</span>
          </button>
        </div>
        <p class="text-d5-body text-light-on-surface-muted leading-relaxed">
          Gói Premium của bạn đang bảo lưu đến 10/01/2027. Toàn bộ 24 ngày còn lại được giữ nguyên và sẽ tự động kích hoạt lại khi hết thời gian bảo lưu.
        </p>
        <div class="flex items-center gap-2.5 pt-1">
          <a href="../profile-tab/ProfileTab.html" class="flex-1 min-h-[48px] inline-flex items-center justify-center rounded-full border border-light-outline text-d5-button text-light-on-surface hover:bg-light-surface-container/50 transition-colors">
            Xem hồ sơ thẻ
          </a>
          <button id="frozen-ok" type="button" class="flex-1 min-h-[48px] inline-flex items-center justify-center rounded-full bg-light-surface-dark text-light-on-surface-dark text-d5-button">
            Đóng
          </button>
        </div>
      </div>
    </div>

  </div>`,
    script: "const edgeTabs = document.querySelectorAll('.edge-tab-btn');\n    const expiryLine = document.getElementById('edge-expiry-line');\n    const actExpiring = document.getElementById('edge-actions-expiring');\n    const actNormal = document.getElementById('edge-actions-normal');\n    const actExpired = document.getElementById('edge-actions-expired');\n    const actFrozen = document.getElementById('edge-actions-frozen');\n    const wkDefault = document.getElementById('edge-workout-default');\n    const wkNone = document.getElementById('edge-workout-none');\n\n    const frozenBtn = document.getElementById('frozen-info-btn');\n    const frozenSheet = document.getElementById('frozen-sheet');\n    const frozenClose = document.getElementById('frozen-close');\n    const frozenOk = document.getElementById('frozen-ok');\n\n    function setEdgeState(key) {\n      edgeTabs.forEach(t => {\n        const active = t.dataset.edgeTab === key;\n        t.classList.toggle('bg-light-surface-dark', active);\n        t.classList.toggle('text-light-on-surface-dark', active);\n        t.classList.toggle('font-semibold', active);\n        t.classList.toggle('text-light-on-surface-muted', !active);\n        t.classList.toggle('font-medium', !active);\n      });\n\n      actExpiring.hidden = key !== 'expiring';\n      actNormal.hidden = key !== 'noworkout';\n      actExpired.hidden = key !== 'expired';\n      actFrozen.hidden = key !== 'frozen';\n      wkDefault.hidden = key === 'noworkout';\n      wkNone.hidden = key !== 'noworkout';\n\n      if (key === 'expiring') {\n        expiryLine.className = 'font-body text-d5-support font-semibold text-[#F0B48A] tabular-nums';\n        expiryLine.innerHTML = '<span class=\"text-natural-clay font-semibold\">Premium</span> · Còn 5 ngày · Hạn 03/01/2027';\n      } else if (key === 'expired') {\n        expiryLine.className = 'font-body text-d5-support font-semibold text-[#F0B48A] tabular-nums';\n        expiryLine.innerHTML = '<span class=\"text-natural-clay font-semibold\">Premium</span> · Đã hết hạn · 19/12/2026';\n      } else if (key === 'frozen') {\n        expiryLine.className = 'font-body text-d5-support font-medium text-soft-sand tabular-nums';\n        expiryLine.innerHTML = '<span class=\"text-natural-clay font-semibold\">Premium</span> · Đang bảo lưu · Còn 24 ngày';\n      } else {\n        expiryLine.className = 'font-body text-d5-support font-medium text-soft-sand tabular-nums';\n        expiryLine.innerHTML = '<span class=\"text-natural-clay font-semibold\">Premium</span> · Còn 24 ngày · Hạn 19/01/2027';\n      }\n    }\n\n    edgeTabs.forEach(btn => btn.addEventListener('click', () => setEdgeState(btn.dataset.edgeTab)));\n\n    frozenBtn.addEventListener('click', () => { frozenSheet.hidden = false; });\n    frozenClose.addEventListener('click', () => { frozenSheet.hidden = true; });\n    frozenOk.addEventListener('click', () => { frozenSheet.hidden = true; });\n    frozenSheet.addEventListener('click', e => {\n      if (e.target === frozenSheet) frozenSheet.hidden = true;\n    });"
  },
  "system-states": {
    ...{"id":"system-states","dir":"system-states","file":"SystemStates.html","label":"Trạng thái hệ thống","group":"Tài khoản & Thanh toán","mode":"member","hasNav":true,"navTab":null,"url":"phusa.vn/he-thong"},
    html: `<div class="app-shell flex flex-col max-w-md mx-auto bg-light-surface relative">

    <header class="shrink-0 px-gutter-lg pt-gutter-xl pb-gutter-md flex items-center justify-between gap-gutter-md">
      <a href="../profile-tab/ProfileTab.html" aria-label="Quay lại" class="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline bg-light-surface text-light-on-surface hover:bg-light-surface-container">
        <span class="material-symbols-outlined text-d5-workout" aria-hidden="true">arrow_back</span>
      </a>
      <h1 class="font-section text-d5-section text-light-on-surface">Trạng thái hệ thống</h1>
      <div class="w-11 h-11" aria-hidden="true"></div>
    </header>

    <main class="app-main px-gutter-lg pb-nav-clearance flex flex-col gap-gutter-xl">
      <!-- 1. Loading Skeleton -->
      <section class="flex flex-col gap-2.5" aria-label="Đang tải dữ liệu">
        <span class="text-[12px] font-semibold text-light-on-surface-muted uppercase tracking-wide">Đang tải</span>
        <div class="rounded-lg bg-light-surface-container/50 p-gutter-lg flex flex-col gap-3">
          <div class="flex items-center justify-between">
            <div class="h-4 w-24 rounded-full bg-soft-sand silt-skel"></div>
            <div class="h-4 w-16 rounded-full bg-soft-sand silt-skel"></div>
          </div>
          <div class="h-7 w-44 rounded-md bg-soft-sand silt-skel"></div>
          <div class="h-3.5 w-full rounded-full bg-soft-sand/75 silt-skel"></div>
        </div>
      </section>

      <!-- 2. Empty State -->
      <section class="flex flex-col gap-2.5" aria-label="Trạng thái trống">
        <span class="text-[12px] font-semibold text-light-on-surface-muted uppercase tracking-wide">Chưa có dữ liệu</span>
        <div class="rounded-lg border border-light-outline bg-light-surface p-gutter-lg flex flex-col items-start gap-2.5">
          <span class="material-symbols-outlined text-[24px] text-light-primary" aria-hidden="true">event_note</span>
          <h2 class="font-section text-[16px] text-light-on-surface">Chưa có buổi tập nào</h2>
          <p class="text-[13px] leading-[19px] text-light-on-surface-muted">Khi bạn hoàn thành buổi tập đầu tiên trong tuần, lịch sử và tổng khối lượng sẽ hiển thị tại đây.</p>
          <a href="../workout-tab/WorkoutTab.html" class="mt-1 min-h-[40px] px-4 rounded-full bg-light-surface-dark text-light-on-surface-dark text-[13px] font-semibold inline-flex items-center">
            Chọn buổi tập
          </a>
        </div>
      </section>

      <!-- 3. Offline / Error State -->
      <section class="flex flex-col gap-2.5" aria-label="Mất kết nối">
        <span class="text-[12px] font-semibold text-light-on-surface-muted uppercase tracking-wide">Ngoại tuyến / Lỗi</span>
        <div class="rounded-lg bg-light-surface-dark text-light-on-surface-dark p-gutter-lg flex flex-col items-start gap-2.5">
          <span class="material-symbols-outlined text-[24px] text-natural-clay" aria-hidden="true">wifi_off</span>
          <h2 class="font-section text-[16px] text-light-on-surface-dark">Không có kết nối mạng</h2>
          <p class="text-[13px] leading-[19px] text-soft-sand/90 text-balance">Mã QR thành viên và dữ liệu tập gần nhất vẫn dùng được ngoại tuyến. Vui lòng thử tải lại khi có mạng.</p>
          <button type="button" id="retry-conn-btn" class="mt-1 min-h-[40px] px-4 rounded-full bg-light-surface text-light-surface-dark text-[13px] font-semibold">
            Thử lại
          </button>
        </div>
      </section>
    </main>



  </div>`,
    script: ""
  },
};
