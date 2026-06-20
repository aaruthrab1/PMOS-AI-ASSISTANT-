import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCcw, Trophy } from 'lucide-react';
import { MYTHS } from '../../constants/myths.js';
import { useGlobal } from '../../context/GlobalContext.jsx';
import { today } from '../../utils/dateUtils.js';
import { Disclaimer } from '../shared/Disclaimer.jsx';

const SWIPE_THRESHOLD = 80;

function getStatement(card, language) {
  if (language === 'hi' && card.hindiStatement) return card.hindiStatement;
  return card.statement;
}

function MythDeckCard({ card, language, onSwipe, index, total }) {
  const { t } = useTranslation();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-150, 150], [-12, 12]);
  const mythOpacity = useTransform(x, [-120, -40], [1, 0]);
  const factOpacity = useTransform(x, [40, 120], [0, 1]);

  const handleDragEnd = (_, info) => {
    if (info.offset.x <= -SWIPE_THRESHOLD) onSwipe('MYTH');
    else if (info.offset.x >= SWIPE_THRESHOLD) onSwipe('FACT');
  };

  return (
    <motion.div
      key={card.id}
      className="myth-deck-card-wrap"
      style={{ x, rotate, zIndex: total - index }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
      initial={{ scale: 0.96, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      role="group"
      aria-roledescription={t('mythDeck.cardRole')}
      aria-label={t('mythDeck.cardProgress', { current: index + 1, total })}
    >
      <motion.div className="myth-deck-stamp myth-deck-stamp--myth" style={{ opacity: mythOpacity }}>
        {t('mythDeck.myth')}
      </motion.div>
      <motion.div className="myth-deck-stamp myth-deck-stamp--fact" style={{ opacity: factOpacity }}>
        {t('mythDeck.fact')}
      </motion.div>
      <div className="swipe-card myth-deck-card">
        <span className="myth-deck-emoji" aria-hidden="true">{card.emoji}</span>
        <p className="myth-deck-statement">{getStatement(card, language)}</p>
        <p className="myth-deck-hint">{t('mythDeck.swipeHint')}</p>
      </div>
    </motion.div>
  );
}

function MythDeckResults({ score, total, onRetake, lastAttempt }) {
  const { t } = useTranslation();
  const pct = Math.round((score / total) * 100);
  const tier = pct >= 80 ? 'great' : pct >= 50 ? 'good' : 'learn';

  return (
    <motion.div
      className="myth-deck-results"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="myth-deck-results-icon" aria-hidden="true">
        <Trophy size={32} />
      </div>
      <h3>{t('mythDeck.resultsTitle')}</h3>
      <div className="myth-deck-score-ring">
        <span className="myth-deck-score-num">{score}</span>
        <span className="myth-deck-score-denom">/ {total}</span>
      </div>
      <p className="myth-deck-score-pct">{pct}% {t('mythDeck.correct')}</p>
      <p className="myth-deck-score-msg">{t(`mythDeck.feedback.${tier}`)}</p>
      {lastAttempt?.date && (
        <p className="myth-deck-saved-note">{t('mythDeck.savedOn', { date: lastAttempt.date })}</p>
      )}
      <button type="button" className="btn-primary w-full mt-4" onClick={onRetake}>
        <RotateCcw size={18} /> {t('mythDeck.retake')}
      </button>
      <Disclaimer className="mt-4" />
    </motion.div>
  );
}

export default function MythDeck() {
  const { t, i18n } = useTranslation();
  const { mythDeckResult, setMythDeckResult } = useGlobal();
  const [phase, setPhase] = useState('playing');
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const deckRef = useRef(null);

  const currentCard = MYTHS[index];
  const total = MYTHS.length;

  const finishRound = useCallback((finalAnswers) => {
    const score = finalAnswers.filter(a => a.correct).length;
    setMythDeckResult({ date: today(), score, total });
    setPhase('results');
  }, [setMythDeckResult, total]);

  const handleSwipe = useCallback((guess) => {
    if (feedback || !currentCard) return;

    const correct = guess === currentCard.isMythorFact;
    const entry = {
      cardId: currentCard.id,
      userGuess: guess,
      correct,
      actual: currentCard.isMythorFact,
    };

    setFeedback({ correct, explanation: currentCard.explanation });

    setTimeout(() => {
      const nextAnswers = [...answers, entry];
      setAnswers(nextAnswers);
      setFeedback(null);

      if (index + 1 >= total) {
        finishRound(nextAnswers);
      } else {
        setIndex(i => i + 1);
      }
    }, 700);
  }, [feedback, currentCard, answers, index, total, finishRound]);

  const handleRetake = () => {
    setPhase('playing');
    setIndex(0);
    setAnswers([]);
    setFeedback(null);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (phase !== 'playing' || feedback) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleSwipe('MYTH');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleSwipe('FACT');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, feedback, handleSwipe]);

  if (phase === 'results') {
    const last = mythDeckResult;
    return (
      <MythDeckResults
        score={last?.score ?? answers.filter(a => a.correct).length}
        total={total}
        onRetake={handleRetake}
        lastAttempt={last}
      />
    );
  }

  return (
    <div className="card myth-deck" ref={deckRef}>
      <div className="myth-deck-header">
        <h3>{t('mythDeck.title')}</h3>
        <p className="myth-deck-sub">{t('mythDeck.subtitle')}</p>
        <div className="myth-deck-progress-row">
          <div
            className="myth-deck-progress-track"
            role="progressbar"
            aria-valuenow={index + 1}
            aria-valuemin={1}
            aria-valuemax={total}
          >
            <div
              className="myth-deck-progress-fill"
              style={{ width: `${((index + 1) / total) * 100}%` }}
            />
          </div>
          <span className="myth-deck-progress-label">
            {index + 1} / {total}
          </span>
        </div>
      </div>

      <div className="myth-deck-actions">
        <button type="button" className="myth-deck-action myth-deck-action--myth" onClick={() => handleSwipe('MYTH')} disabled={!!feedback} aria-label={t('mythDeck.myth')}>
          <ArrowLeft size={16} aria-hidden="true" /> {t('mythDeck.myth')}
        </button>
        <button type="button" className="myth-deck-action myth-deck-action--fact" onClick={() => handleSwipe('FACT')} disabled={!!feedback} aria-label={t('mythDeck.fact')}>
          {t('mythDeck.fact')} <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>

      <div className="myth-deck-stack">
        <AnimatePresence mode="popLayout">
          {!feedback && currentCard && (
            <MythDeckCard
              key={currentCard.id}
              card={currentCard}
              language={i18n.language}
              onSwipe={handleSwipe}
              index={index}
              total={total}
            />
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {feedback && (
          <motion.div
            className={`myth-deck-feedback ${feedback.correct ? 'myth-deck-feedback--ok' : 'myth-deck-feedback--miss'}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
          >
            <strong>{feedback.correct ? t('mythDeck.correctLabel') : t('mythDeck.incorrectLabel')}</strong>
            <p>{feedback.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="myth-deck-keyboard-hint">{t('mythDeck.keyboardHint')}</p>

      {mythDeckResult?.score != null && phase === 'playing' && (
        <p className="myth-deck-last-score">
          {t('mythDeck.lastScore', { score: mythDeckResult.score, total })}
        </p>
      )}
    </div>
  );
}
