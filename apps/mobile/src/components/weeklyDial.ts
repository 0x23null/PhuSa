// Shared by the DOM and react-native-svg. One arc per planned session.
// Leave room for two round caps and a 4-unit gap, even with a one-session goal.
export function weeklyDial(completed: number, goal: number) {
  const count = Math.max(1, Math.min(7, Math.round(goal) || 1));
  const radius = 38;
  const step = (2 * Math.PI) / count;
  const inset = Math.asin(6 / radius);
  function point(angle: number) {
    const x = 44 + radius * Math.sin(angle);
    const y = 44 - radius * Math.cos(angle);
    return x.toFixed(3) + ' ' + y.toFixed(3);
  }

  return Array.from({ length: count }, (_, index) => {
    const start = point(index * step + inset);
    const end = point((index + 1) * step - inset);
    return {
      d: `M${start} A38 38 0 ${count === 1 ? 1 : 0} 1 ${end}`,
      filled: index < completed,
    };
  });
}

// The same fine sediment lines run behind both dials.
export const weeklyContours = Array.from(
  { length: 9 },
  (_, i) => `M${2 + i * 9} 122 C${80 + i * 4} 86 ${56 + i * 8} 14 ${154 + i * 10} -6`,
).join(' ');
