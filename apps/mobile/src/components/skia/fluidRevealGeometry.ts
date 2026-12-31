/** Geometry for the compositor-only onboarding transition. No paths change on a frame. */
export const FLUID_COVER = .5;
const CREST_STAGGER = .057;

type Rect = { x: number; y: number; width: number; height: number };

function clamp(v: number, min: number, max: number) {
  'worklet';
  return Math.min(max, Math.max(min, v));
}
function range(t: number, a: number, b: number) {
  'worklet';
  return clamp((t - a) / (b - a), 0, 1);
}
function ease(t: number) {
  'worklet';
  return t * t * (3 - 2 * t);
}
function mix(a: number, b: number, p: number) {
  'worklet';
  return a + (b - a) * p;
}
function waveSize(h: number) {
  'worklet';
  return Math.max(20, Math.min(84, h * .10));
}

/** Each ribbon is made of two narrow, static Bézier strips and a solid rectangular body. */
export function fluidSilhouette(w: number, h: number, layer: number) {
  const wave = waveSize(h);
  const width = w + 12;
  const height = h + wave * 2 + 24;
  const y = (v: number) => (v * wave).toFixed(3);
  const x = (v: number) => (v * width).toFixed(3);
  const shift = layer * .065;
  const topPath = `M0 ${y(.45+shift)} C${x(.19)} ${y(.10)} ${x(.32)} ${y(.05+shift)} ${x(.51)} ${y(.42)} S${x(.83)} ${y(.91-shift)} ${width} ${y(.38+shift)} L${width} ${wave} L0 ${wave} Z`;
  const bottomPath = `M0 0 H${width} V${y(.61-shift)} C${x(.79)} ${y(.95)} ${x(.65)} ${y(.92-shift)} ${x(.46)} ${y(.55)} S${x(.12)} ${y(.16+shift)} 0 ${y(.64-shift)} Z`;
  return { left: -6, top: -wave - 12, width, height, wave, topPath, bottomPath };
}

/** The initial bounds are the measured CTA; the dark stratum blankets the frame at .5. */
export function fluidRibbonTransform(w: number, h: number, origin: Rect, clock: number, layer: number, cover = clock) {
  'worklet';
  const wave = waveSize(h);
  const spriteW = w + 12;
  const spriteH = h + wave * 2 + 24;
  const left0 = clamp(origin.x, 0, w);
  const right0 = clamp(origin.x + origin.width, left0, w);
  const top0 = clamp(origin.y, 0, h);
  const bottom0 = clamp(origin.y + origin.height, top0, h);

  const open = ease(range(clock, .005, .20));
  const left = mix(left0, -6, open);
  const right = mix(right0, w + 6, open);
  // Delayed layers remain distinctly visible instead of turning immediately into one solid color.
  const rise = ease(range(clock, .015 + layer * .052, FLUID_COVER + layer * CREST_STAGGER));
  // Start peeling back the lightest layer before its crest leaves the
  // viewport. This avoids a featureless full-screen frame at the handoff.
  // The copper edge sits between the uninterrupted front and the opaque
  // back. If auth is late, sharing their progress keeps a moving boundary
  // on screen until the back edge can take over. Never expose auth early.
  const tailClock = layer === 1 ? (clock + cover) * .5 : clock;
  const tailProgress = ease(range(tailClock, .60 - layer * .055, 1 - layer * .04));
  const retreat = tailProgress * (h + wave + 24);
  const bottom = mix(bottom0, h + wave + 12, open) - retreat;
  const top = mix(top0, -wave - 12, rise) - retreat;
  const size = bottom - top;
  return {
    left, right, top, bottom,
    translateX: (left + right) / 2 - w / 2,
    translateY: (top + bottom) / 2 - h / 2,
    scaleX: (right - left) / spriteW,
    scaleY: size / spriteH,
    opacity: ease(range(clock, .012 + layer * .046, .075 + layer * .046)),
  };
}
