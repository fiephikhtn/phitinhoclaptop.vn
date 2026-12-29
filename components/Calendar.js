'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from '../lang/LanguageProvider';
import { useAuth } from './AuthProvider';
import { buildTimetable, validateTimetable } from '../lib/timetableModel';
import timetableFallback from '../data/timetable.json';
import '@/app/styles/calendar.css';

const TIMETABLE_API = '/api/timetable.json';

const NOTES_PREFIX = 'calendar-notes-';

// Returns true when a period's start time is later than 15:30 (e.g. "15:35 - ...").
function isLateTime(time) {
  if (typeof time !== 'string') return false;
  const start = time.split(' - ')[0].trim();
  const match = /^(\d{1,2}):(\d{2})$/.exec(start);
  if (!match) return false;
  const minutes = Number(match[1]) * 60 + Number(match[2]);
  return minutes > 15 * 60 + 30;
}

function sameDay(a, b) {
  return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function dateKey(date) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

export default function Calendar() {
  const { lang, t } = useLanguage();
  const { user } = useAuth();
  const locale = t.calendar.locale;
  const [today, setToday] = useState(null);
  const [view, setView] = useState(null);
  const [selected, setSelected] = useState(null);
  const [notes, setNotes] = useState({});
  const [noteText, setNoteText] = useState('');
  const [showTimetable, setShowTimetable] = useState(false);
  const [timetable, setTimetable] = useState(null);
  const [selectedDay, setSelectedDay] = useState('Mon');
  const [selectedClass, setSelectedClass] = useState('1');
  const notesKey = user ? `${NOTES_PREFIX}${user.id || user.email}` : null;

  useEffect(() => {
    const now = new Date();
    const current = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    setToday(current);
    setView({ year: current.getFullYear(), month: current.getMonth() });
    setSelected(current);
  }, []);

  useEffect(() => {
    if (!notesKey) {
      setNotes({});
      return;
    }
    let loaded = {};
    try {
      const raw = window.localStorage.getItem(notesKey);
      if (raw) loaded = JSON.parse(raw);
      else window.localStorage.setItem(notesKey, JSON.stringify(loaded));
    } catch (e) {
      // ignore malformed storage
    }
    setNotes(loaded);
  }, [notesKey]);

  useEffect(() => {
    if (!selected) return;
    setNoteText(notes[dateKey(selected)] || '');
  }, [selected, notes]);

  // Auto-save: persist the note per-user whenever the selected date's text changes (debounced).
  useEffect(() => {
    if (!selected || !notesKey) return undefined;
    const key = dateKey(selected);
    const current = notes[key] || '';
    if (noteText === current) return undefined;
    const timer = window.setTimeout(() => {
      const next = { ...notes };
      if (noteText.trim()) next[key] = noteText.trim();
      else delete next[key];
      setNotes(next);
      try {
        window.localStorage.setItem(notesKey, JSON.stringify(next));
      } catch (e) {
        // ignore storage errors
      }
    }, 500);
    return () => window.clearTimeout(timer);
    // Only re-run when the target date or the drafted text changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected, noteText, notesKey]);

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
  const activeTimetable = timetable || timetableFallback;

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

  function openTimetable() {
    if (!today) return;
    setView({ year: today.getFullYear(), month: today.getMonth() });
    setSelected(today);
    const dayKeys = Object.keys(timetable?.days?.en || timetableFallback.days.en);
    const todayName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][today.getDay()];
    let selectedDayValue = dayKeys.includes(todayName) ? todayName : dayKeys[0];
    setSelectedDay(selectedDayValue);

    // Fetch the timetable from the JSON API and validate it through the model.
    fetch(TIMETABLE_API)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((payload) => {
        const errors = validateTimetable(payload);
        if (errors.length) throw new Error(errors.join('; '));
        setTimetable(buildTimetable(payload));
      })
      .catch(() => {
        setTimetable(buildTimetable(timetableFallback));
      });

    setShowTimetable(true);
  }

  return (
    <section className="calendar" aria-label={t.calendar.label}>
      <p className="calendar-description">{t.calendar.description}</p>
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
          const hasNote = Boolean(notes[dateKey(date)]);
          const className = [
            'calendar-day',
            dayOfWeek === 6 ? 'is-weekend' : '',
            dayOfWeek === 0 ? 'is-sunday' : '',
            sameDay(date, today) ? 'is-today' : '',
            sameDay(date, selected) ? 'is-selected' : '',
            hasNote ? 'has-note' : '',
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
              {hasNote && <span className="calendar-note-dot" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
      {user ? (
        <div className="calendar-note">
          <label htmlFor="calendar-note-input">{t.calendar.noteLabel}</label>
          <input
            id="calendar-note-input"
            type="text"
            value={noteText}
            placeholder={t.calendar.notePlaceholder}
            onChange={(event) => setNoteText(event.target.value)}
          />
          {selected && (
            <p className="calendar-note-current" aria-live="polite">
              {notes[dateKey(selected)] ? `Note: ${notes[dateKey(selected)]}` : t.calendar.noteEmpty}
            </p>
          )}
        </div>
      ) : (
        <p className="calendar-note-current" role="note">
          {t.calendar.loginToNote}
        </p>
      )}
      {user && (
        <ul className="calendar-notes-list" aria-label={t.calendar.notesListLabel}>
          {Object.entries(notes)
            .sort(([a], [b]) => (a < b ? 1 : a > b ? -1 : 0))
            .map(([key, value]) => {
              const [yy, mm, dd] = key.split('-').map(Number);
              const label = new Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(yy, mm - 1, dd));
              return (
                <li key={key} className="calendar-notes-item">
                  <span className="calendar-notes-date">{label}</span>
                  <span className="calendar-notes-text">{value}</span>
                </li>
              );
            })}
        </ul>
      )}
      <p className="calendar-selected" aria-live="polite">{selectedLabel}</p>
      <button type="button" className="calendar-today" onClick={goToday}>{t.calendar.today}</button>
      <button type="button" className="calendar-timetable" onClick={openTimetable}>{t.calendar.viewTimetable}</button>
      {showTimetable && (
        <div className="notification-popup-backdrop" role="presentation" onClick={() => setShowTimetable(false)}>
          <div className="notification-popup timetable-popup" role="dialog" aria-modal="true" aria-label={t.calendar.timetableTitle} onClick={(event) => event.stopPropagation()}>
            <h3 className="notification-popup-title">{activeTimetable.title[lang] || activeTimetable.title.en}</h3>
            <select
              className="class-dropdown"
              aria-label={t.header.goToClass}
              value={selectedClass}
              onChange={(event) => setSelectedClass(event.target.value)}
            >
              {[1, 2, 3, 4, 5].map((id) => (
                <option key={id} value={String(id)}>{t.header.classPrefix} {id}</option>
              ))}
            </select>
            <div className="timetable-tabs" role="tablist" aria-label={t.calendar.timetableTitle}>
              {Object.keys(activeTimetable.days.en).map((day) => (
                <button
                  key={day}
                  type="button"
                  role="tab"
                  aria-selected={selectedDay === day}
                  className={`timetable-tab ${selectedDay === day ? 'is-active' : ''} ${day === 'Sun' ? 'is-sunday' : ''}`}
                  onClick={() => setSelectedDay(day)}
                >
                  {(activeTimetable.days[lang] || activeTimetable.days.en)[day]}
                </button>
              ))}
            </div>
            <div className="timetable-group">
<h4 className="timetable-group-label">{activeTimetable.morningLabel[lang] ||
                activeTimetable.morningLabel.en}</h4>
              <table className="timetable-table">
                <thead>
                  <tr>
                    <th>{t.calendar.timetableTime}</th>
                    <th>{t.calendar.timetableSubject}</th>
                    <th>{t.calendar.timetableClass}</th>
                  </tr>
                </thead>
                <tbody>
                  {((activeTimetable.periods || []))
                    .filter((period) => period.day === selectedDay && period.session === 'morning' && (selectedClass === 'All' || String(period.class) === selectedClass))
                    .map((period, index) => (
                      <tr key={index}>
                        <td className={isLateTime(period.time) ? 'timetable-time is-late' : 'timetable-time'}>{period.time}</td>
                        <td>{period.subject[lang] || period.subject.en}</td>
                        <td>{period.class || '—'}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
            <div className="timetable-group">
<h4 className="timetable-group-label">{activeTimetable.afternoonLabel[lang] ||
                activeTimetable.afternoonLabel.en}</h4>
              <table className="timetable-table">
                <thead>
                  <tr>
                    <th>{t.calendar.timetableTime}</th>
                    <th>{t.calendar.timetableSubject}</th>
                    <th>{t.calendar.timetableClass}</th>
                  </tr>
                </thead>
                <tbody>
                  {(activeTimetable.periods || [])
                    .filter((period) => period.day === selectedDay && period.session === 'afternoon' && (selectedClass === 'All' || String(period.class) === selectedClass))
                    .map((period, index) => (
                      <tr key={index}>
                        <td className={isLateTime(period.time) ? 'timetable-time is-late' : 'timetable-time'}>{period.time}</td>
                        <td>{period.subject[lang] || period.subject.en}</td>
                        <td>{period.class || '—'}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
            <button className="auth-button" type="button" onClick={() => setShowTimetable(false)}>OK</button>
          </div>
        </div>
      )}
    </section>
  );
}
