// Shared drawing and timing for the first Home visit after a new weekly high.
export const flame = 'M12.4 1C13 6 5 8.3 8.2 13.2Q10 11 9.8 9.3C16.5 13.7 14.6 8.7 14.6 8.7Q15.4 9.6 16.3 11.2Q17.8 9.3 17.2 6.4C24.9 15.4 19 23 12 23C3 23 1.3 14.4 5.4 9Q5 12 6.3 13C4.9 6 10.5 6 12.4 1Z';
export const ember = 'M12 13C13 16 16.5 16.6 15.1 20A3.5 3.5 0 0 1 8.8 19C8 16.6 10.7 15.5 12 13Z';
export const bonusMotion = { delay: 200, duration: 640 };

export function weeklyBonus(count: number, goal: number) {
  return count > goal ? `Vượt ${count - goal} buổi` : '';
}
