'use client';

// CartDropdown: hover dropdown shown under the cart icon.
// Lists cart items with image, name, price, quantity controls (+/- and input),
// remove button, total, and a "view cart" link.

import Link from 'next/link';
import { useLanguage } from '../lang/LanguageProvider';
import { useLaptopProducts } from '../lib/useLaptopProducts';
import { useCart } from './CartProvider';
import { CART_SLUG } from './CartIcon';
export default function CartDropdown() {
  const { lang, t } = useLanguage();
  const { products: allProducts } = useLaptopProducts();
  const { items, itemCount, removeItem, setItemQty } = useCart();

  const cartSlug = CART_SLUG[lang] || CART_SLUG.vi;
  const cartUrl = (lang === 'vi' ? '/ban-hang/laptop/' : '/sale/laptops/') + cartSlug + '/';

  const cartItems = items.map((item) => {
    const product = allProducts.find((p) => p.id === item.productId);
    if (!product) return null;
    const price = parsePrice(product.price);
    return { ...item, product, price };
  }).filter(Boolean);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (itemCount === 0) {
    return (
      <div className="cart-dropdown-empty">
        <p>{t.cart.empty}</p>
        <Link className="cart-dropdown-view" href={cartUrl}>
          {t.cart.viewCart}
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-dropdown cart-dropdown--has-items">
      <ul className="cart-dropdown-list">
        {cartItems.map((item) => (
          <li className="cart-dropdown-item" key={item.productId}>
            <div className="cart-dropdown-item-image" aria-hidden="true">
              <img src={item.product.image || '/images/laptop.svg'} alt="" width="48" height="36" />
            </div>
            <div className="cart-dropdown-item-info">
              <div className="cart-dropdown-item-name">{item.product.brand} {item.product.model}</div>
              <div className="cart-dropdown-item-price">{formatPrice(item.price * item.quantity)}</div>
            </div>
            <div className="cart-dropdown-item-controls">
              <button
                type="button"
                className="cart-dropdown-item-qty cart-dropdown-item-qty--minus"
                onClick={() => setItemQty(item.productId, item.quantity - 1)}
                aria-label={t.cart.decrease}
              >
                −
              </button>
              <input
                type="number"
                className="cart-dropdown-item-qty-input"
                value={item.quantity}
                min="1"
                onChange={(e) => {
                  const v = parseInt(e.target.value, 10) || 1;
                  setItemQty(item.productId, v);
                }}
                aria-label={t.cart.quantity}
              />
              <button
                type="button"
                className="cart-dropdown-item-qty cart-dropdown-item-qty--plus"
                onClick={() => setItemQty(item.productId, item.quantity + 1)}
                aria-label={t.cart.increase}
              >
                +
              </button>
              <button
                type="button"
                className="cart-dropdown-item-remove"
                onClick={() => removeItem(item.productId)}
                aria-label={t.cart.remove}
              >
                ×
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="cart-dropdown-footer">
        <div className="cart-dropdown-total">
          <span>{t.cart.total}</span>
          <span>{formatPrice(total)}</span>
        </div>
        <Link className="cart-dropdown-view" href={cartUrl}>
          {t.cart.viewCart}
        </Link>
      </div>
    </div>
  );
}

function parsePrice(priceStr) {
  const num = String(priceStr).replace(/[^\d]/g, '');
  return num ? parseInt(num, 10) : 0;
}

function formatPrice(value) {
  return value.toLocaleString('vi-VN') + 'đ';
}
