import React from 'react';
import { useTranslation } from 'react-i18next';
import { getLanguage } from '../../i18n/languages.js';

export function Disclaimer({ className = '' }) {
  const { t } = useTranslation();
  return (
    <p className={`disclaimer ${className}`}>
      {t('disclaimer')}
    </p>
  );
}
