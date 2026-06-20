/** Map Unicode script ranges to app locale codes */
const SCRIPT_LOCALE = [
  { re: /[\u0B80-\u0BFF]/, locale: 'ta' },
  { re: /[\u0C00-\u0C7F]/, locale: 'te' },
  { re: /[\u0C80-\u0CFF]/, locale: 'kn' },
  { re: /[\u0D00-\u0D7F]/, locale: 'ml' },
  { re: /[\u0980-\u09FF]/, locale: 'bn' },
  { re: /[\u0A80-\u0AFF]/, locale: 'gu' },
  { re: /[\u0A00-\u0A7F]/, locale: 'pa' },
  { re: /[\u0900-\u097F]/, locale: 'hi' },
];

const LOCALE_TO_LANGUAGE = {
  en: 'English', hi: 'Hindi', ta: 'Tamil', te: 'Telugu', kn: 'Kannada',
  ml: 'Malayalam', bn: 'Bengali', mr: 'Marathi', gu: 'Gujarati', pa: 'Punjabi',
};

/**
 * Detect language from user message text.
 * @param {string} text
 * @returns {string} locale code (en, hi, ta, ...)
 */
export function detectMessageLanguage(text = '') {
  const sample = String(text).slice(0, 800);
  if (!sample.trim()) return 'en';

  for (const { re, locale } of SCRIPT_LOCALE) {
    if (re.test(sample)) return locale;
  }

  return 'en';
}

export function languageName(locale) {
  return LOCALE_TO_LANGUAGE[locale] || LOCALE_TO_LANGUAGE.en;
}

export { LOCALE_TO_LANGUAGE };
