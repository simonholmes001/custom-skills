// All windows are [start, end) in local time.

// The last complete Monday-to-Monday week before `now`.
export function previousWeek(now) {
  const daysSinceMonday = (now.getDay() + 6) % 7;
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() - daysSinceMonday);
  const start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 7);
  return { start, end };
}

export function weekBefore({ start }) {
  return { start: new Date(start.getFullYear(), start.getMonth(), start.getDate() - 7), end: start };
}

// From the first of the month in which the reported week ends, up to the end of that week.
export function monthToDate(weekEnd) {
  const lastDay = new Date(weekEnd.getTime() - 1);
  return { start: new Date(lastDay.getFullYear(), lastDay.getMonth(), 1), end: weekEnd };
}

export const inWindow = (ts, { start, end }) => ts >= start && ts < end;

export const isoDate = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
