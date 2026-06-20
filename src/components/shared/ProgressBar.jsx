import React from 'react';

export function ProgressBar({ value, max = 100, className = '' }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={`quiz-progress-track ${className}`} role="progressbar" aria-valuenow={value} aria-valuemax={max}>
      <div className="quiz-progress-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}
