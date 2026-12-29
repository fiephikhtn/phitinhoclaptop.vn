'use client';

// CartProvider: React context for shopping cart state.
// Wraps the app (in layout.js) and provides cart data + actions
// to all components via useCart() hook.
// Syncs with localStorage and listens for cross-tab updates.

import { createContext, useContext, useCallback, useEffect, useState } from 'react';
import {
  readCart,
  writeCart,
  addToCart,
  setCartQuantity,
  removeFromCart,
  clearCart,
  getCartSummary,
} from '../lib/cart';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [summary, setSummary] = useState({ items: [], itemCount: 0, uniqueCount: 0 });

  const sync = useCallback(() => setSummary(getCartSummary()), []);

  // Load cart from localStorage on mount (client only).
  useEffect(() => {
    sync();
  }, [sync]);

  // Listen for storage events from other tabs/windows.
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === 'site-cart') sync();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [sync]);

  const addItem = useCallback((productId, qty = 1) => {
    setSummary(addToCart(productId, qty));
  }, []);

  const setItemQty = useCallback((productId, qty) => {
    setSummary(setCartQuantity(productId, qty));
  }, []);

  const removeItem = useCallback((productId) => {
    setSummary(removeFromCart(productId));
  }, []);

  const clearItems = useCallback(() => {
    setSummary(clearCart());
  }, []);

  const value = {
    ...summary,
    addItem,
    setItemQty,
    removeItem,
    clearItems,
    sync,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}

export default CartProvider;
