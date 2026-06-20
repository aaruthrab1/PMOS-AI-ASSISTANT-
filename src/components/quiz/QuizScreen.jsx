import React, { useState } from 'react';
import { ChevronLeft, Check } from 'lucide-react';
import { ProgressBar } from '../shared/ProgressBar.jsx';
import { Disclaimer } from '../shared/Disclaimer.jsx';
import { calculateScore, getRiskConfig } from '../../utils/scoring.js';
import { useGlobal } from '../../context/GlobalContext.jsx';
import { api } from '../../api/client.js';
import { generateDoctorReport } from '../../utils/pdfGenerator.js';
import { formatDate, today } from '../../utils/dateUtils.js';

// ===== QUESTION DEFINITIONS =====
const QUESTIONS = {
  q1: {
    id: 'q1',
    text: 'How long is your usual menstrual cycle?',
    subtext: 'Count from the first day of one period to the first day of the next.',
    type: 'single',
    options: [
      { value: 'A', label: 'Less than 21 days' },
      { value: 'B', label: '21–35 days (typical range)' },
      { value: 'C', label: 'More than 35 days' },
      { value: 'D', label: 'Not sure — it varies a lot' },
    ],
  },
  q2a: {
    id: 'q2a',
    text: 'Do you experience heavy bleeding during your period?',
    type: 'single',
    options: [
      { value: 'A', label: 'Yes, it can be quite heavy' },
      { value: 'B', label: 'No, it\'s usually light or moderate' },
    ],
  },
  q2b: {
    id: 'q2b',
    text: 'Do you notice any of these between periods?',
    type: 'single',
    options: [
      { value: 'A', label: 'Spotting (light bleeding between periods)' },
      { value: 'B', label: 'Bloating or pelvic discomfort' },
      { value: 'C', label: 'Mood swings' },
      { value: 'D', label: 'None of these' },
    ],
  },
  q2c: {
    id: 'q2c',
    text: 'In the last 3 months, have you noticed any of these?',
    subtext: 'Select all that apply.',
    type: 'multi',
    options: [
      { value: 'hairFall',   label: 'Unusual hair fall or thinning' },
      { value: 'acne',       label: 'Acne around jaw or chin' },
      { value: 'facialHair', label: 'Unwanted facial or body hair' },
      { value: 'weightGain', label: 'Unexplained weight gain' },
      { value: 'fatigue',    label: 'Feeling tired even after a full night\'s sleep' },
    ],
  },
  q3b: {
    id: 'q3b',
    text: 'How is your energy usually?',
    type: 'single',
    options: [
      { value: 'A', label: 'Always tired, even when I sleep enough' },
      { value: 'B', label: 'Sometimes low, but okay' },
      { value: 'C', label: 'Generally fine' },
    ],
  },
  q3c: {
    id: 'q3c',
    text: 'How is your energy usually?',
    type: 'single',
    options: [
      { value: 'A', label: 'Always tired, even when I sleep enough' },
      { value: 'B', label: 'Sometimes low, but okay' },
      { value: 'C', label: 'Generally fine' },
    ],
  },
  sleep: {
    id: 'sleep',
    text: 'How is your sleep most nights?',
    type: 'single',
    options: [
      { value: 'A', label: 'Less than 6 hours — I don\'t sleep enough' },
      { value: 'B', label: '6–8 hours — feels about right' },
      { value: 'C', label: 'More than 8 hours but still feel tired' },
      { value: 'D', label: 'Fine — sleep doesn\'t feel like an issue' },
    ],
  },
  conditions: {
    id: 'conditions',
    text: 'Have you ever been told you have any of these?',
    subtext: 'Select all that apply.',
    type: 'multi',
    options: [
      { value: 'pcos',    label: 'PCOS or PMOS' },
      { value: 'thyroid', label: 'Thyroid issues' },
      { value: 'insulin', label: 'Insulin resistance' },
      { value: 'none',    label: 'None of these' },
      { value: 'unsure',  label: 'Not sure' },
    ],
  },
  duration: {
    id: 'duration',
    text: 'How long have you had these symptoms?',
    type: 'single',
    options: [
      { value: 'A', label: 'Less than 6 months' },
      { value: 'B', label: '6 months to 1 year' },
      { value: 'C', label: 'More than 1 year' },
    ],
  },
  impact: {
    id: 'impact',
    text: 'How much do these symptoms affect your daily life?',
    subtext: '1 = barely noticeable, 5 = significantly affecting me',
    type: 'scale',
    min: 1, max: 5,
  },
};

// Flow map
function getNextQuestion(currentId, answers) {
  if (currentId === 'q1') {
    if (answers.q1 === 'A') return 'q2a';
    if (answers.q1 === 'B') return 'q2b';
    return 'q2c'; // C or D
  }
  if (currentId === 'q2a') return 'sleep';
  if (currentId === 'q2b') return 'q3b';
  if (currentId === 'q3b') return 'sleep';
  if (currentId === 'q2c') return 'q3c';
  if (currentId === 'q3c') return 'sleep';
  if (currentId === 'sleep') return 'conditions';
  if (currentId === 'conditions') {
    const hasAndrogen = Array.isArray(answers.q2c) && answers.q2c.length > 0;
    return hasAndrogen ? 'duration' : 'impact';
  }
  if (currentId === 'duration') return 'impact';
  if (currentId === 'impact') return 'RESULT';
  return 'RESULT';
}

function getFlowLength(answers) {
  // Estimate: q1 → q2x → q3x → sleep → conditions → (duration) → impact
  const hasAndrogen = Array.isArray(answers.q2c) && answers.q2c.length > 0;
  return hasAndrogen ? 8 : 7;
}

// ===== RESULT SCREEN =====
function QuizResult({ answers, onRetake, onGoTracker }) {
  const { score, riskLevel, flaggedSymptoms } = calculateScore(answers);
  const { label, summary, className, emoji } = getRiskConfig(riskLevel);
  const { setQuizResult, quizResult, periodLogs, userName } = useGlobal();

  const [storyLoading, setStoryLoading] = useState(false);
  const [healthStory, setHealthStory] = useState(null);
  const [storyError, setStoryError] = useState(null);
  const [pdfLoading, setPdfLoading] = useState(false);

  // Save result on mount
  React.useEffect(() => {
    const result = { score, riskLevel, flaggedSymptoms, date: today() };
    setQuizResult(result);
  }, []);

  const handleGenerateStory = async () => {
    setStoryLoading(true);
    setStoryError(null);
    try {
      const data = await api.healthStory({
        quizResult: { score, riskLevel, flaggedSymptoms },
        periodLogs: periodLogs.slice(-6),
      });
      setHealthStory(data.story);
    } catch (e) {
      setStoryError('Unable to generate report right now. Please check your connection and try again.');
    } finally {
      setStoryLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    setPdfLoading(true);
    try {
      await generateDoctorReport({ healthStory, quizResult: { score, riskLevel, flaggedSymptoms }, periodLogs, userName });
    } catch (e) {
      console.error('PDF error:', e);
    } finally {
      setPdfLoading(false);
    }
  };

  return (
    <div className="animate-fade-in px-5 py-6 space-y-5">
      <div className="text-center mb-2">
        <div style={{ fontSize: '48px', marginBottom: '8px' }}>{emoji}</div>
        <h1 style={{ color: 'var(--text-primary)', marginBottom: '6px' }}>Your Result</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
          Based on {Object.keys(answers).length} questions answered
        </p>
      </div>

      {/* Risk Card */}
      <div className={`card ${className}`} style={{ border: 'none', padding: '20px' }}>
        <div className="flex items-center gap-3 mb-3">
          <span style={{ fontSize: '22px', fontWeight: '700' }}>{label} Pattern</span>
          <span className="pill" style={{ background: 'rgba(255,255,255,0.3)', color: 'inherit', fontSize: '13px' }}>
            Score: {score}
          </span>
        </div>
        <p style={{ fontSize: '15px', lineHeight: '1.6', opacity: 0.9, marginBottom: '12px' }}>
          {summary}
        </p>
        {flaggedSymptoms.length > 0 && (
          <>
            <p style={{ fontSize: '13px', fontWeight: '500', opacity: 0.8, marginBottom: '8px' }}>
              You show {flaggedSymptoms.length} of 7 common PMOS patterns:
            </p>
            <div className="flex flex-wrap gap-2">
              {flaggedSymptoms.map(s => (
                <span key={s} className="tag" style={{ background: 'rgba(255,255,255,0.25)', color: 'inherit', fontSize: '12px' }}>
                  {s}
                </span>
              ))}
            </div>
          </>
        )}
      </div>

      {/* AI Story Section */}
      {!healthStory ? (
        <div className="card">
          <div className="flex items-center gap-3 mb-3">
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--violet-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>📋</div>
            <div>
              <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>Doctor Report</div>
              <div style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>AI-generated health summary for your visit</div>
            </div>
          </div>
          {storyError && <p style={{ color: 'var(--danger)', fontSize: '13px', marginBottom: '12px' }}>{storyError}</p>}
          <button
            id="generate-report-btn"
            className="btn-primary w-full"
            onClick={handleGenerateStory}
            disabled={storyLoading}
          >
            {storyLoading ? (
              <span className="flex items-center gap-2 justify-center">
                <span style={{ display: 'inline-block', width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.3)', borderTop: '2px solid white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                Preparing your report...
              </span>
            ) : 'Generate My Doctor Report'}
          </button>
        </div>
      ) : (
        <div className="card space-y-4">
          <div className="flex items-center justify-between">
            <h3 style={{ color: 'var(--text-primary)', margin: 0 }}>Your Health Summary</h3>
            <span className="pill" style={{ background: 'var(--violet-100)', color: 'var(--violet-500)' }}>AI Generated</span>
          </div>
          <div style={{ whiteSpace: 'pre-wrap', fontSize: '14px', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
            {healthStory.split('\n').map((line, i) => {
              const isHeader = line.match(/^\(?[0-9]\)|^##/);
              return (
                <p key={i} style={{ margin: '4px 0', fontWeight: isHeader ? '600' : '400', color: isHeader ? 'var(--violet-500)' : 'var(--text-secondary)' }}>
                  {line}
                </p>
              );
            })}
          </div>
          <button
            id="download-pdf-btn"
            className="btn-primary w-full"
            onClick={handleDownloadPDF}
            disabled={pdfLoading}
          >
            {pdfLoading ? 'Preparing PDF...' : '⬇ Download PDF Report'}
          </button>
        </div>
      )}

      {/* CTAs */}
      <div className="space-y-3">
        <button id="quiz-go-tracker-btn" className="btn-ghost w-full" onClick={onGoTracker}>
          Start Tracking My Health
        </button>
        <button id="quiz-retake-btn" onClick={onRetake} style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', fontSize: '14px', cursor: 'pointer', width: '100%', padding: '8px' }}>
          Retake Quiz
        </button>
      </div>

      <Disclaimer />
    </div>
  );
}

// ===== MAIN QUIZ SCREEN =====
export default function QuizScreen({ onComplete, onGoTracker }) {
  const [currentId, setCurrentId] = useState('q1');
  const [answers, setAnswers] = useState({});
  const [history, setHistory] = useState(['q1']);
  const [pendingNext, setPendingNext] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const question = QUESTIONS[currentId];
  const totalSteps = getFlowLength(answers);
  const stepIndex = history.length;

  const handleAnswer = (value) => {
    const newAnswers = { ...answers, [currentId]: value };
    setAnswers(newAnswers);

    const next = getNextQuestion(currentId, newAnswers);
    if (next === 'RESULT') {
      setAnswers(newAnswers);
      setShowResult(true);
    } else if (question.type === 'single' || question.type === 'scale') {
      // auto-advance for single select after short delay
      setTimeout(() => {
        setHistory(h => [...h, next]);
        setCurrentId(next);
      }, 300);
    }
  };

  const handleMultiToggle = (val) => {
    const current = Array.isArray(answers[currentId]) ? answers[currentId] : [];
    const updated = current.includes(val)
      ? current.filter(v => v !== val)
      : [...current, val];
    setAnswers(a => ({ ...a, [currentId]: updated }));
  };

  const handleMultiNext = () => {
    const newAnswers = { ...answers };
    if (!newAnswers[currentId]) newAnswers[currentId] = [];
    const next = getNextQuestion(currentId, newAnswers);
    if (next === 'RESULT') {
      setAnswers(newAnswers);
      setShowResult(true);
    } else {
      setHistory(h => [...h, next]);
      setCurrentId(next);
      setAnswers(newAnswers);
    }
  };

  const handleBack = () => {
    if (history.length <= 1) return;
    const prev = history[history.length - 2];
    setHistory(h => h.slice(0, -1));
    setCurrentId(prev);
  };

  const handleRetake = () => {
    setCurrentId('q1');
    setAnswers({});
    setHistory(['q1']);
    setShowResult(false);
  };

  if (showResult) {
    return <QuizResult answers={answers} onRetake={handleRetake} onGoTracker={onGoTracker} />;
  }

  const currentAnswers = answers[currentId];
  const isMulti = question.type === 'multi';
  const isScale = question.type === 'scale';

  return (
    <div className="flex flex-col min-h-screen" style={{ background: 'var(--bg-base)' }}>
      {/* Progress bar */}
      <div style={{ padding: '0 20px', paddingTop: '4px' }}>
        <ProgressBar value={stepIndex} max={totalSteps} />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px' }}>
          <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>Question {stepIndex} of {totalSteps}</span>
          <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>{Math.round((stepIndex / totalSteps) * 100)}% done</span>
        </div>
      </div>

      {/* Back button */}
      <div className="px-5 pt-2">
        <button
          id="quiz-back-btn"
          onClick={handleBack}
          disabled={history.length <= 1}
          style={{
            background: 'none',
            border: 'none',
            cursor: history.length <= 1 ? 'not-allowed' : 'pointer',
            color: history.length <= 1 ? 'var(--text-tertiary)' : 'var(--violet-500)',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '14px',
            padding: '8px 0',
            opacity: history.length <= 1 ? 0.4 : 1,
          }}
        >
          <ChevronLeft size={18} /> Back
        </button>
      </div>

      {/* Question */}
      <div className="px-5 pt-4 pb-6 animate-fade-in flex-1">
        <h2 style={{ color: 'var(--text-primary)', marginBottom: '8px', fontSize: '22px', fontWeight: '600' }}>
          {question.text}
        </h2>
        {question.subtext && (
          <p style={{ color: 'var(--text-tertiary)', fontSize: '14px', marginBottom: '24px' }}>
            {question.subtext}
          </p>
        )}
        {!question.subtext && <div style={{ height: '24px' }} />}

        {/* Scale question */}
        {isScale && (
          <div className="space-y-4">
            <div className="flex justify-between mb-2" style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>
              <span>1 — Barely noticeable</span>
              <span>5 — Significantly</span>
            </div>
            <div className="flex gap-3 justify-center">
              {[1, 2, 3, 4, 5].map(n => (
                <button
                  key={n}
                  id={`scale-${n}`}
                  onClick={() => handleAnswer(n)}
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '12px',
                    border: `2px solid ${currentAnswers === n ? 'var(--violet-500)' : 'var(--border)'}`,
                    background: currentAnswers === n ? 'var(--violet-100)' : 'var(--bg-surface)',
                    color: currentAnswers === n ? 'var(--violet-500)' : 'var(--text-primary)',
                    fontSize: '20px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Single / Multi select */}
        {!isScale && (
          <div className="space-y-3">
            {question.options.map(opt => {
              const isSelected = isMulti
                ? (Array.isArray(currentAnswers) && currentAnswers.includes(opt.value))
                : currentAnswers === opt.value;
              return (
                <button
                  key={opt.value}
                  id={`quiz-opt-${opt.value}`}
                  onClick={() => isMulti ? handleMultiToggle(opt.value) : handleAnswer(opt.value)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: '16px 18px',
                    borderRadius: '14px',
                    border: `1.5px solid ${isSelected ? 'var(--violet-500)' : 'var(--border)'}`,
                    background: isSelected ? 'var(--violet-100)' : 'var(--bg-surface)',
                    color: isSelected ? 'var(--violet-500)' : 'var(--text-primary)',
                    fontSize: '15px',
                    fontWeight: isSelected ? '500' : '400',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                    minHeight: '56px',
                  }}
                >
                  <span>{opt.label}</span>
                  {isSelected && <Check size={18} />}
                </button>
              );
            })}

            {isMulti && (
              <button
                id="quiz-multi-next-btn"
                className="btn-primary w-full mt-4"
                onClick={handleMultiNext}
              >
                Continue →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
