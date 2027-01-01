// This is a demo-only reset, not a general data migration or cache purge.
// Keep the revision marker separate from the stored member snapshot.
export const DEMO_STATE_KEY = 'phusa_mobile_demo_state_v1';
export const DEMO_STAFF_KEY = 'phusa_mobile_staff_v1';
export const DEMO_REVISION_KEY = 'phusa_mobile_demo_revision_v1';
const FEEDBACK_PREFIX = 'phusa_feedback_v1_';

export function demoRevision({
  channel, updateId, runtimeVersion, nativeBuild, emergency,
}: {
  channel: string | null;
  updateId: string | null;
  runtimeVersion: string | null;
  nativeBuild: string | number | null;
  emergency: boolean;
}): string | null {
  // Do not reset development sessions, production builds, or an emergency
  // fallback that does not represent a deliberately applied preview release.
  if (channel !== 'preview' || !updateId?.trim() || emergency) return null;
  return JSON.stringify([channel, runtimeVersion, nativeBuild, updateId]);
}

type DemoStorage = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  getAllKeys: () => Promise<readonly string[]>;
  multiRemove: (keys: string[]) => Promise<void>;
};

export async function readDemoState(storage: DemoStorage, revision: string | null): Promise<{
  raw: string | null;
  reset: boolean;
}> {
  if (!revision || (await storage.getItem(DEMO_REVISION_KEY)) === revision) {
    return { raw: await storage.getItem(DEMO_STATE_KEY), reset: false };
  }

  // Remove only known local demo records. Do not clear AsyncStorage, Expo's
  // image/update caches, or unrelated application keys.
  const keys = (await storage.getAllKeys()).filter(
    key => key === DEMO_STATE_KEY || key === DEMO_STAFF_KEY || key.startsWith(FEEDBACK_PREFIX),
  );
  if (keys.length) await storage.multiRemove(keys);
  // Record the applied release only after cleanup finishes. A failed or
  // interrupted reset can be retried on the next launch before hydration.
  await storage.setItem(DEMO_REVISION_KEY, revision);
  return { raw: null, reset: true };
}
