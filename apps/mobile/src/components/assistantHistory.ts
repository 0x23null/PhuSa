import { workoutDate } from '../data/workoutDate';
import { catalog, fold } from '../data/exerciseCatalog';

export const HISTORY_PROMPT = 'Lần trước tôi tập bài này bao nhiêu?';

type Identity = { id?: string; name?: string };
type SetLog = {
  done?: boolean;
  completedAt?: number;
  reps?: number;
  weight?: number;
  weightKg?: number;
  unit?: string;
};
type Exercise = Identity & { sets?: SetLog[]; summary?: string; target?: string; unit?: string };
type Session = {
  id?: string;
  title?: string;
  completedAt?: number;
  completed?: boolean;
  status?: string;
  date?: string;
  dateLabel?: string;
  exercises: Exercise[];
};
type Context = { history: Session[]; current?: Identity; plan?: Identity[] };
export type HistoryReply = { text: string; choices?: string[] };

// Aliases from the older routines. The static plank is distinct from shoulder taps.
const aliases: Record<string, string[]> = {
  bp: ['đẩy ngực tạ đòn ghế phẳng', 'đẩy ngực tạ đòn ghế ngang', 'đẩy tạ đòn ghế ngang'],
  idb: [
    'đẩy tạ đơn ghế dốc',
    'đẩy ngực tạ đơn ghế dốc trên',
    'đẩy ngực ghế dốc tạ đơn',
    'incline dumbbell bench press',
    'incline db bench press',
  ],
  'db-bench': [
    'đẩy ngực tạ đơn ghế phẳng',
    'đẩy ngực tạ đơn ghế ngang',
    'đẩy tạ đơn ghế ngang',
    'flat dumbbell press',
  ],
  ohp: ['đẩy vai tạ đơn'],
  'lat-raise': ['nâng vai ngang'],
  'tri-rope': ['kéo cáp dây thừng'],
  facepull: ['kéo mặt dây thừng'],
  goblet: ['goblet squat'],
};
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFC')
    .replace(/[^\p{L}0-9]+/gu, ' ')
    .trim();
const exercises = [
  ...catalog,
  { id: 'plank', name: 'Plank giữ cơ lõi', names: ['plank giữ cơ lõi', 'plank'] },
].map((e) => ({
  id: e.id,
  name: e.name,
  names: [...new Set([...e.names, ...(aliases[e.id] ?? [])].map(normalize))],
}));
type Item = (typeof exercises)[number];
const byId = new Map(exercises.map((e) => [e.id, e]));
const byName = new Map<string, Item | undefined>();
for (const exercise of exercises) {
  for (const name of exercise.names) byName.set(name, byName.has(name) ? undefined : exercise);
}
// Search terms with unspecified equipment or angle are not identities.
for (const name of ['bench press', 'flat bench press', 'đẩy ngực ngang', 'đẩy ngực tạ đơn'])
  byName.delete(name);
function identity(ex?: Identity) {
  if (ex?.id) return byId.get(ex.id);
  if (typeof ex?.name !== 'string') return;
  return byName.get(normalize(ex.name));
}

const presses = ['bp', 'db-bench', 'idb'].map((id) => byId.get(id)!);
function candidates(name: string): Item[] {
  const plain = fold(name);
  if (/^(bench( press)?|day nguc|chest press)$/.test(plain)) return presses;
  if (/^(flat bench( press)?|day nguc ngang|day nguc ghe phang)$/.test(plain)) return presses.slice(0, 2);
  // Without tone marks, "ta don" can mean either tạ đơn or tạ đòn.
  if (/^day (nguc )?ta don$/.test(plain)) {
    if (name.endsWith(' đơn')) return presses.slice(1);
    if (!name.endsWith(' đòn')) return presses;
  }
  const exact = exercises.filter((e) => e.names.includes(name) || normalize(e.id) === name);
  if (exact.length) return exact;
  // A qualified request must never fall back to the other kind of equipment.
  const pool = exercises.filter(
    (e) =>
      !(
        (name.includes('tạ đòn') && e.name.includes('tạ đơn')) ||
        (name.includes('tạ đơn') && e.name.includes('tạ đòn'))
      ),
  );
  const matches = pool.filter((e) => e.names.some((n) => fold(n) === plain));
  if (matches.length) return matches;
  return pool.filter((e) => e.names.some((n) => (' ' + fold(n) + ' ').includes(' ' + plain + ' ')));
}

// Strip conversational prefixes and suffixes only. Keep accents and interior words like "máy".
function question(text: string) {
  const normalized = normalize(text);
  const plain = fold(text);
  if (
    /\b(lop|yoga|pilates|zumba|goi|the hoi vien|phong|tuan nay toi tap the nao|bao nhieu (nguoi|ngay|buoi)|gio vang|mo cua)\b/.test(
      plain,
    )
  )
    return;
  const asks =
    /\b(lan truoc|buoi truoc|lan cuoi|gan nhat|lich su|muc ta|tang ta|bao nhieu|may (kg|lan|hiep|ky|ki)|hom truoc)\b/.test(
      plain,
    );
  if (!asks)
    return identity({ name: normalized }) ||
      byId.has(text.toLowerCase()) ||
      /^(bench( press)?|flat bench( press)?|day nguc( ngang)?|day (nguc )?ta don( ghe (phang|ngang))?|chest press)$/.test(
        plain,
      )
      ? normalized
      : undefined;
  const words = normalized.split(' ');
  const filler =
    /^(lan truoc|buoi truoc|lan cuoi|gan nhat|lich su|muc ta|tang ta|bao nhieu|hom truoc|bai nay|bai nao|bai tap|da tap|cua toi|toi|minh|em|tap|bai|duoc|la|roi|vay|nhi|kg|ky|ki|can|rep|reps|lan|hiep|nen|giay|xem|cho|voi|may)$/;
  while (words.length) {
    const first = fold(words.slice(0, 2).join(' '));
    const last = fold(words.slice(-2).join(' '));
    if (words.length > 1 && filler.test(first)) words.splice(0, 2);
    else if (words.length > 1 && filler.test(last)) words.splice(-2);
    else if (words[0] !== 'máy' && filler.test(fold(words[0]))) words.shift();
    else if (words.at(-1) !== 'máy' && filler.test(fold(words.at(-1)!))) words.pop();
    else break;
  }
  return words.join(' ');
}

function when(s: Session) {
  const stamp = s.completedAt ?? (/^session-\d{13}$/.test(s.id ?? '') ? Number(s.id!.slice(8)) : undefined);
  if (typeof stamp === 'number' && stamp > 0 && Number.isFinite(new Date(stamp).getTime())) return stamp;
  const label = s.date ?? s.dateLabel ?? '';
  if (typeof label !== 'string') return;
  const vn = label.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  const iso = label.match(/^(\d{4})-(\d\d)-(\d\d)/);
  if (!vn && !iso) return;
  const [y, m, d] = vn ? [+vn[3], +vn[2], +vn[1]] : [+iso![1], +iso![2], +iso![3]];
  const day = new Date(y, m - 1, d);
  if (day.getFullYear() === y && day.getMonth() === m - 1 && day.getDate() === d) return day.getTime();
}
function result(ex: Exercise) {
  if (Array.isArray(ex.sets)) {
    const done = ex.sets.filter(
      (s) =>
        s &&
        (s.done === true || (s.done === undefined && typeof s.completedAt === 'number' && s.completedAt > 0)),
    );
    const last = done.at(-1);
    if (!last) return;
    const weight = last.weightKg ?? last.weight;
    if (
      typeof weight !== 'number' ||
      !Number.isFinite(weight) ||
      weight < 0 ||
      typeof last.reps !== 'number' ||
      !Number.isSafeInteger(last.reps) ||
      last.reps <= 0
    )
      return;
    // Older web logs store the time unit only on the exercise. Never read target numbers.
    const unit = last.unit ?? ex.unit ?? (/giây/i.test(ex.target ?? '') ? 'giây' : 'lần');
    if (!['giây', 'lần'].includes(unit)) return;
    return { count: done.length, reps: last.reps, unit, weight };
  }
  // Only the exact pre-upgrade finish format certifies a logged last set.
  // Demo routine summaries and sample history contain no individual set log.
  if (typeof ex.summary !== 'string') return;
  const match = ex.summary.match(
    /^([1-9]\d*) hiệp · Hiệp cuối ([1-9]\d*) (lần|giây) · (?:([0-9]+(?:[.,]\d+)?) kg|Không tạ)$/i,
  );
  if (match)
    return {
      count: +match[1],
      reps: +match[2],
      unit: match[3],
      weight: Number(match[4]?.replace(',', '.') ?? 0),
    };
}

export function historyReply(text: string, read: () => Context): HistoryReply | undefined {
  const name = question(text);
  if (name === undefined) return;
  const { history, current, plan } = read();
  const hits = name ? candidates(name) : [];
  const item = name ? (hits.length === 1 ? hits[0] : undefined) : identity(current);
  const rows = (Array.isArray(history) ? history : []).flatMap((s) =>
    s &&
    s.completed !== false &&
    !['active', 'in-progress', 'cancelled', 'draft'].includes(s.status ?? '') &&
    Array.isArray(s.exercises)
      ? s.exercises.flatMap((ex) => {
          const exercise = identity(ex);
          const set = exercise && (!item || exercise === item) && result(ex);
          return exercise && set
            ? [{ exercise, set, title: typeof s.title === 'string' ? s.title : '', stamp: when(s) }]
            : [];
        })
      : [],
  );
  // Prefer dated completions. Both stores prepend sessions, so keep their order on ties.
  rows.sort((a, b) => (b.stamp ?? 0) - (a.stamp ?? 0));
  if (!item) {
    const choices = hits.length
      ? hits
      : [...rows.map((r) => r.exercise), ...(Array.isArray(plan) ? plan : []).map(identity), ...presses];
    return {
      text: name && !hits.length ? 'Mình chưa nhận ra tên bài. Bạn muốn tra bài nào?' : 'Bạn muốn xem bài nào?',
      choices: [...new Set(choices.flatMap((e) => (e ? [e.name] : [])))].slice(0, 5),
    };
  }
  const latest = rows[0];
  if (!latest) return { text: `Chưa có nhật ký cho bài ${item.name}.` };
  const { set, title, stamp } = latest;
  const weight = set.weight ? String(set.weight).replace('.', ',') + ' kg × ' : '';
  const detail = `${weight}${set.reps} ${set.unit}${set.weight ? '' : ' · Không tạ'}`;
  return {
    text: `${item.name} · ${set.count} hiệp\n${set.count > 1 ? 'Hiệp cuối · ' : ''}${detail}\n${[title, stamp === undefined ? 'Không rõ ngày' : workoutDate(stamp)].filter(Boolean).join(' · ')}`,
  };
}
