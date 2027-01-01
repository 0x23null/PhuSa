import { classHours, fixtureDay } from './classHours';
import { PT_DAYS, PT_TIMES, SCHEDULE_DAYS, TRAINERS } from './demoData';
import { hoursText, publishedHours } from './visitDensity';

const unknown = 'Cần xác nhận lịch PT';
const holiday = publishedHours.holiday.date.split('/');
const holidayIndex = fixtureDay(holiday[0], holiday[1], holiday[2]);

// PT indices start on Thursday. Resolve the actual label against the released week.
function ptDay(label: string) {
  if (!PT_DAYS.includes(label)) return -1;
  const [weekday, date] = label.split(' · ');
  const [day, month] = date.split('/');
  const index = fixtureDay(day, month);
  return SCHEDULE_DAYS[index]?.label === weekday ? index : -1;
}

export function ptHolidayHours(label: string) {
  const index = ptDay(label);
  return index >= 0 && index === holidayIndex ? hoursText(publishedHours.holiday) : '';
}

export function trainerTimes(id: string) {
  return PT_TIMES.map((time) => id === 'dt' && time === '10:30' ? '10:00' : time);
}

// Both persisted formats use the trainer name. Accept only the exact fixture pair.
export function ptWarning(name: string, label: string, time: string) {
  const trainer = TRAINERS.find((t) => t.name === name);
  if (!trainer || !trainerTimes(trainer.id).includes(time)) return unknown;
  const [hour, minute] = time.split(':');
  const end = String(Number(hour) + 1).padStart(2, '0') + ':' + minute;
  const interval = classHours(ptDay(label), time + ' – ' + end);
  if (!interval) return unknown;
  if (interval.outside) return interval.reason;
  return time === '07:00' || time === '14:00' ? 'Khung giờ không khả dụng' : '';
}

export function savedPtWarning(title: string, timeLabel: string) {
  const split = timeLabel.lastIndexOf(' · ');
  if (!title.startsWith('PT 1:1 · ') || split < 0) return unknown;
  return ptWarning(title.slice('PT 1:1 · '.length), timeLabel.slice(0, split), timeLabel.slice(split + 3));
}

export function ptConfirmLabel(warning: string, booked: boolean, credits: number) {
  if (booked) return 'Đã đặt buổi PT';
  if (warning) return warning.startsWith('Ngoài giờ') ? 'Kết thúc sau giờ đóng cửa' : warning;
  return credits > 0 ? 'Đặt buổi PT' : 'Đã dùng hết gói PT';
}
