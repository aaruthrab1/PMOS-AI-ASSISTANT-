import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft } from 'lucide-react';
import { useGlobal } from '../../context/GlobalContext.jsx';
import { simplify } from '../../utils/languageReplace.js';
import { today } from '../../utils/dateUtils.js';
import FaceSVG from './FaceSVG.jsx';
import AndrogenTrends from './AndrogenTrends.jsx';
import { FadeUp } from '../shared/motion.jsx';
import { EmptyState, OptionCard } from '../shared/ui.jsx';
import { Disclaimer } from '../shared/Disclaimer.jsx';

const STEPS = ['hair', 'acne', 'facialHair', 'scalp', 'skin'];

function getWeekOf() {
  const d = new Date();
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d.setDate(diff));
  return monday.toISOString().split('T')[0];
}

export default function AndrogenCheckin() {
  const { t } = useTranslation();
  const { androgenLogs, setAndrogenLogs, simpleLanguage } = useGlobal();
  const [showTrends, setShowTrends] = useState(false);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    hair: 0, hasAcne: false, acneZones: [], facialHair: 'none', scalp: 3, skin: 'no',
  });

  const weekOf = getWeekOf();
  const existingThisWeek = androgenLogs.some(l => l.weekOf === weekOf);

  if (showTrends && androgenLogs.length >= 3) {
    return <AndrogenTrends logs={androgenLogs} onBack={() => setShowTrends(false)} />;
  }

  if (done) {
    return (
      <div className="content-area">
        <FadeUp>
        <div className="card text-center" style={{ padding: '32px 24px' }}>
          <EmptyState
            emoji="🌸"
            title={t('androgen.saved')}
            description={t('androgen.savedDesc')}
            action={androgenLogs.length >= 3 && (
              <button type="button" className="btn-ghost mt-2" onClick={() => setShowTrends(true)}>{t('androgen.viewTrends')}</button>
            )}
          />
        </div>
        </FadeUp>
        <FadeUp><Disclaimer /></FadeUp>
      </div>
    );
  }

  if (existingThisWeek && step === 0 && !done) {
    return (
      <div className="content-area">
        <FadeUp>
        <div className="card text-center" style={{ padding: '32px 24px' }}>
          <EmptyState
            emoji="✓"
            title={t('androgen.alreadyDone')}
            description={t('androgen.alreadyDoneDesc')}
            action={androgenLogs.length >= 3 && (
              <button type="button" className="btn-primary mt-2" onClick={() => setShowTrends(true)}>{t('androgen.viewTrendsBtn')}</button>
            )}
          />
        </div>
        </FadeUp>
        <FadeUp><Disclaimer /></FadeUp>
      </div>
    );
  }

  const current = STEPS[step];

  const save = () => {
    setAndrogenLogs(prev => {
      const filtered = prev.filter(l => l.weekOf !== weekOf);
      return [...filtered, { weekOf, ...form }];
    });
    setDone(true);
  };

  const next = () => step < STEPS.length - 1 ? setStep(s => s + 1) : save();

  return (
    <div className="content-area">
      <FadeUp>
      <div className="flex items-center mb-5">
        {step > 0 && (
          <button onClick={() => setStep(s => s - 1)} style={{ background: 'none', border: 'none', color: 'var(--lavender-500)', cursor: 'pointer', display: 'flex', alignItems: 'center', fontSize: '14px' }}>
            <ChevronLeft size={18} /> {t('common.back')}
          </button>
        )}
        <span style={{ marginLeft: 'auto', fontSize: '13px', color: 'var(--text-tertiary)' }}>
          {t('androgen.stepProgress', { current: step + 1, total: STEPS.length })}
        </span>
      </div>

      {current === 'hair' && (
        <div className="card space-y-3">
          <h2>{t('androgen.hairTitle')}</h2>
          {[
            { v: 0, l: t('androgen.hairOpt0') },
            { v: 1, l: t('androgen.hairOpt1') },
            { v: 2, l: t('androgen.hairOpt2') },
          ].map(opt => (
            <OptionCard key={opt.v} selected={form.hair === opt.v} onClick={() => { setForm(f => ({ ...f, hair: opt.v })); next(); }}>
              {opt.l}
            </OptionCard>
          ))}
        </div>
      )}

      {current === 'acne' && (
        <div className="card space-y-4">
          <h2>{t('androgen.acneTitle')}</h2>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center justify-center sm:justify-start">
              <button onClick={() => { setForm(f => ({ ...f, hasAcne: false, acneZones: [] })); next(); }}
                style={{ padding: '12px 24px', borderRadius: '10px', border: '1.5px solid var(--border)', background: 'var(--bg-surface)', cursor: 'pointer', marginRight: '8px' }}>{t('common.no')}</button>
              <button onClick={() => setForm(f => ({ ...f, hasAcne: true }))}
                style={{ padding: '12px 24px', borderRadius: '10px', border: `1.5px solid ${form.hasAcne ? 'var(--lavender-500)' : 'var(--border)'}`, background: form.hasAcne ? 'var(--lavender-100)' : 'var(--bg-surface)', cursor: 'pointer' }}>{t('common.yes')}</button>
            </div>
            {form.hasAcne && (
              <button className="btn-primary mt-3 sm:mt-0" onClick={next}>{t('common.continue')}</button>
            )}
          </div>
          {form.hasAcne && (
            <FaceSVG selectedZones={form.acneZones} onZoneClick={id => setForm(f => ({
              ...f, acneZones: f.acneZones.includes(id) ? f.acneZones.filter(z => z !== id) : [...f.acneZones, id],
            }))} />
          )}
        </div>
      )}

      {current === 'facialHair' && (
        <div className="card space-y-3">
          <h2>{t('androgen.facialHairTitle')}</h2>
          {['none', 'same', 'more'].map(v => (
            <button key={v} onClick={() => { setForm(f => ({ ...f, facialHair: v })); next(); }}
              style={{ display: 'block', width: '100%', padding: '16px', borderRadius: '14px', border: '1.5px solid var(--border)', background: 'var(--bg-surface)', cursor: 'pointer', minHeight: '56px', textAlign: 'left' }}>
              {v === 'none' ? t('androgen.facialHairNone') : v === 'same' ? t('androgen.facialHairSame') : t('androgen.facialHairMore')}</button>
          ))}
        </div>
      )}

      {current === 'scalp' && (
        <div className="card space-y-4">
          <h2>{t('androgen.scalpTitle')}</h2>
          <div className="flex justify-between text-sm" style={{ color: 'var(--text-tertiary)' }}>
            <span>{t('androgen.scalpDry')}</span><span>{t('androgen.scalpNormal')}</span><span>{t('androgen.scalpOily')}</span>
          </div>
          <input type="range" min="1" max="5" value={form.scalp} onChange={e => setForm(f => ({ ...f, scalp: parseInt(e.target.value) }))}
            style={{ width: '100%', accentColor: 'var(--lavender-500)' }} />
          <button className="btn-primary w-full" onClick={next}>{t('common.continue')}</button>
        </div>
      )}

      {current === 'skin' && (
        <div className="card space-y-3">
          <h2>{t('androgen.skinTitle')}</h2>
          <div className="card-elevated" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            {simplify(
              simpleLanguage ? t('androgen.skinHintSimple') : t('androgen.skinHintMedical'),
              simpleLanguage
            )}
          </div>
          {['no', 'maybe', 'yes'].map(v => (
            <button key={v} onClick={() => { setForm(f => ({ ...f, skin: v })); save(); }}
              style={{ display: 'block', width: '100%', padding: '16px', borderRadius: '14px', border: '1.5px solid var(--border)', background: 'var(--bg-surface)', cursor: 'pointer', minHeight: '56px', textAlign: 'left' }}>
              {v === 'no' ? t('androgen.skinNo') : v === 'maybe' ? t('androgen.skinMaybe') : t('androgen.skinYes')}</button>
          ))}
        </div>
      )}
      </FadeUp>
      <FadeUp><Disclaimer /></FadeUp>
    </div>
  );
}
