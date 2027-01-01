import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildSync } from 'esbuild';

const bundle = buildSync({
  stdin: {
    contents: `export * from './apps/mobile/src/data/visitDensity';
      export * from './apps/mobile/src/components/assistantVisits';`,
    resolveDir: process.cwd(),
  },
  platform: 'node',
  format: 'esm',
  write: false,
  bundle: true,
});
const { visitReply, visitSamples, normalVisits, publishedHours, visitSeries, hoursNotice } = await import(
  'data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].contents).toString('base64')
);
const ask = (q) => visitReply(q)?.text;

test('Normal member bars are entries relative to the sample peak', () => {
  assert.deepEqual(
    normalVisits.map((p) => [p.hour, p.count, p.ratio]),
    [
      ['06:00', 18, 18 / 42],
      ['12:00', 16, 16 / 42],
      ['16:00', 24, 24 / 42],
      ['18:00', 42, 1],
      ['20:30', 15, 15 / 42],
    ],
  );
  assert.match(hoursNotice.body, /05:30 – 22:00.*01\/01\/2027.*07:00 – 19:00/);
  for (const q of ['Giờ nào vắng?', 'gio nao it nguoi', 'mật độ phòng']) {
    assert.match(ask(q), /Ngày thường.*\n.*20:30 · 15 lượt vào mẫu/);
  }
  assert.match(ask('Giờ nào vắng?'), /ít nhất trong 5 mốc/);
  assert.match(ask('Giờ nào đông nhất?'), /18:00 · 42 lượt vào mẫu/);
});
test('Explicit New Year keeps only open hours and uses no device clock', () => {
  assert.deepEqual(
    visitSeries(visitSamples, publishedHours.holiday).map((p) => p.hour),
    ['12:00', '16:00', '18:00'],
  );
  for (const q of [
    'Ngày 1/1 lúc nào vắng?',
    'ngay 01/01/2027 gio nao vang',
    'Tết Dương lịch lúc nào ít người?',
    'tet duong lich gio nao vang?',
    'Tết 1/1 lúc nào vắng?',
    'Tet Duong lich 01/01 gio nao vang?',
    'Tết Dương lịch 2027 lúc nào vắng?',
    '1-1 gio nao vang',
    'ngày 1 tháng 1 năm 2027 lúc nào vắng?',
    '2027-01-01 giờ nào vắng',
  ]) {
    assert.match(ask(q), /01\/01\/2027 · 07:00 – 19:00\n.*12:00 · 16 lượt vào mẫu/);
    assert.doesNotMatch(ask(q), /06:00|20:30/);
  }
  assert.match(ask('Ngày 1/1 lúc nào vắng?'), /ít nhất trong 3 mốc/);
  assert.match(ask('Tết Dương lịch phòng mở mấy giờ?'), /01\/01\/2027 · 07:00 – 19:00/);
  assert.match(ask('Phòng mở cửa mấy giờ?'), /ngày thường · 05:30 – 22:00/);
});
test('Bare Tết asks which calendar and Lunar New Year has no published hours', () => {
  for (const q of ['Tết', 'tet', 'Tết phòng mở mấy giờ?', 'tet gio nao vang?', 'Tết 2027 mở cửa lúc nào?']) {
    assert.equal(ask(q), 'Bạn muốn hỏi Tết Dương lịch hay Tết Âm lịch?', q);
  }
  for (const name of ['Tết ta', 'tet ta', 'Tết Âm lịch', 'tet am lich', 'Tết Nguyên đán', 'tet nguyen dan']) {
    for (const q of [name, name + ' mở cửa mấy giờ?', name + ' gio nao vang?']) {
      assert.equal(ask(q), 'Mình chưa có lịch mở cửa dịp Tết Âm lịch.', q);
    }
  }
  assert.match(ask('Tết Dương lịch'), /01\/01\/2027 · 07:00 – 19:00/);
  assert.equal(visitReply('Lớp Yoga dịp Tết ta lúc nào vắng?'), undefined);
  assert.equal(visitReply('Dịp Tết tập gì?'), undefined);
});
test('Conflicting holiday names or dates never select a sample or hours', () => {
  for (const q of [
    'Tết ta ngày 1/1 lúc nào vắng?',
    '01/01/2027 tet am lich mo cua may gio?',
    'Ngày 1 tháng 1 Tết Nguyên đán có vắng không?',
    'Tết Dương lịch hay Tết ta?',
    'Tết Âm lịch hay Dương lịch?',
    'tet nguyen dan va tet duong lich gio nao vang?',
    'Tết Dương lịch 02/01 mở cửa mấy giờ?',
    'tet duong lich 01/01/2026 gio nao vang?',
    'Tết Dương lịch 1/1 và 2/1 lúc nào vắng?',
  ]) {
    const answer = ask(q);
    assert.match(answer, /\?$/, q);
    assert.doesNotMatch(answer, /\d:\d|lượt vào/, q);
  }
});
test('After is exclusive, from is inclusive, closed and unsampled are different', () => {
  for (const q of [
    'sau 18:00 ngày 1/1',
    'sau 18h tối ngày 1/1',
    'sau 18h ngay 01/01/2027',
    'Giờ nào vắng trước 12:00 ngày 1/1?',
    'sau 20:30 giờ nào vắng?',
  ]) {
    assert.match(ask(q), /Không có mốc mẫu/);
    assert.doesNotMatch(ask(q), /lượt vào|20:30/);
  }
  assert.match(ask('từ 18:00 ngày 1/1'), /18:00 · 42 lượt/);
  assert.match(ask('Từ 12h đến 18h giờ nào vắng?'), /12:00 · 16 lượt/);
  assert.match(ask('18h-19h ngày 1/1 có vắng không?'), /18:00 · 42 lượt/);
  assert.match(ask('12:00–18:00 giờ nào vắng?'), /12:00 · 16 lượt/);
  assert.match(ask('Mấy giờ vắng sau 12h30?'), /20:30 · 15 lượt/);
  assert.match(ask('sau 6h tối ngày 1/1'), /Không có mốc mẫu/);
  for (const q of ['lúc 19:00 ngày 1/1', 'ngay 1/1 luc 06:00 vang khong', 'trước 05:30 lúc nào vắng?'])
    assert.match(ask(q), /ngoài giờ mở cửa/);
});
test('Unknown dates, invalid clocks and ambiguous cutoffs never invent a result', () => {
  for (const q of ['ngày 2/1', '31/02/2027', '01/01/2026', '1/1/27', '1/1/20277', 'ngày mai', '1/1 và 2/1'])
    assert.match(ask(q + ' giờ nào vắng?'), /Bạn muốn xem lịch nào/);
  for (const q of [
    'sau 6h',
    'sau 25:00',
    'lúc 18:72',
    'sau 18:xx',
    'sau 6',
    'sau 18:00:00',
    'sau 18:3',
    'từ 18h đến 12h',
    '6h hoặc 7h',
  ])
    assert.match(ask(q + ' giờ nào vắng?'), /24 giờ/);
});
test('Live headcount and equipment queues are not measured', () => {
  for (const q of [
    'đang đông không?',
    'phong dang dong khong',
    'Có phải chờ máy không?',
    'may co trong khong',
    'Mấy giờ không phải đợi máy?',
    'Phòng có đông không?',
    'Hiện tại có bao nhiêu người?',
  ]) {
    assert.match(ask(q), /chưa có số người đang tập|không có dữ liệu về máy trống hay thời gian chờ máy/);
    assert.doesNotMatch(ask(q), /\d/);
  }
});
test('History, schedules, PT and membership are left to their existing handlers', () => {
  for (const q of [
    'Lần trước tập máy kéo cáp bao nhiêu?',
    'Lớp Yoga nào vắng ngày 1/1?',
    'PT rảnh sau 18:00 ngày 1/1?',
    'Gói của tôi còn bao nhiêu ngày?',
    'Tìm lớp phù hợp cuối tuần',
    'Tuần này tôi tập thế nào?',
    'Chỉ buổi tối',
    'sau 18:00',
    'Ngày mai sau 18:00',
  ])
    assert.equal(visitReply(q), undefined, q);
});
test('Fixture drives chart, answer and relative ratios without writes or inferred visits', () => {
  const rows = Object.freeze(
    visitSamples.map((p) => Object.freeze({ ...p, count: p.hour === '16:00' ? 3 : p.count })),
  );
  const before = structuredClone(rows);
  assert.match(visitReply('Ngày 1/1 lúc nào vắng?', rows).text, /16:00 · 3 lượt vào mẫu/);
  assert.match(visitReply('Giờ nào vắng?', rows).text, /16:00 · 3 lượt vào mẫu/);
  assert.equal(visitSeries(rows, publishedHours.normal).find((p) => p.isQuiet).ratio, 3 / 42);
  assert.deepEqual(rows, before);
  assert.match(visitReply('Giờ nào vắng?', []).text, /Không có mốc mẫu/);
  assert.equal(
    visitSeries(
      [
        { hour: '07:00', count: 0 },
        { hour: '19:00', count: 45 },
      ],
      publishedHours.holiday,
    )[0].ratio,
    0,
  );
});
