import { classHours } from '../data/classHours';
import schedule from '../data/schedule.json';
import { scheduleSlots } from './slots.js';

// Shared by the web desk and Expo staff. Keep warnings out of saved records and roster counts.
export function deskSlots() {
  return scheduleSlots(schedule).map((slot: (typeof schedule.classes)[number] & { date: number; key: string; full: boolean }) => ({
    ...slot,
    hoursWarning: classHours(slot.date, slot.time)?.reason,
  }));
}
