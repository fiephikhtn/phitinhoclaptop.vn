'use client';

import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../lang/LanguageProvider';

export default function BackToTop() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const visibleRef = useRef(false);

  useEffect(() => {
    let frame = null;

    function updateVisibility() {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        frame = null;
        const shouldShow = window.scrollY > 320;
        if (shouldShow !== visibleRef.current) {
          visibleRef.current = shouldShow;
          setVisible(shouldShow);
        }
      });
    }

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  if (!visible) return null;

  function scrollToTop() {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    window.scrollTo({ top: 0, behavior });
  }

  return (
    <button className="back-to-top" type="button" onClick={scrollToTop} aria-label={t.backToTop}>
      <span aria-hidden="true">↑</span>
    </button>
  );
}
