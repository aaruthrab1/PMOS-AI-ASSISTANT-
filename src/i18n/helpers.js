import { getRiskConfig as baseRiskConfig } from '../utils/scoring.js';

const SYMPTOM_KEY_MAP = {
  'irregular cycle': 'symptoms.irregularCycle',
  'unusual hair fall': 'symptoms.hairFall',
  'jaw or chin acne': 'symptoms.acne',
  'unwanted facial or body hair': 'symptoms.facialHair',
  'unexplained weight gain': 'symptoms.weightGain',
  'fatigue despite sleep': 'symptoms.fatigue',
  'unrefreshing sleep': 'symptoms.unrefreshingSleep',
  'prior PCOS / PMOS history': 'symptoms.priorPcos',
  'insulin resistance': 'symptoms.insulinResistance',
};

const MOOD_KEY_MAP = {
  Happy: 'moods.happy',
  Calm: 'moods.calm',
  Anxious: 'moods.anxious',
  Sad: 'moods.sad',
  Irritable: 'moods.irritable',
  Exhausted: 'moods.exhausted',
  happy: 'moods.happy',
  calm: 'moods.calm',
  anxious: 'moods.anxious',
  sad: 'moods.sad',
  irritable: 'moods.irritable',
  exhausted: 'moods.exhausted',
};

export function translateSymptom(t, symptom) {
  const key = SYMPTOM_KEY_MAP[symptom];
  return key ? t(key) : symptom;
}

export function translateMood(t, mood) {
  const key = MOOD_KEY_MAP[mood];
  return key ? t(key) : mood;
}

export function getTranslatedRiskConfig(t, riskLevel) {
  const base = baseRiskConfig(riskLevel);
  if (!base.label) return base;
  return {
    ...base,
    label: t(`risk.${riskLevel}.label`),
    summary: t(`risk.${riskLevel}.summary`),
  };
}

export const MOOD_KEYS = ['happy', 'calm', 'anxious', 'sad', 'irritable', 'exhausted'];

export const MOOD_EMOJIS = {
  happy: '😊',
  calm: '😌',
  anxious: '😰',
  sad: '😢',
  irritable: '😤',
  exhausted: '😩',
};

export const MOOD_COLORS = {
  happy: '#4ADE80',
  calm: '#60A5FA',
  anxious: '#FBBF24',
  sad: '#818CF8',
  irritable: '#F87171',
  exhausted: '#A78BFA',
};

/** Normalize legacy English mood labels to keys */
export function normalizeMoodKey(mood) {
  const legacy = {
    Happy: 'happy', Calm: 'calm', Anxious: 'anxious',
    Sad: 'sad', Irritable: 'irritable', Exhausted: 'exhausted',
  };
  return legacy[mood] ?? mood;
}
