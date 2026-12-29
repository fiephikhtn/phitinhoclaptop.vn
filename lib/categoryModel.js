// Category model for product categories (laptop brands/lines).
//
// Shape used by `/api/category.json` and by the product catalog.
// Static-export friendly: pure schema/helper, no server runtime.

export const CATEGORY_MODEL_VERSION = 1;

/** @typedef {Object} Category
 * @property {string} id - Stable category id, e.g. "Dell"
 * @property {string} name - Display name, e.g. "Dell"
 * @property {string} [slug] - URL-friendly slug, e.g. "dell" (derived from id if missing)
 * @property {string} [description] - Optional description
 */

/**
 * Build a category payload from raw categories, filling defaults (slug).
 * @param {Category[]} categories
 * @returns {Category[]}
 */
export function buildCategories(categories) {
  return (categories || []).map((category) => ({
    slug: category.slug || String(category.id || '').toLowerCase(),
    ...category,
  }));
}

/**
 * Validate a category list. Returns an array of error messages; empty = valid.
 * @param {unknown} input
 * @returns {string[]}
 */
export function validateCategories(input) {
  const errors = [];
  if (!Array.isArray(input)) return ['categories must be an array'];

  const ids = new Set();
  input.forEach((category, index) => {
    const at = `categories[${index}]`;
    if (!category || typeof category !== 'object') return errors.push(`${at} must be an object`);
    if (typeof category.id !== 'string' || !category.id) errors.push(`${at}.id is required`);
    else if (ids.has(category.id)) errors.push(`${at}.id duplicate: ${category.id}`);
    else ids.add(category.id);
    if (typeof category.name !== 'string' || !category.name) errors.push(`${at}.name is required`);
    if (category.slug != null && typeof category.slug !== 'string') {
      errors.push(`${at}.slug must be a string when present`);
    }
  });

  return errors;
}

/**
 * Look up a category by id or slug (case-insensitive on slug).
 * @param {Category[]} categories
 * @param {string} key
 * @returns {Category | undefined}
 */
export function findCategory(categories, key) {
  if (!Array.isArray(categories) || !key) return undefined;
  const lower = String(key).toLowerCase();
  return categories.find(
    (category) =>
      category.id === key ||
      category.name === key ||
      String(category.slug || '').toLowerCase() === lower
  );
}

/**
 * Group products by their category id (falls back to brand).
 * @param {Array<{category?: string, brand?: string}>} products
 * @param {Category[]} categories
 * @returns {Record<string, Array<{category?: string, brand?: string}>>}
 */
export function groupProductsByCategory(products, categories) {
  const map = {};
  for (const category of categories || []) map[category.id] = [];
  for (const product of products || []) {
    const id = product.category || product.brand;
    if (!map[id]) map[id] = [];
    map[id].push(product);
  }
  return map;
}