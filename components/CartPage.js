'use client';

// CartPage: full cart page showing all items with quantity controls,
// subtotal per item, total, clear-all button, and a link to order confirmation.

import Link from 'next/link';
import { useLanguage } from '../lang/LanguageProvider';
import { useLaptopProducts } from '../lib/useLaptopProducts';
import { useCart } from './CartProvider';
import '@/app/styles/sale.css';

export default function CartPage() {
  const { lang, t } = useLanguage();
  const { products: allProducts } = useLaptopProducts();
  const { items, itemCount, removeItem, setItemQty, clearItems } = useCart();

  const confirmSlug = lang === 'vi' ? 'xac-nhan-don-hang' : 'order-confirmation';
  const salePrefix = lang === 'vi' ? '/ban-hang/laptop/' : '/sale/laptops/';
  const confirmUrl = `${salePrefix}${confirmSlug}/`;

  const cartItems = items.map((item) => {
    const product = allProducts.find((p) => p.id === item.productId);
    if (!product) return null;
    const price = parsePrice(product.price);
    return { ...item, product, price };
  }).filter(Boolean);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (itemCount === 0) {
    return (
      <div className="cart-page">
        <h1>{t.cart.label}</h1>
        <p className="cart-page-empty">{t.cart.empty}</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>{t.cart.label}</h1>
      <ul className="cart-page-list">
        {cartItems.map((item) => (
          <li className="cart-page-item" key={item.productId}>
            <div className="cart-page-item-image" aria-hidden="true">
              <img src={item.product.image || '/images/laptop.svg'} alt="" width="96" height="72" />
            </div>
            <div className="cart-page-item-info">
              <h2>{item.product.brand} {item.product.model}</h2>
              <p>{item.product.description}</p>
              <div className="cart-page-item-price">{formatPrice(item.price)}</div>
            </div>
            <div className="cart-page-item-controls">
              <button
                type="button"
                className="cart-page-item-qty cart-page-item-qty--minus"
                onClick={() => setItemQty(item.productId, item.quantity - 1)}
                aria-label={t.cart.decrease}
              >
                −
              </button>
              <input
                type="number"
                className="cart-page-item-qty-input"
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
                className="cart-page-item-qty cart-page-item-qty--plus"
                onClick={() => setItemQty(item.productId, item.quantity + 1)}
                aria-label={t.cart.increase}
              >
                +
              </button>
              <button
                type="button"
                className="cart-page-item-remove"
                onClick={() => removeItem(item.productId)}
                aria-label={t.cart.remove}
              >
                {t.cart.remove}
              </button>
            </div>
            <div className="cart-page-item-subtotal">
              {formatPrice(item.price * item.quantity)}
            </div>
          </li>
        ))}
      </ul>
      <div className="cart-page-footer">
        <div className="cart-page-total">
          <span>{t.cart.total}</span>
          <span>{formatPrice(total)}</span>
        </div>
        <button
          type="button"
          className="cart-page-clear"
          onClick={() => clearItems()}
        >
          Xóa tất cả
        </button>
        <Link className="cart-page-confirm" href={confirmUrl}>
          {t.cart.confirm}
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

