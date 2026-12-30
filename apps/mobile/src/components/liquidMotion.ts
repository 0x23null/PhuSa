// Shared by the GSAP ticker and a Reanimated UI worklet. Positions use tab
// spacing as the unit so the same springs work on every screen width.
export function still(x: number) {
  'worklet';
  return { x, v: 0, a: x, va: 0, b: x, vb: 0, asleep: true };
}
export type LiquidState = ReturnType<typeof still>;

export function advance(state: LiquidState, target: number, milliseconds: number) {
  'worklet';
  let { x, v, a, va, b, vb } = state;
  // Small integration steps keep the spring stable at 30, 60 and 120 Hz.
  const dt = Math.max(0, Math.min(milliseconds, 150)) / 1000;
  const count = Math.max(1, Math.ceil(dt * 240));
  const h = dt / count;
  for (let i = 0; i < count; i++) {
    v += (540 * (target - x) - 34 * v) * h;
    x += h * v;
    va += (405 * (x - a) - 33 * va) * h;
    a += h * va;
    vb += (390 * (a - b) - 32 * vb) * h;
    b += h * vb;
  }
  const distance = Math.max(Math.abs(x - target), Math.abs(a - target), Math.abs(b - target));
  const speed = Math.max(Math.abs(v), Math.abs(va), Math.abs(vb));
  if (distance < 0.006 && speed < 0.105) return still(target);
  return { x, v, a, va, b, vb, asleep: false };
}

function limit(value: number, low: number, high: number) {
  'worklet';
  return Math.min(high, Math.max(low, value));
}

export function pillWidth(width: number) {
  'worklet';
  return Math.min(width * 0.42, 114);
}

export function liquidShape(state: LiquidState, width: number, height: number) {
  'worklet';
  const pill = pillWidth(width);
  const half = pill * 0.5;
  const step = (width - pill) / 3;
  const stretch = Math.min(0.07, Math.abs(state.v) * 0.006);
  const w = pill * (1 + stretch);
  const h = height * (1 - stretch * 0.8);
  const cx = limit(half + step * state.x, w / 2 - 1.8, width - w / 2 + 1.8);
  // Peel from the trailing rim even for a one-tab move. Continuous offsets
  // allow either drop to pass through the pill when the direction reverses.
  const lagA = state.x - state.a;
  const lagB = state.x - state.b;
  const offsetA = limit(lagA * 3, -1, 1) * limit(1.55 - Math.abs(lagA), 0, 1);
  const offsetB = limit(lagB * 2.4, -1, 1) * limit(1.95 - Math.abs(lagB), 0, 1);
  const ax = limit(half + state.a * step - half * 0.77 * offsetA, 14, width - 14);
  const bx = limit(half + state.b * step - half * 0.99 * offsetB, 9, width - 9);
  // Match the original 125° copper gradient in both SVG and Skia.
  const halfLine = (w * 0.81915 + h * 0.57358) / 2;
  const dx = halfLine * 0.81915;
  const dy = halfLine * 0.57358;
  const start = { x: cx - dx, y: height / 2 - dy };
  const end = { x: cx + dx, y: height / 2 + dy };
  return { left: cx - w / 2, top: (height - h) / 2, w, h, ax, bx, pill, step, index: state.x, start, end };
}

// Keep touch targets at their final positions. Only the contents glide as the
// spring transfers the expanded part of the selected slot to its neighbour.
export function tabMotion(shape: ReturnType<typeof liquidShape>, i: number, target: number) {
  'worklet';
  const { index, step, pill, left, w, ax, bx } = shape;
  const before = limit(i - index, 0, 1);
  const extra = pill - step;
  const offset = extra * (before - (i > target ? 1 : 0));
  const center = i * step + extra * before + step / 2;
  const onPill = (center > left && center < left + w) ||
    Math.abs(center - ax) < 12 || Math.abs(center - bx) < 8;
  const reveal = limit(1 - Math.abs(target - index) * 2.5, 0, 1);
  return { offset, onPill, reveal };
}
