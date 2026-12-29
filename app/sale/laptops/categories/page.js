'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { buildCategories, validateCategories } from '../../../../lib/categoryModel';

const CATEGORY_API = '/api/category.json';

export default function LaptopCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch(CATEGORY_API)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((payload) => {
        if (cancelled) return;
        const errors = validateCategories(payload);
        if (errors.length) throw new Error(errors.join('; '));
        setCategories(buildCategories(payload));
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err);
        setCategories([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <h1>Laptop Categories</h1>
      <p>Explore used laptops by brand: Dell, HP, and ASUS.</p>
      {error && <p className="sale-contact">Unable to load laptop categories.</p>}
      {!error && categories.length === 0 && <p className="sale-contact">Loading categories…</p>}
      {categories.length > 0 && (
        <ul className="laptop-categories">
          {categories.map((category) => (
            <li className="laptop-category" key={category.id}>
              <h2>{category.name}</h2>
              {category.description && <p>{category.description}</p>}
              <Link className="laptop-category-link" href="/sale/laptops/">
                View laptops
              </Link>
            </li>
          ))}
        </ul>
      )}
      <p className="sale-contact">
        <Link href="/sale/laptops/">All used laptops</Link>
      </p>
    </>
  );
}