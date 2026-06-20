import React, { Suspense, lazy } from 'react';
import { useTranslation } from 'react-i18next';
import { getWeekLabel } from '../../utils/dateUtils.js';
import { Disclaimer } from '../shared/Disclaimer.jsx';

const LineChart = lazy(() => import('recharts').then(m => ({ default: m.LineChart })));
const Line = lazy(() => import('recharts').then(m => ({ default: m.Line })));
const BarChart = lazy(() => import('recharts').then(m => ({ default: m.BarChart })));
const Bar = lazy(() => import('recharts').then(m => ({ default: m.Bar })));
const XAxis = lazy(() => import('recharts').then(m => ({ default: m.XAxis })));
const YAxis = lazy(() => import('recharts').then(m => ({ default: m.YAxis })));
const Tooltip = lazy(() => import('recharts').then(m => ({ default: m.Tooltip })));
const ResponsiveContainer = lazy(() => import('recharts').then(m => ({ default: m.ResponsiveContainer })));

export default function AndrogenTrends({ logs = [], onBack }) {
  const { t } = useTranslation();
  const sorted = [...logs].sort((a, b) => new Date(a.weekOf) - new Date(b.weekOf));
  const data = sorted.map(l => ({
    name: getWeekLabel(l.weekOf),
    hair: l.hair ?? 0,
    acne: l.hasAcne ? 1 : 0,
    scalp: l.scalp ?? 3,
  }));

  const acneWeeks = data.filter(d => d.acne === 1).length;

  return (
    <div className="content-area px-5 space-y-4 animate-fade-in">
      {onBack && <button onClick={onBack} style={{ background: 'none', border: 'none', color: 'var(--lavender-500)', cursor: 'pointer' }}>← {t('common.back')}</button>}
      <h2 style={{ color: 'var(--text-primary)' }}>{t('androgen.trendsTitle')}</h2>

      <div className="card">
        <h3 style={{ fontSize: '15px', marginBottom: '12px' }}>Hair fall severity</h3>
        <Suspense fallback={<div className="skeleton" style={{ height: 120 }} />}>
          <ResponsiveContainer width="100%" height={120}>
            <LineChart data={data}>
              <XAxis dataKey="name" tick={{ fontSize: 13 }} />
              <YAxis domain={[0, 2]} tick={{ fontSize: 13 }} />
              <Tooltip />
              <Line type="monotone" dataKey="hair" stroke="var(--brand-rose)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Suspense>
      </div>

      <div className="card">
        <h3 style={{ fontSize: '15px', marginBottom: '12px' }}>Acne frequency</h3>
        <Suspense fallback={<div className="skeleton" style={{ height: 120 }} />}>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={data}>
              <XAxis dataKey="name" tick={{ fontSize: 13 }} />
              <YAxis domain={[0, 1]} tick={{ fontSize: 13 }} />
              <Tooltip />
              <Bar dataKey="acne" fill="var(--rose-400)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Suspense>
      </div>

      <div className="card">
        <h3 style={{ fontSize: '15px', marginBottom: '12px' }}>Scalp oiliness</h3>
        <Suspense fallback={<div className="skeleton" style={{ height: 120 }} />}>
          <ResponsiveContainer width="100%" height={120}>
            <LineChart data={data}>
              <XAxis dataKey="name" tick={{ fontSize: 13 }} />
              <YAxis domain={[1, 5]} tick={{ fontSize: 13 }} />
              <Tooltip />
              <Line type="monotone" dataKey="scalp" stroke="var(--brand-rose-soft)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Suspense>
      </div>

      {acneWeeks >= 2 && (
        <div className="card" style={{ background: 'var(--brand-blush-mid)' }}>
          <p style={{ color: 'var(--text-primary)', fontSize: '14px', margin: 0 }}>
            Your acne breakouts have occurred in {acneWeeks} recent weeks. This can be a common hormonal pattern in PMOS.
          </p>
        </div>
      )}

      <Disclaimer />
    </div>
  );
}
