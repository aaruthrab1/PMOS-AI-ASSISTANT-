import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, Sparkles, ChevronRight, ArrowLeft,
  ClipboardList, LineChart, Stethoscope,
} from 'lucide-react';
import { useGlobal } from '../../context/GlobalContext.jsx';
import { changeLanguage } from '../../i18n/index.js';
import { LanguageGrid } from '../shared/LanguagePill.jsx';

const REGIONS = [
  { value: 'north', labelKey: 'regions.north' },
  { value: 'south', labelKey: 'regions.south' },
  { value: 'east', labelKey: 'regions.east' },
  { value: 'west', labelKey: 'regions.west' },
];

const SLIDES = [
  {
    icon: ClipboardList,
    titleKey: 'onboarding.slides.symptoms.title',
    descKey: 'onboarding.slides.symptoms.desc',
    accent: 'onboarding-illus--symptoms',
  },
  {
    icon: LineChart,
    titleKey: 'onboarding.slides.track.title',
    descKey: 'onboarding.slides.track.desc',
    accent: 'onboarding-illus--track',
  },
  {
    icon: Stethoscope,
    titleKey: 'onboarding.slides.doctor.title',
    descKey: 'onboarding.slides.doctor.desc',
    accent: 'onboarding-illus--doctor',
  },
];

const slideVariants = {
  enter: (dir) => ({ opacity: 0, x: dir > 0 ? 48 : -48 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: dir > 0 ? -48 : 48 }),
};

function ProgressDots({ total, active }) {
  return (
    <div className="onboarding-dots" role="tablist" aria-label="Progress">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={`onboarding-dot ${i === active ? 'onboarding-dot--active' : ''}`}
          role="tab"
          aria-selected={i === active}
        />
      ))}
    </div>
  );
}

function StepShell({ children, onBack, showBack = true }) {
  const { t } = useTranslation();
  return (
    <motion.div
      className="onboarding-step"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
    >
      {showBack && onBack && (
        <button type="button" className="onboarding-back" onClick={onBack} aria-label={t('common.back')}>
          <ArrowLeft size={18} />
          {t('common.back')}
        </button>
      )}
      {children}
    </motion.div>
  );
}

function WelcomeStep({ onNext }) {
  const { t } = useTranslation();
  return (
    <motion.div
      className="onboarding-step onboarding-step--welcome"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
    >
      <div className="onboarding-hero-glow" aria-hidden="true" />
      <div className="onboarding-logo-mark" aria-hidden="true">
        <Heart size={32} strokeWidth={1.75} fill="currentColor" />
      </div>
      <p className="onboarding-eyebrow">{t('app.name')}</p>
      <h1 className="onboarding-title">{t('onboarding.welcome.title')}</h1>
      <p className="onboarding-subtitle">{t('onboarding.welcome.subtitle')}</p>
      <div className="onboarding-welcome-tags">
        <span className="onboarding-tag">{t('onboarding.welcome.tagPrivate')}</span>
        <span className="onboarding-tag">{t('onboarding.welcome.tagIndia')}</span>
      </div>
      <button type="button" className="btn-primary onboarding-cta" onClick={onNext}>
        {t('onboarding.welcome.cta')}
        <ChevronRight size={18} />
      </button>
    </motion.div>
  );
}

function NameStep({ onNext, onBack }) {
  const { t } = useTranslation();
  const { setUserName } = useGlobal();
  const [name, setName] = useState('');

  return (
    <StepShell onBack={onBack}>
      <h2 className="onboarding-step-title">{t('onboarding.name.title')}</h2>
      <p className="onboarding-step-desc">{t('onboarding.name.subtitle')}</p>
      <label className="onboarding-field-label" htmlFor="onboarding-name">{t('onboarding.name.firstName')}</label>
      <input
        id="onboarding-name"
        className="input-field onboarding-input"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder={t('onboarding.name.firstNamePlaceholder')}
        autoComplete="given-name"
        maxLength={40}
        autoFocus
      />
      <button
        type="button"
        className="btn-primary onboarding-cta"
        onClick={() => {
          setUserName(name.trim());
          onNext();
        }}
        disabled={name.trim().length < 1}
      >
        {t('onboarding.name.continue')}
        <ChevronRight size={18} />
      </button>
    </StepShell>
  );
}

function LanguageStep({ onNext, onBack }) {
  const { t, i18n } = useTranslation();
  const [locale, setLocale] = useState(i18n.language);

  return (
    <StepShell onBack={onBack}>
      <h2 className="onboarding-step-title">{t('onboarding.language.title')}</h2>
      <p className="onboarding-step-desc">{t('onboarding.language.subtitle')}</p>
      <LanguageGrid value={locale} onChange={setLocale} />
      <button
        type="button"
        className="btn-primary onboarding-cta"
        onClick={() => {
          if (locale !== i18n.language) changeLanguage(locale);
          onNext();
        }}
      >
        {t('onboarding.language.continue')}
        <ChevronRight size={18} />
      </button>
    </StepShell>
  );
}

function RegionStep({ onNext, onBack }) {
  const { t } = useTranslation();
  const { setUserRegion } = useGlobal();
  const [region, setRegion] = useState('north');

  return (
    <StepShell onBack={onBack}>
      <h2 className="onboarding-step-title">{t('onboarding.region.title')}</h2>
      <p className="onboarding-step-desc">{t('onboarding.region.subtitle')}</p>
      <div className="onboarding-chip-grid onboarding-chip-grid--2">
        {REGIONS.map(r => (
          <button
            key={r.value}
            type="button"
            className={`onboarding-chip ${region === r.value ? 'onboarding-chip--active' : ''}`}
            onClick={() => setRegion(r.value)}
          >
            {t(r.labelKey)}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="btn-primary onboarding-cta"
        onClick={() => {
          setUserRegion(region);
          onNext();
        }}
      >
        {t('onboarding.region.continue')}
        <ChevronRight size={18} />
      </button>
    </StepShell>
  );
}

function SlidesStep({ onNext, onBack, onSkip }) {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const slide = SLIDES[index];
  const Icon = slide.icon;
  const isLast = index === SLIDES.length - 1;

  const goNext = () => {
    if (isLast) {
      onNext();
      return;
    }
    setDirection(1);
    setIndex(i => i + 1);
  };

  const goPrev = () => {
    if (index === 0) {
      onBack();
      return;
    }
    setDirection(-1);
    setIndex(i => i - 1);
  };

  return (
    <motion.div
      className="onboarding-step onboarding-step--slides"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="onboarding-slides-header">
        <button type="button" className="onboarding-back" onClick={goPrev} aria-label={t('common.back')}>
          <ArrowLeft size={18} />
          {t('common.back')}
        </button>
        <button type="button" className="onboarding-skip onboarding-skip--inline" onClick={onSkip}>
          {t('onboarding.slides.skip')}
        </button>
      </div>

      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={index}
          className="onboarding-slide-content"
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={`onboarding-illus ${slide.accent}`} aria-hidden="true">
            <div className="onboarding-illus-ring" />
            <div className="onboarding-illus-icon">
              <Icon size={44} strokeWidth={1.5} />
            </div>
            <Sparkles size={16} className="onboarding-illus-spark onboarding-illus-spark--1" />
            <Sparkles size={12} className="onboarding-illus-spark onboarding-illus-spark--2" />
          </div>
          <h2 className="onboarding-slide-title">{t(slide.titleKey)}</h2>
          <p className="onboarding-slide-desc">{t(slide.descKey)}</p>
        </motion.div>
      </AnimatePresence>

      <ProgressDots total={SLIDES.length} active={index} />

      <button type="button" className="btn-primary onboarding-cta" onClick={goNext}>
        {isLast ? t('onboarding.slides.finish') : t('onboarding.slides.next')}
        <ChevronRight size={18} />
      </button>
    </motion.div>
  );
}

function AssessmentStep({ onStartQuiz, onSkip }) {
  const { t } = useTranslation();
  const { userName } = useGlobal();
  const firstName = userName?.split(' ')[0] || '';

  return (
    <motion.div
      className="onboarding-step onboarding-step--assessment"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="onboarding-assessment-card">
        <div className="onboarding-illus onboarding-illus--assessment" aria-hidden="true">
          <div className="onboarding-illus-ring" />
          <div className="onboarding-illus-icon">
            <ClipboardList size={40} strokeWidth={1.5} />
          </div>
        </div>
        <h2 className="onboarding-step-title">
          {firstName
            ? t('onboarding.assessment.titleNamed', { name: firstName })
            : t('onboarding.assessment.title')}
        </h2>
        <p className="onboarding-step-desc">{t('onboarding.assessment.subtitle')}</p>
        <ul className="onboarding-assessment-list">
          <li>{t('onboarding.assessment.point1')}</li>
          <li>{t('onboarding.assessment.point2')}</li>
          <li>{t('onboarding.assessment.point3')}</li>
        </ul>
      </div>
      <button type="button" className="btn-primary onboarding-cta" onClick={onStartQuiz}>
        {t('onboarding.assessment.start')}
        <ChevronRight size={18} />
      </button>
      <button type="button" className="onboarding-skip" onClick={onSkip}>
        {t('onboarding.assessment.skip')}
      </button>
    </motion.div>
  );
}

export default function OnboardingFlow({ onComplete }) {
  const [step, setStep] = useState('welcome');
  const { completeOnboarding } = useGlobal();

  const finish = (startQuiz) => {
    completeOnboarding();
    onComplete({ startQuiz });
  };

  return (
    <div className="onboarding-shell">
      <div className="onboarding-shell-bg" aria-hidden="true" />
      <AnimatePresence mode="wait">
        {step === 'welcome' && (
          <WelcomeStep key="welcome" onNext={() => setStep('name')} />
        )}
        {step === 'name' && (
          <NameStep key="name" onNext={() => setStep('language')} onBack={() => setStep('welcome')} />
        )}
        {step === 'language' && (
          <LanguageStep key="language" onNext={() => setStep('region')} onBack={() => setStep('name')} />
        )}
        {step === 'region' && (
          <RegionStep key="region" onNext={() => setStep('slides')} onBack={() => setStep('language')} />
        )}
        {step === 'slides' && (
          <SlidesStep
            key="slides"
            onNext={() => setStep('assessment')}
            onBack={() => setStep('region')}
            onSkip={() => setStep('assessment')}
          />
        )}
        {step === 'assessment' && (
          <AssessmentStep
            key="assessment"
            onStartQuiz={() => finish(true)}
            onSkip={() => finish(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
