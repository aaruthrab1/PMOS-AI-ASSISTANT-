/** Supported locales with RTL-ready metadata */
export const LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr', pill: 'EN' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr', pill: 'HI' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', dir: 'ltr', pill: 'TA' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', dir: 'ltr', pill: 'TE' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', dir: 'ltr', pill: 'KN' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', dir: 'ltr', pill: 'ML' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', dir: 'ltr', pill: 'BN' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', dir: 'ltr', pill: 'MR' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', dir: 'ltr', pill: 'GU' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', dir: 'ltr', pill: 'PA' },
];

export const DEFAULT_LOCALE = 'en';
export const STORAGE_KEY = 'pmos-locale';

export const LOCALE_NAMES = Object.fromEntries(
  LANGUAGES.map(l => [l.code, l.name])
);

export function getLanguage(code) {
  return LANGUAGES.find(l => l.code === code) ?? LANGUAGES[0];
}
