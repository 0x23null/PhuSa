export function mountWorkoutTab(viewport) {
  const get = (id) => viewport.querySelector('#' + id);
  const defaultPlan = {
    title: 'Ngực & tay sau',
    exercises: [
      { name: 'Đẩy tạ đòn ghế phẳng', muscle: 'Ngực', sets: 4, reps: '8–10', weight: 60 },
      { name: 'Đẩy tạ đơn ghế dốc trên', muscle: 'Ngực', sets: 3, reps: '10–12', weight: 22 },
      { name: 'Ép ngực với máy cáp', muscle: 'Ngực', sets: 3, reps: '12–15', weight: 15 },
      {
        name: 'Xà kép tập ngực & tay sau',
        muscle: 'Ngực · Tay sau',
        sets: 3,
        reps: '10',
        weight: 0,
      },
      { name: 'Kéo cáp dây thừng tay sau', muscle: 'Tay sau', sets: 3, reps: '12', weight: 20 },
      { name: 'Duỗi tay sau qua đầu', muscle: 'Tay sau', sets: 2, reps: '12–15', weight: 14 },
    ],
  };

  let plan = defaultPlan;
  try {
    const saved = localStorage.getItem('phusa_demo_plan');
    const data = saved && JSON.parse(saved);
    if (Array.isArray(data?.exercises) && data.exercises.length) plan = data;
    const active = JSON.parse(localStorage.getItem('phusa_demo_active_session') || 'null');
    if (active?.exercises?.length) {
      const button = get('wt-start-btn');
      button.setAttribute('href', '../active-workout/ActiveWorkout.html');
      button.firstElementChild.textContent = 'Tiếp tục';
    }
  } catch (_) {}

  const listEl = get('wt-exercise-list');
  const titleEl = get('wt-plan-title');
  const metaEl = get('wt-summary-meta');
  let editingIndex = 0;

  function updateSummary() {
    titleEl.textContent = plan.title;
    const totalSets = plan.exercises.reduce((s, e) => s + Number(e.sets || 0), 0);
    const estMins = Math.max(20, plan.exercises.length * 7 + 3);
    metaEl.textContent = `${plan.exercises.length} bài · ${totalSets} hiệp · ${estMins} phút`;
  }

  function updateRow(btn, ex) {
    btn.querySelector('strong').textContent = ex.name;
    btn.querySelector('small').textContent = `${ex.sets} hiệp × ${ex.reps}${/giây|\//.test(ex.reps) ? "" : " lần"}`;
    btn.querySelector('.exercise-weight').textContent =
      ex.weight > 0 ? `${ex.weight} kg` : 'Không tạ';
  }

  function renderList() {
    updateSummary();
    const rows = document.createDocumentFragment();

    plan.exercises.forEach((ex, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.innerHTML = `
          <span class="exercise-index font-display"></span>
          <span class="exercise-body"><strong></strong><small></small></span>
          <span class="exercise-weight"></span>
          <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
        `;
      btn.querySelector('.exercise-index').textContent = String(i + 1).padStart(2, '0');
      updateRow(btn, ex);
      btn.addEventListener('click', () => openExSheet(i));
      rows.appendChild(btn);
    });
    listEl.replaceChildren(rows);
  }

  const HOURLY_CHECKINS = [
    { hour: '06', full: '06:00', count: 18 },
    { hour: '12', full: '12:00', count: 16 },
    { hour: '16', full: '16:00', count: 24 },
    { hour: '18', full: '18:00', count: 42 },
    { hour: '20:30', full: '20:30', count: 15 },
  ];
  const selectedHour = '20:30';

  function renderHourlyBars() {
    const wrap = get('wt-hourly-bars');
    if (wrap.childElementCount) return;
    const detail = get('wt-hourly-detail');
    const maxCount = Math.max(...HOURLY_CHECKINS.map((h) => h.count));
    let previous;
    function select(btn, item) {
      if (previous) previous.setAttribute('aria-pressed', 'false');
      previous = btn;
      btn.setAttribute('aria-pressed', 'true');
      detail.textContent = `${item.full} · ${item.count} lượt`;
    }
    HOURLY_CHECKINS.forEach((item) => {
      const barPx = Math.max(10, Math.round((item.count / maxCount) * 52));
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'flex flex-col items-center gap-1 min-h-[44px] justify-end group';
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = `
          <div class="w-full flex items-end justify-center px-1.5 border-b border-light-outline/80" style="height:56px">
            <div class="w-full rounded-t-sm transition-colors bg-light-surface-container group-aria-pressed:bg-dark-olive" style="height:${barPx}px"></div>
          </div>
          <span class="text-[11px] tabular-nums font-medium text-light-on-surface-muted group-aria-pressed:font-bold group-aria-pressed:text-dark-olive">${item.hour}</span>
        `;
      btn.onclick = () => select(btn, item);
      wrap.appendChild(btn);
      if (item.hour === selectedHour) select(btn, item);
    });
  }

  const scheduleSheet = get('schedule-sheet');
  const exSheet = get('ex-sheet');
  function openScheduleSheet() {
    renderHourlyBars();
    scheduleSheet.hidden = false;
  }
  get('open-schedule-btn').addEventListener('click', openScheduleSheet);
  const scheduleStripBtn = get('open-schedule-strip');
  if (scheduleStripBtn) scheduleStripBtn.addEventListener('click', openScheduleSheet);
  get('close-schedule-btn').addEventListener('click', () => {
    scheduleSheet.hidden = true;
  });

  function openExSheet(idx) {
    editingIndex = idx;
    const ex = plan.exercises[idx];
    get('ex-sheet-title').textContent = ex.name;
    get('ex-edit-sets').value = ex.sets;
    get('ex-edit-reps').value = ex.reps;
    get('ex-edit-weight').value = ex.weight;
    exSheet.hidden = false;
  }
  get('close-ex-btn').addEventListener('click', () => {
    exSheet.hidden = true;
  });
  get('save-ex-btn').addEventListener('click', () => {
    plan.exercises[editingIndex].sets = Math.min(10, Math.max(1, Number.parseInt(get('ex-edit-sets').value, 10) || 3));
    plan.exercises[editingIndex].reps = get('ex-edit-reps').value || '10';
    plan.exercises[editingIndex].weight = Math.max(0, parseFloat(get('ex-edit-weight').value || 0));
    localStorage.setItem('phusa_demo_plan', JSON.stringify(plan));
    exSheet.hidden = true;
    updateRow(listEl.children[editingIndex], plan.exercises[editingIndex]);
    updateSummary();
  });

  renderList();
}
