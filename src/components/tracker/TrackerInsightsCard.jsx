import React from 'react';
import { useTranslation } from 'react-i18next';
import { Sparkles } from 'lucide-react';

export default function TrackerInsightsCard({ insights = [], title, emptyMessage }) {
  const { t } = useTranslation();

  if (!insights.length) {
    if (!emptyMessage) return null;
    return (
      <div className="tracker-insights-card tracker-insights-card--empty">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="tracker-insights-card">
      <div className="tracker-insights-head">
        <Sparkles size={16} />
        <h4>{title || t('tracker.insights.title')}</h4>
      </div>
      <ul className="tracker-insights-list">
        {insights.map(item => (
          <li key={item.id}>{item.textKey ? t(item.textKey) : item.text}</li>
        ))}
      </ul>
    </div>
  );
}
