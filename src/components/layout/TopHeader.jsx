import React from 'react';
import { useTranslation } from 'react-i18next';
import { Sun, Moon, Settings } from 'lucide-react';
import { useGlobal } from '../../context/GlobalContext.jsx';
import LanguagePill from '../shared/LanguagePill.jsx';

export default function TopHeader({ activeTab, onSettingsOpen }) {
  const { theme, setTheme } = useGlobal();
  const { t } = useTranslation();

  return (
    <header className="glass-header">
      <div className="flex items-center gap-3">
        <div className="logo-mark">
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="6" r="3" stroke="white" strokeWidth="1.5" />
            <path d="M4 13 Q8 10 12 13" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            <circle cx="8" cy="6" r="1" fill="white" />
          </svg>
        </div>
        <span style={{
          fontSize: '17px',
          fontWeight: '700',
          color: 'var(--text-primary)',
          letterSpacing: '-0.4px',
        }}>
          {t(`header.titles.${activeTab}`, { defaultValue: t('app.name') })}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <LanguagePill onClick={onSettingsOpen} />
        <button
          id="dark-mode-toggle"
          type="button"
          onClick={() => setTheme(th => th === 'dark' ? 'light' : 'dark')}
          className="header-icon-btn"
          aria-label={theme === 'dark' ? t('header.switchLight') : t('header.switchDark')}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button
          id="settings-btn"
          type="button"
          onClick={onSettingsOpen}
          className="header-icon-btn"
          aria-label={t('header.settings')}
        >
          <Settings size={18} />
        </button>
      </div>
    </header>
  );
}
