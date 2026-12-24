'use client';

import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import SystemNotification from './SystemNotification';

const NotificationContext = createContext(null);
const MAX_TOASTS = 3;
const DEFAULT_DURATION = 4000;

export function NotificationProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback((message, { type = 'info', title, duration = DEFAULT_DURATION } = {}) => {
    if (!message) return undefined;
    const id = ++idRef.current;
    setToasts((list) => [...list.slice(-(MAX_TOASTS - 1)), { id, message, type, title, duration }]);
    if (duration > 0) {
      window.setTimeout(() => dismiss(id), duration);
    }
    return id;
  }, [dismiss]);

  const value = useMemo(() => ({ notify, dismiss }), [notify, dismiss]);

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <div className="system-notification-container" role="region" aria-label="Notifications" aria-live="polite">
        {toasts.map((toast) => (
          <SystemNotification
            key={toast.id}
            message={toast.message}
            title={toast.title}
            type={toast.type}
            duration={toast.duration}
            onClose={() => dismiss(toast.id)}
          />
        ))}
      </div>
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotification must be used within a NotificationProvider');
  return ctx;
}

export default NotificationProvider;