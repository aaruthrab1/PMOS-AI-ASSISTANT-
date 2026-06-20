import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

const QUESTION_META = {
  q1: { type: 'single', options: ['A', 'B', 'C', 'D'] },
  q2a: { type: 'single', options: ['A', 'B'] },
  q2b: { type: 'single', options: ['A', 'B', 'C', 'D'] },
  q2c: { type: 'multi', options: ['hairFall', 'acne', 'facialHair', 'weightGain', 'fatigue'] },
  q3b: { type: 'single', options: ['A', 'B', 'C'] },
  q3c: { type: 'single', options: ['A', 'B', 'C'] },
  sleep: { type: 'single', options: ['A', 'B', 'C', 'D'] },
  conditions: { type: 'multi', options: ['pcos', 'thyroid', 'insulin', 'none', 'unsure'] },
  duration: { type: 'single', options: ['A', 'B', 'C'] },
  impact: { type: 'scale', min: 1, max: 5 },
};

export function useQuizQuestions() {
  const { t } = useTranslation();

  return useMemo(() => {
    const questions = {};
    for (const [id, meta] of Object.entries(QUESTION_META)) {
      const base = {
        id,
        type: meta.type,
        text: t(`quiz.questions.${id}.text`),
      };
      const subtext = t(`quiz.questions.${id}.subtext`, { defaultValue: '' });
      if (subtext) base.subtext = subtext;
      if (meta.min) base.min = meta.min;
      if (meta.max) base.max = meta.max;
      if (meta.options) {
        base.options = meta.options.map(value => ({
          value,
          label: t(`quiz.questions.${id}.options.${value}`),
        }));
      }
      questions[id] = base;
    }
    return questions;
  }, [t]);
}

export function useChatQuotes() {
  const { t } = useTranslation();
  return useMemo(
    () => ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'].map(key => t(`chat.quotes.${key}`)),
    [t]
  );
}
