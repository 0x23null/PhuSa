// Both demos retain feedback on this device. No uploads or push notifications.
export type Kind = 'equipment' | 'general';
export const kinds: Kind[] = ['equipment', 'general'];
export const labels = { equipment: 'Báo hỏng', general: 'Góp ý chung' };
export const branch = 'Phù Sa Riverside';
export const areas = {
  equipment: [
    {
      name: 'Khu cardio',
      machines: ['Máy chạy bộ #04', 'Xe đạp #02', 'Máy chèo #01'],
      tags: ['Kêu hoặc rung', 'Bị kẹt', 'Mất nguồn', 'Hỏng màn hình'],
    },
    {
      name: 'Giàn cáp và rack',
      machines: ['Máy kéo cáp #02', 'Giàn squat #01', 'Máy Smith #03'],
      tags: ['Kẹt dây cáp', 'Chốt lỏng', 'Kêu hoặc rung', 'Thiếu tay cầm'],
    },
    {
      name: 'Khu tạ tự do',
      machines: ['Ghế đẩy ngực #03', 'Ghế tập #02', 'Giá tạ #01'],
      tags: ['Lỏng ốc', 'Rách đệm', 'Thiếu tạ', 'Gãy chốt'],
    },
    {
      name: 'Khu vực khác',
      machines: ['Thảm yoga', 'Bóng tập', 'Dây kháng lực'],
      tags: ['Bị rách', 'Bị hỏng', 'Thiếu phụ kiện'],
    },
  ],
  general: [
    { name: 'Vệ sinh và phòng tắm', tags: ['Cần thêm khăn', 'Sàn ướt', 'Thiếu nước nóng'] },
    { name: 'Không gian tập', tags: ['Quá nóng', 'Nhạc hơi lớn', 'Thiếu ánh sáng'] },
    { name: 'Lịch lớp và PT', tags: ['Thêm khung giờ', 'Đổi lịch', 'Thêm lớp yoga'] },
    { name: 'Dịch vụ lễ tân', tags: ['Thời gian chờ', 'Thái độ phục vụ', 'Thủ tục đăng ký'] },
  ],
};
export const feedbackKey = (id = 'PS-2026-0842') => 'phusa_feedback_v1_' + id;
export type Draft = {
  kind: Kind;
  area: number;
  machine: string;
  tags: string[];
  note: string;
  photo: boolean;
  notify: boolean;
};
export const newDraft = (kind: Kind): Draft => ({
  kind,
  area: 0,
  machine: '',
  tags: [],
  note: '',
  photo: false,
  notify: true,
});
export function changeArea(draft: Draft, area: number) {
  return area === draft.area ? draft : { ...draft, area, machine: '', tags: [] };
}
export function toggleTag(tags: string[], tag: string) {
  return tags.includes(tag) ? tags.filter((t) => t !== tag) : [...tags, tag];
}
export function canSend(draft: Draft) {
  return draft.tags.length > 0 || !!draft.note.trim();
}
export const status = ['Đã tiếp nhận', 'Đang xử lý', 'Đã giải quyết'];
export type Receipt = Omit<Draft, 'area'> & { area: string; code: number; date: string; stage: number };
const examples: Receipt[] = [
  {
    ...newDraft('equipment'),
    area: 'Khu cardio',
    code: 102,
    stage: 1,
    machine: 'Máy chạy bộ #04',
    note: 'Băng tải kêu khi tăng tốc.',
    date: '29/12/2026 · 18:15',
  },
  {
    ...newDraft('general'),
    area: 'Vệ sinh và phòng tắm',
    code: 96,
    stage: 2,
    note: 'Nước nóng ở phòng thay đồ nam lúc nóng lúc lạnh.',
    date: '18/12/2026 · 19:05',
  },
];
export function readReceipts(raw: string | null): Receipt[] {
  if (!raw) return examples;
  try {
    const list = JSON.parse(raw);
    if (
      Array.isArray(list) &&
      list.length &&
      list.every(
        (r) =>
          r &&
          kinds.includes(r.kind) &&
          Number.isSafeInteger(r.code) &&
          typeof r.photo === 'boolean' &&
          typeof r.notify === 'boolean' &&
          [0, 1, 2].includes(r.stage) &&
          [r.area, r.note, r.machine, r.date].every((t) => typeof t === 'string') &&
          Array.isArray(r.tags) &&
          r.tags.every((t: unknown) => typeof t === 'string'),
      )
    )
      return list;
  } catch {
    /* Corrupt demo data. */
  }
  return examples;
}
export function submitFeedback(draft: Draft, previous: Receipt[], now = new Date()): Receipt[] {
  if (!canSend(draft)) return previous;
  const pad = (n: number) => String(n).padStart(2, '0');
  const date = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} · ${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const code = previous.reduce((max, r) => Math.max(max, r.code), 102) + 1;
  const receipt = {
    ...draft,
    area: areas[draft.kind][draft.area].name,
    machine: draft.kind === 'equipment' ? draft.machine.trim() : '',
    note: draft.note.trim(),
    date,
    code,
    stage: 0,
  };
  return [receipt, ...previous];
}
