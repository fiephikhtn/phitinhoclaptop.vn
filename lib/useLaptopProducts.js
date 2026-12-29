'use client';

import { useEffect, useState } from 'react';
import { buildProductCatalog, validateProductCatalog } from './productModel';

const PRODUCT_API = '/api/product.json';

// Loads the laptop catalog from the public API and validates it with
// productModel. Falls back to an empty list if the request fails.
export function useLaptopProducts() {
  const [catalog, setCatalog] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch(PRODUCT_API)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((payload) => {
        if (cancelled) return;
        const errors = validateProductCatalog(payload);
        if (errors.length) throw new Error(errors.join('; '));
        setCatalog(buildProductCatalog(payload));
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err);
        setCatalog(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return {
    products: catalog ? catalog.products : [],
    categories: catalog ? catalog.categories : [],
    error,
  };
}