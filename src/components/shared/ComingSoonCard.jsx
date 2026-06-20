import React from 'react';
import { useTranslation } from 'react-i18next';
import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Premium placeholder for features that are not yet production-ready.
 * @param {string} titleKey - i18n key for title
 * @param {string} descriptionKey - i18n key for description
 * @param {string} [className] - optional wrapper class
 * @param {boolean} [compact] - smaller padding for inline sections
 */
export default function ComingSoonCard({
  titleKey,
  descriptionKey,
  className = '',
  compact = false,
}) {
  const { t } = useTranslation();

  return (
    <motion.div
      className={`coming-soon-card ${compact ? 'coming-soon-card--compact' : ''} ${className}`.trim()}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      aria-live="polite"
    >
      <div className="coming-soon-card-glow" aria-hidden="true" />
      <div className="coming-soon-card-inner">
        <div className="coming-soon-card-icon" aria-hidden="true">
          <Sparkles size={compact ? 22 : 28} strokeWidth={1.75} />
        </div>
        <span className="coming-soon-badge">{t('comingSoon.badge')}</span>
        <h3 className="coming-soon-title">{t(titleKey)}</h3>
        <p className="coming-soon-desc">{t(descriptionKey || 'comingSoon.defaultDescription')}</p>
      </div>
    </motion.div>
  );
}
