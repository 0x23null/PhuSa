/** Precomputed alluvial contour. Only its translation changes during the reveal. */
export function sedimentWaveGeometry(width: number, height: number, amplitude: number, frequency: number, phase: number, drift: number) {
  const pad = amplitude * 1.35 + 2;
  const left = -Math.abs(drift) - 2;
  const right = width + Math.abs(drift) + 2;
  const points = Array.from({ length: 65 }, (_, i) => {
    const x = left + (right - left) * i / 64;
    const u = x / Math.max(1, width);
    const y = amplitude * (Math.sin(u * Math.PI * 2 * frequency + phase) + 0.35 * Math.sin(u * Math.PI * 4 * frequency + phase));
    return { x, y };
  });
  return { points, left, right, bottom: height + pad + 2 };
}

export function sedimentWaveTransform(height: number, amplitude: number, drift: number, progress: number): [{ translateX: number }, { translateY: number }] {
  'worklet';
  const p = Math.max(0, Math.min(1, progress));
  const eased = p * p * (3 - 2 * p);
  const pad = amplitude * 1.35 + 2;
  return [{ translateX: drift * (2 * eased - 1) }, { translateY: height + pad - eased * (height + 2 * pad) }];
}

/** Finish the full-screen fill before revealing the text and smaller disc. */
export function sedimentTiming(compact: boolean) {
  return compact
    ? { waves: 760, disc: 220, checkDelay: 180, check: 120, content: 240 }
    : { waves: 1190, disc: 300, checkDelay: 230, check: 120, content: 320 };
}
