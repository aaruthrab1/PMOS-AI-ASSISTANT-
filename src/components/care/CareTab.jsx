import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGlobal } from '../../context/GlobalContext.jsx';
import { getTranslatedRiskConfig } from '../../i18n/helpers.js';
import { CLINICS, CITIES } from '../../constants/clinics.js';
import { TESTS } from '../../constants/tests.js';
import { simplify } from '../../utils/languageReplace.js';
import { Disclaimer } from '../shared/Disclaimer.jsx';
import JourneyTracker from './JourneyTracker.jsx';
import CycleVisualizer from './CycleVisualizer.jsx';
import MythDeck from './MythDeck.jsx';
import { StaggerList, FadeUp } from '../shared/motion.jsx';
import { SectionLabel } from '../shared/ui.jsx';

export default function CareTab() {
  const { t } = useTranslation();
  const { quizResult, simpleLanguage, userRegion } = useGlobal();
  const [city, setCity] = useState('mumbai');
  const [expandedTest, setExpandedTest] = useState(null);
  const [showCycle, setShowCycle] = useState(false);

  const risk = quizResult ? getTranslatedRiskConfig(t, quizResult.riskLevel) : null;
  const clinics = CLINICS[city] || [];

  const nextStepKeys = {
    low: 'care.nextSteps.low',
    moderate: 'care.nextSteps.moderate',
    high: 'care.nextSteps.high',
  };
  const step = quizResult ? { text: t(nextStepKeys[quizResult.riskLevel]), cls: `risk-${quizResult.riskLevel}` } : null;

  return (
    <div className="content-area space-y-5">
      <StaggerList className="space-y-5">
      {step && (
        <FadeUp>
        <div className={`card ${step.cls}`} style={{ border: 'none', padding: '24px' }}>
          <SectionLabel>{t('care.whatNext')}</SectionLabel>
          <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.65 }}>{step.text}</p>
        </div>
        </FadeUp>
      )}

      <FadeUp>
        <div className="card home-region-tip" style={{ borderLeft: '4px solid var(--border-strong)' }}>
          <SectionLabel>{t('care.regionWellness')}</SectionLabel>
          <p style={{ margin: '0 0 8px', fontSize: '14px', lineHeight: 1.6 }}>
            {t(`regionContent.${userRegion}.wellnessTip`)}
          </p>
          <SectionLabel style={{ marginTop: '12px' }}>{t('care.regionCare')}</SectionLabel>
          <p style={{ margin: '0 0 8px', fontSize: '14px', lineHeight: 1.6 }}>
            {t(`regionContent.${userRegion}.careTip`)}
          </p>
          <span className="tag" style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>
            {t('care.regionFoods')}: {t(`regionContent.${userRegion}.foods`)}
          </span>
        </div>
      </FadeUp>

      <FadeUp><JourneyTracker /></FadeUp>

      <FadeUp><MythDeck /></FadeUp>

      <FadeUp>
      <button type="button" className="btn-ghost w-full" onClick={() => setShowCycle(!showCycle)}>
        {showCycle ? t('common.hide') : t('common.see')} {t('care.cycleCompare')}
      </button>
      </FadeUp>
      {showCycle && <FadeUp><CycleVisualizer /></FadeUp>}

      <FadeUp>
      <div className="card">
        <SectionLabel>{t('care.findClinic')}</SectionLabel>
        <select className="input-field mb-3" value={city} onChange={e => setCity(e.target.value)}>
          {CITIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
        {clinics.map((c, i) => (
          <div key={i} className="card-elevated mb-2">
            <div style={{ fontWeight: '600' }}>{c.name}</div>
            <div style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>{c.area}</div>
            <div className="flex flex-wrap items-center justify-between mt-2">
              <div className="flex flex-wrap">
                {c.tags.map(tag => <span key={tag} className="tag mr-1" style={{ background: 'var(--brand-blush-mid)', color: 'var(--rose-500)' }}>{tag}</span>)}
              </div>
              <a href={c.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '8px 14px', fontSize: '13px', textDecoration: 'none' }}>{t('care.getDirections')}</a>
            </div>
          </div>
        ))}
      </div>
      </FadeUp>

      <FadeUp>
      <div className="card">
        <SectionLabel>{t('care.recommendedTests')}</SectionLabel>
        {TESTS.map(test => (
          <div key={test.id} className="mb-2">
            <button onClick={() => setExpandedTest(expandedTest === test.id ? null : test.id)} className="w-full text-left" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px 0' }}>
              <div style={{ fontWeight: '500' }}>{simplify(test.name, simpleLanguage)}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{simplify(test.simpleChecks || test.checks, simpleLanguage)}</div>
            </button>
            {expandedTest === test.id && <p style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>{simplify(test.detail, simpleLanguage)}</p>}
          </div>
        ))}
      </div>
      </FadeUp>

      <FadeUp><Disclaimer /></FadeUp>
      </StaggerList>
    </div>
  );
}
