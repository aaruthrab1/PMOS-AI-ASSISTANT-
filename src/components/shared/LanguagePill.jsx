import React from 'react';
import { useTranslation } from 'react-i18next';
import { LANGUAGES, getLanguage } from '../../i18n/languages.js';

export default function LanguagePill({ onClick, className = '' }) {
  const { i18n } = useTranslation();
  const lang = getLanguage(i18n.language);

  return (
    <button
      type="button"
      onClick={onClick}
      className={`lang-pill ${className}`}
      aria-label={`${lang.name} — change language`}
    >
      {lang.pill}
    </button>
  );
}

export function LanguageGrid({ value, onChange }) {
  const { t } = useTranslation();

  return (
    <div className="lang-grid">
      {LANGUAGES.map(lang => (
        <button
          key={lang.code}
          type="button"
          id={`lang-${lang.code}`}
          onClick={() => onChange(lang.code)}
          className={`lang-grid-btn ${value === lang.code ? 'lang-grid-btn--active' : ''}`}
        >
          <span className="lang-grid-native">{lang.nativeName}</span>
          <span className="lang-grid-name">{t(`languages.${lang.code}`)}</span>
        </button>
      ))}
    </div>
  );
}
