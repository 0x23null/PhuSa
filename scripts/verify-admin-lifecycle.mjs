import test from 'node:test';
import assert from 'node:assert/strict';
import { balance, byId, commit, readDesk, storeKey, eligible, today } from '../src/screens/admin/records.js';

function desk() {
  const values = new Map();
  const storage = { getItem: (k) => values.get(k) ?? null, setItem: (k, v) => values.set(k, v) };
  const read = () => readDesk(storage, 'Minh');
  const save = (db) => storage.setItem(storeKey, JSON.stringify(db));
  const run = (cmd, data, opts) => commit(storage, read(), cmd, data, [], opts);
  const member = (id) => byId(read().members, id);
  const settle = (order) =>
    run('pay', { order, amount: balance(read(), byId(read().orders, order)), method: 'Thẻ' });
  return { read, run, member, save, settle };
}
test('New, renew and upgrade require both a signature and full payment, in either order', () => {
  const { run, member, settle, read } = desk();
  const id = run('create', { fullname: 'Lê Thùy', phone: '0908798112' }).ref;
  const order = run('contract', { member: id, plan: 'S1', signature: 'pending' }).ref;
  assert.equal(read().orders[0].kind, 'Đăng ký');
  settle(order);
  assert.equal(eligible(member(id)), false);
  assert.throws(() => run('contract', { member: id, plan: 'P1' }));
  run('sign', { order });
  assert.throws(() => run('sign', { order }));
  assert.equal(member(id).plan, 'Tiêu chuẩn');
  assert.throws(() => run('contract', { member: id, plan: 'P3' }));
  const renewal = run('contract', { member: id, plan: 'S1' }).ref;
  settle(renewal);
  assert.equal(read().orders[0].start, '2027-01-30');
  assert.equal(member(id).expiry, '2027-02-28');
  assert.throws(() => run('upgrade', { member: id }));
  const up = run('upgrade', { member: id, confirm: 'yes', signature: 'pending' }).ref;
  assert.equal(read().orders[0].total, 620000);
  run('sign', { order: up });
  run('pay', { order: up, amount: 100000, method: 'VietQR' });
  assert.equal(member(id).plan, 'Tiêu chuẩn');
  settle(up);
  assert.equal(member(id).plan, 'Premium');
  assert.equal(member(id).expiry, '2027-02-28');
  assert.throws(() => run('upgrade', { member: id, confirm: 'yes' }));
});
test('Transferred card retains receipts, total credits, history and one valid QR', () => {
  const { run, member, settle, read } = desk();
  const from = '0911',
    to = '0675',
    args = { member: from, to, confirm: 'yes' };
  assert.throws(() => run('transfer', args), /Trả tủ/);
  run('release', { locker: 'A02' });
  assert.throws(() => run('transfer', { ...args, to: from }));
  assert.throws(() => run('transfer', { ...args, to: '0308' }));
  assert.throws(() => run('transfer', { ...args, to: '0842' }));
  assert.throws(() => run('transfer', { ...args, confirm: '' }));
  const order = run('contract', { member: from, plan: 'T5', signature: 'pending' }).ref;
  settle(order);
  assert.equal(member(from).credits, 4);
  assert.throws(() => run('transfer', args));
  run('sign', { order });
  const { orders, receipts } = read();
  run('transfer', args);
  assert.deepEqual(read().orders, orders);
  assert.deepEqual(read().receipts, receipts);
  assert.equal(member(from).credits, 0);
  assert.equal(member(to).credits, 9);
  assert.equal(member(to).expiry, '2027-03-29');
  assert.match(member(to).history[0].text, /0911/);
  assert.match(member(from).history[0].text, /0675/);
  assert.throws(() => run('visit', { member: from }));
  run('visit', { member: to });
  assert.throws(() => run('transfer', args));
  assert.throws(() => run('transfer', { member: to, to: from, confirm: 'yes' }));
});
test('Freeze guards lockers and bookings, disables gate and compensates only elapsed days', () => {
  const { run, member } = desk();
  assert.throws(() => run('visit', { member: '0675' }));
  assert.throws(() => run('freeze', { member: '0842' }, { reserved: 1 }));
  assert.throws(() => run('freeze', { member: '0824' }));
  assert.throws(() => run('freeze', { member: '0518', days: -1 }));
  const args = { member: '0518', days: 7, intent: 'freeze' };
  run('freeze', args);
  assert.equal(member('0518').resumeOn, '2027-01-05');
  assert.throws(() => run('freeze', args));
  assert.throws(() => run('visit', args));
  run('freeze', { member: '0518', intent: 'resume' });
  assert.equal(member('0518').expiry, '2027-06-18');
  run('freeze', { member: '0308', intent: 'resume' });
  assert.equal(member('0308').expiry, '2027-03-05');
});
test('Legacy signed orders never grant duplicate credits or extend twice', () => {
  const { read, save, run, member, settle } = desk();
  const db = read();
  for (const o of db.orders) for (const k of ['kind', 'signedOn', 'appliedOn', 'start', 'expiry']) delete o[k];
  save(db);
  assert.equal(read().orders[2].appliedOn, today);
  assert.throws(() => run('sign', { order: 'HD-102' }));
  settle('HD-104');
  assert.equal(member('0520').expiry, '2027-04-03');
  assert.equal(member('0911').credits, 4);
});
test('Reconciliation never creates receipts or changes totals. Expenses are separate.', () => {
  const { read, run } = desk();
  const gross = () =>
    read()
      .receipts.filter((r) => r.date === today)
      .reduce((n, r) => n + r.amount, 0);
  assert.equal(gross(), 4050000);
  for (const transaction of ['PT-502', 'PT-504', 'PC-1']) {
    run('reconcile', { transaction });
    assert.throws(() => run('reconcile', { transaction }));
  }
  const args = { title: 'Vệ sinh', method: 'Thẻ', amount: 290000 };
  for (const amount of [-1, 0, Infinity, 5.5]) assert.throws(() => run('expense', { ...args, amount }));
  const { ref } = run('expense', args);
  run('reconcile', { transaction: ref });
  assert.equal(read().expenses.length, 2);
  assert.equal(gross(), 4050000);
  assert.equal(read().expenses[0].reconciledOn, today);
});
test('Reminder eligibility follows card, birthday and uncancelled PT. Local copies are unique.', () => {
  const { read, run, member } = desk();
  assert.equal(member('0842').training.workouts.length, 3);
  const remind = (member, event) => run('remind', { member, event });
  remind('0419', 'expiry-2027-01-01');
  remind('0911', 'birthday');
  assert.throws(() => remind('0911', 'birthday'));
  assert.throws(() => remind('0518', 'birthday'));
  assert.throws(() =>
    run('edit', { fullname: 'Lê Mai', phone: '0900900001', member: '0518', birthday: '2026-02-30' }),
  );
  const saved = read();
  run('cancel', { session: '18:30' });
  assert.throws(() => remind('0824', 'session-18:30'));
  assert.equal(saved.members.find((m) => m.id === '0911').reminders.length, 1);
});

test('Legacy cross-tier renewal schedules Premium after the existing Standard term', () => {
  const { read, member, settle, run } = desk();
  const args = { member: '0419', confirm: 'yes' };
  settle('HD-103');
  assert.equal(member('0419').plan, 'Tiêu chuẩn');
  assert.deepEqual(member('0419').nextTier, { plan: 'Premium', start: '2027-01-02' });
  assert.equal(byId(read().orders, 'HD-103').expiry, '2027-02-01');
  assert.throws(() => run('upgrade', args));
  assert.throws(() => run('transfer', { ...args, to: '0675' }));
  assert.throws(() => run('contract', { ...args, plan: 'S1' }));
});
test('A due hold automatically resumes on read without repeating the compensation', () => {
  const { read, save, member, run } = desk();
  const db = read();
  const m = byId(db.members, '0308');
  Object.assign(m, { frozenOn: '2026-12-20', resumeOn: '2026-12-27' });
  save(db);
  assert.equal(member('0308').expiry, '2027-02-22');
  run('visit', { member: '0308' });
  assert.equal(member('0308').expiry, '2027-02-22');
});
