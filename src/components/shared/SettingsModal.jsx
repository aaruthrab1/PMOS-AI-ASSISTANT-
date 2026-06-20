import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X, User, Globe, Languages, Trash2, Sun, Moon } from 'lucide-react';
import { useGlobal } from '../../context/GlobalContext.jsx';
import { changeLanguage } from '../../i18n/index.js';
import { LanguageGrid } from './LanguagePill.jsx';

const REGIONS = [
  { value: 'north', labelKey: 'regions.north' },
  { value: 'south', labelKey: 'regions.south' },
  { value: 'east',  labelKey: 'regions.east'  },
  { value: 'west',  labelKey: 'regions.west'  },
];

export default function SettingsModal({ onClose }) {
  const { t, i18n } = useTranslation();
  const {
    userName, setUserName,
    userRegion, setUserRegion,
    theme, setTheme,
    simpleLanguage, setSimpleLanguage,
    setQuizResult, setPeriodLogs, setSleepLogs,
    setWeightLogs, setMoodLogs, setMetabolicLogs,
    setAndrogenLogs, setJourneySteps, setChatHistory,
    setMythDeckResult, setTrackerInsights,
  } = useGlobal();

  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleResetAll = () => {
    setQuizResult(null);
    setPeriodLogs([]);
    setSleepLogs([]);
    setWeightLogs([]);
    setMoodLogs([]);
    setMetabolicLogs([]);
    setAndrogenLogs([]);
    setJourneySteps([]);
    setChatHistory([]);
    setMythDeckResult(null);
    setTrackerInsights(null);
    setShowResetConfirm(false);
  };

  const handleLanguageChange = (code) => {
    changeLanguage(code);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center"
      style={{ background: 'rgba(0,0,0,0.5)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-[480px] animate-slide-up"
        style={{
          background: 'rgba(255, 251, 254, 0.95)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderRadius: '28px 28px 0 0',
          padding: '28px 24px 40px',
          maxHeight: '85vh',
          overflowY: 'auto',
          border: '1px solid var(--glass-border)',
          boxShadow: 'var(--glass-shadow-lg)',
        }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 style={{ color: 'var(--text-primary)', margin: 0 }}>{t('settings.title')}</h2>
          <button
            onClick={onClose}
            style={{ background: 'var(--bg-elevated)', border: 'none', borderRadius: '8px', padding: '8px', cursor: 'pointer', color: 'var(--text-secondary)' }}
            aria-label={t('settings.close', { defaultValue: t('common.close') })}
          >
            <X size={18} />
          </button>
        </div>

        {/* Name */}
        <section className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <User size={16} style={{ color: 'var(--lavender-500)' }} />
            <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{t('settings.yourName')}</span>
          </div>
          <input
            id="settings-name-input"
            type="text"
            className="input-field w-full"
            value={userName}
            onChange={e => setUserName(e.target.value.trimStart())}
            placeholder={t('settings.namePlaceholder')}
          />
        </section>

        {/* Language */}
        <section className="mb-6" id="settings-language">
          <div className="flex items-center gap-2 mb-3">
            <Languages size={16} style={{ color: 'var(--lavender-500)' }} />
            <div>
              <div style={{ fontWeight: '500', color: 'var(--text-primary)', fontSize: '15px' }}>{t('settings.language')}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>{t('settings.languageDesc')}</div>
            </div>
          </div>
          <LanguageGrid value={i18n.language} onChange={handleLanguageChange} />
        </section>

        {/* Region */}
        <section className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Globe size={16} style={{ color: 'var(--lavender-500)' }} />
            <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{t('settings.yourRegion')}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {REGIONS.map(r => (
              <button
                key={r.value}
                id={`region-${r.value}`}
                onClick={() => setUserRegion(r.value)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '20px',
                  border: `1.5px solid ${userRegion === r.value ? 'var(--lavender-500)' : 'var(--border)'}`,
                  background: userRegion === r.value ? 'var(--lavender-100)' : 'var(--bg-surface)',
                  color: userRegion === r.value ? 'var(--lavender-500)' : 'var(--text-secondary)',
                  fontSize: '14px',
                  fontWeight: userRegion === r.value ? '500' : '400',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                {t(r.labelKey)}
              </button>
            ))}
          </div>
        </section>

        {/* Theme */}
        <section className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {theme === 'dark' ? <Moon size={16} style={{ color: 'var(--lavender-500)' }} /> : <Sun size={16} style={{ color: 'var(--lavender-500)' }} />}
              <div>
                <div style={{ fontWeight: '500', color: 'var(--text-primary)', fontSize: '15px' }}>{t('settings.theme')}</div>
                <div style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>
                  {theme === 'dark' ? t('settings.themeDark') : t('settings.themeLight')}
                </div>
              </div>
            </div>
            <button
              id="settings-theme-toggle"
              onClick={() => setTheme(th => th === 'dark' ? 'light' : 'dark')}
              style={{
                width: '48px',
                height: '26px',
                borderRadius: '13px',
                background: theme === 'dark' ? 'var(--lavender-500)' : 'var(--border-strong)',
                border: 'none',
                cursor: 'pointer',
                position: 'relative',
                transition: 'background 0.2s',
                flexShrink: 0,
              }}
              aria-label={t('settings.toggleTheme')}
              role="switch"
              aria-checked={theme === 'dark'}
            >
              <span style={{
                position: 'absolute',
                top: '3px',
                left: theme === 'dark' ? '25px' : '3px',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                background: 'white',
                transition: 'left 0.2s',
                boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
              }} />
            </button>
          </div>
        </section>

        {/* Simple Language */}
        <section className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Languages size={16} style={{ color: 'var(--lavender-500)' }} />
              <div>
                <div style={{ fontWeight: '500', color: 'var(--text-primary)', fontSize: '15px' }}>{t('settings.simpleLanguage')}</div>
                <div style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>{t('settings.simpleLanguageDesc')}</div>
              </div>
            </div>
            <button
              id="simple-language-toggle"
              onClick={() => setSimpleLanguage(!simpleLanguage)}
              style={{
                width: '48px',
                height: '26px',
                borderRadius: '13px',
                background: simpleLanguage ? 'var(--lavender-500)' : 'var(--border-strong)',
                border: 'none',
                cursor: 'pointer',
                position: 'relative',
                transition: 'background 0.2s',
                flexShrink: 0,
              }}
              aria-label={t('settings.toggleSimple')}
              role="switch"
              aria-checked={simpleLanguage}
            >
              <span style={{
                position: 'absolute',
                top: '3px',
                left: simpleLanguage ? '25px' : '3px',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                background: 'white',
                transition: 'left 0.2s',
                boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
              }} />
            </button>
          </div>
        </section>

        <div style={{ borderTop: '0.5px solid var(--border)', margin: '8px 0 20px' }} />

        {/* Reset Data */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <Trash2 size={16} style={{ color: 'var(--danger)' }} />
            <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{t('settings.data')}</span>
          </div>
          {!showResetConfirm ? (
            <button
              id="reset-data-btn"
              onClick={() => setShowResetConfirm(true)}
              style={{
                background: 'transparent',
                border: '1.5px solid var(--danger)',
                color: 'var(--danger)',
                borderRadius: '10px',
                padding: '12px 20px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Trash2 size={16} /> {t('settings.resetData')}
            </button>
          ) : (
            <div className="card" style={{ borderColor: 'var(--danger)22' }}>
              <p style={{ color: 'var(--text-primary)', fontWeight: '500', marginBottom: '12px' }}>
                {t('settings.resetConfirm')}
              </p>
              <div className="flex gap-3">
                <button
                  id="confirm-reset-btn"
                  onClick={handleResetAll}
                  className="btn-danger"
                  style={{ flex: 1, padding: '10px' }}
                >
                  {t('settings.resetYes')}
                </button>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="btn-ghost"
                  style={{ flex: 1, padding: '10px' }}
                >
                  {t('common.cancel')}
                </button>
              </div>
            </div>
          )}
        </section>

        <div className="mt-8 text-center">
          <p style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>
            {t('settings.version')}
          </p>
          <p style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>
            {t('settings.notMedical')}
          </p>
        </div>
      </div>
    </div>
  );
}
