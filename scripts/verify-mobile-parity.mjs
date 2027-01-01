// Run from any directory with Node 22+ after installing the root dev dependencies.
// Bundle the actual TypeScript helpers with the installed Vite compiler. No browser, database, network, or writes to the checkout.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {test} from 'node:test';

const require = createRequire(import.meta.url);
const {build} = createRequire(require.resolve('vite/package.json'))('esbuild');
const mobile = new URL('../apps/mobile/src/', import.meta.url);
async function sourceModule(relative, alias = {}) {
  const compiled = await build({
    entryPoints: [fileURLToPath(new URL(relative, mobile))],
    bundle: true, write: false, alias, logLevel: 'silent', platform: 'node', format: 'esm',
  });
  return import('data:text/javascript;base64,' + Buffer.from(compiled.outputFiles[0].contents).toString('base64'));
}
const {onboardingLayout} = await sourceModule('components/onboardingLayout.ts');
const {INITIAL_CLASSES, INITIAL_BOOKINGS, SCHEDULE_DAYS} = await sourceModule('data/demoData.ts');
const schedule = JSON.parse(await readFile(new URL('data/schedule.json', mobile), 'utf8'));

test('onboarding uses the safe viewport, including compact and large phones', () => {
  for (const [width, height, top, bottom] of [
    [320,568,20,0], [360,640,24,32], [390,844,47,34], [430,932,59,34],
    [568,320,0,21], // Resized window; the standalone app normally locks to portrait.
  ]) {
    const result = onboardingLayout(width, height, top, bottom);
    const label = JSON.stringify({width,height,top,bottom,...result});
    assert.equal(result.available, height - top - bottom, label);
    assert.equal(result.compact, result.available < 590, label);
    assert.ok(result.CTAHeight >= 48 && result.CTAHeight <= 60, label);
    assert.ok(result.artSize > 0 && result.artSize <= Math.min(width, result.available * .5, 380), label);
    assert.ok(result.artSize + result.CTAHeight + result.titleSize * 2 < result.available, label);
    assert.ok(result.descriptionSize >= 14 && result.titleSize >= 25, label);
  }
});

test('mobile occurrences match the shared web timetable by day and class, without duplicate IDs', () => {
  assert.equal(SCHEDULE_DAYS.length, 7);
  assert.deepEqual(SCHEDULE_DAYS.map(d => d.date), schedule.days);
  assert.equal(INITIAL_CLASSES.length, schedule.week.flat().length);
  assert.equal(new Set(INITIAL_CLASSES.map(c => c.id)).size, INITIAL_CLASSES.length);
  schedule.week.forEach((indexes, dayIndex) => {
    const expected = indexes.map(i => schedule.classes[i]);
    const actual = INITIAL_CLASSES.filter(c => c.dayIndex === dayIndex);
    for (const key of ['title', 'time', 'room', 'instructor', 'capacity']) {
      assert.deepEqual(actual.map(c => c[key]), expected.map(c => c[key]), 'day '+dayIndex+' '+key);
    }
    for (const c of actual) {
      assert.ok(Number.isInteger(c.spotsLeft) && c.spotsLeft >= 0 && c.spotsLeft <= c.capacity, c.id);
      if (c.isFull) assert.equal(c.spotsLeft, 0, c.id);
    }
  });
});

test('seeded booking links remain consistent for OTA users retaining demo state', () => {
  const enrolled = INITIAL_BOOKINGS.filter(b => b.isUpcoming && b.kind === 'class');
  assert.deepEqual(enrolled.map(b => b.classId).sort(), INITIAL_CLASSES.filter(c => c.isBooked).map(c => c.id).sort());
  for (const b of enrolled) {
    const c = INITIAL_CLASSES.find(c => c.id === b.classId);
    assert.equal(b.title, c.title);
    assert.equal(b.timeLabel, c.dayLabel+' · '+c.time);
  }
});

test('renewal extends the saved calendar expiry and clamps short/leap months', async () => {
  // Only the pure export is called; isolate the native persistence adapter.
  const {renewalPeriod} = await sourceModule('state/AppStateContext.tsx', {
    '@react-native-async-storage/async-storage': 'data:text/javascript,export default {}',
    'expo-constants': 'data:text/javascript,export default {}',
    'expo-updates': 'data:text/javascript,export const channel=null,updateId=null,runtimeVersion=null,isEmergencyLaunch=false',
  });
  for (const [previous, months, expiry, days] of [
    ['31/01/2027', 1, '28/02/2027', 28],
    ['31/01/2028', 1, '29/02/2028', 29],
    ['31/12/2026', 3, '31/03/2027', 90],
    ['29/02/2028', 12, '28/02/2029', 365],
  ]) assert.deepEqual(renewalPeriod(previous, months), {expiry, days});
});

test('one dial arc per planned session, including over-goal and single-session weeks', async () => {
  const {weeklyDial} = await sourceModule('components/weeklyDial.ts');
  for (const goal of [1, 3, 5, 7]) {
    for (const completed of [0, 1, 3, 5, 9]) {
      const arcs = weeklyDial(completed, goal);
      assert.equal(arcs.length, goal);
      assert.equal(arcs.filter(arc => arc.filled).length, Math.min(completed, goal));
      assert.equal(new Set(arcs.map(arc => arc.d)).size, goal);
      for (const arc of arcs) {
        assert.ok(arc.d.includes(goal === 1 ? '0 1 1' : '0 0 1'));
        assert.doesNotMatch(arc.d, /NaN|Infinity/);
      }
    }
  }
});

test('feedback respects area choices, persists receipts and keeps preferences per draft', async () => {
  const {newDraft, changeArea, toggleTag, submitFeedback, readReceipts, areas, feedbackKey} =
    await sourceModule('data/feedback.ts');
  const existing = readReceipts(null);
  assert.equal(existing.length, 2);
  assert.deepEqual(readReceipts('not JSON'), existing);
  assert.notEqual(feedbackKey('A'), feedbackKey('B'));
  const topic = newDraft('general');
  assert.equal(submitFeedback({...topic, note:'   '}, existing), existing);
  const machine = {...newDraft('equipment'), machine:'Máy chạy bộ #04', tags:['Bị kẹt'], notify:false, photo:true};
  const changed = changeArea(machine, 1);
  assert.deepEqual(changed.tags, []);
  assert.equal(changed.machine, '');
  assert.equal(changed.notify, false);
  assert.equal(changed.photo, true);
  const tags = toggleTag(changed.tags, areas.equipment[1].tags[0]);
  assert.deepEqual(toggleTag(tags, tags[0]), []);
  const sent = submitFeedback({...changed, tags}, existing, new Date(2026, 11, 31, 8, 5));
  assert.equal(sent[0].date, '31/12/2026 · 08:05');
  assert.equal(sent[0].area, areas.equipment[1].name);
  assert.deepEqual(readReceipts(JSON.stringify(sent)), sent);
  const next = submitFeedback({...topic, note:'  Thêm lớp  '}, sent);
  assert.deepEqual(next.map(item=>item.code), [104,103,102,96]);
  assert.equal(next[0].note, 'Thêm lớp');
  assert.equal(next[0].notify, true);
});

test('activity separates monthly and weekly time and caps each ring independently', async () => {
  const {weeklyMetrics,seriesFor,lifts}=await sourceModule('data/progressMetrics.ts');
  const base=weeklyMetrics(3,5,0,0);
  assert.deepEqual(base.rings.map(r=>r.value),[3,14.8,145]);
  assert.equal(base.percent,78);
  assert.equal(base.monthTime,'12 giờ 40 phút');
  const extra=weeklyMetrics(4,3,600,35);
  assert.equal(extra.monthCount,17);
  assert.equal(extra.rings[0].ratio,1);
  assert.equal(extra.rings[2].ratio,1);
  assert.equal(extra.monthTime,'13 giờ 15 phút');
  assert.equal(seriesFor(extra,'volume').values[3],'15,4 tấn');
  assert.equal(weeklyMetrics(8,5,3500,80).percent,100);
  for(const key of ['volume',...lifts]){
    const {points,d}=seriesFor(extra,key);
    assert.equal(points.length,4);
    assert.ok(points.every(p=>p.x>=0 && p.x<=296 && p.y>=0 && p.y<=78));
    assert.doesNotMatch(d,/NaN|Infinity/);
  }
});

test('onboarding headings preserve native Vietnamese glyph bounds and shared assistant copy', async () => {
  const native = await readFile(new URL('../app/onboarding.tsx', mobile), 'utf8');
  const web = await readFile(new URL('../src/screens/onboarding.js', import.meta.url), 'utf8');
  const heading = native.match(/<Text accessibilityRole="header"[^>]*>/u)?.[0];
  const base = native.match(/\btitle:\{([^}]+)\}/u)?.[1];
  assert.ok(heading && base);
  assert.doesNotMatch(heading + base, /\b(lineHeight|height|maxHeight)\s*:/u,
    'forced Android line-height can clip the final baseline, even with font padding');
  assert.match(base, /includeFontPadding:\s*true/u);
  assert.match(base, /fontFamily:fonts\.displayExtra/u);
  assert.match(heading, /fontSize:titleSize/u);

  // Read metrics from the exact bundled TrueType font. Android
  // CustomLineHeightSpan splits negative leading between ascent and descent,
  // and replaces the final bottom bound if a line height is forced.
  const font = await readFile(new URL('../node_modules/@expo-google-fonts/plus-jakarta-sans/800ExtraBold/PlusJakartaSans_800ExtraBold.ttf', mobile));
  function table(tag) {
    for (let i=0; i<font.readUInt16BE(4); i++) {
      const record=12+i*16;
      if(font.toString('ascii',record,record+4)===tag) return font.readUInt32BE(record+8);
    }
    throw new Error('Missing font table: '+tag);
  }
  const upem=font.readUInt16BE(table('head')+18);
  const hhea=table('hhea');
  const ascent=font.readInt16BE(hhea+4)/upem;
  const descent=-font.readInt16BE(hhea+6)/upem;
  const bottom=font.readUInt16BE(table('OS/2')+76)/upem;
  assert.ok(ascent+descent>1.15, 'old forced height was shorter than font metrics');
  assert.ok(bottom>descent+(1.15-ascent-descent)/2, 'native padding reserves a larger bottom bound');
  const copy='Hỏi nhanh mật độ phòng, hạn thẻ và gợi ý buổi tập hôm nay.';
  assert.ok(native.includes(copy) && web.includes(copy));
  assert.ok(!native.includes('Hỏi nhanh giờ ít người') && !web.includes('Hỏi nhanh giờ ít người'));
});

test('profile measurements share decimal formatting, bounds and empty-input behavior', async () => {
  const {parseMetric, formatMetric} = await sourceModule('components/memberMetrics.ts');
  assert.equal(formatMetric(68), '68');
  assert.equal(formatMetric(parseMetric('weight', '68,5', 60)), '68,5');
  assert.equal(parseMetric('weight', '68.5', 60), 68.5);
  assert.equal(parseMetric('height', '270', 174), 230);
  assert.equal(parseMetric('height', '', 174), 174);
  assert.equal(parseMetric('weight', 'NaN', 68), 68);
});

test('assistant ranks free days, refines in Vietnamese and excludes collisions before confirmation', async () => {
  const {classQuery,findClasses,ptTimes,CLASS_PROMPT} = await sourceModule('components/assistantClasses.ts');
  const pt = ptTimes(INITIAL_BOOKINGS);
  const weekend = classQuery(CLASS_PROMPT);
  const search = (query, slots=INITIAL_CLASSES, busy=pt) => findClasses(query,slots,busy).choices;
  const options = search(weekend);
  assert.deepEqual(options.map(c=>c.dayIndex),[6,6,5]);
  assert.equal(classQuery('Tuần này tôi tập thế nào?',weekend),undefined);
  assert.deepEqual(classQuery('Tìm lớp tối cuối tuần'),classQuery('Chỉ buổi tối',weekend));
  const late = search(classQuery('sau 18h',weekend));
  assert.deepEqual(late.map(c=>c.title),['Yoga phục hồi','Zumba']);
  const yoga = classQuery('Lớp Yoga',weekend);
  assert.deepEqual(search(classQuery('Sáng Chủ nhật',yoga)).map(c=>c.id),[options[0].id]);
  const sat = classQuery('Yoga sáng thứ 7');
  assert.equal(search(sat).length,1);
  assert.equal(search(sat,INITIAL_CLASSES,['07:30, T7 · 02/01 với PT']).length,0);
  for (const change of [{isBooked:true},{isFull:true},{spotsLeft:0}]) {
    assert.equal(search(sat,INITIAL_CLASSES.map(c=>c.id===options[2].id?{...c,...change}:c)).length,0);
  }
  assert.equal(search(classQuery('Lớp Pilates thứ 7')).length,0);
});

test('Home celebrates only above the actual weekly goal', async () => {
  const {weeklyBonus} = await sourceModule('components/weeklyBonus.ts');
  for (const goal of [1, 3, 5, 7]) {
    assert.equal(weeklyBonus(goal - 1, goal), '');
    assert.equal(weeklyBonus(goal, goal), '');
    assert.equal(weeklyBonus(goal + 1, goal), 'Vượt 1 buổi');
    assert.equal(weeklyBonus(goal + 2, goal), 'Vượt 2 buổi');
  }
});

test('launch progress never counts an error, retry or pending task as finished', async () => {
  const {launchBatch} = await sourceModule('components/launchBatch.ts');
  let attempts = 0, pending = 0, resolve;
  const batch = launchBatch([
    async () => {},
    () => { if (++attempts === 1) throw Error('cold decode'); },
    () => new Promise(done => { pending++; resolve = done; }),
  ]);
  const counts = [];
  const off = batch.subscribe(() => counts.push(batch.snapshot().completed));
  batch.start();
  batch.start();
  await new Promise(setImmediate);
  assert.deepEqual(batch.snapshot(), {total:3,completed:1,failed:1,ready:false});
  batch.start();
  await new Promise(setImmediate);
  assert.equal(batch.snapshot().completed, 2);
  assert.equal(batch.snapshot().ready, false);
  resolve();
  await new Promise(setImmediate);
  assert.equal(batch.snapshot().ready, true);
  off();
  batch.start();
  assert.equal(attempts, 2);
  assert.equal(pending, 1);
  assert.deepEqual([...new Set(counts)], [0,1,2,3]);
});

test('Published hours apply to the entire group interval on the explicit fixture day', async () => {
  const {classHours} = await sourceModule('data/classHours.ts');
  const {deskSlots} = await sourceModule('staff/deskSlots.ts');
  const slots = deskSlots();
  assert.deepEqual(slots.filter(s => s.hoursWarning).map(s => s.key), ['4-2']);
  assert.deepEqual(INITIAL_CLASSES.filter(c => classHours(c.dayIndex,c.time)?.outside).map(c => c.id), ['yoga-phuc-hoi-4']);
  assert.equal(classHours(4,'18:30 – 19:30').reason, 'Ngoài giờ mở cửa · 07:00 – 19:00');
  for (const time of ['07:00 – 08:00', '12:00 – 13:00', '18:00 – 19:00'])
    assert.equal(classHours(4,time).outside, false);
  for (const time of ['06:59 – 08:00', '18:30 – 19:01', '19:00 – 20:00'])
    assert.equal(classHours(4,time).outside, true);
  for (const day of [0,1,2,3,5,6]) {
    assert.equal(classHours(day,'18:30 – 19:30').outside, false);
    assert.equal(classHours(day,'05:30 – 22:00').outside, false);
  }
  for (const time of ['', '07:00', '18:60 – 19:30', '24:00 – 25:00', '18:00 – 18:00', '22:00 – 05:00'])
    assert.equal(classHours(4,time), undefined);
  for (const day of [-1,4.5,7,'4',null,NaN]) assert.equal(classHours(day,'18:30 – 19:30'), undefined);
});

test('Class recommendations respect dates, keep existing appointments and omit conflicts', async () => {
  const {classQuery,findClasses} = await sourceModule('components/assistantClasses.ts');
  const slots = structuredClone(INITIAL_CLASSES);
  const ids = q => findClasses(classQuery(q),slots,[]).choices.map(c=>c.id);
  assert.deepEqual(ids('Lớp thứ 6'), ['pilates-tham-4']);
  assert.deepEqual(ids('Tìm lớp ngày 1/1'), ['pilates-tham-4']);
  assert.deepEqual(ids('Yoga 01/01/2027'), []);
  assert.deepEqual(ids('yoga thu 6'), []);
  assert.deepEqual(ids('Yoga 1/1/2026'), []);
  assert.deepEqual(ids('Yoga 03/01 sau 18h'), ['yoga-phuc-hoi-6']);
  assert.deepEqual(slots, INITIAL_CLASSES);
  slots.find(c=>c.id==='yoga-phuc-hoi-4').isBooked=true;
  assert.deepEqual(ids('Lớp ngày 1/1'), ['pilates-tham-4']);
  assert.equal(findClasses(classQuery('Yoga 1/1'),slots,[]).steps[1], 'Đã đối chiếu 1 lịch đã đặt');
});

test('Unverified day and interval require confirmation without inferred hours', async () => {
  const {classWarning} = await sourceModule('data/classHours.ts');
  for (const [day,time] of [[7,'09:00 – 10:00'],['4','12:00 – 13:00'],[1,null],[4,'07:00'],[4,'19:00 – 18:00']])
    assert.equal(classWarning(day,time),'Cần xác nhận giờ học');
  assert.equal(classWarning(4,'07:00 – 19:00'),'');
  assert.equal(classWarning(0,'05:30 – 22:00'),'');
});

test('The assistant asks for confirmation on contradictory dates or invalid intervals', async () => {
  const {classQuery,findClasses} = await sourceModule('components/assistantClasses.ts');
  const slots = structuredClone(INITIAL_CLASSES);
  const ask = q => findClasses(classQuery(q),slots,[]);
  for (const q of ['Yoga 01/01/2026', 'Yoga 31/02', 'Yoga ngày 01/', 'Lớp thứ 8',
    'Yoga 01/01 và 03/01', 'Lớp Chủ nhật 01/01', 'Lớp trước 25:00']) {
    assert.deepEqual(ask(q).choices, [], q);
    assert.match(ask(q).intro,/xác nhận/, q);
  }
  const slot = slots.find(c=>c.id==='pilates-tham-4');
  slot.time = '07:00-19:00';
  assert.deepEqual(ask('Lớp 1 / 1').choices.map(c=>c.id),[slot.id]);
  slot.time = '12:00 – 12:00';
  assert.deepEqual(ask('Lớp 1/1').choices,[]);
  assert.match(ask('Lớp 1/1').intro,/xác nhận/);
});

test('Member PT uses the exact four days, trainer slots and complete one-hour interval', async () => {
  const {ptWarning,trainerTimes,ptHolidayHours,savedPtWarning} = await sourceModule('data/ptHours.ts');
  const {TRAINERS,PT_DAYS} = await sourceModule('data/demoData.ts');
  const dates = ['T5 · 31/12','T6 · 01/01','T7 · 02/01','CN · 03/01'];
  assert.deepEqual(PT_DAYS,dates);
  assert.deepEqual(dates.map(ptHolidayHours), ['', '07:00 – 19:00', '', '']);
  for (const t of TRAINERS) {
    const times = trainerTimes(t.id);
    assert.deepEqual(times,['07:00','09:00',t.id==='dt'?'10:00':'10:30','14:00','17:00','18:30']);
    for (const day of dates) {
      for (const time of times) {
        const blocked = ['07:00','14:00'].includes(time) || (time==='18:30' && day===dates[1]);
        const warning = ptWarning(t.name,day,time);
        assert.equal(!!warning,blocked,[t.id,day,time].join(' '));
        assert.equal(savedPtWarning('PT 1:1 · '+t.name,day+' · '+time),warning);
      }
      assert.ok(ptWarning(t.name,day,t.id==='dt'?'10:30':'10:00'));
    }
    assert.equal(ptWarning(t.name,dates[1],'18:30'),'Ngoài giờ mở cửa · 07:00 – 19:00');
    assert.equal(ptWarning(t.name,dates[t.defaultDayIdx],t.defaultTime),'');
  }
  for (const day of ['T5 · 01/01','T6 · 01/01/2026','T4 · 30/12','01/01','',null,4])
    assert.match(ptWarning(TRAINERS[0].name,day,'17:00'), /xác nhận/);
  assert.ok(ptWarning('Thắng',dates[0],'17:00'));
  assert.ok(ptWarning(TRAINERS[0].name,dates[1],'18:00'));
  assert.ok(ptWarning(TRAINERS[0].name,dates[1],null));
});

test('Web PT mutation rejects invalid requests before touching bookings, groups or credit', async () => {
  const {addPtBooking,pt,remaining,enrolled} = await sourceModule('../../../src/screens/bookingState.js');
  const qa='Trần Quốc Anh', dt='Lê Đức Thắng', fri='T6 · 01/01', sat='T7 · 02/01';
  const initial = [...pt], group = [...enrolled];
  const reject = (name,day,time) => {
    const size = pt.size, credits = remaining();
    assert.equal(addPtBooking(name,day,time),false);
    assert.equal(remaining(),credits);
    assert.equal(pt.size,size);
  };
  for (const t of ['07:00','14:00','10:00','18:00','18:30','17:0',undefined]) reject(qa,fri,t);
  reject(qa,'T7 · 01/01','17:00');
  reject(qa,sat,'09:00');
  reject(dt,fri,'10:30');
  reject('unknown',sat,'17:00');
  assert.deepEqual([...pt],initial);
  for (const [name,day,time] of [[dt,fri,'10:00'],[dt,fri,'17:00'],[qa,fri,'17:00'],
    [qa,sat,'18:30'],[qa,sat,'10:30'],[dt,sat,'10:00']]) {
    assert.ok(addPtBooking(name,day,time));
    reject(name,day,time);
  }
  assert.equal(remaining(),0);
  reject(qa,'CN · 03/01','17:00');
  assert.deepEqual([...enrolled],group);
});
