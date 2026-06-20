/**
 * Date utility helpers
 */

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatDateShort(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export function today() {
  return new Date().toISOString().split('T')[0];
}

export function daysBetween(dateA, dateB) {
  const a = new Date(dateA);
  const b = new Date(dateB);
  return Math.round(Math.abs((b - a) / (1000 * 60 * 60 * 24)));
}

export function addDays(dateStr, days) {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

export function getMonthLabel(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { month: 'short' });
}

export function getWeekLabel(dateStr) {
  const d = new Date(dateStr);
  const week = Math.ceil(d.getDate() / 7);
  return `W${week} ${d.toLocaleDateString('en-IN', { month: 'short' })}`;
}

export function isToday(dateStr) {
  return dateStr === today();
}

export function predictNextPeriod(periodLogs) {
  if (!periodLogs || periodLogs.length < 2) return null;
  const sorted = [...periodLogs].sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
  const last = sorted[0];
  if (!last.startDate) return null;

  // Average cycle length from last 3 periods
  const lengths = [];
  for (let i = 0; i < Math.min(sorted.length - 1, 3); i++) {
    const len = daysBetween(sorted[i + 1].startDate, sorted[i].startDate);
    if (len > 15 && len < 60) lengths.push(len);
  }
  const avgLen = lengths.length > 0
    ? Math.round(lengths.reduce((a, b) => a + b, 0) / lengths.length)
    : 28;

  return { date: addDays(last.startDate, avgLen), cycleLength: avgLen };
}

export function getDaysSinceLastPeriod(periodLogs) {
  if (!periodLogs || periodLogs.length === 0) return null;
  const sorted = [...periodLogs].sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
  return daysBetween(sorted[0].startDate, today());
}

export function last7Days() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().split('T')[0]);
  }
  return days;
}

export function last30Days() {
  const days = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().split('T')[0]);
  }
  return days;
}
