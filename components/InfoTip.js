'use client';

import { useState } from 'react';
import { useLanguage } from '../lang/LanguageProvider';
import { resolveText } from './LocalizedText';

export default function InfoTip({ textKey, labelKey }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const label = resolveText(t, labelKey) || resolveText(t, textKey) || '';
  const text = resolveText(t, textKey) || '';

  return (
    <span
      className="info-tip"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="info-tip-button"
        aria-label={label}
        aria-expanded={open}
        onPointerDown={(event) => event.stopPropagation()}
        onClick={(event) => {
          event.stopPropagation();
          if (window.matchMedia('(hover: none)').matches) setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      >
        i
      </button>
      {open && (
        <span className="info-tip-popup" role="tooltip">
          {text}
        </span>
      )}
    </span>
  );
}
