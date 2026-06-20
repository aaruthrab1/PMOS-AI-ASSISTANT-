import React from 'react';
import { Sun, Moon, Settings } from 'lucide-react';
import { useGlobal } from '../../context/GlobalContext.jsx';

const TAB_TITLES = {
  home: 'PMOS Companion',
  quiz: 'Symptom Quiz',
  tracker: 'Health Tracker',
  androgen: 'Androgen Check',
  care: 'Care & Next Steps',
  chat: 'Talk to Sakhi',
};

export default function TopHeader({ activeTab, onSettingsOpen }) {
  const { theme, setTheme } = useGlobal();

  return (
    <header
      className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-50 flex items-center justify-between px-5"
      style={{
        height: '56px',
        background: 'var(--bg-base)',
        borderBottom: '0.5px solid var(--border)',
      }}
    >
      {/* Logo + Title */}
      <div className="flex items-center gap-2">
        <div
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '8px',
            background: 'var(--violet-500)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="6" r="3" stroke="white" strokeWidth="1.5"/>
            <path d="M4 13 Q8 10 12 13" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
            <circle cx="8" cy="6" r="1" fill="white"/>
          </svg>
        </div>
        <span style={{
          fontSize: '16px',
          fontWeight: '600',
          color: 'var(--text-primary)',
          letterSpacing: '-0.3px',
        }}>
          {TAB_TITLES[activeTab] || 'PMOS Companion'}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1">
        <button
          id="dark-mode-toggle"
          onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
          className="flex items-center justify-center rounded-lg transition-all"
          style={{
            width: '36px',
            height: '36px',
            background: 'var(--bg-elevated)',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-secondary)',
          }}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark'
            ? <Sun size={16} />
            : <Moon size={16} />
          }
        </button>
        <button
          id="settings-btn"
          onClick={onSettingsOpen}
          className="flex items-center justify-center rounded-lg transition-all"
          style={{
            width: '36px',
            height: '36px',
            background: 'var(--bg-elevated)',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-secondary)',
          }}
          aria-label="Settings"
        >
          <Settings size={16} />
        </button>
      </div>
    </header>
  );
}
