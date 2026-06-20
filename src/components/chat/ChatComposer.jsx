import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, ClipboardPaste } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function ChatComposer({
  input,
  onInputChange,
  onSend,
  loading,
  suggestions = [],
  onSuggest,
  onMythCheck,
  langBadge,
  showSuggestions = true,
  showMythCheck = true,
}) {
  const { t } = useTranslation();

  return (
    <div className="sakhi-composer-float">
      <AnimatePresence>
        {showSuggestions && suggestions.length > 0 && !loading && (
          <motion.div
            className="sakhi-composer-suggestions"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
          >
            {suggestions.slice(0, 3).map(q => (
              <button key={q} type="button" className="sakhi-composer-chip" onClick={() => onSuggest(q)}>
                {q}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="sakhi-composer-bar">
        <div className="sakhi-composer-top">
          {langBadge}
          {showMythCheck && onMythCheck && (
            <button type="button" className="sakhi-myth-btn" onClick={onMythCheck}>
              <ClipboardPaste size={14} />
              {t('chat.mythCheck')}
            </button>
          )}
        </div>

        <div className="sakhi-composer-input-row">
          <input
            className="sakhi-composer-input"
            value={input}
            onChange={e => onInputChange(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && onSend()}
            placeholder={t('chat.placeholder')}
            disabled={loading}
            aria-label={t('chat.placeholder')}
          />
          <motion.button
            type="button"
            className="sakhi-composer-send"
            onClick={onSend}
            disabled={loading || !input.trim()}
            whileTap={{ scale: 0.92 }}
            aria-label={t('chat.send')}
          >
            <Send size={20} strokeWidth={2.2} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
