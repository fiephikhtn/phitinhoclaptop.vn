'use client';

// AddToCartButton: button on product cards to add to cart.
// - If not in cart: shows "Add to cart" button (adds 1 unit).
// - If in cart: shows +/- buttons, quantity input, and remove button.

import { useLanguage } from '../lang/LanguageProvider';
import { useCart } from './CartProvider';

export default function AddToCartButton({ product }) {
  const { t } = useLanguage();
  const { items, addItem, setItemQty, removeItem } = useCart();

  const existing = items.find((i) => i.productId === product.id);
  const inCart = Boolean(existing);

  if (inCart) {
    return (
      <div className="add-to-cart-wrap add-to-cart-wrap--in-cart">
        <button
          type="button"
          className="add-to-cart-qty add-to-cart-qty--minus"
          onClick={() => setItemQty(product.id, existing.quantity - 1)}
          aria-label={t.cart.decrease}
        >
          −
        </button>
        <input
          type="number"
          className="add-to-cart-qty-input"
          value={existing.quantity}
          min="1"
          onChange={(e) => {
            const v = parseInt(e.target.value, 10) || 1;
            setItemQty(product.id, v);
          }}
          aria-label={t.cart.quantity}
        />
        <button
          type="button"
          className="add-to-cart-qty add-to-cart-qty--plus"
          onClick={() => setItemQty(product.id, existing.quantity + 1)}
          aria-label={t.cart.increase}
        >
          +
        </button>
        <button
          type="button"
          className="add-to-cart-remove"
          onClick={() => removeItem(product.id)}
          aria-label={t.cart.remove}
        >
          {t.cart.remove}
        </button>
      </div>
    );
  }

  return (
    <div className="add-to-cart-wrap">
      <button
        type="button"
        className="add-to-cart-btn"
        onClick={() => addItem(product.id, 1)}
        aria-label={`${t.cart.addToCart} — ${product.brand} ${product.model}`}
      >
        {t.cart.addToCart}
      </button>
    </div>
  );
}
