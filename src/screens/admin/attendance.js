// Seeded class participants use the same member IDs as the directory. Keep
// bookings stable when a new member is inserted or an existing card is frozen.
export const participants = [
  '0911',
  '0520',
  '0724',
  '0518',
  '0624',
  '0824',
  '0211',
  '0212',
  '0213',
  '0214',
  '0215',
  '0216',
  '0217',
  '0218',
  '0219',
];
export const coaches = { 'yoga-sang': 5, 'yoga-phuc-hoi': 5, 'pilates-tham': 4, zumba: 9 };

export function roster(slot, enrolled) {
  const offset = (slot.date * 3 + Number(slot.key.split('-')[1])) % participants.length;
  const ids = [...participants.slice(offset), ...participants.slice(0, offset)];
  const count = slot.full ? slot.capacity : slot.capacity - slot.spotsLeft;
  const booked = ids.slice(0, count);
  const waiting = slot.full ? ids.slice(count, count + 3) : [];
  if (enrolled.has(slot.key)) (slot.full ? waiting : booked).push('0842');
  return { booked, waiting };
}
export function applyAttendance(db, slot, enrolled, values) {
  if (!slot || slot.date > 1) throw Error('Chưa đến ngày học.');
  const { booked } = roster(slot, enrolled);
  if (
    !values ||
    Object.keys(values).length !== booked.length ||
    !booked.every((id) => ['present', 'absent', 'pending'].includes(values[id]))
  )
    throw Error('Kiểm tra lại danh sách lớp.');
  const checked = booked.filter((id) => values[id] === 'present');
  if (
    checked.some((id) => {
      const m = db.members.find((r) => r.id === id);
      return !m || m.frozen || m.expiry < '2026-12-29';
    })
  )
    throw Error('Có thẻ chưa hoạt động.');
  db.attendance[slot.key] = values;
}
