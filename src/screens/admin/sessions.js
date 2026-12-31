import { pt } from '../bookingState.js';
import { byId } from './records.js';
import { esc, state, empty } from './ui.js';

export function renderSessions(root, db, staff) {
  const client = byId(db.members, '0842');
  const holder = root.querySelector('.pt-agenda');
  const selected = holder.querySelector('select')?.value || '';
  const today = db.sessions.map((s) => ({
    ...s,
    name: byId(db.members, s.member).name,
    coachName: byId(staff, s.coach)?.name || '—',
  }));
  const future = Array.from(pt, (slot) => {
    const [time, trainer] = slot.split(' với ');
    const [id, day] = time.split(', ');
    return { id, day, slot, name: client.name, coachName: trainer, state: 'Đã đặt' };
  });
  holder.innerHTML = `<h2 class="font-section">PT 1:1</h2><div class="op-pt-tools"><select aria-label="Lọc lịch PT"><option value="">Tất cả</option>
 ${['Đã đặt', 'Đã đến', 'Hoàn thành', 'Đã huỷ'].map((s) => `<option ${s === selected ? 'selected' : ''}>${s}</option>`).join('')}</select><button class="op-btn" data-action="book">Đặt lịch</button></div>
 <div class="pt-list"></div>`;
  const filter = holder.querySelector('select');
  function draw() {
    function group(title, rows) {
      const list = rows.filter((s) => !filter.value || filter.value === s.state);
      return list.length
        ? `<h3>${title}</h3>` +
            list
              .map(
                (
                  s,
                ) => `<button type="button" class="pt-appointment" data-action="${s.slot ? 'future' : 'session'}" data-key="${esc(s.slot || s.id)}">
    <time>${s.time || s.id}</time><span><strong>${esc(s.name)}</strong><small>${s.day ? esc(s.day) + ' · ' : ''}${esc(s.coachName)}</small></span>
    ${state(s.state)}</button>`,
              )
              .join('')
        : '';
    }
    holder.querySelector('.pt-list').innerHTML =
      group('Hôm nay', today) + group('Sắp tới', future) || empty('Không có lịch phù hợp.');
  }
  filter.onchange = draw;
  draw();
}
