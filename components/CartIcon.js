'use client';

// CartIcon: shopping cart icon in the header.
// - Shows red badge with total item count when cart has items.
// - Hover reveals CartDropdown (list of cart items).
// - Click navigates to the cart page.

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLanguage } from '../lang/LanguageProvider';
import { useCart } from './CartProvider';
import CartDropdown from './CartDropdown';

export const CART_SLUG = { vi: 'gio-hang', en: 'cart' };

export function CartIcon() {
  const { lang, t } = useLanguage();
  const router = useRouter();
  const path = usePathname();
  const { itemCount } = useCart();

  const cartSlug = CART_SLUG[lang] || CART_SLUG.vi;
  const salePrefix = lang === 'vi' ? '/ban-hang/laptop/' : '/sale/laptops/';
  const cartUrl = `${salePrefix}${cartSlug}/`;
  const isCartPage = path === cartUrl || path.startsWith(cartUrl);

  const handleClick = () => {
    router.push(cartUrl);
  };

  return (
    <div
      className="cart-wrap"
      onMouseEnter={() => {}}
      onMouseLeave={() => {}}
    >
      <button
        type="button"
        className={`cart-button${itemCount > 0 ? ' cart-button--has-items' : ''}${isCartPage ? ' cart-button--active' : ''}`}
        onClick={handleClick}
        aria-label={t.cart.label}
        aria-haspopup="true"
        aria-expanded={itemCount > 0}
      >
        <svg className="cart-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
          <circle cx="6" cy="21" r="1" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="18" cy="21" r="1" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M3 5h12l1 16H4l1-16zM3 5l0.23.46a.5.5 0 0 0 .5.45h12.54a.5.5 0 0 0 .5-.45L21 5M8 17v-3a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v3z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {itemCount > 0 && (
          <span className="cart-badge" aria-label={`${itemCount} ${t.cart.items}`}>
            {itemCount > 99 ? '99+' : itemCount}
          </span>
        )}
      </button>
      <div className="cart-dropdown-wrap">
        <CartDropdown />
      </div>
    </div>
  );
}
