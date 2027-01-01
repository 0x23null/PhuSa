import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { buildSync } = createRequire(require.resolve('vite/package.json'))('esbuild');
const entry = fileURLToPath(new URL('../apps/mobile/src/components/assistantHistory.ts', import.meta.url));
const bundle = buildSync({ entryPoints: [entry], platform: 'node', format: 'esm', write: false, bundle: true });
const { historyReply, HISTORY_PROMPT } = await import(
  'data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].contents).toString('base64')
);
const logged = (weight, reps = 8) => ({ weight, reps, done: true });
const workout = (id, weight, date = '18/12/2026') => ({
  date,
  title: 'Buổi đẩy',
  exercises: [{ id, sets: [logged(weight)] }],
});
const ask = (q, history, current) => historyReply(q, () => ({ history, current }));
const lifts = [workout('bp', 62), workout('idb', 18), workout('db-bench', 24)];

test('Lookup uses complete sets, actual chronology, last set and source with no mutations', () => {
  const recent = workout('bp', 69, '02/01/2027');
  recent.exercises[0].sets.push(logged(67.5, 6), { weight: 999, reps: 20, done: false });
  const rows = [...lifts, recent, workout('bp', 59, '2026-12-29')];
  const before = structuredClone(rows);
  const q = 'Lần trước tôi tập đẩy tạ đòn ghế phẳng bao nhiêu kg?';
  assert.equal(
    ask(q, rows).text,
    'Đẩy tạ đòn ghế phẳng · 2 hiệp\nHiệp cuối · 67,5 kg × 6 lần\nBuổi đẩy · 02/01/2027',
  );
  assert.deepEqual(rows, before);
  recent.exercises[0].sets[1] = logged(66, 9);
  assert.match(ask(q, rows).text, /66 kg × 9 lần/);
});
test('Canonical press IDs stay separate, including aliases and ambiguous or unsupported requests', () => {
  for (const [q, n] of [
    ['BP', 62],
    ['BB Bench Press', 62],
    ['IDB', 18],
    ['Incline Dumbbell Press', 18],
    ['DB Bench Press', 24],
    ['Đẩy tạ đơn ghế phẳng', 24],
    ['db-bench', 24],
    ['Lần trước đẩy ngực tạ đơn ghế dốc trên bao nhiêu?', 18],
  ]) {
    assert.ok(ask(q, lifts)?.text.includes(n + ' kg'), q);
  }
  for (const q of [
    'Bench press',
    'Lần trước đẩy ngực bao nhiêu?',
    'day ta don ghe phang lan truoc',
    'Đẩy tạ đơn lần trước bao nhiêu kg?',
    'Đẩy tạ đòn ghế dốc trên lần trước?',
  ]) {
    const reply = ask(q, lifts, { id: 'bp' });
    assert.ok(reply?.choices?.length >= 2, q);
    assert.doesNotMatch(reply.text, /kg/);
  }
});
test('Press clarification retains all plausible equipment and angles until a choice is made', () => {
  const bar = 'Đẩy tạ đòn ghế phẳng';
  const flat = 'Đẩy tạ đơn ghế phẳng';
  const incline = 'Đẩy tạ đơn ghế dốc trên';
  for (const [prompt, expected] of [
    ['Lần trước đẩy ngực tạ đơn bao nhiêu?', [[flat, 24], [incline, 18]]],
    ['lan truoc day nguc ta don bao nhieu?', [[bar, 62], [flat, 24], [incline, 18]]],
    ['day ta don ghe phang lan truoc?', [[bar, 62], [flat, 24]]],
  ]) {
    const reply = ask(prompt, lifts, { id: 'bp' });
    assert.doesNotMatch(reply.text, /kg|[0-9]/);
    assert.deepEqual(reply.choices, expected.map(([label]) => label));
    for (const [choice, kg] of expected) {
      assert.ok(ask(choice, lifts).text.includes(kg + ' kg × 8 lần'), choice);
    }
  }
});
test('Legacy aliases retain accents and cannot override a stored ID or invent a date', () => {
  const saved = [
    {
      date: 'Hôm nay',
      exercises: [
        { name: 'Deadlift Romania', sets: [logged(40)] },
        { name: 'Day ta don ghe phang', sets: [logged(888)] },
        { id: 'db-bench', name: 'Đẩy tạ đòn ghế phẳng', sets: [logged(23)] },
      ],
    },
  ];
  assert.match(ask('RDL', saved).text, /40 kg.*\nKhông rõ ngày/);
  assert.match(ask('bp', saved).text, /Chưa có/);
  assert.match(ask('db-bench', saved).text, /23 kg/);
});
test('No plan, previous label, pending set, seed summary or active load is a personal log', () => {
  const active = { id: 'bp', weightKg: 400, sets: [logged(999)] };
  const history = [
    {
      exercises: [
        { id: 'bp', target: '8 lần', sets: [{ done: false, weight: 30, reps: 8, prev: '50 kg' }] },
        { id: 'bp', summary: '4 hiệp × 10 lần · 60 kg' },
      ],
    },
  ];
  assert.match(ask(HISTORY_PROMPT, history, active).text, /Chưa có/);
  assert.match(ask(HISTORY_PROMPT, lifts, active).text, /62 kg/);
  assert.ok(ask(HISTORY_PROMPT, lifts).choices.includes('Đẩy tạ đơn ghế dốc trên'));
  assert.match(ask('bp', []).text, /Chưa có/);
});
test('Native logged sets and legacy last-set summaries, bodyweight and time are grounded', () => {
  const native = [
    {
      title: 'Tập bụng',
      dateLabel: 'Thứ 6 · 25/12/2026',
      exercises: [
        { id: 'plank', unit: 'giây', sets: [{ weightKg: 0, reps: 42, completedAt: 1000 }] },
        { name: 'Hít đất', summary: '3 hiệp · Hiệp cuối 11 lần · Không tạ' },
        { name: 'Đẩy tạ đơn ghế dốc trên', summary: '2 hiệp · Hiệp cuối 7 lần · 17.5 kg' },
      ],
    },
  ];
  assert.match(ask('Plank', native).text, /42 giây · Không tạ\nTập bụng · 25\/12\/2026/);
  assert.match(ask('Chống đẩy', native).text, /Hiệp cuối · 11 lần · Không tạ/);
  assert.match(ask('idb', native).text, /17,5 kg × 7 lần/);
  const web = [
    { exercises: [{ name: 'Plank giữ cơ lõi', target: '3 hiệp × 90 giây', sets: [logged(0, 35)] }] },
  ];
  assert.match(ask('plank', web).text, /35 giây · Không tạ/);
});
test('Unrelated assistant intents leave history untouched', () => {
  for (const text of [
    'Hôm nay tập gì?',
    'Phòng đang đông không?',
    'Giờ nào vắng?',
    'Tìm lớp phù hợp cuối tuần',
    'Gói của tôi còn bao nhiêu ngày?',
    'Tuần này tôi tập thế nào?',
  ]) {
    assert.equal(
      historyReply(text, () => assert.fail(text)),
      undefined,
    );
  }
});

test('Ambiguous bare search, incomplete records, and untimed data cannot override a dated finish', () => {
  const rows = [
    workout('bp', 99, 'Hôm nay'),
    { ...workout('bp', 98, '03/01/2027'), status: 'active' },
    { ...workout('bp', 97, '04/01/2027'), completed: false },
    { ...workout('bp', 96, '05/01/2027'), exercises: [null, { id: 'bp', sets: [logged(-1)] }] },
    workout('bp', 55, '31/12/2026'),
  ];
  assert.match(ask('bp', rows).text, /55 kg/);
  assert.deepEqual(ask('day ta don ghe phang', rows).choices, ['Đẩy tạ đòn ghế phẳng', 'Đẩy tạ đơn ghế phẳng']);
  assert.deepEqual(ask('đẩy ngực tạ đơn', rows).choices, ['Đẩy tạ đơn ghế phẳng', 'Đẩy tạ đơn ghế dốc trên']);
});
test('Legacy Expo session ID takes precedence over the former fixed demo date', () => {
  const stamp = new Date(2027, 0, 4, 12).getTime();
  const old = {
    id: 'session-' + stamp,
    title: 'Đẩy',
    dateLabel: 'Hôm nay · 26/12/2026',
    exercises: [{ name: 'Đẩy tạ đòn ghế phẳng', summary: '2 hiệp · Hiệp cuối 6 lần · 62 kg' }],
  };
  assert.match(ask('bp', [workout('bp', 57, '01/01/2027'), old]).text, /62 kg × 6 lần\nĐẩy · 04\/01\/2027/);
});
