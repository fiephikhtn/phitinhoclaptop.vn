'use client';

import Image from 'next/image';
import { useEffect } from 'react';

export default function LaptopQuickView({ laptop, isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const esc = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [isOpen, onClose]);

  if (!isOpen || !laptop) return null;

  return (
    <>
      <div className="doc-popup-backdrop" onClick={onClose} role="presentation" />
      <div className="doc-popup laptop-quickview" role="dialog" aria-modal="true" aria-label={`${laptop.brand} ${laptop.model}`}>
        <button className="doc-popup-close" onClick={onClose} aria-label="Đóng">×</button>
        <h3 className="doc-popup-title">{laptop.brand} {laptop.model}</h3>
        <div className="laptop-quickview-body">
          <div className="laptop-quickview-image" aria-hidden="true">
            <Image src={laptop.image || '/images/laptop.svg'} alt="" width={120} height={90} />
          </div>
          <div className="laptop-quickview-info">
            <p className="laptop-quickview-price">{laptop.price}</p>
            <p className="laptop-quickview-desc">{laptop.description}</p>
          </div>
        </div>
      </div>
    </>
  );
}