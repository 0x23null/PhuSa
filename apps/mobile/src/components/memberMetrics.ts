export function formatMetric(value: number) {
  return String(value).replace('.', ',');
}

export function parseMetric(kind: 'height' | 'weight', input: string, previous: number) {
  const value = Number(input.trim().replace(',', '.'));
  if (!Number.isFinite(value) || !value) return previous;
  const [min, max] = kind === 'height' ? [120, 230] : [30, 200];
  return Math.max(min, Math.min(max, value));
}
