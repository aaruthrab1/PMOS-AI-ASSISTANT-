import React, { useState, useEffect, useRef } from 'react';
import { useGlobal } from '../../context/GlobalContext.jsx';
import { api } from '../../api/client.js';
import { getRiskConfig } from '../../utils/scoring.js';
import { generateDoctorReport } from '../../utils/pdfGenerator.js';
import { formatDate, predictNextPeriod, getDaysSinceLastPeriod, today } from '../../utils/dateUtils.js';
import { MYTHS } from '../../constants/myths.js';
import { Disclaimer } from '../shared/Disclaimer.jsx';
import { Card } from '../shared/Card.jsx';
import { RefreshCw, ArrowRight, FileText } from 'lucide-react';

// ===== RISK CARD =====
function RiskCard({ quizResult, onRetakeQuiz, onGoQuiz }) {
  const { userName, periodLogs } = useGlobal();
  const [reportLoading, setReportLoading] = useState(false);
  const [healthStory, setHealthStory] = useState(null);
  const [storyError, setStoryError] = useState('');

  if (!quizResult) {
    return (
      <div className="card animate-fade-in" style={{ background: 'var(--violet-100)', border: '1.5px solid var(--violet-500)22' }}>
        <div style={{ fontSize: '32px', marginBottom: '8px' }}>🌸</div>
        <h3 style={{ color: 'var(--text-primary)', marginBottom: '6px' }}>Understand your body</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '16px' }}>
          Take the 5-minute quiz to see which patterns you show that are commonly linked to PMOS.
        </p>
        <button id="home-take-quiz-btn" className="btn-primary w-full" onClick={onGoQuiz}>
          Take the Quiz →
        </button>
        <Disclaimer className="mt-3" />
      </div>
    );
  }

  const { label, className, emoji } = getRiskConfig(quizResult.riskLevel);

  const handleGenerateReport = async () => {
    setReportLoading(true);
    setStoryError('');
    try {
      const data = await api.healthStory({
        quizResult,
        periodLogs: periodLogs.slice(-6),
      });
      setHealthStory(data.story);
      await generateDoctorReport({ healthStory: data.story, quizResult, periodLogs, userName });
    } catch (e) {
      setStoryError('Could not generate report. Please check your connection.');
    } finally {
      setReportLoading(false);
    }
  };

  return (
    <div className={`card ${className}`} style={{ border: 'none' }}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span style={{ fontSize: '20px' }}>{emoji}</span>
            <span style={{ fontSize: '18px', fontWeight: '700' }}>{label} Pattern Level</span>
          </div>
          <span style={{ fontSize: '12px', opacity: 0.7 }}>Last assessed: {formatDate(quizResult.date)}</span>
        </div>
        <button
          id="home-retake-quiz-btn"
          onClick={onRetakeQuiz}
          style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '8px', padding: '6px 10px', cursor: 'pointer', color: 'inherit', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}
        >
          <RefreshCw size={12} /> Retake
        </button>
      </div>

      {quizResult.flaggedSymptoms?.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {quizResult.flaggedSymptoms.map(s => (
            <span key={s} className="tag" style={{ background: 'rgba(255,255,255,0.25)', color: 'inherit', fontSize: '11px' }}>
              {s}
            </span>
          ))}
        </div>
      )}

      {storyError && <p style={{ fontSize: '13px', marginBottom: '8px', color: 'inherit', opacity: 0.8 }}>{storyError}</p>}

      <button
        id="home-generate-report-btn"
        onClick={handleGenerateReport}
        disabled={reportLoading}
        style={{
          background: 'rgba(255,255,255,0.2)',
          border: '1.5px solid rgba(255,255,255,0.4)',
          color: 'inherit',
          borderRadius: '10px',
          padding: '10px 16px',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: '500',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          width: '100%',
          justifyContent: 'center',
        }}
      >
        {reportLoading ? '⏳ Generating...' : <><FileText size={16} /> Generate Doctor Report</>}
      </button>

      <Disclaimer className="mt-3" />
    </div>
  );
}

// ===== TODAY'S QUICK LOGS =====
function TodayLogs() {
  const { periodLogs, setPeriodLogs, moodLogs, setMoodLogs, sleepLogs, setSleepLogs, metabolicLogs, setMetabolicLogs } = useGlobal();
  const todayStr = today();

  const todayPeriod = periodLogs.find(p => p.startDate === todayStr || (p.startDate <= todayStr && p.endDate >= todayStr));
  const todayMood = moodLogs.find(m => m.date === todayStr);
  const todaySleep = sleepLogs.find(s => s.date === todayStr);
  const todayEnergy = metabolicLogs.find(m => m.date === todayStr);

  const MOODS = [
    { emoji: '😊', label: 'Happy' },
    { emoji: '😌', label: 'Calm' },
    { emoji: '😰', label: 'Anxious' },
    { emoji: '😢', label: 'Sad' },
    { emoji: '😤', label: 'Irritable' },
    { emoji: '😩', label: 'Exhausted' },
  ];

  const [sleepInput, setSleepInput] = useState(todaySleep?.hours || '');
  const [energyInput, setEnergyInput] = useState(todayEnergy?.energy || null);
  const [periodStarted, setPeriodStarted] = useState(!!todayPeriod);

  const logMood = (mood) => {
    setMoodLogs(prev => {
      const filtered = prev.filter(m => m.date !== todayStr);
      return [...filtered, { date: todayStr, mood }];
    });
  };

  const logSleep = () => {
    if (!sleepInput) return;
    setSleepLogs(prev => {
      const filtered = prev.filter(s => s.date !== todayStr);
      return [...filtered, { date: todayStr, hours: parseFloat(sleepInput), restedness: 3 }];
    });
  };

  const logEnergy = (e) => {
    setEnergyInput(e);
    setMetabolicLogs(prev => {
      const filtered = prev.filter(m => m.date !== todayStr);
      return [...filtered, { date: todayStr, energy: e, hunger: 3, cravings: false, brainFog: false }];
    });
  };

  const logPeriod = () => {
    if (!periodStarted) {
      setPeriodLogs(prev => [...prev, { startDate: todayStr, endDate: '', flow: 'medium', pain: 2 }]);
      setPeriodStarted(true);
    }
  };

  return (
    <div className="card">
      <h3 style={{ color: 'var(--text-primary)', marginBottom: '16px', fontSize: '16px' }}>Today's Log</h3>

      <div className="space-y-4">
        {/* Period */}
        <div className="flex items-center justify-between">
          <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>🩸 Period started today?</span>
          <div className="flex gap-2">
            <button
              id="today-period-yes"
              onClick={logPeriod}
              style={{
                padding: '6px 14px', borderRadius: '20px', fontSize: '13px', cursor: 'pointer',
                border: `1.5px solid ${periodStarted ? 'var(--rose-400)' : 'var(--border)'}`,
                background: periodStarted ? 'var(--rose-100)' : 'transparent',
                color: periodStarted ? 'var(--rose-400)' : 'var(--text-tertiary)',
                fontWeight: '500',
              }}
            >Yes</button>
            <button
              id="today-period-no"
              style={{ padding: '6px 14px', borderRadius: '20px', fontSize: '13px', cursor: 'pointer', border: '1.5px solid var(--border)', background: 'transparent', color: 'var(--text-tertiary)' }}
            >No</button>
          </div>
        </div>

        {/* Mood */}
        <div>
          <span style={{ fontSize: '14px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>💭 How are you feeling?</span>
          <div className="flex gap-2 overflow-x-auto">
            {MOODS.map(m => (
              <button
                key={m.label}
                id={`today-mood-${m.label}`}
                onClick={() => logMood(m.label)}
                className="emoji-btn"
                style={{
                  border: `2px solid ${todayMood?.mood === m.label ? 'var(--violet-500)' : 'transparent'}`,
                  background: todayMood?.mood === m.label ? 'var(--violet-100)' : 'transparent',
                  borderRadius: '10px',
                  padding: '6px',
                  cursor: 'pointer',
                  fontSize: '22px',
                  flexShrink: 0,
                }}
                title={m.label}
              >{m.emoji}</button>
            ))}
          </div>
        </div>

        {/* Sleep */}
        <div className="flex items-center gap-3">
          <span style={{ fontSize: '14px', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>😴 Sleep hours:</span>
          <input
            id="today-sleep-input"
            type="number"
            min="0" max="24" step="0.5"
            className="input-field"
            style={{ maxWidth: '80px', padding: '8px 12px' }}
            value={sleepInput}
            onChange={e => setSleepInput(e.target.value)}
            onBlur={logSleep}
            placeholder="7"
          />
          <span style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>hrs</span>
        </div>

        {/* Energy */}
        <div>
          <span style={{ fontSize: '14px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>⚡ Energy level:</span>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map(e => (
              <button
                key={e}
                id={`today-energy-${e}`}
                onClick={() => logEnergy(e)}
                style={{
                  width: '36px', height: '36px', borderRadius: '8px',
                  border: `2px solid ${energyInput === e ? 'var(--violet-500)' : 'var(--border)'}`,
                  background: energyInput === e ? 'var(--violet-100)' : 'var(--bg-surface)',
                  color: energyInput === e ? 'var(--violet-500)' : 'var(--text-secondary)',
                  fontWeight: '600', fontSize: '14px', cursor: 'pointer', transition: 'all 0.15s',
                }}
              >{e}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== WEEKLY INSIGHT =====
function WeeklyInsight() {
  const { weeklyInsightCache, setWeeklyInsightCache, sleepLogs, moodLogs, metabolicLogs, periodLogs } = useGlobal();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const todayStr = today();
    const isFresh = weeklyInsightCache && weeklyInsightCache.date === todayStr;
    if (!isFresh) {
      fetchInsight();
    }
  }, []);

  const fetchInsight = async () => {
    setLoading(true);
    try {
      const last7 = sleepLogs.slice(-7);
      const data = await api.weeklyInsight({
        sleep: last7.map(s => s.hours),
        mood: moodLogs.slice(-7).map(m => m.mood),
        energy: metabolicLogs.slice(-7).map(m => m.energy),
        periodActive: periodLogs.some(p => p.startDate === today()),
      });
      setWeeklyInsightCache({ insight: data.insight, date: today() });
    } catch {
      // Fail silently — show fallback
    } finally {
      setLoading(false);
    }
  };

  const fallback = "Keep tracking your health daily — patterns become clearer over time. You're doing great! 🌸";
  const insight = weeklyInsightCache?.insight || fallback;

  return (
    <div style={{ background: 'var(--violet-100)', borderRadius: '14px', padding: '16px 18px', border: '0.5px solid var(--violet-500)22' }}>
      <div className="flex items-center gap-2 mb-2">
        <span style={{ fontSize: '16px' }}>✨</span>
        <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--violet-500)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Weekly Insight</span>
      </div>
      {loading ? (
        <div className="skeleton" style={{ height: '20px', borderRadius: '6px' }} />
      ) : (
        <p style={{ color: 'var(--text-primary)', fontSize: '15px', lineHeight: '1.6', margin: 0 }}>{insight}</p>
      )}
    </div>
  );
}

// ===== MYTH OF THE DAY =====
function MythOfDay() {
  const [revealed, setRevealed] = useState(false);
  const myth = MYTHS[new Date().getDate() % MYTHS.length];

  return (
    <div style={{ background: 'var(--rose-100)', borderRadius: '14px', padding: '16px 18px', border: '0.5px solid var(--rose-400)22' }}>
      <div className="flex items-center gap-2 mb-3">
        <span style={{ fontSize: '16px' }}>💡</span>
        <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--rose-400)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Myth of the Day</span>
      </div>
      <p style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: '500', marginBottom: '12px' }}>
        "{myth.statement}"
      </p>
      {!revealed ? (
        <button
          id="myth-reveal-btn"
          onClick={() => setRevealed(true)}
          style={{ background: 'none', border: '1.5px solid var(--rose-400)', color: 'var(--rose-400)', borderRadius: '10px', padding: '8px 16px', fontSize: '13px', fontWeight: '500', cursor: 'pointer' }}
        >
          Tap to reveal →
        </button>
      ) : (
        <div className="animate-fade-in">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#FDEDF0', color: '#8B1A2A', borderRadius: '8px', padding: '4px 12px', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>
            🚫 MYTH
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6' }}>{myth.explanation}</p>
        </div>
      )}
    </div>
  );
}

// ===== MYTH SWIPE CARDS =====
function MythSwipeCards() {
  const { mythScores, setMythScores } = useGlobal();
  const [current, setCurrent] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [correct, setCorrect] = useState(0);
  const cardRef = useRef(null);

  if (completed) {
    return (
      <div className="card text-center animate-fade-in">
        <div style={{ fontSize: '48px', marginBottom: '8px' }}>🎉</div>
        <h3 style={{ color: 'var(--text-primary)' }}>You got {correct}/{MYTHS.length} right!</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '16px' }}>
          Keep learning — every myth you bust helps you and others around you.
        </p>
        <button
          id="myths-restart-btn"
          className="btn-primary"
          onClick={() => { setCurrent(0); setRevealed(false); setCompleted(false); setCorrect(0); }}
        >
          Play Again
        </button>
      </div>
    );
  }

  const myth = MYTHS[current];

  const handleAnswer = (answer) => {
    // All statements are MYTHS
    const isCorrect = answer === 'MYTH';
    if (isCorrect) setCorrect(c => c + 1);
    setRevealed(true);
  };

  const handleNext = () => {
    if (current >= MYTHS.length - 1) {
      setCompleted(true);
    } else {
      setCurrent(c => c + 1);
      setRevealed(false);
    }
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span style={{ fontSize: '18px' }}>{myth.emoji}</span>
          <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Myth or Fact?</span>
        </div>
        <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>{current + 1}/{MYTHS.length}</span>
      </div>

      <p style={{ fontSize: '16px', fontWeight: '500', color: 'var(--text-primary)', marginBottom: '20px', lineHeight: '1.5' }}>
        "{myth.statement}"
      </p>

      {!revealed ? (
        <div className="flex gap-3">
          <button
            id="myth-answer-myth"
            onClick={() => handleAnswer('MYTH')}
            style={{ flex: 1, padding: '12px', borderRadius: '10px', border: '1.5px solid #EF4444', color: '#EF4444', background: '#FEF2F2', cursor: 'pointer', fontWeight: '500', fontSize: '15px' }}
          >
            🚫 Myth
          </button>
          <button
            id="myth-answer-fact"
            onClick={() => handleAnswer('FACT')}
            style={{ flex: 1, padding: '12px', borderRadius: '10px', border: '1.5px solid var(--success)', color: 'var(--success)', background: '#F0FDF4', cursor: 'pointer', fontWeight: '500', fontSize: '15px' }}
          >
            ✓ Fact
          </button>
        </div>
      ) : (
        <div className="animate-fade-in space-y-3">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#FDEDF0', color: '#8B1A2A', borderRadius: '8px', padding: '6px 14px', fontWeight: '600', fontSize: '14px' }}>
            🚫 This is a MYTH
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6' }}>{myth.explanation}</p>
          <button id="myth-next-btn" className="btn-primary w-full" onClick={handleNext}>
            {current >= MYTHS.length - 1 ? 'See results →' : 'Next →'}
          </button>
        </div>
      )}
    </div>
  );
}

// ===== HOME TAB =====
export default function HomeTab({ onGoQuiz, onGoChat }) {
  const { quizResult, userName, periodLogs } = useGlobal();
  const [retakeConfirm, setRetakeConfirm] = useState(false);

  const daysSince = getDaysSinceLastPeriod(periodLogs);
  const prediction = predictNextPeriod(periodLogs);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const handleRetakeQuiz = () => {
    if (!retakeConfirm) { setRetakeConfirm(true); return; }
    setRetakeConfirm(false);
    onGoQuiz();
  };

  return (
    <div className="content-area px-5 space-y-4 animate-fade-in">
      {/* Greeting */}
      <div className="pt-2">
        <h1 style={{ color: 'var(--text-primary)', fontSize: '24px', fontWeight: '600', marginBottom: '2px' }}>
          {greeting()}{userName ? `, ${userName}` : ''} 👋
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
          Here's your health snapshot.
        </p>
      </div>

      {/* Period info strip */}
      {daysSince !== null && (
        <div style={{ display: 'flex', gap: '12px' }}>
          <div className="card" style={{ flex: 1, padding: '12px 14px' }}>
            <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Last Period</div>
            <div style={{ fontWeight: '600', color: 'var(--text-primary)', fontSize: '18px' }}>{daysSince}d ago</div>
          </div>
          {prediction && (
            <div className="card" style={{ flex: 1, padding: '12px 14px' }}>
              <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Next Period</div>
              <div style={{ fontWeight: '600', color: 'var(--rose-400)', fontSize: '15px' }}>{formatDate(prediction.date)}</div>
            </div>
          )}
        </div>
      )}

      {/* Risk card */}
      {retakeConfirm && (
        <div className="card" style={{ borderColor: 'var(--warning)' }}>
          <p style={{ color: 'var(--text-primary)', fontWeight: '500', marginBottom: '12px' }}>
            This will replace your current quiz result. Continue?
          </p>
          <div className="flex gap-3">
            <button className="btn-primary" style={{ flex: 1, padding: '10px' }} onClick={handleRetakeQuiz}>Yes, retake</button>
            <button className="btn-ghost" style={{ flex: 1, padding: '10px' }} onClick={() => setRetakeConfirm(false)}>Cancel</button>
          </div>
        </div>
      )}
      <RiskCard quizResult={quizResult} onRetakeQuiz={handleRetakeQuiz} onGoQuiz={onGoQuiz} />

      {/* Today's logs */}
      <TodayLogs />

      {/* Weekly insight */}
      <WeeklyInsight />

      {/* Myth of the day */}
      <MythOfDay />

      {/* Myth swipe cards */}
      <div>
        <h3 style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>Myth or Fact?</h3>
        <MythSwipeCards />
      </div>

      {/* Talk to Sakhi */}
      <button
        id="home-chat-btn"
        className="btn-primary w-full"
        onClick={onGoChat}
        style={{ marginBottom: '8px' }}
      >
        💬 Talk to Sakhi
      </button>
    </div>
  );
}
