import { normalVisits, quietVisit } from '../../apps/mobile/src/data/visitDensity.ts';
import { visitReply } from '../../apps/mobile/src/components/assistantVisits.ts';
import { HISTORY_PROMPT, historyReply } from '../../apps/mobile/src/components/assistantHistory.ts';
import { CLASS_PROMPT, classQuery, SEARCH_DURATION } from '../../apps/mobile/src/components/assistantClasses.ts';
import { showSearch, showChoices } from './assistantClasses.js';
import { THINKING_DURATION_MS } from '../../apps/mobile/src/components/assistantTiming.ts';
import { readProgress } from './progress.js';
import { assistantDot, makeCompanionPlayful } from './assistantDot.js';
import './assistantHub.css';

const icon = name => `<span class="material-symbols-outlined" aria-hidden="true">${name}</span>`;
const questions = [
  ['fitness_center','Hôm nay tập gì?'],
  ['schedule','Giờ nào vắng?'],
  ['qr_code_2','Gói của tôi còn bao nhiêu ngày?'],
  ['calendar_month','Tết phòng mở mấy giờ?'],
  ['person','Phòng đang đông không?'],
  ['edit_note','Tuần này tôi tập thế nào?'],
  ['fitness_center',HISTORY_PROMPT],
  ['calendar_month',CLASS_PROMPT],
];
const quick = i => `<button type="button" class="qa-chip" data-question="${i}">${icon(questions[i][0])}${questions[i][1]}${i===7?'<small class="ai-demo">DEMO</small>':''}${icon('arrow_forward')}</button>`;

export const assistantHub = `
  <div class="app-shell assistant-hub">
    <header>
      <a href="javascript:history.back()" aria-label="Quay lại">${icon('arrow_back')}</a>
      <h1 class="font-section">Trợ lý Phù Sa</h1>
      <button type="button" id="reset-chat-btn" aria-label="Cuộc trò chuyện mới">${icon('edit_square')}</button>
    </header>
    <main class="app-main">
      <section class="ai-home">
        <button type="button" class="assistant-portrait" data-play aria-label="Chơi cùng trợ lý">
          <span class="ob-orbit"></span>${assistantDot('chat')}
          <i class="ob-grain sage"></i><i class="ob-grain copper"></i>
          <i class="ob-glint"></i><i class="ob-glint small"></i>
        </button>
        <h2 class="font-display">Chào <span data-profile-name>Hải</span>!</h2>
        <p>Mình giúp gì cho buổi tập hôm nay?</p>
        <div class="ideas">
          <button class="idea today" data-question="0">
            <span>Buổi tập hôm nay ${icon('arrow_forward')}</span>
            <strong id="suggested-plan">Ngực &amp; tay sau</strong>
            <small id="suggested-time">6 bài · 45 phút</small>
            <span class="tiny-weight" aria-hidden="true"><i></i><i></i></span>
          </button>
          <button class="idea quiet" data-question="1">
            <span>Giờ vắng ${icon('arrow_forward')}</span>
            <strong>${quietVisit.hour}</strong>
            <small>Ngày thường<br>${quietVisit.count} lượt vào mẫu</small>
            <span class="mini-crowd" aria-hidden="true">${normalVisits.map(v=>`<i class="${v.isQuiet ? 'minimum' : ''}" style="height:${v.ratio*100}%"></i>`).join('')}</span>
          </button>
        </div>
        <div class="quick-list">${quick(7)}${quick(6)}${quick(2)}${quick(5)}</div>
      </section>
      <section id="assistant-thread" hidden aria-live="polite" aria-label="Hội thoại"></section>
    </main>
    <footer>
      <div id="follow-ups" hidden></div>
      <form id="assistant-form">
        <button type="button" id="quick-attach-btn" aria-label="Gợi ý câu hỏi" aria-controls="suggestion-sheet">${icon('add')}</button>
        <input id="assistant-input" type="text" autocomplete="off" placeholder="Hỏi Phù Sa…" aria-label="Hỏi Phù Sa" maxlength="400">
        <button type="submit" aria-label="Gửi câu hỏi">${icon('arrow_upward')}</button>
      </form>
    </footer>
    <div id="suggestion-sheet" class="sheet-scrim absolute inset-0 flex items-end bg-charcoal/40" hidden>
      <div class="sheet-panel">
        <div><h2 class="font-section">Hỏi nhanh</h2><button aria-label="Đóng" type="button">${icon('close')}</button></div>
        ${questions.map((_,i)=>quick(i)).join('')}
      </div>
    </div>
  </div>`;

export function mountAssistant(viewport) {
  const get = selector => viewport.querySelector(selector);
  const hub = get('.assistant-hub');
  const thread = get('#assistant-thread');
  const sheet = get('#suggestion-sheet');
  const input = get('#assistant-input');
  const follow = get('#follow-ups');
  const scroll = get('.app-scroll-area');
  let plan;
  const { goal,completed }=readProgress();
  try {
    plan = JSON.parse(localStorage.getItem('phusa_demo_plan'));

  } catch {}
  if (plan?.exercises?.length && plan.title) {
    const n = plan.exercises.length;
    get('#suggested-plan').textContent = plan.title;
    get('#suggested-time').textContent = `${n} bài · ${Math.max(20,n*7+3)} phút`;
  }
  const responses = {
    0: [`Hôm nay bạn có buổi ${get('#suggested-plan').textContent}. ${get('#suggested-time').textContent}.`, 'Xem buổi tập', 'workout-tab'],
    2: ['Gói Premium còn 24 ngày, hết hạn ngày 19/01/2027.', 'Xem thẻ thành viên', 'profile-tab'],
    5: [`Bạn đã tập ${completed} buổi tuần này${goal > completed ? `, còn ${goal-completed} buổi để đạt mục tiêu.` : ' và đã đạt mục tiêu.'}`, 'Xem tiến độ', 'progress-tab'],
  };
  const topics = [/tap gi|bai tap|buoi tap|giao an/, /vang|it nguoi/, /goi|the |het han|bao nhieu ngay/, /tet|mo cua|dong cua/, /dong|bao nhieu nguoi/, /tuan|tien do/];
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frame;
  const reactions = [];
  const pending = new Set();
  let lastQuery;
  function later(fn, ms) {
    const id=setTimeout(()=>{pending.delete(id);fn();},ms);
    pending.add(id);
  }
  function cancelReplies() {
    lastQuery=undefined;
    pending.forEach(id => clearTimeout(id));
    pending.clear();
    cancelAnimationFrame(frame);
  }
  function answer(text, index) {
    const visit = visitReply(text);
    if (visit) index = visit.topic;
    const log = visit ? undefined : historyReply(text, () => {
      let current;
      try {
        const active = JSON.parse(localStorage.getItem('phusa_demo_active_session'));
        current = active?.exercises?.[active.curEx ?? 0];
      } catch {}
      return { history: readProgress().sessions, current, plan: plan?.exercises };
    });
    const query = visit || log ? undefined : classQuery(text, index===7 ? undefined : lastQuery);
    lastQuery=query;
    const response = visit
      ? visit.topic === 3
        ? [visit.text, 'Xem thông báo', 'notifications']
        : [visit.text, 'Xem mật độ phòng', 'home-d5']
      : query || log ? undefined : responses[index];
    const first = thread.hidden;
    hub.classList.add('chatting');
    thread.hidden = follow.hidden = false;
    sheet.hidden = true;
    input.value = '';
    const turn = document.createElement('article');
    turn.innerHTML = `<p class="ask"></p><div class="reply"><button type="button" data-play aria-label="Chơi cùng trợ lý">${assistantDot('turn'+thread.childElementCount)}</button>
      <div class="ai-thinking" role="status"></div>
      <div><p></p>${response ? `<a href="#${response[2]}">${response[1]} ${icon('arrow_forward')}</a>` : ''}</div></div>`;
    turn.querySelector('.ask').textContent = text;
    turn.querySelector('.reply p').textContent = log?.text || response?.[0] || 'Mình chưa có thông tin này. Bạn thử hỏi về giờ vắng, lịch tập hoặc hạn thẻ nhé.';
    reactions.push(makeCompanionPlayful(turn.querySelector('[data-play]')));
    const thinking = turn.querySelector('.ai-thinking');
    if (query) showSearch(thinking,query,later);
    else thinking.innerHTML='<span class="ai-glint">Đang suy nghĩ</span>';
    const reply = turn.querySelector('.reply > div:last-child');
    reply.remove();
    thread.append(turn);
    function reveal() {
      if (turn === thread.lastElementChild) {
        scroll.scrollTo({top:scroll.scrollHeight, behavior:reduced() ? 'instant' : 'smooth'});
      }
    }
    later(() => {
      if (query) showChoices(reply,query,reveal);
      thinking.replaceWith(reply);
      if (!reduced()) reply.animate([{opacity:0,translate:'0 3px'},{opacity:1,translate:'0 0'}], {duration:180});
      reveal();
    }, query ? SEARCH_DURATION : THINKING_DURATION_MS);
    if (log?.choices) {
      follow.replaceChildren(...log.choices.map(name => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'qa-chip';
        chip.dataset.refine = '';
        chip.textContent = name;
        return chip;
      }));
    } else follow.innerHTML = query
      ? ['Chỉ buổi tối','Lớp Yoga','Sáng Chủ nhật'].map(q=>`<button class="qa-chip" data-refine>${q}</button>`).join('')
      : [7,0,1,4,2,5].filter(i=>i!==index).slice(0,3).map(quick).join('');
    follow.scrollLeft = 0;
    if (!reduced()) turn.animate([{ opacity:0, translate:'0 14px' },{ opacity:1, translate:'0 0' }],{duration:360,easing:'ease-out'});
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => scroll.scrollTo({ top:scroll.scrollHeight, behavior:first || reduced() ? 'instant' : 'smooth' }));
  }
  hub.addEventListener('click', e => {
    const refine = e.target.closest('[data-refine]');
    if (refine) return answer(refine.textContent,-1);
    const button = e.target.closest('[data-question]');
    if (button) {
      const i = Number(button.dataset.question);
      answer(questions[i][1],i);
    }
  });
  get('#assistant-form').onsubmit = e => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    const key = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
    const exact = questions.findIndex(([,q])=>q===text);
    answer(text,exact >= 0 ? exact : topics.findIndex(re=>re.test(key)));
  };
  get('#quick-attach-btn').onclick = () => { sheet.hidden = false; };
  sheet.querySelector('button').onclick = () => { sheet.hidden = true; };
  get('#reset-chat-btn').onclick = () => {
    cancelReplies();
    hub.classList.remove('chatting');
    reactions.splice(0).forEach(dispose => dispose());
    thread.replaceChildren();
    thread.hidden = follow.hidden = true;
    input.value = '';
    scroll.scrollTop = 0;
  };
  return () => {
    cancelReplies();
    reactions.forEach(dispose => dispose());
  };
}
