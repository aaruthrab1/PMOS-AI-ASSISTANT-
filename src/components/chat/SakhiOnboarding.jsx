import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Sparkles, Heart, MessageCircle } from 'lucide-react';
import { SakhiAvatar } from '../shared/ui.jsx';

const TRAIT_KEYS = ['gentle', 'private', 'multilingual'];

export default function SakhiOnboarding({ suggestions, onSuggest, langBadge }) {
  const { t } = useTranslation();

  return (
    <motion.div
      className="sakhi-onboarding"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="sakhi-onboarding-glow" aria-hidden="true" />

      <motion.div
        className="sakhi-onboarding-avatar-wrap"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.1 }}
      >
        <div className="sakhi-onboarding-ring" />
        <SakhiAvatar size={80} />
        <motion.span
          className="sakhi-onboarding-sparkle"
          animate={{ rotate: [0, 15, -10, 0], scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
        >
          <Sparkles size={18} />
        </motion.span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="sakhi-onboarding-lang"
      >
        {langBadge}
      </motion.div>

      <motion.h2
        className="sakhi-onboarding-title"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        {t('chat.onboarding.title')}
      </motion.h2>

      <motion.p
        className="sakhi-onboarding-sub"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.32 }}
      >
        {t('chat.onboarding.subtitle')}
      </motion.p>

      <motion.div
        className="sakhi-onboarding-traits"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        {TRAIT_KEYS.map((key, i) => (
          <motion.span
            key={key}
            className="sakhi-trait-pill"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.45 + i * 0.06 }}
          >
            {key === 'gentle' && <Heart size={12} />}
            {key === 'private' && <span>🔒</span>}
            {key === 'multilingual' && <MessageCircle size={12} />}
            {t(`chat.onboarding.traits.${key}`)}
          </motion.span>
        ))}
      </motion.div>

      <motion.div
        className="sakhi-suggestions-block"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <p className="sakhi-suggestions-label">{t('chat.suggestionsLabel')}</p>
        <div className="sakhi-suggestion-cards">
          {suggestions.map((q, i) => (
            <motion.button
              key={q}
              type="button"
              className="sakhi-suggestion-card"
              onClick={() => onSuggest(q)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 + i * 0.07 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="sakhi-suggestion-icon">💬</span>
              <span className="sakhi-suggestion-text">{q}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
