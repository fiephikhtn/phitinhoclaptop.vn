'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '../lang/LanguageProvider';

const SLIDE_IMAGES = ['/images/banner.svg', '/images/laptop.svg', '/images/logo.svg'];
const AUTO_DELAY = 4000;

export default function HeroCarousel() {
  const { t } = useLanguage();
  const slides = t.home.heroSlides ?? [];
  const count = slides.length;
  const [position, setPosition] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const resumeTimerRef = useRef(null);
  const active = count ? position % count : 0;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const onChange = (event) => setReducedMotion(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
  }, []);

  const pause = useCallback(() => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setPaused(true);
  }, []);

  const resumeSoon = useCallback(() => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => setPaused(false), 5000);
  }, []);

  const step = useCallback((delta) => {
    if (count < 2) return;
    if (delta > 0) {
      if (position >= count) {
        setAnimate(false);
        setPosition(0);
        return;
      }
      setAnimate(true);
      setPosition(position + 1);
    } else if (position <= 0) {
      setAnimate(false);
      setPosition(count);
      setTimeout(() => {
        setAnimate(true);
        setPosition(count - 1);
      }, 60);
    } else {
      setAnimate(true);
      setPosition(position - 1);
    }
  }, [count, position]);

  useEffect(() => {
    if (paused || reducedMotion || count < 2) return;
    const id = setTimeout(() => {
      if (document.hidden) return;
      step(1);
    }, AUTO_DELAY);
    return () => clearTimeout(id);
  }, [paused, reducedMotion, count, position, step]);

  function handleTransitionEnd(event) {
    if (event.propertyName !== 'transform') return;
    if (position === count) {
      setAnimate(false);
      setPosition(0);
      setTimeout(() => setAnimate(true), 60);
    }
  }

  if (!count) return null;

  const trackSlides = [...slides, slides[0]];

  return (
    <div
      className="hero-carousel"
      role="group"
      aria-roledescription="carousel"
      aria-label={t.home.heroTitleMark}
      onMouseEnter={pause}
      onMouseLeave={resumeSoon}
      onFocus={pause}
      onBlur={resumeSoon}
      onPointerDown={pause}
      onPointerUp={resumeSoon}
    >
      <div
        className="hero-carousel-track"
        style={{
          transform: `translateX(-${position * 100}%)`,
          transition: animate && !reducedMotion ? undefined : 'none',
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {trackSlides.map((slide, index) => (
          <div
            key={index}
            className="hero-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${(index % count) + 1} of ${count}`}
            aria-hidden={index === count || index % count !== active}
          >
            <Image
              src={SLIDE_IMAGES[index % count]}
              alt=""
              width={360}
              height={280}
              priority={index === 0}
            />
            <h3>{slide.title}</h3>
            <p>{slide.text}</p>
          </div>
        ))}
      </div>
      <div className="hero-carousel-controls">
        <button
          type="button"
          className="hero-carousel-button"
          onClick={() => step(-1)}
          aria-label={t.home.heroPrev}
        >
          ‹
        </button>
        <div className="hero-carousel-dots">
          {slides.map((slide, index) => (
            <button
              key={index}
              type="button"
              aria-label={slide.title}
              aria-current={active === index ? 'true' : undefined}
              className={active === index ? 'is-active' : undefined}
              onClick={() => {
                setAnimate(true);
                setPosition(index);
              }}
            />
          ))}
        </div>
        <button
          type="button"
          className="hero-carousel-button"
          onClick={() => step(1)}
          aria-label={t.home.heroNext}
        >
          ›
        </button>
      </div>
    </div>
  );
}
