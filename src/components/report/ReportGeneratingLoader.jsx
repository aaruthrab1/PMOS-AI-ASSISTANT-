import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Sparkles, FileText, Activity, Clock, CheckCircle2 } from 'lucide-react';

const STEPS = [
  { key: 'analyzing', icon: Activity, duration: 1200 },
  { key: 'timeline', icon: Clock, duration: 1400 },
  { key: 'narrative', icon: FileText, duration: 1600 },
  { key: 'finalizing', icon: Sparkles, duration: 1000 },
];

export default function ReportGeneratingLoader({ onComplete }) {
  const { t } = useTranslation();
  const [stepIndex, setStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let elapsed = 0;
    const total = STEPS.reduce((s, st) => s + st.duration, 0);
    const interval = setInterval(() => {
      elapsed += 50;
      setProgress(Math.min(100, (elapsed / total) * 100));
    }, 50);

    let i = 0;
    const advance = () => {
      if (i >= STEPS.length - 1) {
        setTimeout(() => onComplete?.(), 400);
        return;
      }
      i += 1;
      setStepIndex(i);
      setTimeout(advance, STEPS[i].duration);
    };
    const t0 = setTimeout(advance, STEPS[0].duration);

    return () => {
      clearInterval(interval);
      clearTimeout(t0);
    };
  }, [onComplete]);

  const CurrentIcon = STEPS[stepIndex]?.icon ?? Sparkles;

  return (
    <div className="report-loader">
      <motion.div
        className="report-loader-card"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="report-loader-ring-wrap">
          <svg className="report-loader-ring" viewBox="0 0 120 120">
            <circle className="report-loader-ring-bg" cx="60" cy="60" r="52" />
            <motion.circle
              className="report-loader-ring-fill"
              cx="60"
              cy="60"
              r="52"
              strokeDasharray={327}
              animate={{ strokeDashoffset: 327 - (327 * progress) / 100 }}
              transition={{ duration: 0.3 }}
            />
          </svg>
          <motion.div
            className="report-loader-icon"
            key={stepIndex}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          >
            <CurrentIcon size={28} strokeWidth={2} />
          </motion.div>
        </div>

        <h2 className="report-loader-title">{t('report.loader.title')}</h2>
        <p className="report-loader-sub">{t('report.loader.subtitle')}</p>

        <div className="report-loader-steps">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.key}
              className={`report-loader-step ${i <= stepIndex ? 'report-loader-step--done' : ''} ${i === stepIndex ? 'report-loader-step--active' : ''}`}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              {i < stepIndex ? (
                <CheckCircle2 size={16} className="report-loader-step-check" />
              ) : (
                <span className="report-loader-step-dot" />
              )}
              <span>{t(`report.loader.steps.${step.key}`)}</span>
            </motion.div>
          ))}
        </div>

        <div className="report-loader-bar">
          <motion.div
            className="report-loader-bar-fill"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.2 }}
          />
        </div>
      </motion.div>
    </div>
  );
}
