import type { ClassItem } from '../data/demoData';
import schedule from '../data/schedule.json';
import { DEMO_STAFF_KEY } from '../state/demoRevision';
import { scheduleSlots } from './slots.js';
import { workspace } from './workspace.js';
import { blocked } from './operations.js';

export type Block =
  | { type: 'section' | 'search'; title: string }
  | { type: 'text'; title: string; warn: boolean }
  | { type: 'hero'; title: string; label: string; sub: string; fill?: number }
  | { type: 'stats'; items: [string | number, string][] }
  | { type: 'button'; title: string; action: string; soft: boolean }
  | { type: 'row'; title: string; sub: string; badge: string; lead: string; warn: boolean; action: string }
  | { type: 'input'; title: string; name: string; value: string; numeric: boolean }
  | { type: 'choice'; title: string; name: string; value: string; options: [string, string][] };
export type Page = {
  blocks: Block[];
  title: string;
  subtitle: string;
  role: string;
  back: boolean;
  message: string;
  issue: string;
};
type Storage = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
};

// A single persisted envelope keeps desk and directory changes together.
// The member provider only supplies the booking projection, never a write target.
export async function openDesk(storage: Storage, name: string, bookings: ClassItem[], deepLink: boolean) {
  let saved = await storage.getItem(DEMO_STAFF_KEY);
  const data: Record<string, string> = JSON.parse(saved ?? '{}');
  const classes = scheduleSlots(schedule);
  const enrolled = new Set(
    classes
      .filter((slot: { date: number; id: string }) =>
        bookings.some(
          (c) =>
            c.isBooked &&
            c.dayIndex === slot.date &&
            c.id === (slot.date === 3 ? slot.id : slot.id + '-' + slot.date),
        ),
      )
      .map((slot: { key: string }) => slot.key),
  );
  const app = workspace(
    {
      getItem: (key: string) => data[key] ?? null,
      setItem: (key: string, value: string) => {
        data[key] = value;
      },
      removeItem: (key: string) => {
        delete data[key];
      },
    },
    { classes, days: schedule.days, enrolled, cancelled: new Set(), name, deepLink },
  );
  let invalid = false;
  return {
    initial: app.view() as Page,
    async run(action: string, values: Record<string, string>): Promise<Page> {
      if (invalid || (await storage.getItem(DEMO_STAFF_KEY)) !== saved) throw Error(blocked);
      const next = app.run(action, values);
      const raw = Object.keys(data).length ? JSON.stringify(data) : null;
      if (saved !== raw) {
        invalid = true;
        if (raw === null) await storage.removeItem(DEMO_STAFF_KEY);
        else await storage.setItem(DEMO_STAFF_KEY, raw);
        saved = raw;
        invalid = false;
      }
      return next as Page;
    },
  };
}
