'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { USED_LAPTOPS } from '@/data/usedLaptops';

const AUTO_DELAY = 4000;

export default function LaptopCarousel() {
  const count = USED_LAPTOPS.length;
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

  const trackSlides = [...USED_LAPTOPS, USED_LAPTOPS[0]];

  return (
    <section
      className="sale-carousel"
      aria-label="Pre-owned laptops for sale"
      aria-roledescription="carousel"
      onMouseEnter={pause}
      onMouseLeave={resumeSoon}
      onFocus={pause}
      onBlur={resumeSoon}
      onPointerDown={pause}
      onPointerUp={resumeSoon}
    >
      <div className="sale-content">
        <p className="sale-eyebrow">Laptop repair &amp; sales</p>
        <h2>Pre-owned laptops for sale</h2>
        <div className="sale-viewport">
          <div
            className="sale-track"
            style={{
              transform: `translateX(-${position * 100}%)`,
              transition: animate && !reducedMotion ? undefined : 'none',
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {trackSlides.map((item, index) => (
              <div
                key={index}
                className="sale-slide"
                role="group"
                aria-roledescription="slide"
                aria-label={`${(index % count) + 1} of ${count}`}
                aria-hidden={index === count || index % count !== active}
              >
                <div className="sale-laptop-art" aria-hidden="true">
                  <Image src="/images/laptop.svg" alt="" width={78} height={60} />
                </div>
                <div>
                  <p className="sale-brand">Used {item.brand} laptops</p>
                  <p className="sale-description">
                    Ask us for current models, specifications, condition, and price.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="sale-contact">
          <a href="tel:0779860942">Call 0779860942</a>
          <a href="mailto:dtphi.khtn@gmail.com">Email dtphi.khtn@gmail.com</a>
        </div>
      </div>
      <div className="sale-controls">
        <button type="button" onClick={() => step(-1)} aria-label="Previous laptop brand">
          Previous
        </button>
        <div className="sale-dots" role="group" aria-label="Choose a laptop brand">
          {USED_LAPTOPS.map((item, index) => (
            <button
              key={item.brand}
              type="button"
              aria-label={`Show ${item.brand} laptops`}
              aria-current={active === index ? 'true' : undefined}
              className={active === index ? 'is-active' : undefined}
              onClick={() => {
                setAnimate(true);
                setPosition(index);
              }}
            />
          ))}
        </div>
        <button type="button" onClick={() => step(1)} aria-label="Next laptop brand">
          Next
        </button>
      </div>
    </section>
  );
}
