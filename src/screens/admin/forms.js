import { reminders } from './crm.js';
import { tier, kindFor, upgradeFee, plusDays } from './contracts.js';
import { remainingDays } from '../staffMetrics.js';
import { today, balance, byId, cardState, eligible, methods, plans } from './records.js';
import { button, date, empty, esc, icon, lockerState, money, profileLink, state, stockState } from './ui.js';

function select(label, name, rows, selected, placeholder) {
  return `<label>${label}<select name="${name}" required>${placeholder ? `<option value="">${placeholder}</option>` : ''}${rows.map(([id, text]) => `<option value="${esc(id)}" ${selected === id ? 'selected' : ''}>${esc(text)}</option>`).join('')}</select></label>`;
}
const hidden = (name, id) => `<input type="hidden" name="${name}" value="${esc(id)}">`;
const pair = (key, value) => `<div class="op-pair"><span>${key}</span><strong>${value}</strong></div>`;
const method = select(
  'Hình thức',
  'method',
  methods.map((s) => [s, s]),
);
const cartRow = (items, id, removable = false) => `<div class="op-cart-row">
 ${select(
   'Sản phẩm',
   'product',
   items.map((p) => [p.id, p.name + ' · còn ' + p.stock]),
   id,
 )}
 <label>Số lượng<input name="qty" type="number" value="1" min="1" max="999" required></label>
 ${removable ? '<button type="button" data-remove aria-label="Bỏ sản phẩm">' + icon('close') + '</button>' : ''}</div>`;
export function cartData(form) {
  return [...form.querySelectorAll('.op-cart-row')].map((row) => ({
    product: row.querySelector('select').value,
    qty: Number(row.querySelector('input').value),
  }));
}
const signature = select('Chữ ký · mô phỏng', 'signature', [
  ['signed', 'Đã ký'],
  ['pending', 'Chưa ký'],
]);
const confirmChange = (text) =>
  `<label class="op-confirm"><input type="checkbox" name="confirm" value="yes">${text}</label>`;
const policy = '<small>Demo · Cấp quyền khi đã ký và thu đủ.</small>';
const fallback = () => ['Chi tiết', empty('Không tìm thấy bản ghi.')];
const next = (action, label, id) => button(action, label + icon('chevron_right'), id, 'solid');

export function formFor(db, staff, action, key) {
  const member = (id) => byId(db.members, id);
  const m = member(key);
  const o = byId(db.orders, key);
  const receipt = byId(db.receipts, key);
  const product = byId(db.products, key);
  const locker = byId(db.lockers, key);
  const slot = byId(db.sessions, key);
  const chooseMember = (rows, selected) =>
    select(
      'Hội viên',
      'member',
      rows.map((r) => [r.id, r.name + ' · ' + r.id]),
      selected,
      'Chọn hội viên',
    );
  switch (action) {
    case 'expense':
      return [
        'Ghi chi · demo',
        '<label>Nội dung<input name="title" maxlength="65" required></label><label>Số tiền (đ)<input name="amount" type="number" min="1" step="1" required></label>' +
          method,
        'Ghi chi',
      ];
    case 'transaction': {
      const row = receipt || byId(db.expenses, key);
      const order = byId(db.orders, row.order);
      return [
        'Đối soát · ' + row.id,
        hidden('transaction', key) +
          pair(date(row.date), esc(row.method)) +
          pair(order ? 'Thu' : 'Chi', money(row.amount)) +
          (order
            ? pair('Hội viên', esc(member(order.member).name)) + button('receipt', 'Xem phiếu thu', key)
            : pair('Nội dung', esc(row.title))) +
          (row.reconciledOn
            ? state('Đã đối soát · ' + date(row.reconciledOn))
            : '<small>Demo · Xác nhận đã khớp số tiền và hình thức.</small>'),
        row.reconciledOn ? '' : 'Xác nhận đối soát',
        'reconcile',
      ];
    }
    case 'commission': {
      const done = db.sessions.filter((s) => s.state === 'Hoàn thành');
      const coaches = [...new Set(db.sessions.map((s) => s.coach))];
      return [
        'Hoa hồng PT hôm nay',
        pair(done.length + ' buổi hoàn thành', money(done.length * 100000)) +
          coaches
            .map((id) => {
              const n = done.filter((s) => s.coach === id).length;
              return pair(esc(byId(staff, id)?.name || '—'), n + ' buổi · ' + money(n * 100000));
            })
            .join('') +
          '<small>Demo · Ước tính 100.000đ mỗi buổi hoàn thành, chưa ghi chi.</small>',
      ];
    }
    case 'remind': {
      const rows = reminders(db, m);
      return [
        'Lời nhắc · demo',
        hidden('member', key) +
          pair('Hội viên', esc(m.name)) +
          select(
            'Nội dung',
            'event',
            rows.map((r) => [r.id, r.label]),
          ) +
          '<output aria-live="polite"></output><small>Chỉ lưu trong hồ sơ, không gửi ra ngoài.</small>',
        'Lưu lời nhắc',
      ];
    }
    case 'create':
    case 'edit':
      return [
        m ? 'Sửa hồ sơ' : 'Thêm hội viên',
        (m ? hidden('member', key) : '') +
          `<label>Họ tên<input required name="fullname" maxlength="55" autocomplete="off" value="${esc(m?.name || '')}"></label>
  <label>Điện thoại<input required name="phone" type="tel" maxlength="16" value="${esc(m?.phone || '')}"></label>
 <label>Ngày sinh<input name="birthday" type="date" min="1900-01-01" max="${plusDays(today, -1)}" value="${esc(m?.birthday || '')}"></label>`,
        'Lưu hồ sơ',
      ];
    case 'freeze':
      return [
        m.frozen ? 'Mở lại thẻ' : 'Bảo lưu thẻ',
        hidden('member', key) +
          hidden('intent', m.frozen ? 'resume' : 'freeze') +
          pair('Hội viên', esc(m.name)) +
          (m.frozen
            ? pair('Đã bảo lưu từ', date(m.frozenOn)) +
              pair('Hạn mới', date(plusDays(m.expiry, remainingDays(today, m.frozenOn))))
            : select(
                'Thời hạn',
                'days',
                [7, 14, 30].map((n) => [String(n), n + ' ngày · mở lại ' + date(plusDays(today, n))]),
                '14',
              ) + '<small>Demo · Tạm khoá QR từ hôm nay. Bù số ngày đã nghỉ khi mở lại.</small>'),
        'Xác nhận',
      ];
    case 'upgrade':
      return [
        'Nâng cấp Premium',
        hidden('member', key) +
          pair('Hội viên', esc(m.name)) +
          pair('Giữ hạn thẻ', date(m.expiry)) +
          pair(remainingDays(m.expiry) + 1 + ' ngày × 10.000đ', money(upgradeFee(m))) +
          signature +
          policy +
          confirmChange('Xác nhận phí nâng cấp'),
        'Lập hợp đồng',
      ];
    case 'transfer': {
      const recipients = db.members.filter((r) => !eligible(r) && !r.frozen && !r.transferredTo);
      return [
        'Chuyển nhượng',
        hidden('member', key) +
          pair('Người chuyển', esc(m.name)) +
          pair(esc(m.plan) + ' · ' + m.credits + ' buổi PT', 'Đến ' + date(m.expiry)) +
          (recipients.length
            ? select(
                'Người nhận',
                'to',
                recipients.map((r) => [r.id, r.name + ' · ' + r.id]),
                '',
                'Chọn hội viên',
              ) +
              '<small>Demo · Chuyển một lần toàn bộ thẻ và buổi PT. Giữ nguyên chủ phiếu thu.</small>' +
              confirmChange('Ngừng thẻ cũ và chuyển quyền lợi')
            : empty('Chưa có người nhận phù hợp.')),
        recipients.length ? 'Chuyển nhượng' : '',
      ];
    }
    case 'sign':
      return [
        'Xác nhận ký · demo',
        hidden('order', key) +
          pair(o.id, esc(member(o.member).name)) +
          pair(esc(o.title), money(o.total)) +
          policy,
        'Đánh dấu đã ký',
      ];
    case 'contract':
      return [
        m && m.plan !== 'Chưa có gói' ? 'Gia hạn / mua PT' : 'Tạo hợp đồng',
        chooseMember(
          db.members.filter((r) => !r.frozen),
          key,
        ) +
          select(
            'Gói tập',
            'plan',
            plans.map((p) => [p.id, p.name]),
            eligible(m) && m.plan === 'Tiêu chuẩn' ? 'S3' : 'P3',
          ) +
          signature +
          '<output></output>' +
          policy,
        'Tạo hợp đồng',
      ];
    case 'order': {
      if (!o) return fallback();
      const receipts = db.receipts.filter((r) => r.order === o.id);
      return [
        o.id,
        pair('Hội viên', profileLink(member(o.member))) +
          pair(esc(o.kind || 'Nội dung'), esc(o.title)) +
          pair('Ngày lập', date(o.date)) +
          pair('Giá trị', money(o.total)) +
          receipts.map((r) => pair(button('receipt', esc(r.id), r.id, 'link'), money(r.amount))).join('') +
          (o.plan
            ? pair(
                'Ký · demo',
                o.signedOn ? 'Đã ký · ' + date(o.signedOn) : button('sign', 'Chưa ký · Ký ngay', key, 'link'),
              ) +
              (o.start
                ? pair(
                    o.appliedOn ? 'Hiệu lực' : 'Dự kiến',
                    date(o.start) + (o.expiry ? ' – ' + date(o.expiry) : ''),
                  )
                : '') +
              (!o.appliedOn ? policy : '')
            : '') +
          (balance(db, o)
            ? pair('Còn lại', money(balance(db, o))) + next('pay', 'Ghi nhận thu', o.id)
            : state('Đã thu đủ')),
      ];
    }
    case 'pay': {
      const due = db.orders.filter((r) => balance(db, r) > 0);
      return due.length
        ? [
            'Ghi nhận thu',
            select(
              'Hợp đồng',
              'order',
              due.map((r) => [r.id, r.id + ' · ' + member(r.member).name]),
              key,
            ) +
              '<output></output><label>Số tiền (đ)<input type="number" required min="1" step="1" name="amount"></label>' +
              method,
            'Xác nhận thu',
          ]
        : ['Ghi nhận thu', empty('Đã thu đủ các hợp đồng.') + next('contract', 'Tạo hợp đồng', '')];
    }
    case 'receipt': {
      if (!receipt) return fallback();
      const order = byId(db.orders, receipt.order);
      return [
        'Phiếu thu ' + receipt.id,
        `<div class="op-ticket">${icon('check_circle')}<strong>${money(receipt.amount)}</strong>${date(receipt.date)} · ${esc(receipt.method)}</div>` +
          pair('Hội viên', profileLink(member(order.member))) +
          (order.items
            ? order.items.map((i) => pair(esc(i.name) + ' × ' + i.qty, money(i.price * i.qty))).join('')
            : pair('Nội dung', esc(order.title))) +
          pair(
            order.plan ? 'Hợp đồng' : 'Đơn hàng',
            button('order', esc(order.id) + icon('chevron_right'), order.id, 'link'),
          ) +
          button(
            'transaction',
            (receipt.reconciledOn ? 'Đã đối soát' : 'Đối soát phiếu') + icon('chevron_right'),
            receipt.id,
          ),
      ];
    }
    case 'product':
      return [
        esc(product.name),
        pair('Mã', product.id) +
          pair('Đơn giá', money(product.price)) +
          pair('Tồn kho', product.stock + ' · ' + stockState(product)) +
          button('stock', 'Nhập hàng', key) +
          (product.stock ? next('sell', 'Bán hàng', key) : ''),
      ];
    case 'stock':
    case 'sell': {
      const sell = action === 'sell';
      const items = db.products.filter((p) => !sell || p.stock);
      if (!items.length) return ['Hết hàng', next('stock', 'Nhập hàng', '')];
      return [
        sell ? 'Bán hàng' : 'Nhập hàng',
        '<div class="op-cart">' +
          cartRow(items, key) +
          '</div>' +
          (sell
            ? '<button type="button" class="op-btn link" data-add>+ Thêm sản phẩm</button>' +
              chooseMember(db.members) +
              method
            : '') +
          '<output></output>',
        sell ? 'Thu tiền & xuất hàng' : 'Xác nhận nhập',
      ];
    }
    case 'chooseLocker':
    case 'locker': {
      if (locker?.member)
        return [
          'Tủ ' + key,
          hidden('locker', key) +
            pair('Hội viên', profileLink(member(locker.member))) +
            pair('Trạng thái', lockerState(locker)),
          'Xác nhận trả tủ',
          'release',
        ];
      if (locker?.repair)
        return ['Tủ ' + key, hidden('locker', key) + state('Bảo trì'), 'Đưa vào sử dụng', 'repair'];
      const available = db.lockers.filter((l) => !l.repair && !l.member);
      const clients = db.members.filter((c) => eligible(c) && !db.lockers.some((l) => l.member === c.id));
      const maintain = locker ? button('maintenance', 'Bảo trì tủ', key, 'link') : '';
      if (m && !eligible(m))
        return ['Cấp tủ', pair(esc(m.name), state(cardState(m))) + empty('Cần thẻ đang hoạt động.')];
      if (!available.length || !clients.length)
        return [
          'Cấp tủ',
          empty(available.length ? 'Chưa có hội viên đủ điều kiện.' : 'Đã hết tủ trống.') + maintain,
        ];
      return [
        'Cấp tủ',
        select(
          'Tủ trống',
          'locker',
          locker ? [[locker.id, locker.id]] : available.map((l) => [l.id, l.id]),
          locker?.id,
        ) +
          chooseMember(clients, m?.id) +
          maintain,
        'Xác nhận cấp tủ',
        'assign',
      ];
    }
    case 'maintenance':
      return [
        'Bảo trì tủ ' + key,
        hidden('locker', key) + pair('Trạng thái mới', 'Bảo trì'),
        'Xác nhận',
        'repair',
      ];
    case 'book':
      return [
        'Đặt lịch PT hôm nay',
        chooseMember(db.members.filter((r) => r.credits > 0 && eligible(r))) +
          select(
            'Huấn luyện viên',
            'coach',
            staff
              .filter((r) => [0, 1].includes(r.role) && !r.paused && r.end >= '19:30')
              .map((r) => [r.id, r.name]),
            undefined,
            'Chọn HLV',
          ) +
          select(
            'Giờ bắt đầu · 60 phút',
            'time',
            ['18:30', '19:00', '19:30', '20:00', '20:30'].map((t) => [t, t]),
          ),
        'Đặt lịch',
      ];
    case 'future':
      return [
        'Buổi PT sắp tới',
        pair('Hội viên', profileLink(member('0842'))) + pair('Lịch', esc(key)),
        'Huỷ & hoàn buổi',
      ];
    case 'session': {
      if (!slot) return fallback();
      const client = member(slot.member);
      const open = ['Đã đến', 'Đã đặt'].includes(slot.state);
      const fields =
        hidden('session', key) +
        pair('Hội viên', profileLink(client)) +
        pair('HLV', esc(byId(staff, slot.coach)?.name || '—')) +
        pair('Trạng thái', state(slot.state)) +
        pair('Số buổi còn lại', client.credits) +
        (open ? button('cancel', 'Huỷ lịch', key, 'link') : '');
      return [
        'PT 1:1 · ' + (slot.time || slot.id),
        fields,
        !open ? '' : slot.state === 'Đã đặt' ? 'Xác nhận đã đến' : 'Hoàn thành · trừ 1 buổi',
        slot.state === 'Đã đặt' ? 'arrive' : 'complete',
      ];
    }
    case 'cancel':
      return [
        'Huỷ lịch PT',
        hidden('session', key) +
          pair('Hội viên', esc(member(slot.member).name)) +
          pair('Giờ hẹn', slot.time || key),
        'Xác nhận huỷ',
      ];
    default:
      return fallback();
  }
}

export function bindTotals(form, db, action) {
  const output = form.querySelector('output');
  if (!output) return;
  const field = (name) => form.elements.namedItem(name);
  function update(e) {
    if (action === 'remind') {
      output.textContent =
        byId(reminders(db, byId(db.members, field('member').value)), field('event').value)?.text || '';
    } else if (action === 'pay') {
      if (e && e.target !== field('order')) return;
      const order = byId(db.orders, field('order').value);
      const due = balance(db, order);
      field('amount').value = due;
      field('amount').max = due;
      output.innerHTML = pair(esc(order.title), money(due));
    } else if (action === 'contract') {
      const client = byId(db.members, field('member').value);
      const picker = field('plan');
      for (const option of picker.options) {
        const p = byId(plans, option.value);
        option.disabled =
          !!client && (p.sessions ? !eligible(client) : eligible(client) && tier(p) !== client.plan);
      }
      if (picker.selectedOptions[0]?.disabled)
        picker.value = eligible(client) && client.plan === 'Tiêu chuẩn' ? 'S3' : 'P3';
      const plan = byId(plans, picker.value);
      const label = client ? kindFor(client, plan) : 'Giá trị';
      output.innerHTML = pair(label, money(plan.price));
      form.querySelector('[type=submit]').textContent =
        label === 'Gia hạn' ? 'Lập hợp đồng gia hạn' : 'Tạo hợp đồng';
    } else if (action === 'sell') {
      const total = cartData(form).reduce(
        (sum, item) => sum + byId(db.products, item.product).price * item.qty,
        0,
      );
      output.innerHTML = pair('Thành tiền', money(total));
    } else {
      const p = byId(db.products, field('product').value);
      const qty = Number(field('qty').value);
      output.innerHTML = pair('Tồn sau khi nhập', p.stock + qty);
    }
  }
  if (action === 'sell') {
    const available = db.products.filter((p) => p.stock);
    const add = form.querySelector('[data-add]');
    const rows = form.querySelector('.op-cart');
    form.onclick = (event) => {
      if (event.target.closest('[data-add]')) {
        const used = cartData(form).map((i) => i.product);
        const product = available.find((p) => !used.includes(p.id));
        rows.insertAdjacentHTML('beforeend', cartRow(available, product?.id, true));
        rows.lastElementChild.querySelector('select').focus();
      } else if (event.target.closest('[data-remove]')) {
        event.target.closest('.op-cart-row').remove();
        add.focus();
      } else return;
      add.hidden = rows.children.length >= available.length;
      update();
    };
  }
  form.oninput = update;
  update();
}
