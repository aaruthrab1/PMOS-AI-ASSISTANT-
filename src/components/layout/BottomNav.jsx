import React from 'react';
import { Home, ClipboardList, TrendingUp, Activity, Heart, MessageCircle } from 'lucide-react';

const TABS = [
  { id: 'home',     label: 'Home',     Icon: Home },
  { id: 'quiz',     label: 'Quiz',     Icon: ClipboardList },
  { id: 'tracker',  label: 'Tracker',  Icon: TrendingUp },
  { id: 'androgen', label: 'Androgen', Icon: Activity },
  { id: 'care',     label: 'Care',     Icon: Heart },
  { id: 'chat',     label: 'Chat',     Icon: MessageCircle },
];

export default function BottomNav({ activeTab, onTabChange }) {
  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-50"
      style={{
        height: '64px',
        background: 'var(--bg-base)',
        borderTop: '0.5px solid var(--border)',
      }}
      aria-label="Main navigation"
    >
      <div className="flex h-full">
        {TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              id={`nav-${id}`}
              onClick={() => onTabChange(id)}
              className="flex-1 flex flex-col items-center justify-center gap-0.5 transition-all duration-200"
              style={{
                color: isActive ? 'var(--violet-500)' : 'var(--text-tertiary)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                minHeight: '44px',
              }}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon
                size={isActive ? 22 : 20}
                strokeWidth={isActive ? 2.5 : 1.8}
                style={{ transition: 'all 0.2s' }}
              />
              <span style={{
                fontSize: '10px',
                fontWeight: isActive ? '600' : '400',
                lineHeight: 1,
                transition: 'all 0.2s',
              }}>
                {label}
              </span>
              {isActive && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    width: '24px',
                    height: '2px',
                    background: 'var(--violet-500)',
                    borderRadius: '2px 2px 0 0',
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
