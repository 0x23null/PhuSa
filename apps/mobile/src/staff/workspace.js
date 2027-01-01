import { roles, key } from './admin/staffDirectory.js';
import { balance, byId, eligible, cardState, methods, storeKey, traffic, today } from './admin/records.js';
import { check, plusDays } from './admin/contracts.js';
import { coaches } from './admin/attendance.js';
import { shiftStatus, shiftSummary, contractStatus, needsRenewal, isFreelance } from './staffMetrics.js';
import { scope, rolesFor, operator, snapshot, classInfo } from './scope.js';
import { commission, unsettled, execute, deny, blocked } from './operations.js';

const labels = {
  manager: 'Quản lý',
  reception: 'Lễ tân',
  pt: 'PT phòng tập',
  class: 'HLV lớp nhóm',
  sales: 'Sale',
};
const date = (d) => d.split('-').reverse().join('/');
const money = (n) => n.toLocaleString('vi-VN') + 'đ';
const hours = (r) => r.start + ' – ' + r.end;
const shift = (r) => ({ on: 'Trong ca', off: 'Ngoài ca', unavailable: contractStatus(r) })[shiftStatus(r)];
const time = (s) => s.time || s.id;

// The route stack and handlers live only for the lifetime of this surface.
// Render the same scoped decisions with native controls or semantic HTML.
export function workspace(storage, env) {
  let session = null,
    stack = [],
    handlers = new Map(),
    version = '',
    message = '',
    issue = env.deepLink ? deny : '';
  function select() {
    session = null;
    stack = [];
    issue = '';
    message = '';
  }
  function back() {
    if (stack.length) stack.pop();
    else select();
    issue = '';
    message = '';
  }
  function view() {
    handlers = new Map();
    const blocks = [];
    const page = {
      blocks,
      title: 'Ca làm việc',
      subtitle: 'Phù Sa Riverside',
      role: '',
      back: !!session || !!stack.length,
      message,
      issue,
    };
    function on(id, fn) {
      handlers.set(id, fn);
      return id;
    }
    const section = (title) => blocks.push({ type: 'section', title });
    const text = (title, warn = false) => blocks.push({ type: 'text', title, warn });
    const hero = (label, title, sub, fill) => blocks.push({ type: 'hero', label, title, sub, fill });
    const stats = (...items) => blocks.push({ type: 'stats', items });
    const row = (title, sub, badge = '', action = '', warn = false, lead = '') =>
      blocks.push({ type: 'row', title, sub, badge, action, warn, lead });
    const button = (title, action, soft = false) => blocks.push({ type: 'button', title, action, soft });
    const input = (title, name, value = '', numeric = false) =>
      blocks.push({ type: 'input', title, name, value, numeric });
    const choice = (title, name, options, value = options[0]?.[0]) =>
      blocks.push({ type: 'choice', title, name, options, value });
    const open = (page, id = '') => on(page + ':' + id, () => stack.push({ page, id }));
    const route = stack.at(-1) || { page: 'home' };
    try {
      check(!env.restricted?.(), deny);
      const data = snapshot(storage, env.name);
      version = data.revision;
      const { db, staff } = data;
      const member = (id) => byId(db.members, id);
      const booked = db.sessions.filter((s) => s.state !== 'Đã huỷ');
      const trainer = (id) => byId(staff, id);
      const groups = env.classes;
      const info = (s) => classInfo(s, staff, db, env);
      const flagged = (s) => s.hoursWarning && !env.cancelled.has(s.key);
      const groupRow = (s, action) => {
        const g = info(s);
        const note = g.cancelled
          ? 'Đã huỷ'
          : !g.covered
            ? 'Ngoài giờ đã khai báo'
            : g.waiting.length
              ? g.waiting.length + ' chờ'
              : g.booked.length >= s.capacity
                ? 'Đã đầy'
                : s.room;
        row(
          s.title,
          s.time + ' · ' + note + (flagged(s) ? '\n' + s.hoursWarning : ''),
          g.cancelled ? '' : g.booked.length + '/' + s.capacity,
          action,
          !g.covered || g.cancelled || !!s.hoursWarning,
        );
      };
      if (!session) {
        if (route.page === 'reset') {
          page.title = 'Đặt lại ca demo';
          text(
            'Xoá dữ liệu nghiệp vụ và danh bạ nhân sự trên thiết bị này, kể cả thay đổi từ quản trị. Giữ nguyên dữ liệu cá nhân của hội viên.',
            true,
          );
          button(
            'Xác nhận đặt lại',
            on('confirm-reset', () => {
              storage.removeItem(storeKey);
              storage.removeItem(key);
              select();
              message = 'Đã đặt lại ca demo';
            }),
          );
          return page;
        }
        page.title = 'Chọn ca demo';
        const accounts = [operator, ...staff];
        for (const role of Object.keys(labels)) {
          const list = accounts.filter((r) => rolesFor(r).includes(role));
          if (!list.length) continue;
          section(labels[role]);
          for (const r of list) {
            const desc =
              role === 'pt'
                ? roles[r.role]
                : role === 'class'
                  ? r.note
                  : role === 'sales'
                    ? 'Thu tiền'
                    : hours(r);
            row(
              r.name,
              desc,
              shift(r),
              on('as:' + role + ':' + r.id, () => {
                session = { id: r.id, role };
                stack = [];
              }),
              false,
              (r.id === 0 ? 'Phù Sa' : r.name)
                .split(' ')
                .slice(-2)
                .map((w) => w[0])
                .join(''),
            );
          }
        }
        const disabled = staff.filter((r) => !rolesFor(r).length);
        if (disabled.length) section('Chưa thể truy cập');
        for (const r of disabled)
          row(
            r.name,
            roles[r.role],
            shiftStatus(r) === 'unavailable' ? contractStatus(r) : 'Chưa có quyền',
            on('deny:' + r.id, () => {
              issue = deny;
            }),
            true,
          );
        button('Đặt lại dữ liệu nhân sự', open('reset'), true);
        return page;
      }
      const { actor, access } = scope(data, session.id, session.role);
      const { role } = session;
      const can = (k) => access.includes(k);
      const subject = route.id;
      page.role = role;
      page.title = labels[role];
      page.subtitle = actor.name + ' · ' + shift(actor);
      const act = (cmd, fields = {}, pop = false) =>
        on('do:' + cmd, (values) => {
          const result = execute(
            storage,
            env,
            { ...session, revision: version },
            cmd,
            typeof fields === 'function' ? fields(values) : fields,
          );
          if (pop) stack.pop();
          message = result;
        });
      const due = db.orders.filter((o) => o.plan && balance(db, o) > 0);
      function agreement(r) {
        const pending = unsettled(db, r.id);
        const settled = db.sessions.filter((s) => s.coach === r.id && s.settledOn);
        section('Hợp tác độc lập');
        row('Hạn hợp tác', date(r.expiry), contractStatus(r), '', needsRenewal(r));
        if (role === 'manager' && needsRenewal(r)) button('Gia hạn 90 ngày', open('renew', r.id));
        for (const h of r.agreements || [])
          row('Gia hạn · ' + date(h.date), date(h.from) + ' → ' + date(h.expiry));
        if (role !== 'manager' || can('sales')) {
          row('Chờ đối soát', pending.length + ' buổi', money(pending.length * commission));
          if (role === 'manager' && pending.length && !r.paused) button('Đối soát demo', open('settle', r.id));
          for (const s of settled) row('Đã đối soát · ' + time(s), date(s.settledOn), money(commission));
        }
      }
      function appointment(s) {
        row(
          member(s.member).name,
          role === 'pt' ? member(s.member).credits + ' buổi còn lại' : trainer(s.coach)?.name || 'Chưa có HLV',
          s.state,
          open('session', s.id),
          false,
          time(s),
        );
      }
      if (role === 'manager') {
        if (route.page === 'home') {
          const c = shiftSummary(staff);
          const renewal = staff.filter((r) => needsRenewal(r));
          hero(
            'Riverside · 18:02',
            c.on + ' / ' + staff.length + ' trong ca',
            c.off + ' ngoài ca  ·  ' + c.unavailable + ' không xếp ca',
            c.on / staff.length,
          );
          stats(
            ...[
              can('qr-scanner') && [traffic(db).visits, 'Lượt vào'],
              can('schedule') && [booked.length, 'Buổi PT'],
              [renewal.length, 'Cần gia hạn'],
            ].filter(Boolean),
          );
          section('Cần xử lý');
          for (const r of renewal)
            row(r.name, 'PT tự do · ' + date(r.expiry), contractStatus(r), open('person', r.id), true);
          if (can('sales')) {
            const pending = db.orders.filter((o) => o.plan && !o.signedOn);
            row(
              'Hợp đồng hội viên',
              due.length + ' cần thu · ' + pending.length + ' chờ ký',
              money(due.reduce((n, o) => n + balance(db, o), 0)),
              open('contracts'),
            );
          }
          if (can('schedule')) {
            section('Phân công lớp · 29/12');
            for (const s of groups.filter((c) => c.date === 1)) {
              const g = info(s);
              row(
                s.title + ' · ' + s.time.slice(0, 5),
                g.coach?.name || 'Chưa có HLV',
                g.cancelled ? 'Đã huỷ' : !g.covered ? 'Ngoài giờ đã khai báo' : 'Trong giờ khai báo',
                g.coach ? open('person', g.coach.id) : '',
                !g.covered,
              );
            }
            const review = groups.filter(flagged);
            if (review.length) section('Cần kiểm tra giờ lớp');
            for (const s of review) {
              const { coach } = info(s);
              row(
                s.title + ' · ' + env.days[s.date],
                s.time + '\n' + s.hoursWarning,
                coach?.name || 'Chưa có HLV',
                coach ? open('person', coach.id) : '',
                true,
              );
            }
          }
          section('Nhân sự');
          for (const r of staff)
            row(
              r.name,
              roles[r.role] + ' · ' + hours(r),
              shift(r),
              open('person', r.id),
              shiftStatus(r) === 'unavailable',
            );
          if (can('sales') && !staff.some((r) => r.role === 7)) button('Thêm Sale mẫu', open('saleSeat'), true);
        } else if (route.page === 'saleSeat' && can('sales')) {
          page.title = 'Thêm Sale mẫu';
          hero('Tư vấn hội viên', 'Trần Hà My', '13:00 – 21:00');
          text('Thêm vào danh bạ với quyền Kinh doanh. Lễ tân giữ nguyên quyền hiện tại.');
          button('Thêm vào danh bạ', act('saleSeat', {}, true));
        } else if (route.page === 'contracts' && can('sales')) {
          page.title = 'Theo dõi hợp đồng';
          const follow = db.orders.filter((o) => o.plan && (!o.signedOn || balance(db, o)));
          if (!follow.length) text('Không có hợp đồng cần xử lý.');
          for (const o of follow)
            row(
              member(o.member).name,
              o.id + ' · ' + o.title + ' · ' + (o.signedOn ? 'Đã ký' : 'Chờ ký'),
              money(balance(db, o)),
            );
        } else {
          const r = trainer(subject);
          check(r, deny);
          page.title = r.name;
          hero(roles[r.role], r.note || roles[r.role], hours(r) + ' · ' + shift(r));
          if (route.page === 'renew') {
            text('Demo · Gia hạn đến ' + date(plusDays(r.expiry > today ? r.expiry : today, 90)));
            button('Xác nhận gia hạn', act('renew', { coach: r.id }, true));
          } else if (route.page === 'settle' && can('sales')) {
            const list = unsettled(db, r.id);
            for (const s of list) row('PT · ' + time(s), member(s.member).name, money(commission));
            text('Chỉ đánh dấu đối soát, không chuyển tiền.');
            button('Xác nhận ' + money(list.length * commission), act('settle', { coach: r.id }, true));
          } else {
            if (isFreelance(r)) agreement(r);
            if (can('schedule')) {
              const own = booked.filter((s) => s.coach === r.id);
              if (own.length) section('PT · 29/12');
              for (const s of own) row(member(s.member).name, time(s), s.state);
              for (const s of groups.filter((c) => coaches[c.id] === r.id)) {
                if (s.date === 1) groupRow(s, '');
                else if (flagged(s)) {
                  section(env.days[s.date]);
                  groupRow(s, '');
                }
              }
            }
          }
        }
      } else if (role === 'sales') {
        if (route.page === 'home') {
          hero('Còn phải thu', money(due.reduce((n, o) => n + balance(db, o), 0)), due.length + ' hợp đồng');
          section('Công nợ');
          if (!due.length) text('Đã thu đủ.');
          for (const o of due)
            row(member(o.member).name, o.id + ' · ' + o.title, money(balance(db, o)), open('payment', o.id));
          section('Phiếu thu hôm nay');
          for (const r of db.receipts.filter((r) => r.date === today))
            row(r.id + ' · ' + r.method, r.order, money(r.amount));
        } else {
          const o = byId(due, subject);
          check(o, deny);
          page.title = 'Ghi nhận thu';
          hero(o.id, member(o.member).name, 'Còn ' + money(balance(db, o)));
          input('Số tiền (đ)', 'amount', String(balance(db, o)), true);
          choice(
            'Hình thức',
            'method',
            methods.map((m) => [m, m]),
          );
          button(
            'Xác nhận thu demo',
            act('pay', (v) => ({ order: o.id, amount: v.amount, method: v.method }), true),
          );
        }
      } else if (role === 'class') {
        const mine = groups.filter((s) => coaches[s.id] === actor.id && s.date >= 1);
        const current = mine.filter((s) => s.date === 1 && !info(s).cancelled);
        if (route.page === 'home') {
          hero(actor.note || 'Lớp nhóm', current.length + ' lớp hôm nay', hours(actor) + ' · ' + shift(actor));
          if (!mine.length) text('Chưa có lớp được phân công.');
          for (const [i, day] of env.days.entries()) {
            const list = mine.filter((s) => s.date === i);
            if (list.length) section(i === 1 ? 'Hôm nay · ' + day : day);
            for (const s of list) groupRow(s, open('roster', s.key));
          }
        } else {
          const s = mine.find((c) => c.key === subject);
          check(s, deny);
          const g = info(s);
          page.title = s.title;
          hero(
            env.days[s.date] + ' · ' + s.room,
            s.time,
            g.cancelled
              ? 'Đã huỷ'
              : g.booked.length + '/' + s.capacity + ' đã đặt · ' + g.waiting.length + ' chờ',
            g.cancelled ? 0 : g.booked.length / s.capacity,
          );
          if (flagged(s)) text(s.hoursWarning, true);
          if (!g.cancelled && !g.covered) text('Ngoài giờ đã khai báo · ' + hours(actor), true);
          if (!g.cancelled) {
            section('Danh sách · ' + g.present + ' có mặt');
            for (const id of g.booked) {
              if (s.date === 1)
                choice(
                  member(id).name,
                  id,
                  [
                    ['pending', 'Chưa ghi'],
                    ['present', 'Có mặt'],
                    ['absent', 'Vắng'],
                  ],
                  g.marks[id] || 'pending',
                );
              else row(member(id).name, '#' + id, 'Đã đặt');
            }
            if (g.waiting.length) section('Danh sách chờ');
            for (const id of g.waiting) row(member(id).name, '#' + id, 'Chờ');
            if (s.date === 1)
              button(
                'Lưu điểm danh',
                act('roll', (marks) => ({ slot: s.key, marks })),
              );
          }
        }
      } else if (route.page === 'session') {
        const s = byId(db.sessions, subject);
        check(s && can('schedule') && (role === 'reception' || s.coach === actor.id), deny);
        const m = member(s.member);
        page.title = 'PT · ' + time(s);
        hero(s.state, m.name, role === 'pt' ? m.credits + ' buổi còn lại' : trainer(s.coach)?.name);
        if (s.state === 'Đã đặt') button('Xác nhận đã đến', act('arrive', { session: s.id }));
        if (role === 'pt' && s.state === 'Đã đến')
          button('Hoàn thành · trừ 1 buổi', act('complete', { session: s.id }));
        if (role === 'pt' && s.state !== 'Đã huỷ') {
          input('Ghi chú buổi tập', 'note', s.coachNote || '');
          button(
            'Lưu ghi chú',
            act('note', (v) => ({ session: s.id, text: v.note })),
            true,
          );
        }
        if (role === 'reception' && ['Đã đặt', 'Đã đến'].includes(s.state))
          button('Huỷ buổi PT', open('cancel', s.id), true);
      } else if (role === 'pt') {
        const mine = db.sessions.filter((s) => s.coach === actor.id);
        const count = mine.filter((s) => s.state === 'Hoàn thành').length;
        const next = mine.find((s) => ['Đã đến', 'Đã đặt'].includes(s.state));
        hero(
          roles[actor.role] + ' · ' + hours(actor),
          next ? time(next) + ' · ' + member(next.member).name : 'Đã hết lịch hôm nay',
          actor.note || 'PT 1:1',
        );
        stats([count, 'Hoàn thành'], [money(count * commission), 'Hoa hồng dự tính']);
        section('Khách của tôi · 29/12');
        if (!mine.length) text('Chưa có lịch PT.');
        for (const s of mine) appointment(s);
        text('Demo · 100.000đ mỗi buổi hoàn thành.');
        if (isFreelance(actor)) agreement(actor);
      } else if (role === 'reception') {
        if (route.page === 'home') {
          const free = db.lockers.filter((l) => !l.member && !l.repair);
          hero(
            'Quầy Riverside',
            can('qr-scanner') ? traffic(db).visits + ' lượt vào' : 'Ca trực',
            hours(actor),
          );
          if (can('members') || can('qr-scanner'))
            button(can('qr-scanner') ? 'Check-in hội viên' : 'Tra cứu hội viên', open('members'));
          if (can('members')) row('Tủ đồ', free.length + ' tủ trống', '', open('lockers'));
          if (can('schedule')) {
            section('Lịch PT · 29/12');
            if (!booked.length) text('Chưa có lịch hẹn.');
            for (const s of booked) appointment(s);
          }
        } else if (route.page === 'members') {
          check(can('members') || (can('qr-scanner') && !subject), deny);
          page.title = subject ? 'Chọn hội viên · ' + subject : 'Tra cứu hội viên';
          blocks.push({ type: 'search', title: 'Tên hoặc mã hội viên' });
          for (const m of db.members) row(m.name, '#' + m.id, cardState(m), open('member', m.id), !eligible(m));
        } else if (route.page === 'lockers' && can('members')) {
          page.title = 'Tủ đồ';
          for (const l of db.lockers)
            row(
              l.id,
              l.repair ? 'Bảo trì' : l.member ? member(l.member).name : 'Trống',
              '',
              l.member ? open('member', l.member) : l.repair ? '' : open('members', l.id),
            );
        } else if (route.page === 'cancel' && can('schedule')) {
          const s = byId(db.sessions, subject);
          text('Huỷ buổi PT lúc ' + time(s) + ' của ' + member(s.member).name + '?');
          button('Xác nhận huỷ', act('cancel', { session: subject }, true));
        } else {
          check(route.page === 'member' && (can('members') || can('qr-scanner')), deny);
          const m = member(subject);
          check(m, deny);
          page.title = m.name;
          hero('#' + m.id, cardState(m), m.plan + (m.plan === 'Chưa có gói' ? '' : ' · ' + date(m.expiry)));
          if (can('qr-scanner')) {
            if (db.entries.includes(m.id)) text('Đã check-in hôm nay');
            else if (eligible(m)) button('Xác nhận vào phòng', act('visit', { member: m.id }));
          }
          if (can('members')) {
            row('Liên hệ', m.phone, m.credits + ' buổi PT');
            const used = db.lockers.find((l) => l.member === m.id);
            const free = db.lockers.filter((l) => !l.member && !l.repair);
            if (used) button('Trả tủ ' + used.id, act('release', { member: m.id, locker: used.id }), true);
            else if (eligible(m) && free.length) {
              choice(
                'Tủ trống',
                'locker',
                free.map((l) => [l.id, l.id]),
                free.find((l) => l.id === stack.at(-2)?.id)?.id,
              );
              button(
                'Cấp tủ',
                act('assign', (v) => ({ member: m.id, locker: v.locker })),
                true,
              );
            } else if (eligible(m)) text('Không còn tủ trống.');
            if (can('schedule') && eligible(m) && m.credits) {
              const trainers = staff.filter((r) => [0, 1].includes(r.role) && shiftStatus(r) === 'on');
              if (trainers.length) {
                choice(
                  'Đặt lịch PT',
                  'coach',
                  trainers.map((t) => [String(t.id), t.name]),
                );
                choice(
                  'Giờ bắt đầu',
                  'time',
                  ['18:30', '19:00', '19:30', '20:00', '20:30'].map((t) => [t, t]),
                );
                button(
                  'Đặt buổi PT',
                  act('book', (v) => ({ member: m.id, time: v.time, coach: Number(v.coach) })),
                );
              } else text('Không có PT trong ca.');
            }
          }
        }
      }
    } catch (error) {
      handlers.clear();
      // Never revive a revoked session if the directory changes again.
      select();
      blocks.length = 0;
      page.role = '';
      page.message = '';
      page.subtitle = 'Phù Sa Riverside';
      page.issue = error.message;
      page.title = 'Không thể truy cập';
    }
    return page;
  }
  function run(action, values = {}) {
    message = '';
    issue = '';
    if (action === 'back') back();
    else if (action === 'switch') select();
    else
      try {
        check(!env.restricted?.(), deny);
        check(snapshot(storage, env.name).revision === version, blocked);
        check(handlers.has(action), deny);
        handlers.get(action)(values);
      } catch (error) {
        issue = error.message;
      }
    return view();
  }
  return { view, run };
}
