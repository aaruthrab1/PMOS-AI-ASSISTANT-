import React, { useState, Suspense, lazy, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useGlobal } from '../../context/GlobalContext.jsx';
import { today, formatDateShort, getMonthLabel, daysBetween, predictNextPeriod } from '../../utils/dateUtils.js';
import { getPeriodDateSet, getPredictedPeriodDates, moodByDate } from '../../utils/calendarUtils.js';
import { useTrackerInsights } from '../../hooks/useTrackerInsights.js';
import MonthCalendar, { PeriodCalendarLegend, MoodCalendarLegend } from './MonthCalendar.jsx';
import TrackerInsightsCard from './TrackerInsightsCard.jsx';
import { TabPill } from '../shared/ui.jsx';
import { FadeUp } from '../shared/motion.jsx';
import { MOOD_KEYS, MOOD_EMOJIS, MOOD_COLORS, normalizeMoodKey } from '../../i18n/helpers.js';
import { Disclaimer } from '../shared/Disclaimer.jsx';

const BarChart = lazy(() => import('recharts').then(m => ({ default: m.BarChart })));
const Bar = lazy(() => import('recharts').then(m => ({ default: m.Bar })));
const LineChart = lazy(() => import('recharts').then(m => ({ default: m.LineChart })));
const Line = lazy(() => import('recharts').then(m => ({ default: m.Line })));
const XAxis = lazy(() => import('recharts').then(m => ({ default: m.XAxis })));
const YAxis = lazy(() => import('recharts').then(m => ({ default: m.YAxis })));
const Tooltip = lazy(() => import('recharts').then(m => ({ default: m.Tooltip })));
const ResponsiveContainer = lazy(() => import('recharts').then(m => ({ default: m.ResponsiveContainer })));

const TRACKER_TABS = [
  { id: 'Period', labelKey: 'tracker.period' },
  { id: 'Sleep', labelKey: 'tracker.sleep' },
  { id: 'Weight', labelKey: 'tracker.weight' },
  { id: 'Mood', labelKey: 'tracker.mood' },
  { id: 'Metabolic', labelKey: 'tracker.metabolic' },
];

// ─── Period Log ───────────────────────────────
function PeriodLog() {
  const { t } = useTranslation();
  const { periodLogs, setPeriodLogs } = useGlobal();
  const [form, setForm] = useState({ startDate: today(), endDate: '', flow: 'medium', pain: 3 });
  const [saved, setSaved] = useState(false);
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());

  const periodDateSet = useMemo(() => getPeriodDateSet(periodLogs), [periodLogs]);
  const predictedDateSet = useMemo(() => getPredictedPeriodDates(periodLogs), [periodLogs]);
  const prediction = predictNextPeriod(periodLogs);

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
      <div className="card">
        <MonthCalendar
          year={viewYear}
          month={viewMonth}
          onMonthChange={(y, m) => { setViewYear(y); setViewMonth(m); }}
          mode="period"
          periodDateSet={periodDateSet}
          predictedDateSet={predictedDateSet}
          legend={<PeriodCalendarLegend />}
        />
        {prediction && (
          <p className="tracker-calendar-prediction">
            {t('tracker.calendar.predictedPeriod')}: <strong>{formatDateShort(prediction.date)}</strong>
          </p>
        )}
      </div>

      {lastCycleLen && (
        <div className={`card ${(lastCycleLen < 21 || lastCycleLen > 35) ? 'notice-warning' : ''}`}>
          <div style={{ color: 'inherit', fontWeight: '500' }}>
            <span dangerouslySetInnerHTML={{ __html: t('tracker.lastCycle', { days: lastCycleLen }) }} />
            {(lastCycleLen < 21 || lastCycleLen > 35) && (
              <span className="pill ml-2" style={{ background: 'rgba(0,0,0,0.08)', color: 'inherit', fontSize: '13px' }}>
                {t('tracker.outsideRange')}
              </span>
            )}
          </div>
          {(lastCycleLen < 21 || lastCycleLen > 35) && (
            <p style={{ fontSize: '13px', marginTop: '4px', opacity: 0.9 }}>
              {t('tracker.longerTypical')}
            </p>
          )}
        </div>
      )}

      <div className="card space-y-3">
        <h3 style={{ color: 'var(--text-primary)', marginBottom: '4px' }}>{t('tracker.logPeriod')}</h3>
        <div className="flex gap-3">
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: '13px', color: 'var(--text-tertiary)', display: 'block', marginBottom: '4px' }}>{t('tracker.startDate')}</label>
            <input type="date" className="input-field" value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: '13px', color: 'var(--text-tertiary)', display: 'block', marginBottom: '4px' }}>{t('tracker.endDate')}</label>
            <input type="date" className="input-field" value={form.endDate} onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))} />
          </div>
        </div>
        <div>
          <label style={{ fontSize: '13px', color: 'var(--text-tertiary)', display: 'block', marginBottom: '4px' }}>{t('tracker.flow')}</label>
          <div className="flex gap-2">
            {['spotting', 'light', 'medium', 'heavy'].map(f => (
              <button key={f} id={`flow-${f}`} onClick={() => setForm(v => ({ ...v, flow: f }))}
                style={{ flex: 1, padding: '8px 4px', borderRadius: '8px', fontSize: '13px', fontWeight: '500', cursor: 'pointer', minHeight: '44px', border: `1.5px solid ${form.flow === f ? 'var(--rose-500)' : 'var(--border)'}`, background: form.flow === f ? 'var(--rose-100)' : 'var(--bg-surface)', color: form.flow === f ? 'var(--rose-500)' : 'var(--text-secondary)' }}>
                {t(`tracker.flow${f.charAt(0).toUpperCase()}${f.slice(1)}`)}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label style={{ fontSize: '13px', color: 'var(--text-tertiary)', display: 'block', marginBottom: '4px' }}>{t('tracker.painLevel', { level: form.pain })}</label>
          <input type="range" min="1" max="5" value={form.pain} onChange={e => setForm(v => ({ ...v, pain: parseInt(e.target.value) }))} style={{ width: '100%', accentColor: 'var(--lavender-500)' }} />
        </div>
        <button id="period-save-btn" className="btn-primary w-full" onClick={handleSave}>
          {saved ? t('common.saved') : t('tracker.savePeriod')}
        </button>
      </div>

      {chartData.length >= 2 && (
        <div className="card">
          <h3 style={{ color: 'var(--text-primary)', marginBottom: '12px', fontSize: '15px' }}>Cycle Length (last 6 months)</h3>
          <Suspense fallback={<div className="skeleton" style={{ height: 140 }} />}>
            <ResponsiveContainer width="100%" height={140}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" tick={{ fontSize: 13, fill: 'var(--text-tertiary)' }} />
                <YAxis tick={{ fontSize: 13, fill: 'var(--text-tertiary)' }} domain={[0, 50]} />
                <Tooltip contentStyle={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: '8px', fontSize: '13px' }} />
                <Bar dataKey="length" fill="var(--brand-rose)" radius={[4, 4, 0, 0]} />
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
  const { t } = useTranslation();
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
        <div className="card notice-warning">
          <p style={{ fontWeight: '500' }}>
            {t('tracker.poorSleep')}
          </p>
          <p style={{ fontSize: '13px', opacity: 0.9 }}>
            {t('tracker.poorSleepTip')}
          </p>
        </div>
      )}

      <div className="card space-y-3">
        <h3 style={{ color: 'var(--text-primary)' }}>{t('tracker.logSleep')}</h3>
        <div>
          <label style={{ fontSize: '13px', color: 'var(--text-tertiary)', display: 'block', marginBottom: '4px' }}>{t('tracker.hoursSlept')}</label>
          <input id="sleep-hours-input" type="number" min="0" max="24" step="0.5" className="input-field" value={hours} onChange={e => setHours(e.target.value)} placeholder={t('tracker.hoursPlaceholder')} />
        </div>
        <div>
          <label style={{ fontSize: '13px', color: 'var(--text-tertiary)', display: 'block', marginBottom: '4px' }}>{t('tracker.restedFeel', { level: restedness })}</label>
          <input type="range" min="1" max="5" value={restedness} onChange={e => setRestedness(parseInt(e.target.value))} style={{ width: '100%', accentColor: 'var(--lavender-500)' }} />
        </div>
        <button id="sleep-save-btn" className="btn-primary w-full" onClick={handleSave}>{saved ? t('common.saved') : t('tracker.saveSleep')}</button>
      </div>

      {avg && (
        <div className="card" style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontSize: '28px', fontWeight: '700', color: parseFloat(avg) < 6 ? 'var(--notice-warning-text)' : 'var(--rose-500)' }}>{avg}</div>
            <div style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>avg hrs / night</div>
          </div>
        </div>
      )}

      {chartData.length > 1 && (
        <div className="card">
          <h3 style={{ color: 'var(--text-primary)', marginBottom: '12px', fontSize: '15px' }}>Sleep (last 30 days)</h3>
          <Suspense fallback={<div className="skeleton" style={{ height: 140 }} />}>
            <ResponsiveContainer width="100%" height={140}>
              <LineChart data={chartData}>
                <XAxis dataKey="name" tick={{ fontSize: 13, fill: 'var(--text-tertiary)' }} interval="preserveStartEnd" />
                <YAxis domain={[0, 12]} tick={{ fontSize: 13, fill: 'var(--text-tertiary)' }} />
                <Tooltip contentStyle={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: '8px', fontSize: '13px' }} />
                <Line type="monotone" dataKey="hours" stroke="var(--brand-rose)" strokeWidth={2} dot={false} />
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
            <label style={{ fontSize: '13px', color: 'var(--text-tertiary)', display: 'block', marginBottom: '4px' }}>Weight (kg)</label>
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
                <XAxis dataKey="name" tick={{ fontSize: 13, fill: 'var(--text-tertiary)' }} interval="preserveStartEnd" />
                <YAxis tick={{ fontSize: 13, fill: 'var(--text-tertiary)' }} domain={['dataMin - 2', 'dataMax + 2']} />
                <Tooltip contentStyle={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: '8px', fontSize: '13px' }} />
                <Line type="monotone" dataKey="weight" stroke="var(--brand-rose)" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </Suspense>
        </div>
      )}
    </div>
  );
}

// ─── Mood Log ────────────────────────────────
function MoodLog({ insights }) {
  const { t } = useTranslation();
  const { moodLogs, setMoodLogs } = useGlobal();
  const [saved, setSaved] = useState(false);
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const todayMood = moodLogs.find(m => m.date === today());
  const moodMap = useMemo(() => moodByDate(moodLogs), [moodLogs]);

  const handleMood = (moodKey) => {
    setMoodLogs(prev => {
      const filtered = prev.filter(m => m.date !== today());
      return [...filtered, { date: today(), mood: moodKey }];
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const recent = [...moodLogs].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 14);

  return (
    <div className="space-y-4 animate-fade-in">
      <TrackerInsightsCard
        insights={insights.moodPatterns}
        title={t('tracker.insights.moodTitle')}
        emptyMessage={t('tracker.insights.emptyMood')}
      />

      <div className="card">
        <MonthCalendar
          year={viewYear}
          month={viewMonth}
          onMonthChange={(y, m) => { setViewYear(y); setViewMonth(m); }}
          mode="mood"
          moodMap={moodMap}
          legend={<MoodCalendarLegend />}
        />
      </div>

      <div className="card">
        <h3 style={{ color: 'var(--text-primary)', marginBottom: '16px' }}>{t('tracker.howFeelingToday')}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
          {MOOD_KEYS.map(key => (
            <button key={key} id={`mood-${key}`} onClick={() => handleMood(key)}
              style={{ padding: '12px 8px', borderRadius: '12px', border: `2px solid ${normalizeMoodKey(todayMood?.mood) === key ? MOOD_COLORS[key] : 'var(--border)'}`, background: normalizeMoodKey(todayMood?.mood) === key ? `${MOOD_COLORS[key]}22` : 'var(--bg-surface)', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', transition: 'all 0.15s' }}>
              <span style={{ fontSize: '28px' }}>{MOOD_EMOJIS[key]}</span>
              <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>{t(`moods.${key}`)}</span>
            </button>
          ))}
        </div>
        {saved && <p style={{ color: 'var(--success)', fontSize: '13px', textAlign: 'center', marginTop: '12px' }}>{t('tracker.moodLogged')}</p>}
      </div>

      {recent.length > 0 && (
        <div className="card">
          <h3 style={{ color: 'var(--text-primary)', marginBottom: '12px', fontSize: '15px' }}>{t('tracker.recentMoods')}</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {recent.map(log => {
              const moodKey = normalizeMoodKey(log.mood);
              return (
                <div key={log.date} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '20px', background: `${MOOD_COLORS[moodKey] || '#ccc'}22`, fontSize: '13px' }}>
                  <span>{MOOD_EMOJIS[moodKey]}</span>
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
function MetabolicLog({ insights }) {
  const { t } = useTranslation();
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
      <TrackerInsightsCard
        insights={insights.correlations}
        title={t('tracker.insights.correlationTitle')}
        emptyMessage={t('tracker.insights.emptyCorrelation')}
      />

      <div className="card space-y-4">
        <h3 style={{ color: 'var(--text-primary)' }}>Today's Metabolic Check-in</h3>

        <div>
          <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>⚡ Energy: {form.energy}/5</label>
          <input type="range" min="1" max="5" value={form.energy} onChange={e => setForm(f => ({ ...f, energy: parseInt(e.target.value) }))} style={{ width: '100%', accentColor: 'var(--lavender-500)' }} />
        </div>

        <div>
          <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>🍽️ Hunger: {form.hunger}/5</label>
          <input type="range" min="1" max="5" value={form.hunger} onChange={e => setForm(f => ({ ...f, hunger: parseInt(e.target.value) }))} style={{ width: '100%', accentColor: 'var(--lavender-500)' }} />
        </div>

        <div className="flex gap-4">
          {[{ key: 'cravings', label: '🍬 Sugar cravings?' }, { key: 'brainFog', label: '🌫️ Brain fog?' }].map(({ key, label }) => (
            <button key={key} id={`metabolic-${key}`} onClick={() => setForm(f => ({ ...f, [key]: !f[key] }))}
              style={{ flex: 1, padding: '10px', borderRadius: '10px', border: `1.5px solid ${form[key] ? 'var(--lavender-500)' : 'var(--border)'}`, background: form[key] ? 'var(--lavender-100)' : 'var(--bg-surface)', color: form[key] ? 'var(--lavender-500)' : 'var(--text-secondary)', fontSize: '13px', fontWeight: '500', cursor: 'pointer', transition: 'all 0.15s' }}>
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
            <p style={{ fontSize: '13px', color: 'var(--notice-warning-text)', marginTop: '8px' }}>
              {t('tracker.lowEnergyTip')}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Main TrackerTab ──────────────────────────
export default function TrackerTab() {
  const { t } = useTranslation();
  const [activeModule, setActiveModule] = useState('Period');
  const insights = useTrackerInsights();

  return (
    <div className="content-area">
      <FadeUp>
        <div className="scroll-pills pt-1 pb-4">
          {TRACKER_TABS.map(({ id, labelKey }) => (
            <TabPill key={id} id={`tracker-tab-${id}`} active={activeModule === id} onClick={() => setActiveModule(id)}>
              {t(labelKey)}
            </TabPill>
          ))}
        </div>
      </FadeUp>

      <FadeUp>
        {activeModule === 'Period'   && <PeriodLog />}
        {activeModule === 'Sleep'    && <SleepLog />}
        {activeModule === 'Weight'   && <WeightLog />}
        {activeModule === 'Mood'     && <MoodLog insights={insights} />}
        {activeModule === 'Metabolic' && <MetabolicLog insights={insights} />}
      </FadeUp>

      <FadeUp>
        <Disclaimer />
      </FadeUp>
    </div>
  );
}
