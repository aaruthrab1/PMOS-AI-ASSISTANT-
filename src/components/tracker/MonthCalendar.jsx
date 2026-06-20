import React from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  buildMonthGrid, shiftMonth, monthKey,
} from '../../utils/calendarUtils.js';
import { isToday } from '../../utils/dateUtils.js';
import { MOOD_EMOJIS, MOOD_COLORS, normalizeMoodKey } from '../../i18n/helpers.js';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function MonthCalendar({
  year,
  month,
  onMonthChange,
  mode = 'period',
  periodDateSet = new Set(),
  predictedDateSet = new Set(),
  moodMap = {},
  legend,
}) {
  const { i18n } = useTranslation();
  const locale = i18n.language === 'en' ? 'en-IN' : i18n.language;
  const monthLabel = new Date(year, month, 1).toLocaleDateString(locale, { month: 'long', year: 'numeric' });
  const cells = buildMonthGrid(year, month);

  const goPrev = () => {
    const next = shiftMonth(year, month, -1);
    onMonthChange(next.year, next.month);
  };

  const goNext = () => {
    const next = shiftMonth(year, month, 1);
    onMonthChange(next.year, next.month);
  };

  return (
    <div className="tracker-calendar" data-month={monthKey(year, month)}>
      <div className="tracker-calendar-nav">
        <button type="button" className="tracker-calendar-nav-btn" onClick={goPrev} aria-label="Previous month">
          <ChevronLeft size={20} />
        </button>
        <h4 className="tracker-calendar-title">{monthLabel}</h4>
        <button type="button" className="tracker-calendar-nav-btn" onClick={goNext} aria-label="Next month">
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="tracker-calendar-weekdays">
        {WEEKDAYS.map(d => (
          <span key={d} className="tracker-calendar-weekday">{d}</span>
        ))}
      </div>

      <div className="tracker-calendar-grid" role="grid" aria-label={monthLabel}>
        {cells.map((dateStr, i) => {
          if (!dateStr) {
            return <div key={`empty-${i}`} className="tracker-calendar-cell tracker-calendar-cell--empty" />;
          }

          const dayNum = parseInt(dateStr.split('-')[2], 10);
          const isPeriod = periodDateSet.has(dateStr);
          const isPredicted = predictedDateSet.has(dateStr);
          const moodKey = normalizeMoodKey(moodMap[dateStr]);
          const moodColor = moodKey ? MOOD_COLORS[moodKey] : null;

          let cellClass = 'tracker-calendar-cell';
          if (isToday(dateStr)) cellClass += ' tracker-calendar-cell--today';
          if (mode === 'period') {
            if (isPeriod) cellClass += ' tracker-calendar-cell--period';
            else if (isPredicted) cellClass += ' tracker-calendar-cell--predicted';
          }
          if (mode === 'mood' && moodKey) cellClass += ' tracker-calendar-cell--mood';

          return (
            <div
              key={dateStr}
              className={cellClass}
              role="gridcell"
              aria-label={dateStr}
              style={mode === 'mood' && moodColor ? { '--mood-color': moodColor } : undefined}
            >
              <span className="tracker-calendar-day">{dayNum}</span>
              {mode === 'mood' && moodKey && (
                <span className="tracker-calendar-mood-dot" title={moodKey}>
                  {MOOD_EMOJIS[moodKey]}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {legend}
    </div>
  );
}

export function PeriodCalendarLegend() {
  const { t } = useTranslation();
  return (
    <div className="tracker-calendar-legend">
      <span className="tracker-calendar-legend-item">
        <span className="tracker-calendar-legend-swatch tracker-calendar-legend-swatch--period" />
        {t('tracker.calendar.periodDays')}
      </span>
      <span className="tracker-calendar-legend-item">
        <span className="tracker-calendar-legend-swatch tracker-calendar-legend-swatch--predicted" />
        {t('tracker.calendar.predictedPeriod')}
      </span>
    </div>
  );
}

export function MoodCalendarLegend() {
  const { t } = useTranslation();
  return (
    <div className="tracker-calendar-legend tracker-calendar-legend--mood">
      <span className="tracker-calendar-legend-note">{t('tracker.calendar.moodLegend')}</span>
    </div>
  );
}
