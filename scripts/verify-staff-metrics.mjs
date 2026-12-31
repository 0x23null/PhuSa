import assert from 'node:assert/strict';
import { test } from 'node:test';
import { contractStatus, needsRenewal, remainingDays, shiftStatus, shiftSummary, validShift } from '../src/screens/staffMetrics.js';

const trainer = { role: 0, expiry: '2027-02-01', start: '14:00', end: '21:30', paused: false };
const employee = { ...trainer, role: 1, expiry: '' };

test('renewal is a seven-day inclusive window, including across calendar years', () => {
  assert.equal(remainingDays('2027-01-05'), 7);
  assert.equal(needsRenewal({ ...trainer, expiry: '2027-01-05' }), true);
  assert.equal(needsRenewal({ ...trainer, expiry: '2027-01-06' }), false);
  assert.equal(contractStatus({ ...trainer, expiry: '2026-12-29' }), 'Sắp hết hạn');
  assert.equal(contractStatus({ ...trainer, expiry: '2026-12-28' }), 'Hết hạn');
  assert.equal(contractStatus({ ...trainer, expiry: '2026-02-31' }), 'Hết hạn');
  assert.equal(needsRenewal({ ...trainer, paused: true }), false);
  assert.equal(contractStatus(employee), 'Hoạt động');
});

test('shift is inclusive at start and exclusive at end, bounded by gym hours', () => {
  assert.equal(shiftStatus(employee, '2026-12-29', '14:00'), 'on');
  assert.equal(shiftStatus(employee, '2026-12-29', '21:29'), 'on');
  assert.equal(shiftStatus(employee, '2026-12-29', '21:30'), 'off');
  assert.equal(shiftStatus(employee, '2026-12-29', '13:59'), 'off');
  assert.equal(validShift('05:30', '22:00'), true);
  for (const [start,end] of [['05:29','10:00'], ['18:00','18:00'], ['22:00','23:00'], ['6:00','12:00'], ['10:70','12:00']]) {
    assert.equal(validShift(start,end),false);
  }
});

test('coverage counts update without treating expired or paused contracts as on shift', () => {
  const rows = [
    trainer, employee, { ...employee, start: '07:00', end: '15:00' },
    { ...trainer, expiry: '2026-12-20' }, { ...employee, paused: true },
    { ...trainer, expiry: '2027-01-04' },
  ];
  assert.deepEqual(shiftSummary(rows), { on: 3, off: 1, unavailable: 2 });
  assert.deepEqual(shiftSummary(rows.map((r, i) => i === 0 ? { ...r, paused:true } : r)), { on: 2, off: 1, unavailable: 3 });
});
