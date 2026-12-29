'use client';

// OrderPage: order detail page shown after placing an order.
// Displays store info, buyer info, payment method, delivery method,
// and the ordered products with quantities and totals.

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../lang/LanguageProvider';
import { useLaptopProducts } from '../lib/useLaptopProducts';
import { useCart } from './CartProvider';
import { CONTACT_EMAIL, CONTACT_PHONE } from '../data/contact';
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

export default function OrderPage() {
  const { lang, t } = useLanguage();
  const { products: allProducts } = useLaptopProducts();
  const { items, itemCount } = useCart();
  const [buyerInfo, setBuyerInfo] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [mounted, setMounted] = useState(false);

  const confirmSlug = lang === 'vi' ? 'xac-nhan-don-hang' : 'order-confirmation';
  const salePrefix = lang === 'vi' ? '/ban-hang/laptop/' : '/sale/laptops/';
  const confirmUrl = `${salePrefix}${confirmSlug}/`;

  const handlePrint = () => {
    window.print();
  };

  useEffect(() => {
    setMounted(true);
    setBuyerInfo(readBuyerInfo());
    // Try to read payment method from localStorage if saved
    try {
      const pm = window.localStorage.getItem('site-payment-method');
      if (pm) setPaymentMethod(pm);
    } catch {
      // ignore
    }
  }, []);

  const cartItems = items.map((item) => {
    const product = allProducts.find((p) => p.id === item.productId);
    if (!product) return null;
    const price = parsePrice(product.price);
    return { ...item, product, price };
  }).filter(Boolean);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!mounted) {
    return (
      <div className="cart-page">
        <h1>{t.cart.orderPage}</h1>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>{t.cart.orderPage}</h1>

      <div className="order-actions">
        <Link className="order-back-btn" href={confirmUrl}>
          {t.cart.backToConfirm}
        </Link>
        <button type="button" className="order-print-btn" onClick={handlePrint}>
          {t.cart.printInvoice}
        </button>
      </div>

      {/* Store info */}
      <div className="buyer-info-card">
        <h2>{t.cart.orderStoreInfo}</h2>
        <div className="buyer-info-details">
          <p><strong>{t.cart.orderStoreName}</strong></p>
          <p><strong>{t.cart.orderStoreEmail}:</strong> {CONTACT_EMAIL}</p>
          <p><strong>{t.cart.orderStorePhone}:</strong> {CONTACT_PHONE}</p>
        </div>
      </div>

      {/* Buyer info */}
      {buyerInfo && (
        <div className="buyer-info-card">
          <h2>{t.cart.orderBuyerInfo}</h2>
          <div className="buyer-info-details">
            <p><strong>{t.cart.buyerName}:</strong> {buyerInfo.name}</p>
            <p><strong>{t.cart.buyerPhone}:</strong> {buyerInfo.phone}</p>
            <p><strong>{t.cart.buyerAddress}:</strong> {buyerInfo.address}</p>
            <p><strong>{t.cart.buyerEmail}:</strong> {buyerInfo.email}</p>
          </div>
        </div>
      )}

      {/* Payment method */}
      <div className="payment-method-card">
        <h2>{t.cart.orderPayment}</h2>
        <p className="delivery-method-value">
          {paymentMethod === 'bank' ? t.cart.paymentBank : t.cart.paymentCash}
        </p>
        {paymentMethod === 'bank' && (
          <div className="bank-transfer-info">
            <p><strong>{t.cart.bankName}</strong></p>
            <p>{t.cart.bankAccount}</p>
            <div className="bank-qr">
              <img src="/images/qr-vietcombank.png" alt={t.cart.bankQR} width="180" height="180" />
            </div>
          </div>
        )}
      </div>

      {/* Delivery method */}
      <div className="delivery-method-card">
        <h2>{t.cart.orderDelivery}</h2>
        <p className="delivery-method-value">{t.cart.deliveryPickup}</p>
      </div>

      {/* Products */}
      {itemCount > 0 && (
        <>
          <h2>{t.cart.orderProducts}</h2>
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
          </div>
        </>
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
