import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { createHash } from 'node:crypto';

const require = createRequire(import.meta.url);
const { buildSync } = createRequire(require.resolve('vite/package.json'))('esbuild');
const data = new URL('../apps/mobile/src/data/', import.meta.url);
const rows = JSON.parse(readFileSync(new URL('exercises.json', data)));
const {
  outputFiles: [js],
} = buildSync({
  entryPoints: [fileURLToPath(new URL('exerciseCatalog.ts', data))],
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
  tsconfigRaw: '{}',
});
const { catalog, searchCatalog, includesExercise, fold, target, credit, attribution } = await import(
  'data:text/javascript;base64,' + Buffer.from(js.contents).toString('base64')
);

test('local subset has only credited metadata, unique IDs and searchable names', () => {
  assert.equal(rows.length, 36);
  for (const key of ['id', 'sourceId', 'slug', 'name'])
    assert.equal(new Set(rows.map((row) => row[key])).size, 36);
  assert.match(credit, /MoveKit.*v1\.0\.20261230.*CC BY 4.0/);
  assert.match(attribution, /creativecommons.org\/licenses\/by\/4.0/);
  assert.doesNotMatch(JSON.stringify(rows), /https?:|\.webp|\.mp4|poster|preview/i);
  for (const row of rows) {
    assert.deepEqual(
      Object.keys(row).sort(),
      [
        'id',
        'name',
        'terms',
        'slug',
        'aliases',
        'primaryMuscles',
        'equipment',
        'movementPattern',
        'difficulty',
        'english',
        'sourceId',
      ].sort(),
    );
    for (const term of [row.name, row.english, ...row.aliases, ...row.terms]) {
      assert(
        searchCatalog(term).some((item) => item.id === row.id),
        term,
      );
    }
    const entry = catalog.find((item) => item.id === row.id);
    assert(entry.muscles.length && entry.gear.length && entry.movement && entry.difficulty);
  }
});

// Optional provenance audit using the pinned local JSON, never fetch media or require a network in CI.
if (process.env.MOVEKIT_JSON)
  test('all upstream fields match the pinned source', () => {
    const bytes = readFileSync(process.env.MOVEKIT_JSON);
    assert.equal(
      createHash('sha256').update(bytes).digest('hex'),
      'e739688e7fa3f35d142758f3d39d0d1ae6f36259f7b143c23fe8938011c1a21a',
    );
    const source = JSON.parse(bytes).exercises;
    for (const { sourceId, english, id, name, terms, ...fields } of rows) {
      const record = source.find((e) => e.id === sourceId);
      assert.equal(record.name, english);
      for (const key of Object.keys(fields)) assert.deepEqual(record[key], fields[key]);
    }
  });

test('Vietnamese, English aliases and primary muscle plus equipment filters intersect', () => {
  const ids = (...args) => searchCatalog(...args).map((item) => item.id);
  assert.equal(fold('ĐẨY TẠ ĐÒN'.normalize('NFD')), 'day ta don');
  assert.deepEqual(ids('rdL', 'Mông', 'Tạ đòn'), ['rdl']);
  assert.deepEqual(ids('day ta don', 'Ngực', 'Tạ đơn').sort(), ['db-bench', 'idb']);
  assert.deepEqual(ids('', 'Lưng', 'Máy cáp'), ['lat', 'cable-row']);
  assert(ids('bench press', 'Ngực', 'Ghế tập').includes('bp'));
  assert.deepEqual(ids('bench press', 'Ngực', 'Tạ ấm'), []);
  assert.deepEqual(ids('   '), ids());
});

test('old names and canonical IDs match without conflating dumbbells with barbells', () => {
  const entry = (id) => catalog.find((row) => row.id === id);
  const plan = [{ name: 'Đẩy tạ đòn ghế phẳng' }];
  assert(includesExercise(plan, entry('bp')));
  assert(!includesExercise(plan, entry('db-bench')));
  assert(includesExercise([{ name: 'Deadlift Romania' }], entry('rdl')));
  assert(includesExercise([{ id: 'rdl', name: 'Old title' }], entry('rdl')));
  assert(includesExercise([{ name: 'Chèo tạ đòn cúi người' }], entry('row')));
});

test('editable targets accept rep ranges and decimal commas, reject invalid values', () => {
  assert.deepEqual(target('3', '8-12', '12,5'), { sets: 3, reps: '8–12', weight: 12.5 });
  for (const bad of [
    ['11', '8', '1'],
    ['3', '0', '1'],
    ['1', '8–2', '0'],
    ['3', '3', '-4'],
    ['3', '3', ''],
    ['3', 'Infinity', '2'],
  ]) {
    assert.equal(target(...bad), null);
  }
});

const media = buildSync({
  entryPoints: [fileURLToPath(new URL('exercisePreview.ts', data))],
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
  tsconfigRaw: '{}',
});
const { exercisePreview } = await import(
  'data:text/javascript;base64,' + Buffer.from(media.outputFiles[0].contents).toString('base64')
);

test('Evaluation identity is exact and accent-sensitive, with no fallback to a similar movement', () => {
  for (const entry of catalog) {
    const preview = exercisePreview(entry);
    assert.deepEqual(exercisePreview({ name: entry.name }), preview);
    assert.equal(preview.sourceId, rows.find((row) => row.id === entry.id).sourceId);
  }
  assert.equal(exercisePreview({ name: 'Đẩy tạ đòn ghế phẳng' }).sourceId, '19');
  assert.equal(exercisePreview({ name: 'Đẩy tạ đơn ghế phẳng' }).sourceId, '89');
  assert.equal(exercisePreview({ name: 'day ta don ghe phang' }), undefined);
  assert.equal(exercisePreview({ id: 'plank', name: 'Plank giữ cơ lõi' }), undefined);
  assert.equal(exercisePreview({ id: 'bp', name: 'Đẩy tạ đơn ghế phẳng' }), undefined);
  assert.equal(exercisePreview({ id: 'unknown', name: catalog[0].name }), undefined);
});

if (process.env.MOVEKIT_JSON)
  test('Every evaluation address is identical to its upstream ID and slug pair', () => {
    const source = JSON.parse(readFileSync(process.env.MOVEKIT_JSON)).exercises;
    assert.equal(source.length, 850);
    for (const item of catalog) {
      const { sourceId, slug, video, poster } = exercisePreview(item);
      const exact = source.find((entry) => entry.id === sourceId && entry.slug === slug);
      assert.equal(video, exact.preview);
      assert.equal(poster, exact.poster);
    }
  });
