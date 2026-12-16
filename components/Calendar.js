'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from '../lang/LanguageProvider';

function sameDay(a, b) {
  return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export default function Calendar() {
  const { t } = useLanguage();
  const locale = t.calendar.locale;
  const [today, setToday] = useState(null);
  const [view, setView] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const now = new Date();
    const current = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    setToday(current);
    setView({ year: current.getFullYear(), month: current.getMonth() });
    setSelected(current);
  }, []);

  if (!view) {
    return (
      <section className="calendar" aria-label={t.calendar.label}>
        <p className="calendar-selected">{t.calendar.loading}</p>
      </section>
    );
  }

  const { year, month } = view;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const cells = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  const title = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(new Date(year, month, 1));
  const selectedLabel = selected
    ? new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(selected)
    : '';

  function move(delta) {
    setView((current) => {
      const next = new Date(current.year, current.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  }

  function goToday() {
    setView({ year: today.getFullYear(), month: today.getMonth() });
    setSelected(today);
  }

  return (
    <section className="calendar" aria-label={t.calendar.label}>
      <div className="calendar-head">
        <h2 className="calendar-title" aria-live="polite">{title}</h2>
        <div className="calendar-nav">
          <button type="button" onClick={() => move(-1)} aria-label={t.calendar.prevMonth}><span aria-hidden="true">‹</span></button>
          <button type="button" onClick={() => move(1)} aria-label={t.calendar.nextMonth}><span aria-hidden="true">›</span></button>
        </div>
      </div>
      <div className="calendar-week" aria-hidden="true">
        {t.calendar.weekdays.map((day) => <span key={day}>{day}</span>)}
      </div>
      <div className="calendar-grid">
        {cells.map((day, index) => {
          if (!day) return <span key={`empty-${index}`} className="calendar-empty-cell" aria-hidden="true" />;
          const date = new Date(year, month, day);
          const dayOfWeek = date.getDay();
          const className = [
            'calendar-day',
            dayOfWeek === 6 ? 'is-weekend' : '',
            dayOfWeek === 0 ? 'is-sunday' : '',
            sameDay(date, today) ? 'is-today' : '',
            sameDay(date, selected) ? 'is-selected' : '',
          ].filter(Boolean).join(' ');
          return (
            <button
              key={day}
              type="button"
              className={className}
              aria-pressed={sameDay(date, selected)}
              aria-current={sameDay(date, today) ? 'date' : undefined}
              aria-label={new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(date)}
              onClick={() => setSelected(date)}
            >
              {day}
            </button>
          );
        })}
      </div>
      <p className="calendar-selected" aria-live="polite">{selectedLabel}</p>
      <button type="button" className="calendar-today" onClick={goToday}>{t.calendar.today}</button>
    </section>
  );
}
