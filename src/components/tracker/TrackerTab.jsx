import React, { useState, Suspense, lazy } from 'react';
import { useGlobal } from '../../context/GlobalContext.jsx';
import { today, formatDateShort, getMonthLabel, daysBetween, predictNextPeriod } from '../../utils/dateUtils.js';

const BarChart = lazy(() => import('recharts').then(m => ({ default: m.BarChart })));
const Bar = lazy(() => import('recharts').then(m => ({ default: m.Bar })));
const LineChart = lazy(() => import('recharts').then(m => ({ default: m.LineChart })));
const Line = lazy(() => import('recharts').then(m => ({ default: m.Line })));
const XAxis = lazy(() => import('recharts').then(m => ({ default: m.XAxis })));
const YAxis = lazy(() => import('recharts').then(m => ({ default: m.YAxis })));
const Tooltip = lazy(() => import('recharts').then(m => ({ default: m.Tooltip })));
const ResponsiveContainer = lazy(() => import('recharts').then(m => ({ default: m.ResponsiveContainer })));

const TABS = ['Period', 'Sleep', 'Weight', 'Mood', 'Metabolic'];

// ─── Period Log ───────────────────────────────
function PeriodLog() {
  const { periodLogs, setPeriodLogs } = useGlobal();
  const [form, setForm] = useState({ startDate: today(), endDate: '', flow: 'medium', pain: 3 });
  const [saved, setSaved] = useState(false);

  const chartData = [...periodLogs]
    .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
    .slice(-6)
    .map((p, i, arr) => ({
      name: getMonthLabel(p.startDate),
      length: i > 0 ? daysBetween(arr[i - 1].startDate, p.startDate) : 28,
    }));

  const lastLog = periodLogs.length > 0
    ? [...periodLogs].sort((a, b) => new Date(b.startDate) - new Date(a.startDate))[0]
    : null;
  const lastCycleLen = lastLog && periodLogs.length >= 2
    ? (() => {
        const sorted = [...periodLogs].sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
        return daysBetween(sorted[1].startDate, sorted[0].startDate);
      })()
    : null;

  const handleSave = () => {
    if (!form.startDate) return;
    setPeriodLogs(prev => [...prev, { ...form }]);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    setForm({ startDate: today(), endDate: '', flow: 'medium', pain: 3 });
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {lastCycleLen && (
        <div className="card" style={{ background: lastCycleLen < 21 || lastCycleLen > 35 ? 'var(--risk-moderate-bg)' : 'var(--bg-surface)' }}>
          <p style={{ color: 'var(--text-primary)', fontWeight: '500' }}>
            Your last cycle was <strong>{lastCycleLen} days</strong>
            {(lastCycleLen < 21 || lastCycleLen > 35) && (
              <span className="pill ml-2" style={{ background: 'var(--risk-moderate-bg)', color: 'var(--risk-moderate-text)', fontSize: '11px' }}>
                Outside typical range
              </span>
            )}
          </p>
          {(lastCycleLen < 21 || lastCycleLen > 35) && (
            <p style={{ fontSize: '13px', color: 'var(--risk-moderate-text)', marginTop: '4px' }}>
              Longer than typical — common in PMOS patterns. Worth mentioning to your doctor.
            </p>
          )}
        </div>
      )}

      <div className="card space-y-3">
        <h3 style={{ color: 'var(--text-primary)', marginBottom: '4px' }}>Log a Period</h3>
        <div className="flex gap-3">
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: '12px', color: 'var(--text-tertiary)', display: 'block', marginBottom: '4px' }}>Start Date</label>
            <input type="date" className="input-field" value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: '12px', color: 'var(--text-tertiary)', display: 'block', marginBottom: '4px' }}>End Date</label>
            <input type="date" className="input-field" value={form.endDate} onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))} />
          </div>
        </div>
        <div>
          <label style={{ fontSize: '12px', color: 'var(--text-tertiary)', display: 'block', marginBottom: '4px' }}>Flow</label>
          <div className="flex gap-2">
            {['spotting', 'light', 'medium', 'heavy'].map(f => (
              <button key={f} id={`flow-${f}`} onClick={() => setForm(v => ({ ...v, flow: f }))}
                style={{ flex: 1, padding: '8px 4px', borderRadius: '8px', fontSize: '12px', fontWeight: '500', cursor: 'pointer', border: `1.5px solid ${form.flow === f ? 'var(--rose-400)' : 'var(--border)'}`, background: form.flow === f ? 'var(--rose-100)' : 'var(--bg-surface)', color: form.flow === f ? 'var(--rose-400)' : 'var(--text-secondary)' }}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label style={{ fontSize: '12px', color: 'var(--text-tertiary)', display: 'block', marginBottom: '4px' }}>Pain level: {form.pain}/5</label>
          <input type="range" min="1" max="5" value={form.pain} onChange={e => setForm(v => ({ ...v, pain: parseInt(e.target.value) }))} style={{ width: '100%', accentColor: 'var(--violet-500)' }} />
        </div>
        <button id="period-save-btn" className="btn-primary w-full" onClick={handleSave}>
          {saved ? '✓ Saved!' : 'Save Period Log'}
        </button>
      </div>

      {chartData.length >= 2 && (
        <div className="card">
          <h3 style={{ color: 'var(--text-primary)', marginBottom: '12px', fontSize: '15px' }}>Cycle Length (last 6 months)</h3>
          <Suspense fallback={<div className="skeleton" style={{ height: 140 }} />}>
            <ResponsiveContainer width="100%" height={140}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} domain={[0, 50]} />
                <Tooltip contentStyle={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: '8px', fontSize: '13px' }} />
                <Bar dataKey="length" fill="var(--violet-500)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Suspense>
        </div>
      )}
    </div>
  );
}

// ─── Sleep Log ────────────────────────────────
function SleepLog() {
  const { sleepLogs, setSleepLogs } = useGlobal();
  const [hours, setHours] = useState('');
  const [restedness, setRestedness] = useState(3);
  const [saved, setSaved] = useState(false);

  const recent = [...sleepLogs].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 30);
  const avg = recent.length ? (recent.reduce((s, l) => s + (l.hours || 0), 0) / recent.length).toFixed(1) : null;
  const chartData = [...recent].reverse().map(l => ({ name: formatDateShort(l.date), hours: l.hours }));

  const last3 = recent.slice(0, 3);
  const poorSleep = last3.length === 3 && last3.every(l => l.hours < 6);

  const handleSave = () => {
    if (!hours) return;
    setSleepLogs(prev => {
      const filtered = prev.filter(s => s.date !== today());
      return [...filtered, { date: today(), hours: parseFloat(hours), restedness }];
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    setHours('');
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {poorSleep && (
        <div className="card" style={{ background: 'var(--risk-moderate-bg)', border: 'none' }}>
          <p style={{ color: 'var(--risk-moderate-text)', fontWeight: '500' }}>
            ⚠️ Poor sleep for 3+ days in a row
          </p>
          <p style={{ fontSize: '13px', color: 'var(--risk-moderate-text)', opacity: 0.85 }}>
            Poor sleep can worsen PMOS symptoms. Try to aim for 7–8 hours.
          </p>
        </div>
      )}

      <div className="card space-y-3">
        <h3 style={{ color: 'var(--text-primary)' }}>Log Tonight's Sleep</h3>
        <div>
          <label style={{ fontSize: '12px', color: 'var(--text-tertiary)', display: 'block', marginBottom: '4px' }}>Hours slept</label>
          <input id="sleep-hours-input" type="number" min="0" max="24" step="0.5" className="input-field" value={hours} onChange={e => setHours(e.target.value)} placeholder="e.g. 7.5" />
        </div>
        <div>
          <label style={{ fontSize: '12px', color: 'var(--text-tertiary)', display: 'block', marginBottom: '4px' }}>How rested did you feel? {restedness}/5</label>
          <input type="range" min="1" max="5" value={restedness} onChange={e => setRestedness(parseInt(e.target.value))} style={{ width: '100%', accentColor: 'var(--violet-500)' }} />
        </div>
        <button id="sleep-save-btn" className="btn-primary w-full" onClick={handleSave}>{saved ? '✓ Saved!' : 'Save Sleep Log'}</button>
      </div>

      {avg && (
        <div className="card" style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontSize: '28px', fontWeight: '700', color: parseFloat(avg) < 6 ? 'var(--risk-high-text)' : 'var(--violet-500)' }}>{avg}</div>
            <div style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>avg hrs / night</div>
          </div>
        </div>
      )}

      {chartData.length > 1 && (
        <div className="card">
          <h3 style={{ color: 'var(--text-primary)', marginBottom: '12px', fontSize: '15px' }}>Sleep (last 30 days)</h3>
          <Suspense fallback={<div className="skeleton" style={{ height: 140 }} />}>
            <ResponsiveContainer width="100%" height={140}>
              <LineChart data={chartData}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--text-tertiary)' }} interval="preserveStartEnd" />
                <YAxis domain={[0, 12]} tick={{ fontSize: 10, fill: 'var(--text-tertiary)' }} />
                <Tooltip contentStyle={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: '8px', fontSize: '13px' }} />
                <Line type="monotone" dataKey="hours" stroke="var(--violet-400)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </Suspense>
        </div>
      )}
    </div>
  );
}

// ─── Weight Log ───────────────────────────────
function WeightLog() {
  const { weightLogs, setWeightLogs } = useGlobal();
  const [weight, setWeight] = useState('');
  const [saved, setSaved] = useState(false);

  const sorted = [...weightLogs].sort((a, b) => new Date(a.date) - new Date(b.date));
  const chartData = sorted.map(l => ({ name: formatDateShort(l.date), weight: l.weight }));

  const trend = () => {
    if (sorted.length < 2) return null;
    const first = sorted[0].weight;
    const last = sorted[sorted.length - 1].weight;
    const diff = last - first;
    if (Math.abs(diff) < 0.5) return 'Your weight has been stable recently.';
    if (diff > 0) return 'Slight upward trend this period.';
    return 'Slight downward trend this period.';
  };

  const handleSave = () => {
    if (!weight) return;
    setWeightLogs(prev => {
      const filtered = prev.filter(w => w.date !== today());
      return [...filtered, { date: today(), weight: parseFloat(weight) }];
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    setWeight('');
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="card space-y-3">
        <h3 style={{ color: 'var(--text-primary)' }}>Log Your Weight</h3>
        <p style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>Weekly check-in recommended. We show trends, not judgements.</p>
        <div className="flex gap-2 items-end">
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: '12px', color: 'var(--text-tertiary)', display: 'block', marginBottom: '4px' }}>Weight (kg)</label>
            <input id="weight-input" type="number" step="0.1" className="input-field" value={weight} onChange={e => setWeight(e.target.value)} placeholder="e.g. 58.5" />
          </div>
          <button id="weight-save-btn" className="btn-primary" onClick={handleSave} style={{ padding: '12px 20px', flexShrink: 0 }}>{saved ? '✓' : 'Save'}</button>
        </div>
      </div>

      {trend() && <div className="card"><p style={{ color: 'var(--text-secondary)', fontSize: '15px', margin: 0 }}>{trend()}</p></div>}

      {chartData.length > 1 && (
        <div className="card">
          <h3 style={{ color: 'var(--text-primary)', marginBottom: '12px', fontSize: '15px' }}>Weight Trend</h3>
          <Suspense fallback={<div className="skeleton" style={{ height: 140 }} />}>
            <ResponsiveContainer width="100%" height={140}>
              <LineChart data={chartData}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--text-tertiary)' }} interval="preserveStartEnd" />
                <YAxis tick={{ fontSize: 10, fill: 'var(--text-tertiary)' }} domain={['dataMin - 2', 'dataMax + 2']} />
                <Tooltip contentStyle={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: '8px', fontSize: '13px' }} />
                <Line type="monotone" dataKey="weight" stroke="var(--violet-500)" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </Suspense>
        </div>
      )}
    </div>
  );
}

// ─── Mood Log ────────────────────────────────
const MOODS = [
  { emoji: '😊', label: 'Happy',     color: '#4ADE80' },
  { emoji: '😌', label: 'Calm',      color: '#60A5FA' },
  { emoji: '😰', label: 'Anxious',   color: '#FBBF24' },
  { emoji: '😢', label: 'Sad',       color: '#818CF8' },
  { emoji: '😤', label: 'Irritable', color: '#F87171' },
  { emoji: '😩', label: 'Exhausted', color: '#A78BFA' },
];

function MoodLog() {
  const { moodLogs, setMoodLogs } = useGlobal();
  const [saved, setSaved] = useState(false);
  const todayMood = moodLogs.find(m => m.date === today());

  const handleMood = (label) => {
    setMoodLogs(prev => {
      const filtered = prev.filter(m => m.date !== today());
      return [...filtered, { date: today(), mood: label }];
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const recent = [...moodLogs].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 14);

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="card">
        <h3 style={{ color: 'var(--text-primary)', marginBottom: '16px' }}>How are you feeling today?</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
          {MOODS.map(m => (
            <button key={m.label} id={`mood-${m.label}`} onClick={() => handleMood(m.label)}
              style={{ padding: '12px 8px', borderRadius: '12px', border: `2px solid ${todayMood?.mood === m.label ? m.color : 'var(--border)'}`, background: todayMood?.mood === m.label ? `${m.color}22` : 'var(--bg-surface)', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', transition: 'all 0.15s' }}>
              <span style={{ fontSize: '28px' }}>{m.emoji}</span>
              <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-secondary)' }}>{m.label}</span>
            </button>
          ))}
        </div>
        {saved && <p style={{ color: 'var(--success)', fontSize: '13px', textAlign: 'center', marginTop: '12px' }}>✓ Mood logged!</p>}
      </div>

      {recent.length > 0 && (
        <div className="card">
          <h3 style={{ color: 'var(--text-primary)', marginBottom: '12px', fontSize: '15px' }}>Recent Moods</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {recent.map(log => {
              const moodData = MOODS.find(m => m.label === log.mood);
              return (
                <div key={log.date} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '20px', background: `${moodData?.color || '#ccc'}22`, fontSize: '13px' }}>
                  <span>{moodData?.emoji}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>{formatDateShort(log.date)}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Metabolic Log ────────────────────────────
function MetabolicLog() {
  const { metabolicLogs, setMetabolicLogs } = useGlobal();
  const [form, setForm] = useState({ energy: 3, hunger: 3, cravings: false, brainFog: false });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setMetabolicLogs(prev => {
      const filtered = prev.filter(m => m.date !== today());
      return [...filtered, { date: today(), ...form }];
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const recent = [...metabolicLogs].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 7);
  const avgEnergy = recent.length ? (recent.reduce((s, l) => s + (l.energy || 0), 0) / recent.length).toFixed(1) : null;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="card space-y-4">
        <h3 style={{ color: 'var(--text-primary)' }}>Today's Metabolic Check-in</h3>

        <div>
          <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>⚡ Energy: {form.energy}/5</label>
          <input type="range" min="1" max="5" value={form.energy} onChange={e => setForm(f => ({ ...f, energy: parseInt(e.target.value) }))} style={{ width: '100%', accentColor: 'var(--violet-500)' }} />
        </div>

        <div>
          <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>🍽️ Hunger: {form.hunger}/5</label>
          <input type="range" min="1" max="5" value={form.hunger} onChange={e => setForm(f => ({ ...f, hunger: parseInt(e.target.value) }))} style={{ width: '100%', accentColor: 'var(--violet-500)' }} />
        </div>

        <div className="flex gap-4">
          {[{ key: 'cravings', label: '🍬 Sugar cravings?' }, { key: 'brainFog', label: '🌫️ Brain fog?' }].map(({ key, label }) => (
            <button key={key} id={`metabolic-${key}`} onClick={() => setForm(f => ({ ...f, [key]: !f[key] }))}
              style={{ flex: 1, padding: '10px', borderRadius: '10px', border: `1.5px solid ${form[key] ? 'var(--violet-500)' : 'var(--border)'}`, background: form[key] ? 'var(--violet-100)' : 'var(--bg-surface)', color: form[key] ? 'var(--violet-500)' : 'var(--text-secondary)', fontSize: '13px', fontWeight: '500', cursor: 'pointer', transition: 'all 0.15s' }}>
              {label}
            </button>
          ))}
        </div>

        <button id="metabolic-save-btn" className="btn-primary w-full" onClick={handleSave}>{saved ? '✓ Saved!' : 'Save Check-in'}</button>
      </div>

      {avgEnergy && (
        <div className="card">
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
            Your average energy this week: <strong style={{ color: 'var(--text-primary)' }}>{avgEnergy}/5</strong>
          </p>
          {parseFloat(avgEnergy) <= 2.5 && (
            <p style={{ fontSize: '13px', color: 'var(--risk-moderate-text)', marginTop: '8px' }}>
              💡 Your energy is low this week — a common PMOS pattern, especially before your period.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Main TrackerTab ──────────────────────────
export default function TrackerTab() {
  const [activeModule, setActiveModule] = useState('Period');

  return (
    <div className="content-area">
      <div className="scroll-pills pt-2 pb-3">
        {TABS.map(t => (
          <button key={t} id={`tracker-tab-${t}`} onClick={() => setActiveModule(t)}
            style={{ padding: '8px 18px', borderRadius: '20px', whiteSpace: 'nowrap', fontSize: '14px', fontWeight: activeModule === t ? '600' : '400', cursor: 'pointer', border: `1.5px solid ${activeModule === t ? 'var(--violet-500)' : 'var(--border)'}`, background: activeModule === t ? 'var(--violet-100)' : 'var(--bg-surface)', color: activeModule === t ? 'var(--violet-500)' : 'var(--text-secondary)', transition: 'all 0.15s', flexShrink: 0 }}>
            {t}
          </button>
        ))}
      </div>

      <div className="px-5 pb-4">
        {activeModule === 'Period'   && <PeriodLog />}
        {activeModule === 'Sleep'    && <SleepLog />}
        {activeModule === 'Weight'   && <WeightLog />}
        {activeModule === 'Mood'     && <MoodLog />}
        {activeModule === 'Metabolic' && <MetabolicLog />}
      </div>
    </div>
  );
}
