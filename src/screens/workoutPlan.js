import { mountPicker } from './exercisePicker.js';
import { target } from '../../apps/mobile/src/data/exerciseCatalog';
export function mountWorkoutPlan(root, { navigate }) {
  const routines = {
    nguc: {
      title: 'Ngực & tay sau',
      exercises: [
        { name: 'Đẩy tạ đòn ghế phẳng', sets: 4, reps: '8–10', weight: 60 },
        { name: 'Đẩy tạ đơn ghế dốc trên', sets: 3, reps: '10–12', weight: 22 },
        { name: 'Ép ngực với máy cáp', sets: 3, reps: '12–15', weight: 15 },
        { name: 'Xà kép tập ngực & tay sau', sets: 3, reps: '10', weight: 0 },
        { name: 'Kéo cáp dây thừng tay sau', sets: 3, reps: '12', weight: 20 },
        { name: 'Duỗi tay sau qua đầu', sets: 2, reps: '12–15', weight: 14 },
      ],
    },
    lung: {
      title: 'Lưng & tay trước',
      exercises: [
        { name: 'Kéo xà rộng tay', sets: 4, reps: '8–10', weight: 55 },
        { name: 'Chèo tạ đòn cúi người', sets: 4, reps: '8–10', weight: 65 },
        { name: 'Kéo cáp ngồi hẹp tay', sets: 3, reps: '10–12', weight: 50 },
        { name: 'Cuốn tạ đòn tay trước', sets: 3, reps: '10', weight: 25 },
        { name: 'Cuốn tạ đơn kiểu búa', sets: 3, reps: '12', weight: 14 },
      ],
    },
    chan: {
      title: 'Chân & vai',
      exercises: [
        { name: 'Squat tạ đòn', sets: 4, reps: '8', weight: 80 },
        { name: 'Đạp đùi máy nghiêng', sets: 3, reps: '12', weight: 120 },
        { name: 'Đẩy vai tạ đơn ngồi', sets: 4, reps: '10', weight: 20 },
        { name: 'Dang tay tạ đơn vai giữa', sets: 3, reps: '15', weight: 10 },
        { name: 'Nhón bắp chân đứng', sets: 3, reps: '15', weight: 60 },
      ],
    },
  };

  const get = (id) => root.querySelector('#' + id);
  const listEl = get('plan-exercise-list'),
    titleInput = get('plan-title-input');
  const goalVal = get('goal-val'),
    start = get('save-start-btn');
  const pills = root.querySelector('.routine-pill').parentNode;
  const count = pills.previousElementSibling.querySelector('span');
  const read = (key) => {
    try {
      return JSON.parse(localStorage.getItem('phusa_demo_' + key));
    } catch {
      return null;
    }
  };
  const plan = read('plan');
  const saved = new Map(Object.entries(plan?.saved || {}));
  let activeKey = 'nguc';
  if (plan?.exercises?.length) {
    activeKey =
      plan.key || Object.keys(routines).find((key) => routines[key].title === plan.title) || 'custom';
    saved.set(activeKey, { title: plan.title, exercises: plan.exercises });
  }
  const ongoing = !!read('active_session')?.exercises?.length;
  if (ongoing) start.textContent = 'Lưu & tiếp tục';
  let currentExercises;
  let goal = Number(read('goal')) || 5;
  goalVal.textContent = goal;

  function renderExercises() {
    listEl.replaceChildren();
    if (!currentExercises.length) {
      listEl.innerHTML = '<p class="py-4 text-light-on-surface-muted">Chọn “Thêm bài” để bắt đầu.</p>';
      return;
    }
    currentExercises.forEach((ex, idx) => {
      const row = document.createElement('div');
      row.className = 'py-3 flex flex-col gap-2';
      row.innerHTML = `<div class="flex items-center justify-between gap-2">
      <strong class="text-[15px] font-semibold"></strong>
      <button type="button" data-del="${idx}" class="shrink-0 w-11 h-11 rounded-full text-light-on-surface-muted">
        <span class="material-symbols-outlined text-[18px]" aria-hidden="true">delete</span>
      </button>
    </div>
    <div class="grid grid-cols-3 gap-2">
      <label>Hiệp<input data-field="sets" inputmode="numeric"></label>
      <label>Lần<input data-field="reps"></label>
      <label>kg<input data-field="weight" inputmode="decimal"></label>
    </div>`;
      row.querySelector('strong').textContent = idx + 1 + '. ' + ex.name;
      const remove = row.querySelector('button');
      remove.ariaLabel = 'Xóa ' + ex.name;
      remove.onclick = () => {
        currentExercises.splice(idx, 1);
        renderExercises();
        (
          listEl.children[Math.min(idx, currentExercises.length - 1)]?.querySelector('button') ||
          get('open-picker-btn')
        ).focus();
      };
      for (const input of row.querySelectorAll('input')) {
        const key = input.dataset.field;
        input.value = ex[key];
        input.oninput = () => {
          ex[key] = input.value;
          row.querySelectorAll('input').forEach((node) => node.setCustomValidity(''));
        };
      }
      listEl.appendChild(row);
    });
  }

  function renderPills() {
    const keys = [...new Set([...Object.keys(routines), ...saved.keys()])];
    count.textContent = keys.length + ' giáo án';
    pills.replaceChildren();
    keys.forEach((key) => {
      const item = saved.get(key) || routines[key];
      const el = document.createElement('button');
      el.type = 'button';
      el.dataset.routine = key;
      el.className =
        'routine-pill shrink-0 min-h-[44px] px-4 rounded-full text-[14px] font-semibold ' +
        (key === activeKey
          ? 'bg-light-surface-dark text-light-on-surface-dark'
          : 'border border-light-outline');
      el.textContent = item.title;
      el.setAttribute('aria-pressed', String(key === activeKey));
      el.onclick = () => select(key, item);
      pills.appendChild(el);
    });
    const active = pills.querySelector('[aria-pressed=true]');
    if (active) pills.scrollLeft = active.offsetLeft - pills.offsetLeft;
  }

  function select(key, item) {
    activeKey = key;
    titleInput.value = item.title;
    currentExercises = item.exercises.map((ex) => ({ ...ex }));
    renderPills();
    renderExercises();
  }
  select(activeKey, saved.get(activeKey) || routines.nguc);
  get('new-plan-btn').onclick = () => {
    select('user-' + Date.now(), { title: 'Giáo án mới', exercises: [] });
    titleInput.select();
  };
  get('goal-minus').onclick = () => (goalVal.textContent = goal = Math.max(1, goal - 1));
  get('goal-plus').onclick = () => (goalVal.textContent = goal = Math.min(7, goal + 1));

  mountPicker(
    root,
    () => currentExercises,
    (ex) => {
      currentExercises.push(ex);
      renderExercises();
      return listEl.lastElementChild;
    },
  );

  function save(andStart) {
    if (!currentExercises.length) {
      get('open-picker-btn').focus();
      return;
    }
    const exercises = [];
    for (const [index, ex] of currentExercises.entries()) {
      const reps = String(ex.reps).trim();
      const suffix = reps.match(/(?: giây|\/chân|\/bên| lần)$/)?.[0] || '';
      const values = target(String(ex.sets), reps.slice(0, reps.length - suffix.length), String(ex.weight));
      if (!values) {
        const fields = listEl.children[index].querySelectorAll('input');
        const input = fields[!target(String(ex.sets), '1', '0') ? 0 : !target('1', reps, '0') ? 1 : 2];
        input.setCustomValidity('Nhập 1–10 hiệp, số lần (VD 8–12) và kg từ 0.');
        input.reportValidity();
        return;
      }
      exercises.push({ ...ex, ...values, reps: values.reps + (suffix === ' lần' ? '' : suffix) });
    }
    const next = { title: titleInput.value.trim() || 'Buổi tập hôm nay', exercises };
    saved.set(activeKey, next);
    localStorage.setItem('phusa_demo_goal', String(goal));
    localStorage.setItem(
      'phusa_demo_plan',
      JSON.stringify({ ...next, key: activeKey, saved: Object.fromEntries(saved) }),
    );
    if (andStart) navigate('active-workout', ongoing ? '' : '?fresh=1');
    else navigate('workout-tab');
  }
  get('save-plan-btn').onclick = () => save(false);
  start.onclick = () => save(true);

  // AI Plan Suggestion (AI · Mô phỏng)
  const AI_PLAN_TEMPLATES = {
    full: {
      label: 'Toàn thân',
      gym: [
        { name: 'Squat tạ đòn', sets: 4, reps: '8', weight: 75 },
        { name: 'Đẩy tạ đòn ghế phẳng', sets: 3, reps: '8–10', weight: 55 },
        { name: 'Kéo cáp ngồi hẹp tay', sets: 3, reps: '10–12', weight: 50 },
        { name: 'Đẩy vai tạ đơn ngồi', sets: 3, reps: '10', weight: 18 },
        { name: 'Plank giữ thăng bằng', sets: 3, reps: '45 giây', weight: 0 },
      ],
      db: [
        { name: 'Goblet Squat tạ đơn', sets: 4, reps: '10–12', weight: 22 },
        { name: 'Đẩy tạ đơn ghế phẳng', sets: 3, reps: '10', weight: 20 },
        { name: 'Chèo tạ đơn một tay', sets: 3, reps: '10–12', weight: 22 },
        { name: 'Đẩy vai tạ đơn đứng', sets: 3, reps: '10', weight: 14 },
        { name: 'Deadlift Romania tạ đơn', sets: 3, reps: '10', weight: 24 },
      ],
    },
    upper: {
      label: 'Thân trên',
      gym: [
        { name: 'Đẩy tạ đòn ghế phẳng', sets: 4, reps: '8–10', weight: 60 },
        { name: 'Kéo xà rộng tay', sets: 4, reps: '8–10', weight: 55 },
        { name: 'Đẩy vai tạ đơn ngồi', sets: 3, reps: '10', weight: 20 },
        { name: 'Kéo cáp dây thừng tay sau', sets: 3, reps: '12', weight: 20 },
        { name: 'Cuốn tạ đòn tay trước', sets: 3, reps: '10', weight: 25 },
      ],
      db: [
        { name: 'Đẩy tạ đơn ghế dốc trên', sets: 4, reps: '10–12', weight: 22 },
        { name: 'Chèo tạ đơn hai tay', sets: 4, reps: '10', weight: 20 },
        { name: 'Dang tay tạ đơn vai giữa', sets: 3, reps: '12–15', weight: 10 },
        { name: 'Duỗi tay sau qua đầu', sets: 3, reps: '12', weight: 14 },
        { name: 'Cuốn tạ đơn kiểu búa', sets: 3, reps: '12', weight: 14 },
      ],
    },
    lower: {
      label: 'Thân dưới',
      gym: [
        { name: 'Squat tạ đòn', sets: 4, reps: '8', weight: 80 },
        { name: 'Deadlift Romania', sets: 3, reps: '8–10', weight: 70 },
        { name: 'Đạp đùi máy nghiêng', sets: 3, reps: '12', weight: 120 },
        { name: 'Gập đùi sau nằm máy', sets: 3, reps: '12', weight: 40 },
        { name: 'Nhón bắp chân đứng', sets: 3, reps: '15', weight: 60 },
      ],
      db: [
        { name: 'Goblet Squat tạ đơn', sets: 4, reps: '10–12', weight: 24 },
        { name: 'Deadlift Romania tạ đơn', sets: 4, reps: '10', weight: 24 },
        { name: 'Chùng chân tạ đơn tại chỗ', sets: 3, reps: '10/chân', weight: 16 },
        { name: 'Nâng hông tạ đơn', sets: 3, reps: '12', weight: 26 },
        { name: 'Nhón bắp chân cầm tạ đơn', sets: 3, reps: '15', weight: 20 },
      ],
    },
  };

  let aiArea = 'full';
  let aiEquip = 'gym';
  let aiDur = '30';
  let aiPreviewExercises = [];
  let aiTimer = null;

  const aiSheet = get('ai-plan-sheet');
  const aiForm = get('ai-plan-form');
  const aiLoading = get('ai-plan-loading');
  const aiPreview = get('ai-plan-preview');
  const aiPreviewTitle = get('ai-preview-title');
  const aiPreviewList = get('ai-preview-list');

  function syncAiPills(selector, attr, activeVal) {
    root.querySelectorAll(selector).forEach((btn) => {
      const on = btn.dataset[attr] === activeVal;
      btn.className = on
        ? btn.className
            .replace(/border border-light-outline bg-light-surface text-light-on-surface|font-medium/g, '')
            .trim() + ' bg-light-surface-dark text-light-on-surface-dark font-semibold'
        : btn.className
            .replace(/bg-light-surface-dark text-light-on-surface-dark|font-semibold/g, '')
            .trim() + ' border border-light-outline bg-light-surface text-light-on-surface font-medium';
    });
  }

  function buildAiDraft() {
    const tpl = AI_PLAN_TEMPLATES[aiArea] || AI_PLAN_TEMPLATES.full;
    const base = tpl[aiEquip] || tpl.gym;
    const count = aiDur === '20' ? 3 : aiDur === '45' ? 5 : 4;
    aiPreviewExercises = base.slice(0, count).map((ex) => ({
      ...ex,
      sets: aiDur === '20' ? Math.max(2, ex.sets - 1) : ex.sets,
    }));
    const equipLabel = aiEquip === 'db' ? 'Tạ đơn' : 'Phòng gym';
    aiPreviewTitle.textContent = `${tpl.label} · ${equipLabel} · ${aiDur} phút`;
    aiPreviewList.innerHTML = '';
    aiPreviewExercises.forEach((ex, idx) => {
      const row = document.createElement('div');
      row.className = 'py-2.5 flex items-center justify-between gap-2';
      row.innerHTML = `
          <span class="font-body text-[14px] font-medium text-light-on-surface min-w-0 truncate">${idx + 1}. ${ex.name}</span>
          <div class="flex items-center gap-1.5 shrink-0 text-[12px]">
            <input type="number" min="1" max="10" value="${ex.sets}" data-ai-idx="${idx}" data-ai-field="sets" aria-label="Số hiệp" class="w-11 px-1.5 py-1 rounded-sm border border-light-outline bg-light-surface text-center font-semibold tabular-nums">
            <span class="text-light-on-surface-muted">×</span>
            <input type="text" value="${ex.reps}" data-ai-idx="${idx}" data-ai-field="reps" aria-label="Số lần" class="w-16 px-1.5 py-1 rounded-sm border border-light-outline bg-light-surface text-center font-semibold tabular-nums">
          </div>
        `;
      aiPreviewList.appendChild(row);
    });
    aiPreviewList.querySelectorAll('input').forEach((inp) => {
      inp.addEventListener('change', () => {
        const i = parseInt(inp.dataset.aiIdx, 10);
        const f = inp.dataset.aiField;
        aiPreviewExercises[i][f] = f === 'reps' ? inp.value : Math.max(1, parseInt(inp.value || '1', 10));
      });
    });
  }

  root.querySelectorAll('.ai-area-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      aiArea = btn.dataset.aiArea;
      syncAiPills('.ai-area-btn', 'aiArea', aiArea);
    });
  });
  root.querySelectorAll('.ai-equip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      aiEquip = btn.dataset.aiEquip;
      syncAiPills('.ai-equip-btn', 'aiEquip', aiEquip);
    });
  });
  root.querySelectorAll('.ai-dur-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      aiDur = btn.dataset.aiDur;
      syncAiPills('.ai-dur-btn', 'aiDur', aiDur);
    });
  });

  get('open-ai-plan-btn').addEventListener('click', () => {
    clearTimeout(aiTimer);
    aiForm.hidden = false;
    aiLoading.hidden = true;
    aiPreview.hidden = true;
    aiSheet.hidden = false;
  });

  get('close-ai-plan-btn').addEventListener('click', () => {
    clearTimeout(aiTimer);
    aiSheet.hidden = true;
  });

  get('ai-generate-btn').addEventListener('click', () => {
    clearTimeout(aiTimer);
    aiForm.hidden = true;
    aiPreview.hidden = true;
    aiLoading.hidden = false;
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 80 : 420;
    aiTimer = setTimeout(() => {
      buildAiDraft();
      aiLoading.hidden = true;
      aiPreview.hidden = false;
    }, delay);
  });

  get('ai-back-options-btn').addEventListener('click', () => {
    aiPreview.hidden = true;
    aiForm.hidden = false;
  });

  get('ai-use-plan-btn').addEventListener('click', () => {
    const tpl = AI_PLAN_TEMPLATES[aiArea] || AI_PLAN_TEMPLATES.full;

    select('user-' + Date.now(), { title: `${tpl.label} · ${aiDur} phút`, exercises: aiPreviewExercises });
    aiSheet.hidden = true;
  });
  return () => clearTimeout(aiTimer);
}
