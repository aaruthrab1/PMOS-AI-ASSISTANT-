import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { SakhiAvatar } from '../shared/ui.jsx';

export default function TypingIndicator() {
  const { t } = useTranslation();

  return (
    <motion.div
      className="sakhi-typing-row"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
    >
      <SakhiAvatar size={36} />
      <div className="sakhi-voice-card sakhi-voice-card--typing">
        <div className="sakhi-voice-card-head">
          <span className="sakhi-voice-name">Sakhi</span>
          <span className="sakhi-voice-wave" aria-hidden="true">
            {[0, 1, 2, 3, 4].map(i => (
              <motion.span
                key={i}
                className="sakhi-wave-bar"
                animate={{ scaleY: [0.4, 1, 0.5, 0.9, 0.4] }}
                transition={{ repeat: Infinity, duration: 1.1, delay: i * 0.12, ease: 'easeInOut' }}
              />
            ))}
          </span>
        </div>
        <div className="sakhi-typing-dots">
          {[0, 1, 2].map(i => (
            <motion.span
              key={i}
              className="sakhi-typing-dot"
              animate={{ opacity: [0.35, 1, 0.35], y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 0.9, delay: i * 0.15 }}
            />
          ))}
          <span className="sakhi-typing-label">{t('chat.typing')}</span>
        </div>
      </div>
    </motion.div>
  );
}
