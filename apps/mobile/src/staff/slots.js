export const scheduleSlots = (schedule) =>
  schedule.week.flatMap((ids, date) =>
    ids.map((i) => ({
      ...schedule.classes[i],
      date,
      key: date + '-' + i,
      full: date === 3 && i === 1,
    })),
  );
