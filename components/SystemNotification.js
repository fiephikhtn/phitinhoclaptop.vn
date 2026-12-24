'use client';

import { useEffect, useRef } from 'react';

const TYPES = {
  success: { icon: '\u2713', className: 'is-success' },
  error: { icon: '!', className: 'is-error' },
  info: { icon: 'i', className: 'is-info' },
};

export default function SystemNotification({ message, title, type = 'info', duration = 4000, onClose }) {
  const timerRef = useRef(null);

  useEffect(() => {
    if (duration > 0) {
      timerRef.current = window.setTimeout(onClose, duration);
    }
    return () => window.clearTimeout(timerRef.current);
  }, [duration, onClose]);

  const entry = TYPES[type] || TYPES.info;

  return (
    <div className={`system-notification ${entry.className}`} role="status" aria-live="polite">
      <span className="system-notification-icon" aria-hidden="true">{entry.icon}</span>
      <div className="system-notification-content">
        {title && <p className="system-notification-title">{title}</p>}
        <p className="system-notification-message">{message}</p>
      </div>
      <button type="button" className="system-notification-close" onClick={onClose} aria-label="Close notification">
        <span aria-hidden="true">&times;</span>
      </button>
    </div>
  );
}