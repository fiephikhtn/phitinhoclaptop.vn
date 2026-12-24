'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useLanguage } from '../lang/LanguageProvider';
import { LAPTOP_PRODUCTS } from '@/data/usedLaptops';
import LaptopQuickView from './LaptopQuickView';
import { PrevIcon, NextIcon } from './NavIcons';

const PAGE_SIZE_PC = 3;
const PAGE_SIZE_TABLET = 2;
const PAGE_SIZE_MOBILE = 1;

export default function LaptopSaleList() {
  const { t } = useLanguage();
  const [start, setStart] = useState(0);
  const [windowWidth, setWindowWidth] = useState(1024);
  const [quickView, setQuickView] = useState(null);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const pageSize =
    windowWidth > 1000
      ? PAGE_SIZE_PC
      : windowWidth > 560
      ? PAGE_SIZE_TABLET
      : PAGE_SIZE_MOBILE;

  const isPc = windowWidth > 1000;
  const maxStart = Math.max(0, LAPTOP_PRODUCTS.length - pageSize);

  // PC jumps by pageSize → page count is ceil(length / pageSize)
  // Responsive jumps by 1 product → position count is maxStart + 1
  const pageCount = isPc
    ? Math.ceil(LAPTOP_PRODUCTS.length / pageSize)
    : Math.max(1, maxStart + 1);

  // Clamp start index if page size changed on resize
  useEffect(() => {
    if (isPc) {
      const snapped = Math.round(start / pageSize) * pageSize;
      if (snapped !== start) setStart(Math.min(snapped, maxStart));
    } else if (start > maxStart) {
      setStart(maxStart);
    }
  }, [pageSize, maxStart, start, isPc]);

  const visible = LAPTOP_PRODUCTS.slice(start, start + pageSize);

  const handlePrev = () =>
    setStart((current) =>
      isPc ? Math.max(0, current - pageSize) : Math.max(0, current - 1)
    );
  const handleNext = () =>
    setStart((current) =>
      isPc ? Math.min(maxStart, current + pageSize) : Math.min(maxStart, current + 1)
    );

  // Dot buttons: PC shows page dots; responsive shows a sliding 2-dot window
  const dotStart = isPc ? 0 : Math.min(start, maxStart);
  const dotCount = isPc ? pageCount : Math.min(2, pageCount - dotStart);

  return (
    <>
      <ul className="home-hero-laptop-grid" aria-label={t.pageTitle.laptops}>
        {visible.map((laptop) => (
          <li className="home-hero-laptop-card" key={laptop.id}>
            <div className="sale-laptop-image" aria-hidden="true">
              <Image src={laptop.image || '/images/laptop.svg'} alt="" width={96} height={72} />
            </div>
            <div className="sale-laptop-details">
              <h2>{laptop.brand} {laptop.model}</h2>
              <p>{t.pageTitle.laptopsHint}</p>
              <button type="button" className="laptop-quickview-btn" onClick={() => setQuickView(laptop)}>
                {t.pageTitle.laptopsQuickView}
              </button>
            </div>
          </li>
        ))}
      </ul>
      {pageCount > 1 && (
        <div className="laptop-paging-wrap">
          <nav className="laptop-pagination" aria-label="Laptop pages">
            {/*<p className="laptop-page-info" aria-live="polite">
              Showing {start + 1}–{Math.min(start + pageSize, LAPTOP_PRODUCTS.length)} of {LAPTOP_PRODUCTS.length} laptops
            </p>*/}
            <div className="sale-controls">
              <button
                type="button"
                onClick={handlePrev}
                disabled={start === 0}
                aria-label="Previous product"
              >
                <PrevIcon />
              </button>
              <div className="sale-dots" role="group" aria-label="Choose a page">
                {Array.from({ length: dotCount }, (_, index) => {
                  const dotPosition = isPc ? index * pageSize : dotStart + index;
                  return (
                    <button
                      key={index}
                      type="button"
                      aria-label={
                        isPc
                          ? `Show page ${index + 1}`
                          : `Start at product ${dotPosition + 1}`
                      }
                      aria-current={start === dotPosition ? 'page' : undefined}
                      onClick={() => setStart(dotPosition)}
                    >
                      {/*isPc ? index + 1 : dotPosition + 1*/}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={handleNext}
                disabled={start === maxStart}
                aria-label="Next product"
              >
                <NextIcon />
              </button>
            </div>
          </nav>
        </div>
      )}
      <LaptopQuickView laptop={quickView} isOpen={Boolean(quickView)} onClose={() => setQuickView(null)} />
    </>
  );
}
