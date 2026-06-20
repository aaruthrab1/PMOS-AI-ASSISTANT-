import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Sparkles } from 'lucide-react';
import { useGlobal } from '../../context/GlobalContext.jsx';
import { api } from '../../api/client.js';
import { getLanguage } from '../../i18n/languages.js';
import { useChatQuotes } from '../../i18n/quizQuestions.js';
import MythChecker from './MythChecker.jsx';
import SakhiOnboarding from './SakhiOnboarding.jsx';
import { UserMessage, SakhiMessage } from './SakhiMessage.jsx';
import TypingIndicator from './TypingIndicator.jsx';
import ChatComposer from './ChatComposer.jsx';
import AiErrorState from '../shared/AiErrorState.jsx';
import ComingSoonCard from '../shared/ComingSoonCard.jsx';
import { Disclaimer } from '../shared/Disclaimer.jsx';
import { FEATURE_FLAGS } from '../../config/featureFlags.js';

const MAX_API_MESSAGES = 24;

function LanguageBadge({ lang, detectedLocale }) {
  const { t } = useTranslation();
  const detected = detectedLocale ? getLanguage(detectedLocale) : null;
  const title = detected && detected.code !== lang.code
    ? t('chat.detectedLanguage', { language: detected.nativeName })
    : t('chat.languageHint');
  return (
    <span className="sakhi-lang-badge" title={title}>
      <span className="sakhi-lang-badge-dot" aria-hidden="true" />
      {(detected && detected.code !== lang.code ? detected : lang).nativeName}
    </span>
  );
}

function MemoryBanner({ count }) {
  const { t } = useTranslation();
  return (
    <motion.div
      className="sakhi-memory-banner"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Brain size={14} />
      <span>{t('chat.memory', { count })}</span>
      <Sparkles size={12} className="sakhi-memory-sparkle" />
    </motion.div>
  );
}

export default function ChatTab() {
  if (!FEATURE_FLAGS.CHAT) {
    return (
      <div className="coming-soon-page">
        <ComingSoonCard
          titleKey="comingSoon.chat.title"
        />
      </div>
    );
  }
  return <ChatTabActive />;
}

function ChatTabActive() {
  const { t, i18n } = useTranslation();
  const { chatHistory, setChatHistory } = useGlobal();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mythOpen, setMythOpen] = useState(false);
  const [pendingAnimateId, setPendingAnimateId] = useState(null);
  const [detectedLocale, setDetectedLocale] = useState(null);
  const lastFailedTextRef = useRef('');
  const threadRef = useRef(null);
  const bottomRef = useRef(null);
  const quotes = useChatQuotes();
  const lang = getLanguage(i18n.language);

  const langBadge = useMemo(
    () => <LanguageBadge lang={lang} detectedLocale={detectedLocale} />,
    [lang, detectedLocale]
  );

  const scrollToBottom = useCallback((smooth = true) => {
    bottomRef.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, loading, pendingAnimateId, scrollToBottom]);

  const send = async (text) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    setInput('');
    setError('');

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: msg,
      timestamp: Date.now(),
    };
    const next = [...chatHistory, userMsg];
    setChatHistory(next);
    setLoading(true);

    try {
      const apiMessages = next
        .slice(-MAX_API_MESSAGES)
        .map(m => ({ role: m.role, content: m.content }));

      const data = await api.chat(apiMessages, 'chat', i18n.language);
      if (data.detectedLanguage && getLanguage(data.detectedLanguage).code === data.detectedLanguage) {
        setDetectedLocale(data.detectedLanguage);
      }
      const assistantId = `a-${Date.now()}`;
      setPendingAnimateId(assistantId);
      setChatHistory(h => [...h, {
        id: assistantId,
        role: 'assistant',
        content: data.reply,
        timestamp: Date.now(),
        animate: true,
      }]);
    } catch (err) {
      lastFailedTextRef.current = msg;
      setError(err.message || t('chat.error'));
    } finally {
      setLoading(false);
    }
  };

  const handleTyped = useCallback((id) => {
    setChatHistory(h => h.map(m => (m.id === id ? { ...m, animate: false } : m)));
    if (pendingAnimateId === id) setPendingAnimateId(null);
  }, [pendingAnimateId, setChatHistory]);

  const retryLast = async () => {
    if (loading || !lastFailedTextRef.current) return;
    setError('');
    setLoading(true);
    try {
      const apiMessages = chatHistory
        .slice(-MAX_API_MESSAGES)
        .map(m => ({ role: m.role, content: m.content }));
      const data = await api.chat(apiMessages, 'chat', i18n.language);
      if (data.detectedLanguage && getLanguage(data.detectedLanguage).code === data.detectedLanguage) {
        setDetectedLocale(data.detectedLanguage);
      }
      const assistantId = `a-${Date.now()}`;
      setPendingAnimateId(assistantId);
      setChatHistory(h => [...h, {
        id: assistantId,
        role: 'assistant',
        content: data.reply,
        timestamp: Date.now(),
        animate: true,
      }]);
      lastFailedTextRef.current = '';
    } catch (err) {
      setError(err.message || t('chat.error'));
    } finally {
      setLoading(false);
    }
  };

  const isEmpty = chatHistory.length === 0;
  const showComposerSuggestions = !isEmpty && !loading;

  return (
    <div className="sakhi-chat">
      <div className="sakhi-chat-bg" aria-hidden="true" />

      <div className="sakhi-chat-thread" ref={threadRef}>
        {!isEmpty && <MemoryBanner count={chatHistory.length} />}

        {isEmpty ? (
          <SakhiOnboarding
            suggestions={quotes}
            onSuggest={send}
            langBadge={langBadge}
          />
        ) : (
          <div className="sakhi-messages">
            {chatHistory.map((m) => (
                m.role === 'user' ? (
                  <UserMessage key={m.id ?? m.timestamp} content={m.content} timestamp={m.timestamp} />
                ) : (
                  <SakhiMessage
                    key={m.id ?? m.timestamp}
                    content={m.content}
                    timestamp={m.timestamp}
                    animate={!!m.animate}
                    onTyped={() => handleTyped(m.id)}
                  />
                )
              ))}
            </div>
        )}

        <AnimatePresence>
          {loading && <TypingIndicator />}
        </AnimatePresence>

        {error && (
          <AiErrorState
            className="sakhi-error-wrap"
            message={error}
            onRetry={retryLast}
            retryLabel={t('chat.retry')}
          />
        )}
        <Disclaimer className="sakhi-chat-disclaimer" />
        <div ref={bottomRef} className="sakhi-scroll-anchor" />
      </div>

      <ChatComposer
        input={input}
        onInputChange={setInput}
        onSend={() => send()}
        loading={loading}
        suggestions={quotes}
        onSuggest={send}
        onMythCheck={FEATURE_FLAGS.MYTH_CHECKER ? () => setMythOpen(true) : undefined}
        showMythCheck={FEATURE_FLAGS.MYTH_CHECKER}
        langBadge={langBadge}
        showSuggestions={showComposerSuggestions}
      />

      {FEATURE_FLAGS.MYTH_CHECKER && mythOpen && <MythChecker onClose={() => setMythOpen(false)} />}
    </div>
  );
}
