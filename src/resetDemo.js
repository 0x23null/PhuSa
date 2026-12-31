import { feedbackKey } from '../apps/mobile/src/data/feedback.ts';

export const RESET_NOTICE_KEY = 'phusa_web_demo_reset_notice_v1';

/** Reset member demo data only; preserve admin staff, other apps, and nav preference. */
export function clearMemberDemoStorage(storage) {
  // Snapshot first: removing while iterating Storage by index can skip keys.
  const keys = Array.from({ length: storage.length }, (_, index) => storage.key(index));
  for (const key of keys) {
    if (key?.startsWith('phusa_demo_') || key === feedbackKey()) {
      storage.removeItem(key);
    }
  }
}
