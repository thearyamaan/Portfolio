// How far along something is, from its real dates. No end date means no bar, only words.
const day = (s) => new Date(`${s}T00:00:00+05:30`).getTime();

export function progressOf(p, now) {
  if (!p) return null;
  const label = p.from && p.later && now && now >= day(p.from) ? p.later : p.label;
  if (!p.start || !p.end || !now) return { label, share: null };
  const share = Math.max(0, Math.min(1, (now - day(p.start)) / (day(p.end) - day(p.start))));
  return { label: share === 1 ? `Finished. ${label}` : label, share };
}

/** "New" lasts for about two months after the month a title came out */
export function isNew(month, now) {
  if (!month || !now) return false;
  const age = now - day(`${month}-01`);
  return age >= 0 && age < 75 * 864e5;
}
