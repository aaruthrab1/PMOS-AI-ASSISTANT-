import { formatDate, daysBetween, predictNextPeriod, getDaysSinceLastPeriod, today } from './dateUtils.js';

const TESTS = [
  { name: 'AMH', detail: 'Egg reserve and ovarian health' },
  { name: 'LH:FSH ratio', detail: 'Hormone balance signal for PMOS' },
  { name: 'Fasting insulin', detail: 'How your body processes sugar' },
  { name: 'TSH (Thyroid)', detail: 'Rules out thyroid as cause of symptoms' },
  { name: 'Pelvic ultrasound', detail: 'Checks ovary structure' },
];

function parseNarrativeSections(healthStory) {
  if (!healthStory?.trim()) return [];
  const blocks = healthStory.split(/\n\n+/).filter(Boolean);
  return blocks.map(block => {
    const lines = block.split('\n');
    const first = lines[0]?.trim() ?? '';
    const isHeader = /^(\(?\d[\).]|##|\d\.)/.test(first);
    if (isHeader && lines.length > 1) {
      return { title: first.replace(/^(\(?\d[\).]\s*|##\s*)/, ''), body: lines.slice(1).join('\n').trim() };
    }
    if (isHeader) return { title: first.replace(/^(\(?\d[\).]\s*|##\s*)/, ''), body: '' };
    return { title: null, body: block.trim() };
  });
}

function buildTimeline({ quizResult, periodLogs, sleepLogs, moodLogs, metabolicLogs, androgenLogs, t }) {
  const events = [];

  if (quizResult?.date) {
    events.push({
      date: quizResult.date,
      type: 'quiz',
      title: t('report.timeline.quiz'),
      detail: t('report.timeline.quizDetail', { score: quizResult.score, level: quizResult.riskLevel }),
      icon: '📋',
    });
  }

  const sortedPeriods = [...(periodLogs || [])]
    .sort((a, b) => new Date(b.startDate) - new Date(a.startDate))
    .slice(0, 4);

  sortedPeriods.forEach(p => {
    const len = p.endDate && p.startDate
      ? daysBetween(p.startDate, p.endDate) + 1
      : null;
    events.push({
      date: p.startDate,
      type: 'period',
      title: t('report.timeline.period'),
      detail: len
        ? t('report.timeline.periodDetail', { flow: p.flow || '—', days: len, pain: p.pain ?? '—' })
        : t('report.timeline.periodStarted'),
      icon: '🩸',
    });
  });

  const recentSleep = [...(sleepLogs || [])].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
  if (recentSleep.length >= 3) {
    const avg = (recentSleep.reduce((s, l) => s + (l.hours || 0), 0) / recentSleep.length).toFixed(1);
    events.push({
      date: recentSleep[0].date,
      type: 'sleep',
      title: t('report.timeline.sleep'),
      detail: t('report.timeline.sleepDetail', { avg, count: recentSleep.length }),
      icon: '😴',
    });
  }

  const recentMood = [...(moodLogs || [])].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 1)[0];
  if (recentMood) {
    events.push({
      date: recentMood.date,
      type: 'mood',
      title: t('report.timeline.mood'),
      detail: recentMood.mood,
      icon: '💭',
    });
  }

  const recentAndrogen = [...(androgenLogs || [])].sort((a, b) => new Date(b.weekOf) - new Date(a.weekOf)).slice(0, 1)[0];
  if (recentAndrogen) {
    events.push({
      date: recentAndrogen.weekOf,
      type: 'androgen',
      title: t('report.timeline.androgen'),
      detail: t('report.timeline.androgenDetail'),
      icon: '✨',
    });
  }

  return events.sort((a, b) => new Date(b.date) - new Date(a.date));
}

function buildCycleSummary(periodLogs, t) {
  if (!periodLogs?.length) {
    return {
      hasData: false,
      summary: t('report.cycle.noData'),
      entries: [],
    };
  }

  const sorted = [...periodLogs].sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
  const prediction = predictNextPeriod(periodLogs);
  const daysSince = getDaysSinceLastPeriod(periodLogs);

  const cycleLengths = [];
  for (let i = 0; i < Math.min(sorted.length - 1, 6); i++) {
    const len = daysBetween(sorted[i + 1].startDate, sorted[i].startDate);
    if (len > 15 && len < 60) cycleLengths.push(len);
  }
  const avgLength = cycleLengths.length
    ? Math.round(cycleLengths.reduce((a, b) => a + b, 0) / cycleLengths.length)
    : null;

  const irregular = avgLength != null && (avgLength < 21 || avgLength > 35);

  const entries = sorted.slice(0, 6).map(p => ({
    start: p.startDate,
    end: p.endDate,
    flow: p.flow,
    pain: p.pain,
    length: p.endDate && p.startDate ? daysBetween(p.startDate, p.endDate) + 1 : null,
  }));

  return {
    hasData: true,
    avgLength,
    lastPeriod: sorted[0].startDate,
    nextPredicted: prediction?.date ?? null,
    daysSince,
    periodCount: periodLogs.length,
    irregular,
    entries,
    summary: irregular
      ? t('report.cycle.irregular', { avg: avgLength })
      : avgLength
        ? t('report.cycle.regular', { avg: avgLength })
        : t('report.cycle.limited'),
  };
}

function buildVitalsSummary({ sleepLogs, metabolicLogs, weightLogs, t }) {
  const recentSleep = [...(sleepLogs || [])].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 14);
  const sleepAvg = recentSleep.length
    ? (recentSleep.reduce((s, l) => s + (l.hours || 0), 0) / recentSleep.length).toFixed(1)
    : null;

  const recentEnergy = [...(metabolicLogs || [])].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 7);
  const energyAvg = recentEnergy.length
    ? (recentEnergy.reduce((s, l) => s + (l.energy || 0), 0) / recentEnergy.length).toFixed(1)
    : null;

  const sortedWeight = [...(weightLogs || [])].sort((a, b) => new Date(a.date) - new Date(b.date));
  let weightTrend = null;
  if (sortedWeight.length >= 2) {
    const diff = sortedWeight[sortedWeight.length - 1].weight - sortedWeight[0].weight;
    if (Math.abs(diff) < 0.5) weightTrend = t('report.vitals.weightStable');
    else if (diff > 0) weightTrend = t('report.vitals.weightUp', { diff: diff.toFixed(1) });
    else weightTrend = t('report.vitals.weightDown', { diff: Math.abs(diff).toFixed(1) });
  }

  return { sleepAvg, energyAvg, weightTrend, sleepEntries: recentSleep.length, energyEntries: recentEnergy.length };
}

/**
 * Build structured doctor report data from health logs + quiz + AI narrative.
 */
export function buildReportData({
  quizResult,
  flaggedSymptoms = [],
  riskConfig = {},
  periodLogs = [],
  sleepLogs = [],
  weightLogs = [],
  moodLogs = [],
  metabolicLogs = [],
  androgenLogs = [],
  userName = '',
  healthStory = '',
  t,
}) {
  const generatedAt = new Date().toISOString();
  const narrative = parseNarrativeSections(healthStory);

  return {
    meta: {
      generatedAt,
      patientName: userName || t('report.patientAnonymous'),
      reportDate: formatDate(today()),
      reportId: `PMOS-${Date.now().toString(36).toUpperCase()}`,
    },
    risk: {
      level: quizResult?.riskLevel ?? 'unknown',
      score: quizResult?.score ?? 0,
      label: riskConfig.label ?? '—',
      summary: riskConfig.summary ?? '',
      emoji: riskConfig.emoji ?? '📋',
      symptoms: flaggedSymptoms,
      assessedDate: quizResult?.date ? formatDate(quizResult.date) : '—',
    },
    timeline: buildTimeline({ quizResult, periodLogs, sleepLogs, moodLogs, metabolicLogs, androgenLogs, t }),
    cycle: buildCycleSummary(periodLogs, t),
    vitals: buildVitalsSummary({ sleepLogs, metabolicLogs, weightLogs, t }),
    narrative,
    recommendedTests: TESTS,
    rawStory: healthStory,
  };
}

export { TESTS };
