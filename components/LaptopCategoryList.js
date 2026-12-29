'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { buildCategories, validateCategories } from '../lib/categoryModel';
import { buildProductCatalog, validateProductCatalog } from '../lib/productModel';

const CATEGORY_API = '/api/category.json';
const PRODUCT_API = '/api/product.json';

export default function LaptopCategoryList() {
  const [categories, setCategories] = useState([]);
  const [counts, setCounts] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const [categoryRes, productRes] = await Promise.all([
          fetch(CATEGORY_API),
          fetch(PRODUCT_API),
        ]);
        if (!categoryRes.ok) throw new Error(`HTTP ${categoryRes.status}`);
        if (!productRes.ok) throw new Error(`HTTP ${productRes.status}`);
        const [rawCategories, rawProducts] = await Promise.all([
          categoryRes.json(),
          productRes.json(),
        ]);

        const errors = validateCategories(rawCategories);
        if (errors.length) throw new Error(errors.join('; '));
        const productErrors = validateProductCatalog(rawProducts);
        if (productErrors.length) throw new Error(productErrors.join('; '));

        if (cancelled) return;
        const builtCategories = buildCategories(rawCategories);
        const builtProducts = buildProductCatalog(rawProducts).products;
        setCategories(builtCategories);
        setCounts(
          builtCategories.reduce((acc, category) => {
            acc[category.id] = builtProducts.filter(
              (product) => (product.category || product.brand) === category.id
            ).length;
            return acc;
          }, {})
        );
      } catch (err) {
        if (cancelled) return;
        setError(err);
        setCategories([]);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return <p className="sale-contact">Unable to load laptop categories.</p>;
  }

  if (categories.length === 0) {
    return <p className="sale-contact">Loading categories…</p>;
  }

  return (
    <ul className="laptop-categories">
      {categories.map((category) => (
        <li className="laptop-category" key={category.id}>
          <h2>{category.name}</h2>
          {category.description && <p>{category.description}</p>}
          <p className="laptop-category-count">
            {counts[category.id] ?? 0} laptop{counts[category.id] === 1 ? '' : 's'}
          </p>
          <Link className="laptop-category-link" href="/sale/laptops/">
            View laptops
          </Link>
        </li>
      ))}
    </ul>
  );
}