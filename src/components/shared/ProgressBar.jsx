import React from 'react';

export function ProgressBar({ value, max = 100, className = '' }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div
      className={className}
      style={{
        height: '3px',
        background: 'var(--border)',
        borderRadius: '2px',
        overflow: 'hidden',
      }}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemax={max}
    >
      <div
        style={{
          height: '100%',
          width: `${pct}%`,
          background: 'var(--violet-500)',
          borderRadius: '2px',
          transition: 'width 0.4s ease',
        }}
      />
    </div>
  );
}
