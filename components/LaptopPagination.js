'use client';

import { useState } from 'react';
import Image from 'next/image';
import { LAPTOP_PRODUCTS } from '@/data/usedLaptops';

const PAGE_SIZE = 4;

export default function LaptopPagination() {
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(LAPTOP_PRODUCTS.length / PAGE_SIZE);
  const start = page * PAGE_SIZE;
  const visible = LAPTOP_PRODUCTS.slice(start, start + PAGE_SIZE);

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
              <p>Contact us to check current availability, specifications, condition, and price.</p>
            </div>
          </li>
        ))}
      </ul>
      <nav className="laptop-pagination" aria-label="Laptop pages">
        <p className="laptop-page-info" aria-live="polite">
          Page {page + 1} of {pageCount} — showing {start + 1}–{Math.min(start + PAGE_SIZE, LAPTOP_PRODUCTS.length)} of {LAPTOP_PRODUCTS.length} laptops
        </p>
        <div className="sale-controls">
          <button type="button" onClick={() => setPage((current) => Math.max(0, current - 1))} disabled={page === 0} aria-label="Previous page">
            Previous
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
                {index + 1}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))} disabled={page === pageCount - 1} aria-label="Next page">
            Next
          </button>
        </div>
      </nav>
    </>
  );
}
