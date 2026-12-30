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
  const dt = Math.max(0, Math.min(milliseconds, 40)) / 1000;
  const count = Math.max(1, Math.ceil(dt * 240));
  const h = dt / count;
  for (let i = 0; i < count; i++) {
    v += (330 * (target - x) - 29 * v) * h;
    x += h * v;
    va += (490 * (x - a) - 36 * va) * h;
    a += h * va;
    vb += (440 * (a - b) - 35 * vb) * h;
    b += h * vb;
  }
  const distance = Math.max(Math.abs(x - target), Math.abs(a - target), Math.abs(b - target));
  const speed = Math.max(Math.abs(v), Math.abs(va), Math.abs(vb));
  if (distance < 0.001 && speed < 0.02) return still(target);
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
  const mid = height / 2;
  const lag = (state.x - state.b) * step;
  const direction = lag < 0 ? -1 : 1;
  // The rear follows a second spring. Let it pass through the body on a
  // reversal rather than flipping a fully extended tail to the other side.
  const pull = Math.tanh(Math.abs(lag) / 32);
  const bend = pull * Math.tanh(Math.abs(state.x - state.a) * 3 + Math.abs(state.v) * 0.07);
  const w = pill * (1 + 0.07 * bend);
  const cx = limit(half + step * state.x, w / 2, width - w / 2);
  const rear = cx - direction * w / 2;
  const room = Math.max(0, direction > 0 ? rear : width - rear);
  const reach = 72 * Math.tanh(Math.abs(lag) / 78);
  const tail = Math.min(room, reach) * pull;
  const left = cx - w / 2;
  // Match the original 125° copper gradient in both SVG and Skia.
  const halfLine = (w * 0.81915 + height * 0.57358) / 2;
  const dx = halfLine * 0.81915;
  const dy = halfLine * 0.57358;
  const start = { x: cx - dx, y: height / 2 - dy };
  const end = { x: cx + dx, y: height / 2 + dy };
  return { left, w, mid, rear, direction, bend, tail, pill, step, index: state.x, start, end };
}

// Keep touch targets at their final positions. Only the contents glide as the
// spring transfers the expanded part of the selected slot to its neighbour.
export function tabMotion(shape: ReturnType<typeof liquidShape>, i: number, target: number) {
  'worklet';
  const { index, step, pill, left, w, rear, direction, tail } = shape;
  const before = limit(i - index, 0, 1);
  const extra = pill - step;
  const offset = extra * (before - (i > target ? 1 : 0));
  const center = i * step + extra * before + step / 2;
  const behind = (rear - center) * direction;
  // The thin tip only covers a fraction of a glyph on native.
  const onPill = (center > left && center < left + w) ||
    (behind >= 0 && behind < tail * 0.54 && tail > 14);
  const arrival = limit(1 - Math.abs(target - index) * 5, 0, 1);
  const reveal = arrival * arrival * (3 - 2 * arrival);
  return { offset, onPill, reveal };
}

// Both SVG and Skia consume this outline directly. No blur, alpha threshold,
// offscreen textures or sampling a bitmap on each frame.
interface Outline {
  moveTo(x: number, y: number): void;
  cubicTo(x1: number, y1: number, x2: number, y2: number, x: number, y: number): void;
  close(): void;
}

export function traceLiquid(path: Outline, shape: ReturnType<typeof liquidShape>) {
  'worklet';
  const { mid, rear, direction, w, bend, tail } = shape;
  const x = (distance: number) => rear + distance * direction;
  const front = mid - bend;
  const shoulder = w - front;
  const waist = w * 0.43;
  const k = 0.55228475; // quarter-circle tangent
  const r = mid - 5 * bend;
  const extension = Math.min(1, tail / 22);
  const neck = extension * extension * (3 - 2 * extension);
  const bridge = neck * (9 - 7 * limit((tail - 24) / 38, 0, 1));
  const lobe = Math.min(10, tail * 0.39);
  const tip = Math.min(6, tail * 0.21);
  const split = limit((tail - 32) / 22, 0, 1);
  const thread = tip * (1 - split);
  const a = -tail * 0.36;
  const b = -tail + tip;
  const join = -tail * 0.65;
  const arc = 3.4 * bend;
  const back = mid + arc;
  const handle = k * mid * (1 - neck);
  const joinY = mid + arc * (1 - neck);
  const top = mid - front;
  const bottom = mid + front;

  // Broad leading edge, bowed waist and a taper pulled by the slower spring.
  path.moveTo(x(w), mid);
  path.cubicTo(x(w), mid - k * front, x(shoulder + k * front), top, x(shoulder), top);
  path.cubicTo(x(shoulder - 13), top, x(waist + 15), arc * 2.5, x(waist), arc * 2.5);
  path.cubicTo(x(waist - 13), arc * 2.5, x(mid + 9), mid - r, x(mid), mid - r);
  path.cubicTo(x(mid - k * mid), mid - r, x(neck * 9), back - bridge - handle, rear, back - bridge);

  // The two beads share a tangent with the trailing edge. Shrink their
  // neck continuously during a long jump and pool them again on arrival.
  if (tail > 0.001) {
    const m = a * 0.46 * neck;
    const slope = tail * 0.27 * (1 - neck);
    const n = (join - a) * 0.43;
    const t = (b - join) * 0.45;
    const end = joinY - 2.5 * neck;
    path.cubicTo(x(m), back - bridge + slope, x(a * 0.65), back - lobe, x(a), back - lobe);
    path.cubicTo(x(a + n), back - lobe, x(join - n), joinY - thread, x(join), joinY - thread);
    path.cubicTo(x(join + t), joinY - thread, x(b - t), end - tip, x(b), end - tip);
    path.cubicTo(x(b - k * tip), end - tip, x(-tail), end - k * tip, x(-tail), end);
    path.cubicTo(x(-tail), end + k * tip, x(b - k * tip), end + tip, x(b), end + tip);
    path.cubicTo(x(b - t), end + tip, x(join + t), joinY + thread, x(join), joinY + thread);
    path.cubicTo(x(join - n), joinY + thread, x(a + n), back + lobe, x(a), back + lobe);
    path.cubicTo(x(a * 0.65), back + lobe, x(m), back + bridge - slope, rear, back + bridge);
  }
  path.cubicTo(x(neck * 9), back + bridge + handle, x(mid - k * mid), mid + r, x(mid), mid + r);
  path.cubicTo(x(mid + 9), mid + r, x(waist - 13), 2 * mid - arc, x(waist), 2 * mid - arc);
  path.cubicTo(x(waist + 15), 2 * mid - arc, x(shoulder - 13), bottom, x(shoulder), bottom);
  path.cubicTo(x(shoulder + k * front), bottom, x(w), mid + k * front, x(w), mid);
  path.close();
}
