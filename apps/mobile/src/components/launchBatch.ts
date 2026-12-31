// One batch per running bundle. Only fulfilled tasks advance the meter.
// Slow tasks stay in flight, retries never repeat successful or pending work.
export const SLOW_LAUNCH_MS = 8000;

export function launchBatch(tasks: Array<() => unknown>) {
  const remaining = new Set(tasks);
  const listeners = new Set<() => void>();
  const total = remaining.size;
  let pending = 0;
  let snapshot = { total, completed: 0, failed: 0, ready: total === 0 };

  function publish() {
    snapshot = {
      total,
      completed: total - pending - remaining.size,
      failed: remaining.size,
      ready: pending === 0 && remaining.size === 0,
    };
    listeners.forEach((fn) => fn());
  }

  function start() {
    if (!remaining.size) return;
    const queue = Array.from(remaining);
    remaining.clear();
    pending += queue.length;
    publish();
    for (const task of queue) {
      function settle(failed: boolean) {
        if (failed) remaining.add(task);
        pending--;
        publish();
      }
      Promise.resolve().then(task).then(() => settle(false), () => settle(true));
    }
  }

  return {
    start,
    snapshot: () => snapshot,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
  };
}
