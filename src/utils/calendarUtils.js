import { addDays, today } from './dateUtils.js';

/** YYYY-MM-DD for a local calendar date (no UTC drift). */
export function toDateStr(year, month, day) {
  const m = String(month + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

export function parseMonthKey(key) {
  const [y, m] = key.split('-').map(Number);
  return { year: y, month: m - 1 };
}

export function monthKey(year, month) {
  return `${year}-${String(month + 1).padStart(2, '0')}`;
}

export function shiftMonth(year, month, delta) {
  const d = new Date(year, month + delta, 1);
  return { year: d.getFullYear(), month: d.getMonth() };
}

/** Build a 6-row calendar grid; null = empty cell. */
export function buildMonthGrid(year, month) {
  const firstDow = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(toDateStr(year, month, day));
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function getPeriodRanges(periodLogs) {
  return (periodLogs || []).map(p => {
    const start = p.startDate;
    if (!start) return null;
    const end = p.endDate && p.endDate >= start ? p.endDate : addDays(start, 5);
    return { start, end, flow: p.flow };
  }).filter(Boolean);
}

export function isDateInRange(dateStr, start, end) {
  return dateStr >= start && dateStr <= end;
}

/** Set of YYYY-MM-DD strings that fall on logged period days. */
export function getPeriodDateSet(periodLogs) {
  const set = new Set();
  getPeriodRanges(periodLogs).forEach(({ start, end }) => {
    let d = start;
    while (d <= end) {
      set.add(d);
      d = addDays(d, 1);
    }
  });
  return set;
}

/** Predicted next period start ± window days for calendar highlight. */
export function getPredictedPeriodDates(periodLogs, windowDays = 2) {
  if (!periodLogs?.length) return new Set();

  const sorted = [...periodLogs].sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
  const last = sorted[0];
  if (!last?.startDate) return new Set();

  let cycleLen = 28;
  if (sorted.length >= 2) {
    const lengths = [];
    for (let i = 0; i < Math.min(sorted.length - 1, 3); i++) {
      const len = Math.round(Math.abs(new Date(sorted[i].startDate) - new Date(sorted[i + 1].startDate)) / 86400000);
      if (len > 15 && len < 60) lengths.push(len);
    }
    if (lengths.length) cycleLen = Math.round(lengths.reduce((a, b) => a + b, 0) / lengths.length);
  }

  const predicted = addDays(last.startDate, cycleLen);
  const set = new Set();
  for (let i = -windowDays; i <= windowDays; i++) {
    set.add(addDays(predicted, i));
  }
  return set;
}

export function moodByDate(moodLogs) {
  const map = {};
  (moodLogs || []).forEach(m => {
    if (m.date) map[m.date] = m.mood;
  });
  return map;
}
