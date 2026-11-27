const pad = (n: number) => String(n).padStart(2, '0');

// YYYY-MM-DD in the server's local time zone.
export const toDateString = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const todayString = () => toDateString(new Date());

export const addDaysString = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return toDateString(d);
};

// True only for real calendar dates in YYYY-MM-DD format (rejects 2026-02-31).
export const isValidDateString = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
};
