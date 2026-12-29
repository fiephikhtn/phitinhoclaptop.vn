'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useLaptopProducts } from '../lib/useLaptopProducts';
import { useLanguage } from '../lang/LanguageProvider';
import LaptopQuickView from './LaptopQuickView';
import AddToCartButton from './AddToCartButton';
import { PrevIcon, NextIcon } from './NavIcons';

const PAGE_SIZE = 4;

export default function LaptopPagination() {
  const { t } = useLanguage();
  const { products: LAPTOP_PRODUCTS } = useLaptopProducts();
  const [page, setPage] = useState(0);
  const [quickView, setQuickView] = useState(null);
  const pageCount = Math.ceil(LAPTOP_PRODUCTS.length / PAGE_SIZE);
  const start = page * PAGE_SIZE;
  const visible = LAPTOP_PRODUCTS.slice(start, start + PAGE_SIZE);

  const paginationTextTotal = 'Có ' + LAPTOP_PRODUCTS.length + ' Laptop';

  return (
    <>
      <ul className="laptop-products">
        {visible.map((laptop) => (
          <li className="laptop-product" key={laptop.id}>
            <div className="laptop-product-image" aria-hidden="true">
              <Image src={laptop.image || '/images/laptop.svg'} alt="" width={96} height={72} />
            </div>
            <div className="laptop-product-details">
              <h2>{laptop.brand} {laptop.model}</h2>
              <p>{t.pageTitle.laptopsHint}</p>
              <button type="button" className="laptop-quickview-btn" onClick={() => setQuickView(laptop)}>
                {t.pageTitle.laptopsQuickView}
              </button>
              <AddToCartButton product={laptop} />
            </div>
          </li>
        ))}
      </ul>
      <nav className="laptop-pagination" aria-label="Laptop pages">
        <p className="laptop-page-info" aria-live="polite">
          {paginationTextTotal}
        </p>
        <div className="sale-controls">
          <button type="button" onClick={() => setPage((current) => Math.max(0, current - 1))} disabled={page === 0} aria-label="Previous page">
            <PrevIcon />
          </button>
          <div className="sale-dots" role="group" aria-label="Choose a page">
            {Array.from({ length: pageCount }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Show page ${index + 1}`}
                aria-current={page === index ? 'page' : undefined}
                onClick={() => setPage(index)}
              >
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))} disabled={page === pageCount - 1} aria-label="Next page">
            <NextIcon />
          </button>
        </div>
      </nav>
      <LaptopQuickView laptop={quickView} isOpen={Boolean(quickView)} onClose={() => setQuickView(null)} />
    </>
  );
}
