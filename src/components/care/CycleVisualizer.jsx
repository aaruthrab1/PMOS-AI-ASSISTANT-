import React, { useState } from 'react';

const PHASES = {
  typical: [
    { id: 'menstrual', label: 'Menstrual', days: '1–5', color: 'var(--rose-100)', tip: 'Your period. The lining sheds and a new cycle begins.' },
    { id: 'follicular', label: 'Follicular', days: '6–13', color: 'var(--lavender-100)', tip: 'An egg grows in your ovary. Energy often rises.' },
    { id: 'ovulation', label: 'Ovulation', days: '14', color: 'var(--brand-rose)', tip: 'Your body releases an egg. You may feel more energetic.' },
    { id: 'luteal', label: 'Luteal', days: '15–28', color: 'var(--brand-blush-mid)', tip: 'After ovulation, hormones shift. Some feel bloated or moody.' },
  ],
  pmos: [
    { id: 'menstrual', label: 'Menstrual', days: '1–7', color: 'var(--rose-100)', tip: 'Periods may be irregular — longer gaps between cycles are common.' },
    { id: 'follicular', label: 'Follicular', days: '8–20+', color: 'var(--lavender-100)', tip: 'This phase can last longer. The egg may take longer to mature.' },
    { id: 'ovulation', label: 'Ovulation', days: 'Delayed?', color: 'var(--brand-rose)', tip: 'In PMOS, the egg sometimes does not release on time, which is why periods can be unpredictable.' },
    { id: 'luteal', label: 'Luteal', days: 'Variable', color: 'var(--brand-blush-mid)', tip: 'Androgen symptoms like acne or fatigue may show up more in this phase.' },
  ],
};

function Timeline({ title, days, phases, type = 'typical' }) {
  const [tip, setTip] = useState(null);

  return (
    <div className="card flex-1">
      <h3 style={{ fontSize: '15px' }}>{title}</h3>
      <p style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>{days}-day cycle</p>
      <div style={{ display: 'flex', height: 32, borderRadius: 8, overflow: 'hidden', margin: '12px 0' }}>
        {phases.map(p => (
          <button key={p.id} onClick={() => setTip(p)} style={{ flex: p.id === 'ovulation' ? 0.5 : 1, background: p.color, border: 'none', cursor: 'pointer', minWidth: 20 }} aria-label={p.label} />
        ))}
      </div>
      <div className="flex flex-wrap" style={{ alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
        {phases.map(p => (
          <span key={p.id} style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>{p.label} ({p.days})</span>
        ))}
      </div>
      {type === 'pmos' && <p style={{ fontSize: '13px', color: 'var(--text-tertiary)', marginTop: 8 }}>🌿 Hair · 🫧 Acne · ⚡ Energy may vary by phase</p>}
      {tip && (
        <div className="card-elevated mt-3 animate-fade-in">
          <strong>{tip.label}</strong>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '4px 0 0' }}>{tip.tip}</p>
        </div>
      )}
    </div>
  );
}

export default function CycleVisualizer() {
  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <Timeline title="Typical cycle" days={28} phases={PHASES.typical} type="typical" />
        <Timeline title="PMOS pattern" days="38–45" phases={PHASES.pmos} type="pmos" />
      </div>
      <p style={{ fontSize: '13px', color: 'var(--text-tertiary)', textAlign: 'center' }}>Tap any phase to learn more. For awareness only.</p>
    </div>
  );
}
