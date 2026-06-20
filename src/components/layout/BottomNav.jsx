import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Home, ClipboardList, TrendingUp, Activity, Heart, MessageCircle } from 'lucide-react';

const TABS = [
  { id: 'home', labelKey: 'nav.home', Icon: Home },
  { id: 'quiz', labelKey: 'nav.quiz', Icon: ClipboardList },
  { id: 'tracker', labelKey: 'nav.tracker', Icon: TrendingUp },
  { id: 'androgen', labelKey: 'nav.androgen', Icon: Activity },
  { id: 'care', labelKey: 'nav.care', Icon: Heart },
  { id: 'chat', labelKey: 'nav.chat', Icon: MessageCircle },
];

export default function BottomNav({ activeTab, onTabChange }) {
  const { t } = useTranslation();

  return (
    <div className="float-nav-wrap">
      <nav className="float-nav" aria-label="Main navigation">
        {TABS.map(({ id, labelKey, Icon }) => {
          const isActive = activeTab === id;
          const label = t(labelKey);
          return (
            <button
              key={id}
              id={`nav-${id}`}
              type="button"
              onClick={() => onTabChange(id)}
              className={`float-nav-btn ${isActive ? 'float-nav-btn-active' : ''}`}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-indicator"
                  className="float-nav-indicator"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <Icon size={isActive ? 22 : 20} strokeWidth={isActive ? 2.5 : 1.8} />
              <span className="float-nav-label">{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
