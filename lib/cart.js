// Cart model for used-laptop shop.
//
// Cart is stored in localStorage so it works both for guests and logged-in
// customers. Items persist across page navigations and browser restarts.
// Static-export friendly: pure helpers, no server runtime.
//
// Functions:
//   readCart()           - Read cart from localStorage
//   writeCart(items)     - Write cart items to localStorage
//   addToCart(id, qty)   - Add product or increase quantity
//   setCartQuantity(id, qty) - Set quantity (remove if <= 0)
//   removeFromCart(id)   - Remove product from cart
//   clearCart()          - Clear entire cart
//   getCartSummary()     - Get { items, itemCount, uniqueCount }

const STORAGE_KEY = 'site-cart';

/** @typedef {Object} CartItem
 * @property {string} productId - Product id (matches product.id in /api/product.json)
 * @property {number} quantity - Quantity in cart (>= 1)
 */

/** @typedef {Object} CartState
 * @property {CartItem[]} items
 * @property {number} itemCount - Total quantity of all items
 * @property {number} uniqueCount - Number of distinct products
 */

/**
 * Read cart from localStorage. Returns { items }.
 */
export function readCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [] };
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.items)) return { items: [] };
    return {
      items: parsed.items.filter(
        (i) => i && typeof i.productId === 'string' && typeof i.quantity === 'number' && i.quantity > 0
      ),
    };
  } catch {
    return { items: [] };
  }
}

/**
 * Write cart items to localStorage.
 */
export function writeCart(items) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, updatedAt: Date.now() }));
  // Notify other tabs/windows of the change.
  try {
    window.dispatchEvent(new StorageEvent('storage', { key: STORAGE_KEY, newValue: JSON.stringify({ items, updatedAt: Date.now() }) }));
  } catch {
    // ignore
  }
}

/**
 * Add a product to the cart (or increase its quantity). Returns the new cart state.
 * @param {string} productId
 * @param {number} [qty=1]
 */
export function addToCart(productId, qty = 1) {
  const { items } = readCart();
  const existing = items.find((i) => i.productId === productId);
  if (existing) {
    existing.quantity += qty;
  } else {
    items.push({ productId, quantity: Math.max(1, qty) });
  }
  writeCart(items);
  return readCart();
}

/**
 * Set the quantity of a product in the cart. Remove if quantity <= 0.
 * @param {string} productId
 * @param {number} qty
 */
export function setCartQuantity(productId, qty) {
  const { items } = readCart();
  const next = items
    .map((i) => (i.productId === productId ? { ...i, quantity: Math.max(0, qty) } : i))
    .filter((i) => i.quantity > 0);
  writeCart(next);
  return readCart();
}

/**
 * Remove a product from the cart.
 * @param {string} productId
 */
export function removeFromCart(productId) {
  const { items } = readCart();
  const next = items.filter((i) => i.productId !== productId);
  writeCart(next);
  return readCart();
}

/**
 * Clear the entire cart.
 */
export function clearCart() {
  writeCart([]);
  return { items: [] };
}

/**
 * Get cart summary: total quantity and distinct count.
 */
export function getCartSummary() {
  const { items } = readCart();
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  return { items, itemCount, uniqueCount: items.length };
}
