export function workoutDate(stamp: number) {
  const d = new Date(stamp);
  return [d.getDate(), d.getMonth() + 1, d.getFullYear()].map((n) => String(n).padStart(2, '0')).join('/');
}
