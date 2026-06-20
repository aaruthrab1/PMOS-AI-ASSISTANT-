import { addDays, daysBetween, today } from './dateUtils.js';
import { getPeriodRanges } from './calendarUtils.js';
import { normalizeMoodKey } from '../i18n/helpers.js';

const MIN_MOOD_LOGS = 6;
const MIN_PAIRED_DAYS = 5;

function avg(nums) {
  if (!nums.length) return null;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

function pct(n, total) {
  if (!total) return 0;
  return Math.round((n / total) * 100);
}

function logsByDate(logs) {
  const map = {};
  (logs || []).forEach(l => {
    if (l.date) map[l.date] = l;
  });
  return map;
}

function datesWithBoth(sleepLogs, metabolicLogs) {
  const sleep = logsByDate(sleepLogs);
  const meta = logsByDate(metabolicLogs);
  return Object.keys(sleep).filter(d => meta[d]);
}

function datesWithSleepAndMood(sleepLogs, moodLogs) {
  const sleep = logsByDate(sleepLogs);
  const mood = logsByDate(moodLogs);
  return Object.keys(sleep).filter(d => mood[d]);
}

/** Days in the 7-day window before a period start (not including start day). */
function daysBeforePeriod(periodStart, count = 7) {
  const days = [];
  for (let i = count; i >= 1; i--) {
    days.push(addDays(periodStart, -i));
  }
  return days;
}

function moodOnDates(moodMap, dates) {
  return dates.map(d => normalizeMoodKey(moodMap[d])).filter(Boolean);
}

export function detectMoodPatterns(periodLogs, moodLogs) {
  const insights = [];
  const moodMap = logsByDate(moodLogs);
  const moods = moodLogs.map(m => normalizeMoodKey(m.mood)).filter(Boolean);

  if (moods.length < MIN_MOOD_LOGS) return insights;

  const anxiousCount = moods.filter(m => m === 'anxious').length;
  const irritableCount = moods.filter(m => m === 'irritable').length;

  if (anxiousCount >= 3 && anxiousCount / moods.length >= 0.25) {
    insights.push({
      id: 'recurring-anxiety',
      type: 'mood',
      textKey: 'tracker.insights.patterns.recurringAnxiety',
    });
  }

  if (irritableCount >= 3 && irritableCount / moods.length >= 0.25) {
    insights.push({
      id: 'recurring-irritability',
      type: 'mood',
      textKey: 'tracker.insights.patterns.recurringIrritability',
    });
  }

  const ranges = getPeriodRanges(periodLogs);
  if (ranges.length >= 1) {
    let prePeriodAnxious = 0;
    let prePeriodIrritable = 0;
    let prePeriodTotal = 0;
    let prePeriodSad = 0;

    ranges.forEach(({ start }) => {
      const before = daysBeforePeriod(start, 7);
      const preMoods = moodOnDates(moodMap, before);
      prePeriodTotal += preMoods.length;
      prePeriodAnxious += preMoods.filter(m => m === 'anxious').length;
      prePeriodIrritable += preMoods.filter(m => m === 'irritable').length;
      prePeriodSad += preMoods.filter(m => m === 'sad').length;
    });

    if (prePeriodTotal >= 4) {
      const anxiousRate = prePeriodAnxious / prePeriodTotal;
      const irritableRate = prePeriodIrritable / prePeriodTotal;
      const sadRate = prePeriodSad / prePeriodTotal;

      if (anxiousRate >= 0.35 || irritableRate >= 0.35 || sadRate >= 0.35) {
        insights.push({
          id: 'pre-period-mood',
          type: 'mood',
          textKey: 'tracker.insights.patterns.prePeriodMood',
        });
      }
    }
  }

  return insights;
}

export function detectCorrelations(periodLogs, sleepLogs, moodLogs, metabolicLogs) {
  const insights = [];
  const sleepMap = logsByDate(sleepLogs);
  const moodMap = logsByDate(moodLogs);
  const metaMap = logsByDate(metabolicLogs);

  const paired = datesWithBoth(sleepLogs, metabolicLogs);
  if (paired.length >= MIN_PAIRED_DAYS) {
    const lowSleepEnergy = [];
    const goodSleepEnergy = [];
    paired.forEach(d => {
      const hrs = sleepMap[d].hours;
      const energy = metaMap[d].energy;
      if (hrs == null || energy == null) return;
      if (hrs < 6) lowSleepEnergy.push(energy);
      else if (hrs >= 7) goodSleepEnergy.push(energy);
    });

    const lowAvg = avg(lowSleepEnergy);
    const goodAvg = avg(goodSleepEnergy);
    if (lowAvg != null && goodAvg != null && lowSleepEnergy.length >= 3 && goodAvg - lowAvg >= 0.8) {
      insights.push({
        id: 'sleep-energy',
        type: 'correlation',
        textKey: 'tracker.insights.patterns.sleepEnergy',
      });
    }
  }

  const metaDays = Object.keys(metaMap);
  if (metaDays.length >= MIN_PAIRED_DAYS) {
    const lowEnergyCravings = metaDays.filter(d => metaMap[d].energy <= 2 && metaMap[d].cravings);
    const lowEnergyDays = metaDays.filter(d => metaMap[d].energy <= 2);

    if (lowEnergyDays.length >= 3 && pct(lowEnergyCravings.length, lowEnergyDays.length) >= 35) {
      insights.push({
        id: 'energy-cravings',
        type: 'correlation',
        textKey: 'tracker.insights.patterns.energyCravings',
      });
    }
  }

  const ranges = getPeriodRanges(periodLogs);
  if (ranges.length >= 1 && metaDays.length >= MIN_PAIRED_DAYS) {
    const lutealEnergy = [];
    const otherEnergy = [];

    metaDays.forEach(d => {
      const energy = metaMap[d].energy;
      if (energy == null) return;
      let isLuteal = false;
      ranges.forEach(({ start }) => {
        const daysBefore = daysBetween(d, start);
        if (daysBefore > 0 && daysBefore <= 7) isLuteal = true;
      });
      ranges.forEach(({ start, end }) => {
        if (d >= start && d <= end) isLuteal = true;
      });
      if (isLuteal) lutealEnergy.push(energy);
      else otherEnergy.push(energy);
    });

    const lutealAvg = avg(lutealEnergy);
    const otherAvg = avg(otherEnergy);
    if (lutealAvg != null && otherAvg != null && lutealEnergy.length >= 3 && otherAvg - lutealAvg >= 0.7) {
      insights.push({
        id: 'period-energy',
        type: 'correlation',
        textKey: 'tracker.insights.patterns.periodEnergy',
      });
    }
  }

  if (ranges.length >= 1 && metaDays.length >= MIN_PAIRED_DAYS) {
    const prePeriodCravingDays = metaDays.filter(d => {
      if (!metaMap[d].cravings) return false;
      return ranges.some(({ start }) => {
        const daysBefore = daysBetween(d, start);
        return daysBefore > 0 && daysBefore <= 7;
      });
    });
    if (prePeriodCravingDays.length >= 2) {
      insights.push({
        id: 'pre-period-cravings',
        type: 'correlation',
        textKey: 'tracker.insights.patterns.prePeriodCravings',
      });
    }
  }

  const sleepMoodDates = datesWithSleepAndMood(sleepLogs, moodLogs);
  if (sleepMoodDates.length >= MIN_PAIRED_DAYS) {
    const poorSleepMoods = sleepMoodDates.filter(d => sleepMap[d].hours < 6);
    const poorAnxious = poorSleepMoods.filter(d => normalizeMoodKey(moodMap[d].mood) === 'anxious').length;
    const poorIrritable = poorSleepMoods.filter(d => normalizeMoodKey(moodMap[d].mood) === 'irritable').length;

    if (poorSleepMoods.length >= 3 && (poorAnxious + poorIrritable) / poorSleepMoods.length >= 0.4) {
      insights.push({
        id: 'mood-sleep',
        type: 'correlation',
        textKey: 'tracker.insights.patterns.moodSleep',
      });
    }
  }

  return insights;
}

export function generateTrackerInsights({ periodLogs, sleepLogs, moodLogs, metabolicLogs }) {
  const moodPatterns = detectMoodPatterns(periodLogs, moodLogs);
  const correlations = detectCorrelations(periodLogs, sleepLogs, moodLogs, metabolicLogs);

  const all = [...moodPatterns, ...correlations];
  const unique = [];
  const seen = new Set();
  all.forEach(item => {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      unique.push(item);
    }
  });

  return {
    generatedAt: today(),
    moodPatterns,
    correlations,
    insights: unique,
  };
}
