// Exercise data by MoveKit (CC BY 4.0). See docs/exercise-catalog.md for the exact selection.
import rows from './exercises.json';

export const credit = 'MoveKit Exercise Database · v1.0.20261230 · CC BY 4.0';
export const attribution =
  'Dữ liệu của MoveKit (https://movekit.com). Phù Sa chọn 36 bài, dịch sang tiếng Việt và bổ sung từ khóa.\nhttps://github.com/movekit-dev/exercise-database/tree/v1.0.20261230\nhttps://creativecommons.org/licenses/by/4.0/';

const labels: Record<string, string> = {
  Chest: 'Ngực',
  Back: 'Lưng',
  Shoulders: 'Vai',
  Trapezius: 'Cơ thang',
  Biceps: 'Tay trước',
  Triceps: 'Tay sau',
  Core: 'Bụng',
  Glutes: 'Mông',
  Quadriceps: 'Đùi trước',
  Hamstrings: 'Đùi sau',
  Calves: 'Bắp chân',
  Barbell: 'Tạ đòn',
  Dumbbell: 'Tạ đơn',
  Machine: 'Máy tập',
  'Cable Machine': 'Máy cáp',
  Bodyweight: 'Thân người',
  Bench: 'Ghế tập',
  'Dip Bars': 'Xà kép',
  'Pull-up Bar': 'Xà đơn',
  Kettlebell: 'Tạ ấm',
  Push: 'Đẩy',
  Pull: 'Kéo',
  Isolation: 'Cô lập',
  Squat: 'Squat',
  Lunge: 'Chùng chân',
  Hinge: 'Gập hông',
  beginner: 'Cơ bản',
  intermediate: 'Trung cấp',
};
const label = (key: string) => labels[key] ?? key;
export function fold(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

// “Tạ đơn” and “tạ đòn” both fold to “ta don”. Only search should drop accents.
const identity = (value: string) => value.normalize('NFC').trim().toLowerCase();
export const catalog = rows.map((row) => {
  const muscles = row.primaryMuscles.map(label);
  const gear = row.equipment.map(label);
  const movement = row.movementPattern.map((key) => (key === 'Core' ? 'Ổn định thân & cơ bụng' : label(key)));
  const names = [row.name, row.english, ...row.terms, ...row.aliases].map(identity);
  const search = fold(
    [
      ...names,
      ...muscles,
      ...gear,
      ...row.primaryMuscles,
      ...row.equipment,
      ...row.movementPattern,
      ...movement,
      gear.includes('Thân người') ? 'không tạ' : '',
    ].join(' '),
  );
  return {
    id: row.id,
    name: row.name,
    english: row.english,
    names,
    search,
    muscles,
    gear,
    muscle: muscles.join(', '),
    movement: movement.join(', '),
    difficulty: label(row.difficulty),
  };
});
export type Entry = (typeof catalog)[number];
export const muscleOptions = [...new Set(catalog.flatMap((item) => item.muscles))];
export const equipmentOptions = [...new Set(catalog.flatMap((item) => item.gear))];

export function searchCatalog(query = '', muscle = '', equipment = '', entries = catalog) {
  const words = fold(query).split(' ');
  return entries.filter(
    (item) =>
      (!muscle || item.muscles.includes(muscle)) &&
      (!equipment || item.gear.includes(equipment)) &&
      words.every((word) => item.search.includes(word)),
  );
}

// Older web saves only have Vietnamese names. Preserve stored IDs and match old aliases as well.
export function includesExercise(plan: { id?: string; name: string }[], entry: Entry) {
  return plan.some((ex) => ex.id === entry.id || (!ex.id && entry.names.includes(identity(ex.name))));
}

export function target(sets: string, reps: string, kg: string) {
  const count = Number(sets);
  const weight = Number(kg.replace(',', '.'));
  const range = /^(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?$/u.exec(reps.trim());
  if (
    !Number.isInteger(count) ||
    count < 1 ||
    count > 10 ||
    !range ||
    !Number(range[1]) ||
    (range[2] && Number(range[2]) < Number(range[1])) ||
    !/^\d{1,3}([.,]\d{1,2})?$/.test(kg.trim())
  )
    return null;
  return { sets: count, reps: range.slice(1).filter(Boolean).map(Number).join('–'), weight };
}
