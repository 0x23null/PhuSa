import { IconName } from '@/components/iconGlyphMap';

export interface ExerciseItem {
  id: string;
  name: string;
  muscle: string;
  sets: number;
  reps: string;
  weightKg: number;
}

export interface WorkoutRoutine {
  id: string;
  title: string;
  exercises: ExerciseItem[];
}

export interface LoggedSet {
  id: string;
  weightKg: number;
  reps: number;
  completedAt: number;
}

export interface WorkoutHistoryItem {
  id: string;
  title: string;
  dateLabel: string;
  shortDate: string;
  durationMin: number;
  volumeKg: number;
  exercises: { name: string; summary: string; volumeKg: number }[];
}

export interface ClassItem {
  id: string;
  title: string;
  category: 'Yoga' | 'Pilates' | 'Nhảy';
  time: string;
  dayLabel: string;
  instructor: string;
  room: string;
  level: string;
  spotsLeft: number;
  capacity: number;
  isFull?: boolean;
  isBooked?: boolean;
}

export interface TrainerItem {
  id: string;
  name: string;
  initials: string;
  rating: string;
  focus: string;
  price: string;
  defaultDayIdx: number;
  defaultTime: string;
}

export interface BookingItem {
  id: string;
  kind: 'class' | 'pt';
  title: string;
  timeLabel: string;
  subtitle: string;
  statusLabel: string;
  statusTone: 'sage' | 'clay' | 'muted';
  isUpcoming: boolean;
  classId?: string;
}

export interface NotificationItem {
  id: string;
  group: 'today' | 'earlier';
  icon: IconName;
  title: string;
  time: string;
  subtitle: string;
  body: string;
  unread: boolean;
  ctaLabel: string;
  ctaRoute: string;
}

export interface OccupancyPoint {
  hour: string;
  count: number;
  note: string;
  ratio: number; // 0..1 relative to peak
  isQuiet?: boolean;
  isPeak?: boolean;
}

export const OCCUPANCY_DATA: OccupancyPoint[] = [
  { hour: '06:00', count: 18, note: 'Vắng', ratio: 0.43 },
  { hour: '12:00', count: 16, note: 'Vắng', ratio: 0.38 },
  { hour: '16:00', count: 24, note: 'Vừa phải', ratio: 0.57 },
  { hour: '18:00', count: 42, note: 'Cao điểm', ratio: 1.0, isPeak: true },
  { hour: '20:30', count: 15, note: 'Vắng hơn', ratio: 0.36, isQuiet: true },
];

export const WEEKLY_VOLUME_DATA = [
  { label: 'Tuần 1', value: 11.2, text: '11,2' },
  { label: 'Tuần 2', value: 12.9, text: '12,9' },
  { label: 'Tuần 3', value: 13.7, text: '13,7' },
  { label: 'Tuần này', value: 14.8, text: '14,8', highlight: true },
];

export const STRENGTH_TRENDS = {
  bench: {
    label: 'Đẩy tạ đòn',
    current: '60 kg',
    delta: '+5 kg trong 4 tuần',
    points: [
      { label: '05/12', value: 55, text: '55' },
      { label: '12/12', value: 57.5, text: '57,5' },
      { label: '19/12', value: 57.5, text: '57,5' },
      { label: '26/12', value: 60, text: '60', highlight: true },
    ],
  },
  squat: {
    label: 'Squat tạ đòn',
    current: '80 kg',
    delta: '+10 kg trong 4 tuần',
    points: [
      { label: '02/12', value: 70, text: '70' },
      { label: '09/12', value: 75, text: '75' },
      { label: '16/12', value: 77.5, text: '77,5' },
      { label: '23/12', value: 80, text: '80', highlight: true },
    ],
  },
  row: {
    label: 'Chèo tạ đòn',
    current: '65 kg',
    delta: '+7,5 kg trong 4 tuần',
    points: [
      { label: '04/12', value: 57.5, text: '57,5' },
      { label: '11/12', value: 60, text: '60' },
      { label: '18/12', value: 62.5, text: '62,5' },
      { label: '25/12', value: 65, text: '65', highlight: true },
    ],
  },
} as const;

export const INITIAL_ROUTINES: WorkoutRoutine[] = [
  {
    id: 'nguc',
    title: 'Ngực & tay sau',
    exercises: [
      { id: 'bp', name: 'Đẩy tạ đòn ghế phẳng', muscle: 'Ngực', sets: 4, reps: '8–10 lần', weightKg: 60 },
      { id: 'idb', name: 'Đẩy tạ đơn ghế dốc trên', muscle: 'Ngực trên', sets: 3, reps: '10–12 lần', weightKg: 22 },
      { id: 'fly', name: 'Ép ngực với máy cáp', muscle: 'Ngực', sets: 3, reps: '12–15 lần', weightKg: 15 },
      { id: 'dip', name: 'Xà kép tập ngực & tay sau', muscle: 'Ngực & tay sau', sets: 3, reps: '10 lần', weightKg: 0 },
      { id: 'tri-rope', name: 'Kéo cáp dây thừng tay sau', muscle: 'Tay sau', sets: 3, reps: '12 lần', weightKg: 20 },
      { id: 'tri-oh', name: 'Duỗi tay sau qua đầu', muscle: 'Tay sau', sets: 2, reps: '12–15 lần', weightKg: 14 },
    ],
  },
  {
    id: 'lung',
    title: 'Lưng & tay trước',
    exercises: [
      { id: 'lat', name: 'Kéo xô máy cáp rộng tay', muscle: 'Lưng xô', sets: 4, reps: '10–12 lần', weightKg: 50 },
      { id: 'row', name: 'Chèo tạ đòn thân cúi', muscle: 'Lưng giữa', sets: 4, reps: '8–10 lần', weightKg: 65 },
      { id: 'cable-row', name: 'Kéo cáp ngồi hẹp tay', muscle: 'Lưng', sets: 3, reps: '12 lần', weightKg: 45 },
      { id: 'curl', name: 'Cuốn tạ đơn tay trước', muscle: 'Tay trước', sets: 3, reps: '12 lần', weightKg: 12 },
    ],
  },
  {
    id: 'chan',
    title: 'Chân & vai',
    exercises: [
      { id: 'sq', name: 'Squat tạ đòn', muscle: 'Đùi trước & mông', sets: 4, reps: '8–10 lần', weightKg: 80 },
      { id: 'rdl', name: 'Romanian Deadlift tạ đòn', muscle: 'Đùi sau', sets: 3, reps: '10 lần', weightKg: 70 },
      { id: 'ohp', name: 'Đẩy vai tạ đơn ngồi', muscle: 'Vai', sets: 3, reps: '10–12 lần', weightKg: 18 },
      { id: 'lat-raise', name: 'Nâng vai ngang tạ đơn', muscle: 'Vai giữa', sets: 3, reps: '15 lần', weightKg: 8 },
    ],
  },
];

export const EXTRA_EXERCISES: ExerciseItem[] = [
  { id: 'pullup', name: 'Hít xà đơn rộng tay', muscle: 'Lưng', sets: 3, reps: '8–10 lần', weightKg: 0 },
  { id: 'legpress', name: 'Đạp đùi máy nghiêng', muscle: 'Đùi', sets: 3, reps: '12 lần', weightKg: 120 },
  { id: 'plank', name: 'Plank giữ cơ lõi', muscle: 'Bụng', sets: 3, reps: '60 giây', weightKg: 0 },
  { id: 'facepull', name: 'Kéo cáp sau vai (Face Pull)', muscle: 'Vai sau', sets: 3, reps: '15 lần', weightKg: 17.5 },
  { id: 'hammer', name: 'Cuốn tạ búa (Hammer Curl)', muscle: 'Tay trước', sets: 3, reps: '12 lần', weightKg: 12 },
];

export const INITIAL_HISTORY: WorkoutHistoryItem[] = [
  {
    id: 'lung-tay-truoc',
    title: 'Lưng & tay trước',
    dateLabel: 'Thứ 6 · 25/12/2026',
    shortDate: 'Thứ 6, 25/12 · 48 phút · 4 bài',
    durationMin: 48,
    volumeKg: 4620,
    exercises: [
      { name: 'Kéo xô máy cáp rộng tay', summary: '4 hiệp × 12 lần · 50 kg', volumeKg: 2400 },
      { name: 'Chèo tạ đòn thân cúi', summary: '3 hiệp × 10 lần · 65 kg', volumeKg: 1950 },
      { name: 'Kéo cáp ngồi hẹp tay', summary: '3 hiệp × 12 lần · 45 kg', volumeKg: 1620 },
      { name: 'Cuốn tạ đơn tay trước', summary: '3 hiệp × 12 lần · 12 kg', volumeKg: 432 },
    ],
  },
  {
    id: 'chan-vai',
    title: 'Chân & vai',
    dateLabel: 'Thứ 4 · 23/12/2026',
    shortDate: 'Thứ 4, 23/12 · 52 phút · 4 bài',
    durationMin: 52,
    volumeKg: 5840,
    exercises: [
      { name: 'Squat tạ đòn', summary: '4 hiệp × 10 lần · 80 kg', volumeKg: 3200 },
      { name: 'Romanian Deadlift', summary: '3 hiệp × 10 lần · 70 kg', volumeKg: 2100 },
      { name: 'Đẩy vai tạ đơn', summary: '3 hiệp × 10 lần · 18 kg', volumeKg: 540 },
      { name: 'Nâng vai ngang', summary: '3 hiệp × 15 lần · 8 kg', volumeKg: 360 },
    ],
  },
  {
    id: 'nguc-tay-sau',
    title: 'Ngực & tay sau',
    dateLabel: 'Thứ 2 · 21/12/2026',
    shortDate: 'Thứ 2, 21/12 · 45 phút · 4 bài',
    durationMin: 45,
    volumeKg: 4340,
    exercises: [
      { name: 'Đẩy tạ đòn ghế phẳng', summary: '4 hiệp × 10 lần · 60 kg', volumeKg: 2400 },
      { name: 'Đẩy tạ đơn ghế dốc trên', summary: '3 hiệp × 12 lần · 22 kg', volumeKg: 792 },
      { name: 'Ép ngực với máy cáp', summary: '3 hiệp × 12 lần · 15 kg', volumeKg: 540 },
      { name: 'Kéo cáp dây thừng', summary: '3 hiệp × 12 lần · 20 kg', volumeKg: 608 },
    ],
  },
];

export const INITIAL_CLASSES: ClassItem[] = [
  {
    id: 'yoga-sang',
    title: 'Yoga sáng',
    category: 'Yoga',
    time: '07:00 – 08:00',
    dayLabel: 'Thứ 5',
    instructor: 'Minh Anh',
    room: 'Studio 1',
    level: 'Mọi cấp độ',
    spotsLeft: 5,
    capacity: 12,
  },
  {
    id: 'pilates-tham',
    title: 'Pilates thảm',
    category: 'Pilates',
    time: '12:00 – 13:00',
    dayLabel: 'Thứ 5',
    instructor: 'Thảo Vy',
    room: 'Studio 2',
    level: 'Cơ bản',
    spotsLeft: 0,
    capacity: 12,
    isFull: true,
  },
  {
    id: 'yoga-phuc-hoi',
    title: 'Yoga phục hồi',
    category: 'Yoga',
    time: '18:30 – 19:30',
    dayLabel: 'Thứ 5',
    instructor: 'Minh Anh',
    room: 'Studio 1',
    level: 'Mọi cấp độ',
    spotsLeft: 4,
    capacity: 12,
    isBooked: true,
  },
  {
    id: 'zumba',
    title: 'Zumba',
    category: 'Nhảy',
    time: '19:45 – 20:45',
    dayLabel: 'Thứ 5',
    instructor: 'Bảo Ngọc',
    room: 'Studio 2',
    level: 'Năng lượng cao',
    spotsLeft: 6,
    capacity: 16,
  },
];

export const SCHEDULE_DAYS = [
  { label: 'T2', day: '28' },
  { label: 'T3', day: '29' },
  { label: 'T4', day: '30' },
  { label: 'T5', day: '31' },
  { label: 'T6', day: '01' },
  { label: 'T7', day: '02' },
  { label: 'CN', day: '03' },
];

export const PT_DAYS = ['T5 · 31/12', 'T6 · 01/01', 'T7 · 02/01', 'CN · 03/01'];
export const PT_TIMES = ['07:00', '09:00', '10:30', '14:00', '17:00', '18:30'];

export const TRAINERS: TrainerItem[] = [
  {
    id: 'qa',
    name: 'Trần Quốc Anh',
    initials: 'QA',
    rating: '4.9',
    focus: 'Sức mạnh & kỹ thuật Squat',
    price: '650.000đ',
    defaultDayIdx: 2,
    defaultTime: '09:00',
  },
  {
    id: 'ml',
    name: 'Nguyễn Mai Linh',
    initials: 'ML',
    rating: '4.8',
    focus: 'Cơ lõi & phục hồi tư thế',
    price: '600.000đ',
    defaultDayIdx: 1,
    defaultTime: '17:00',
  },
  {
    id: 'dt',
    name: 'Lê Đức Thắng',
    initials: 'ĐT',
    rating: '4.9',
    focus: 'Tăng cơ & sức bền',
    price: '650.000đ',
    defaultDayIdx: 3,
    defaultTime: '10:00',
  },
];

export const INITIAL_BOOKINGS: BookingItem[] = [
  {
    id: 'bk-yoga',
    kind: 'class',
    title: 'Yoga phục hồi',
    timeLabel: 'Thứ 5 · 18:30 – 19:30',
    subtitle: 'Studio 1 · HLV Minh Anh',
    statusLabel: 'Đã đặt chỗ',
    statusTone: 'sage',
    isUpcoming: true,
    classId: 'yoga-phuc-hoi',
  },
  {
    id: 'bk-pt-1',
    kind: 'pt',
    title: 'PT 1:1 · Trần Quốc Anh',
    timeLabel: 'Thứ 7 · 09:00 – 10:00',
    subtitle: 'Khu tạ tự do · Còn 6/10 buổi PT',
    statusLabel: 'Đã xác nhận',
    statusTone: 'clay',
    isUpcoming: true,
  },
  {
    id: 'bk-past-1',
    kind: 'class',
    title: 'Yoga sáng',
    timeLabel: 'Thứ 3, 22/12 · 07:00',
    subtitle: 'Studio 1 · HLV Minh Anh',
    statusLabel: 'Đã tham gia',
    statusTone: 'sage',
    isUpcoming: false,
  },
  {
    id: 'bk-past-2',
    kind: 'class',
    title: 'Pilates thảm',
    timeLabel: 'Chủ nhật, 20/12 · 09:30',
    subtitle: 'Studio 2 · HLV Thảo Vy',
    statusLabel: 'Vắng mặt',
    statusTone: 'muted',
    isUpcoming: false,
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    group: 'today',
    icon: 'fitness_center',
    title: 'Ngực & tay sau',
    time: '07:30',
    subtitle: '6 bài · 45 phút · Sẵn sàng tập',
    body: 'Giáo án hôm nay đã được chuẩn bị sẵn với 6 bài tập chính cho nhóm cơ ngực và tay sau. Khung giờ vắng nhất là sau 20:30.',
    unread: true,
    ctaLabel: 'Mở buổi tập',
    ctaRoute: '/workout',
  },
  {
    id: 'n2',
    group: 'today',
    icon: 'schedule',
    title: 'Giờ mở cửa 05:30 – 22:00',
    time: '06:00',
    subtitle: 'Tết Dương lịch 01/01 mở 07:00 – 19:00',
    body: 'Trong dịp Tết Dương lịch 01/01/2027, phòng tập Phù Sa hoạt động từ 07:00 đến 19:00. Các lớp Yoga sáng sẽ dời sang 09:00.',
    unread: true,
    ctaLabel: 'Xem lịch lớp',
    ctaRoute: '/class-schedule',
  },
  {
    id: 'n3',
    group: 'earlier',
    icon: 'check_circle',
    title: 'Hoàn thành Lưng & tay trước',
    time: 'Thứ 6',
    subtitle: '48 phút · Đạt 3/5 buổi tuần này',
    body: 'Bạn đã hoàn thành 4 bài tập với tổng khối lượng tạ 4.620 kg. Chỉ còn 2 buổi để đạt mục tiêu tuần này.',
    unread: false,
    ctaLabel: 'Xem chi tiết',
    ctaRoute: '/workout-detail?session=lung-tay-truoc',
  },
  {
    id: 'n4',
    group: 'earlier',
    icon: 'build',
    title: 'Bảo trì máy kéo cáp tầng 1',
    time: '24/12',
    subtitle: '13:00 – 15:00 thứ Ba · Khu khác mở bình thường',
    body: 'Bộ phận kỹ thuật sẽ bảo dưỡng dây cáp và ròng rọc khu tầng 1 từ 13:00 đến 15:00 thứ Ba. Khu tạ tự do và Studio hoạt động bình thường.',
    unread: false,
    ctaLabel: 'Xem giờ vắng',
    ctaRoute: '/',
  },
];

export const PAYMENT_RECEIPTS = [
  {
    id: 'rc-1',
    title: 'Gói Premium · 3 tháng',
    meta: '19/10/2026 · VietQR',
    amount: '2.400.000đ',
    code: 'DEMO-0842',
    validRange: '19/10/2026 – 19/01/2027',
  },
  {
    id: 'rc-2',
    title: 'Gói Premium · 1 tháng',
    meta: '19/09/2026 · VietQR',
    amount: '900.000đ',
    code: 'DEMO-0719',
    validRange: '19/09/2026 – 19/10/2026',
  },
];

export const CHECKIN_HISTORY = [
  { date: 'Thứ 6, 25/12/2026', time: 'Vào 18:02' },
  { date: 'Thứ 4, 23/12/2026', time: 'Vào 17:45' },
  { date: 'Thứ 2, 21/12/2026', time: 'Vào 18:15' },
];

export const WEEK_SCHEDULE_ITEMS = [
  { day: 'Thứ 2', label: 'Ngực & tay sau · Đã tập', done: true },
  { day: 'Thứ 3', label: 'Ngày nghỉ', rest: true },
  { day: 'Thứ 4', label: 'Chân & vai · Đã tập', done: true },
  { day: 'Thứ 5', label: 'Ngày nghỉ', rest: true },
  { day: 'Thứ 6', label: 'Lưng & tay trước · Đã tập', done: true },
  { day: 'Thứ 7 · Hôm nay', label: 'Ngực & tay sau', today: true },
  { day: 'Chủ nhật', label: 'Ngày nghỉ', rest: true },
];

export const ASSISTANT_QUESTIONS: { icon: IconName; text: string }[] = [
  { icon: 'fitness_center', text: 'Hôm nay tập gì?' },
  { icon: 'schedule', text: 'Giờ nào vắng?' },
  { icon: 'qr_code_2', text: 'Gói của tôi còn bao nhiêu ngày?' },
  { icon: 'calendar_month', text: 'Tết phòng mở mấy giờ?' },
  { icon: 'person', text: 'Phòng đang đông không?' },
  { icon: 'edit_note', text: 'Tuần này tôi tập thế nào?' },
  { icon: 'fitness_center', text: 'Bài nào nên tăng tạ?' },
];

export function formatElapsed(sec: number): string {
  const safe = Math.max(0, Math.floor(sec || 0));
  const m = String(Math.floor(safe / 60)).padStart(2, '0');
  const s = String(safe % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export function formatNumberVN(val: number): string {
  return Math.round(val).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
