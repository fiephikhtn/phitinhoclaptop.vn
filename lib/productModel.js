// Product catalog models
//
// Shapes used by `/api/data.json` (laptops) and by the sale pages.
// Static-export friendly: pure schema/helper, no server runtime.

export const PRODUCT_MODEL_VERSION = 1;

/** @typedef {Object} ProductCategory
 * @property {string} id - Stable category/brand slug, e.g. "dell"
 * @property {string} name - Display name, e.g. "Dell"
 * @property {string} [description] - Optional description
 */

/** @typedef {Object} Product
 * @property {string} id - Unique slug, e.g. "dell-latitude"
 * @property {string} brand - Brand name (also matches a category id)
 * @property {string} model - Model line, e.g. "Latitude"
 * @property {string} image - Image URL/path
 * @property {string} price - Display price, e.g. "12.500.000đ"
 * @property {string} description - Long description (English in current data)
 * @property {string} [category] - Optional category id (defaults to brand)
 */

/** @typedef {Object} ProductCatalog
 * @property {number} [version] - Schema version
 * @property {ProductCategory[]} categories - Available categories/brands
 * @property {Product[]} products - All products
 */

/**
 * Build the catalog payload from raw data, filling defaults.
 * @param {{categories?: ProductCategory[], products: Product[]}} input
 * @returns {ProductCatalog}
 */
export function buildProductCatalog(input) {
  const products = (input.products || []).map((product) => ({
    category: product.category || product.brand,
    ...product,
  }));
  const categories = input.categories || [...new Set(products.map((p) => p.brand))].map((brand) => ({ id: brand, name: brand }));
  return {
    version: PRODUCT_MODEL_VERSION,
    categories,
    products,
  };
}

/**
 * Build the category list from raw categories, filling defaults (slug).
 * @param {ProductCategory[]} categories
 * @returns {ProductCategory[]}
 */
export function buildCategories(categories) {
  return (categories || []).map((category) => ({
    slug: category.slug || category.id.toLowerCase(),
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
 * Validate a catalog object. Returns an array of error messages; empty = valid.
 * @param {unknown} input
 * @returns {string[]}
 */
export function validateProductCatalog(input) {
  const errors = [];
  if (!input || typeof input !== 'object') return ['root must be an object'];

  if (!Array.isArray(input.products)) return errors.concat(['products must be an array']);

  const ids = new Set();
  input.products.forEach((product, index) => {
    const at = `products[${index}]`;
    if (!product || typeof product !== 'object') return errors.push(`${at} must be an object`);
    if (typeof product.id !== 'string' || !product.id) errors.push(`${at}.id is required`);
    else if (ids.has(product.id)) errors.push(`${at}.id duplicate: ${product.id}`);
    else ids.add(product.id);
    if (typeof product.brand !== 'string' || !product.brand) errors.push(`${at}.brand is required`);
    if (typeof product.model !== 'string' || !product.model) errors.push(`${at}.model is required`);
    if (typeof product.image !== 'string') errors.push(`${at}.image must be a string`);
    if (typeof product.price !== 'string') errors.push(`${at}.price must be a string`);
    if (typeof product.description !== 'string') errors.push(`${at}.description must be a string`);
    if (product.category != null && typeof product.category !== 'string') {
      errors.push(`${at}.category must be a string when present`);
    }
  });

  if (input.categories != null) {
    if (!Array.isArray(input.categories)) return errors.concat(['categories must be an array']);
    const catIds = new Set();
    input.categories.forEach((category, index) => {
      const at = `categories[${index}]`;
      if (!category || typeof category !== 'object') return errors.push(`${at} must be an object`);
      if (typeof category.id !== 'string' || !category.id) errors.push(`${at}.id is required`);
      else if (catIds.has(category.id)) errors.push(`${at}.id duplicate: ${category.id}`);
      else catIds.add(category.id);
      if (typeof category.name !== 'string' || !category.name) errors.push(`${at}.name is required`);
    });
  }

  return errors;
}