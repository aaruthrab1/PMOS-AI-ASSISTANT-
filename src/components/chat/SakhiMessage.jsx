import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { SakhiAvatar } from '../shared/ui.jsx';
import TypewriterText from './TypewriterText.jsx';

function formatTime(ts) {
  if (!ts) return '';
  return new Date(ts).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export function UserMessage({ content, timestamp }) {
  return (
    <motion.div
      className="sakhi-user-row"
      initial={{ opacity: 0, x: 16, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="sakhi-user-bubble">
        <p className="sakhi-user-text">{content}</p>
        <span className="sakhi-msg-time">{formatTime(timestamp)}</span>
      </div>
    </motion.div>
  );
}

export function SakhiMessage({ content, timestamp, animate = false, onTyped }) {
  const { t } = useTranslation();
  const [typingDone, setTypingDone] = useState(!animate);
  const onTypedRef = useRef(onTyped);
  onTypedRef.current = onTyped;

  const handleComplete = useCallback(() => {
    setTypingDone(true);
    onTypedRef.current?.();
  }, []);

  return (
    <motion.div
      className="sakhi-assistant-row"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <SakhiAvatar size={40} />
      <div className="sakhi-voice-card">
        <div className="sakhi-voice-card-accent" aria-hidden="true" />
        <div className="sakhi-voice-card-inner">
          <div className="sakhi-voice-card-head">
            <div className="sakhi-voice-meta">
              <span className="sakhi-voice-name">Sakhi</span>
              <span className="sakhi-voice-role">{t('chat.companionRole')}</span>
            </div>
            <span className="sakhi-msg-time">{formatTime(timestamp)}</span>
          </div>
          <p className="sakhi-voice-body">
            {animate && !typingDone ? (
              <TypewriterText text={content} active onComplete={handleComplete} />
            ) : (
              content
            )}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
