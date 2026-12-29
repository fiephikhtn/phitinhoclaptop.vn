'use client';

// OrderConfirmPage: order confirmation page.
// - Shows cart items summary with quantities and totals.
// - Displays buyer address/info if available.
// - If no buyer info: shows "update info" button that opens a modal form
//   for name, phone, address, email (saved to localStorage).

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../lang/LanguageProvider';
import { useLaptopProducts } from '../lib/useLaptopProducts';
import { useCart } from './CartProvider';
import { useAuth } from './AuthProvider';
import '@/app/styles/sale.css';

const BUYER_KEY = 'site-buyer-info';

function readBuyerInfo() {
  try {
    const raw = window.localStorage.getItem(BUYER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeBuyerInfo(info) {
  window.localStorage.setItem(BUYER_KEY, JSON.stringify(info));
}

export default function OrderConfirmPage() {
  const { lang, t } = useLanguage();
  const { user } = useAuth();
  const { products: allProducts } = useLaptopProducts();
  const { items, itemCount } = useCart();

  const orderSlug = lang === 'vi' ? 'don-hang' : 'order';
  const salePrefix = lang === 'vi' ? '/ban-hang/laptop/' : '/sale/laptops/';
  const orderUrl = `${salePrefix}${orderSlug}/`;

  const [buyerInfo, setBuyerInfo] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '', email: '' });
  const [paymentMethod, setPaymentMethod] = useState('cash');

  const handlePaymentChange = (value) => {
    setPaymentMethod(value);
    try {
      window.localStorage.setItem('site-payment-method', value);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const info = readBuyerInfo();
    setBuyerInfo(info);
    if (!info) {
      // Pre-fill from logged-in user if available
      setForm((prev) => ({
        ...prev,
        name: user?.name || prev.name,
        email: user?.email || prev.email,
      }));
    }
  }, [user]);

  const cartItems = items.map((item) => {
    const product = allProducts.find((p) => p.id === item.productId);
    if (!product) return null;
    const price = parsePrice(product.price);
    return { ...item, product, price };
  }).filter(Boolean);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSaveBuyerInfo = (e) => {
    e.preventDefault();
    const info = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      email: form.email.trim(),
    };
    writeBuyerInfo(info);
    setBuyerInfo(info);
    setShowModal(false);
  };

  if (itemCount === 0) {
    return (
      <div className="cart-page">
        <h1>{t.cart.confirmTitle}</h1>
        <p className="cart-page-empty">{t.cart.empty}</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>{t.cart.confirmTitle}</h1>
      <p className="cart-page-empty">{t.cart.confirmHint}</p>

      {/* Buyer info section */}
      <div className="buyer-info-card">
        <h2>{t.cart.buyerInfo}</h2>
        {buyerInfo ? (
          <div className="buyer-info-details">
            <p><strong>{t.cart.buyerName}:</strong> {buyerInfo.name}</p>
            <p><strong>{t.cart.buyerPhone}:</strong> {buyerInfo.phone}</p>
            <p><strong>{t.cart.buyerAddress}:</strong> {buyerInfo.address}</p>
            <p><strong>{t.cart.buyerEmail}:</strong> {buyerInfo.email}</p>
            <button
              type="button"
              className="buyer-info-update-btn"
              onClick={() => {
                setForm({
                  name: buyerInfo.name || '',
                  phone: buyerInfo.phone || '',
                  address: buyerInfo.address || '',
                  email: buyerInfo.email || '',
                });
                setShowModal(true);
              }}
            >
              {t.cart.updateBuyerInfo}
            </button>
          </div>
        ) : (
          <div className="buyer-info-empty">
            <p>{t.cart.noBuyerInfo}</p>
            <button
              type="button"
              className="buyer-info-update-btn"
              onClick={() => setShowModal(true)}
            >
              {t.cart.updateBuyerInfo}
            </button>
          </div>
        )}
      </div>

      {/* Payment method section */}
      <div className="payment-method-card">
        <h2>{t.cart.paymentMethod}</h2>
        <div className="payment-method-options">
          <label className="payment-method-option">
            <input
              type="radio"
              name="paymentMethod"
              value="cash"
              checked={paymentMethod === 'cash'}
              onChange={() => handlePaymentChange('cash')}
            />
            {t.cart.paymentCash}
          </label>
          <label className="payment-method-option">
            <input
              type="radio"
              name="paymentMethod"
              value="bank"
              checked={paymentMethod === 'bank'}
              onChange={() => handlePaymentChange('bank')}
            />
            {t.cart.paymentBank}
          </label>
        </div>
        {paymentMethod === 'bank' && (
          <div className="bank-transfer-info">
            <p><strong>{t.cart.bankName}</strong></p>
            <p>{t.cart.bankAccount}</p>
            <div className="bank-qr">
              <img src="/images/qr-vietcombank.png" alt={t.cart.bankQR} width="180" height="180" />
              <p>{t.cart.bankQR}</p>
            </div>
          </div>
        )}
      </div>

      {/* Delivery method section */}
      <div className="delivery-method-card">
        <h2>{t.cart.deliveryMethod}</h2>
        <p className="delivery-method-value">{t.cart.deliveryPickup}</p>
      </div>

      <ul className="cart-page-list">
        {cartItems.map((item) => (
          <li className="cart-page-item" key={item.productId}>
            <div className="cart-page-item-image" aria-hidden="true">
              <img src={item.product.image || '/images/laptop.svg'} alt="" width="96" height="72" />
            </div>
            <div className="cart-page-item-info">
              <h2>{item.product.brand} {item.product.model}</h2>
              <div className="cart-page-item-price">{formatPrice(item.price)} × {item.quantity}</div>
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
        <Link className="cart-page-confirm" href={orderUrl}>
          {t.cart.placeOrder}
        </Link>
      </div>

      {/* Modal for updating buyer info */}
      {showModal && (
        <div className="buyer-modal-backdrop" onClick={() => setShowModal(false)} role="presentation">
          <div className="buyer-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <h3>{t.cart.updateBuyerInfo}</h3>
            <form onSubmit={handleSaveBuyerInfo}>
              <label>
                {t.cart.buyerName}
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </label>
              <label>
                {t.cart.buyerPhone}
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                />
              </label>
              <label>
                {t.cart.buyerAddress}
                <textarea
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  required
                  rows={3}
                />
              </label>
              <label>
                {t.cart.buyerEmail}
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </label>
              <div className="buyer-modal-actions">
                <button type="button" className="buyer-modal-cancel" onClick={() => setShowModal(false)}>
                  Hủy
                </button>
                <button type="submit" className="buyer-modal-save">
                  {t.cart.saveBuyerInfo}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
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
