/** Pure geometry shared by the Skia reveal and its coverage tests. */
export const FLUID_COVER = .5;
export const FLUID_STEPS = 24;

type Rect = { x: number; y: number; width: number; height: number };
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const ease = (t: number) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const mix = (a: number, b: number, p: number) => a + (b - a) * p;

export function fluidRibbon(w: number, h: number, origin: Rect, clock: number, layer: number) {
  const open = ease((clock - .025) / .17);
  const left = clamp(origin.x, 0, w);
  const right = clamp(origin.x + origin.width, left, w);
  const top = clamp(origin.y, 0, h);
  const bottom = clamp(origin.y + origin.height, top, h);
  const x = mix(left, -6, open);
  const x2 = mix(right, w + 6, open);
  const r = Math.min((right - left) / 2, (bottom - top) / 2) * (1 - open);

  // All strata share the tail; keep it below the screen until navigation is covered.
  const lower = ease((clock - .62) / .38);
  const base = mix(bottom, h + 6, open) - lower * (h * 1.20 + 12);
  const tail = Math.sin(lower * Math.PI) * h * .11;
  // The dark first stratum reaches full cover at .5; increasingly delayed
  // warm strata continue their ascent on top during the release.
  const delay = layer * .035;
  const p = ease((clock - .06 - delay) / .44);
  const y = mix(top, -h * .20 - 6, p);
  const swell = Math.sin(p * Math.PI) * .14 * h * open;
  const phase = p * 5 + layer * 1.24;
  const a = y + swell * Math.sin(phase);
  const b = y - swell * Math.cos(phase);
  const dx = x2 - x;
  const mid = x + dx * .5;

  // The exact same verbs in each keyframe are required for native interpolation.
  const path = `M${x} ${y+r} Q${x} ${y} ${x+r} ${y} C${x+dx*.28} ${a} ${x+dx*.31} ${b} ${mid} ${y} C${x+dx*.69} ${y} ${x+dx*.8} ${y} ${x2-r} ${y} Q${x2} ${y} ${x2} ${y+r} L${x2} ${base-r} Q${x2} ${base} ${x2-r} ${base} C${x+dx*.63} ${base-tail} ${x+dx*.29} ${base+tail} ${x+r} ${base} Q${x} ${base} ${x} ${base-r} Z`;
  return { path, x, x2, r, y, a, b, base, tail };
}
