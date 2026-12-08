import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiLock } from 'react-icons/fi';
import { formatNaira } from '../data/products';
import './Checkout.css';

const ease = [0.22, 1, 0.36, 1];

const DELIVERY_OPTIONS = [
  { id: 'standard', label: 'Standard Delivery (3–5 days)', fee: 3500 },
  { id: 'express', label: 'Express Delivery (1–2 days)', fee: 6500 },
];

export default function Checkout({ items = [], onPlaceOrder }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
  });
  const [deliveryId, setDeliveryId] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('online');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalQty = items.reduce((sum, item) => sum + item.qty, 0);
  const deliveryFee =
    items.length > 0
      ? DELIVERY_OPTIONS.find((d) => d.id === deliveryId)?.fee ?? 3500
      : 0;
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const grandTotal = Math.max(0, subtotal - discount + deliveryFee);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'PHAYTE10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('Try code PHAYTE10 for 10% off.');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    const orderNum = `Order #CC${Math.floor(1025 + Math.random() * 900)}`;
    onPlaceOrder?.({
      orderNumber: orderNum,
      customer: form,
      items,
      total: grandTotal,
    });
    setConfirmedOrder({
      orderNumber: orderNum,
      name: form.name,
      total: grandTotal,
      count: totalQty,
    });
  };

  if (confirmedOrder) {
    return (
      <main className="checkout-page container">
        <motion.section
          className="checkout-success"
          initial={{ opacity: 0, scale: 0.95, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, ease }}
        >
          <span className="checkout-success__icon" aria-hidden="true">
            <FiCheckCircle size={42} />
          </span>
          <h1 className="checkout-success__title display">Order Confirmed!</h1>
          <p className="checkout-success__copy">
            Thank you{confirmedOrder.name ? `, ${confirmedOrder.name}` : ''}! Your order{' '}
            <strong>{confirmedOrder.orderNumber}</strong> ({confirmedOrder.count}{' '}
            {confirmedOrder.count === 1 ? 'wig' : 'wigs'} · {formatNaira(confirmedOrder.total)})
            has been received and is being prepared.
          </p>
          <div className="checkout-success__actions">
            <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
              <Link to="/orders" className="btn btn--primary">
                View My Orders
              </Link>
            </motion.span>
            <Link to="/shop" className="checkout-success__link">
              Continue Shopping
            </Link>
          </div>
        </motion.section>
      </main>
    );
  }

  return (
    <main className="checkout-page container">
      <motion.h1
        className="checkout-page__title display"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
      >
        Checkout
      </motion.h1>

      {items.length === 0 ? (
        <motion.section
          className="empty-state"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          <h2 className="empty-state__title display">Your cart is empty</h2>
          <p className="empty-state__copy">
            Add your favourite HairByPhayte wigs to your cart before proceeding to checkout.
          </p>
          <motion.span whileHover={{ scale: 1.04, y: -1 }} whileTap={{ scale: 0.96 }}>
            <Link to="/shop" className="btn btn--primary empty-state__btn">
              Browse Wigs
            </Link>
          </motion.span>
        </motion.section>
      ) : (
        <form className="checkout-grid" onSubmit={handleSubmit}>
          {/* Left: Delivery & Payment */}
          <motion.div
            className="checkout-form"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.55, ease }}
          >
            <h2 className="checkout-section-title display">Delivery Information</h2>

            <div className="form-field">
              <label htmlFor="co-name" className="form-field__label display">
                Full Name
              </label>
              <input
                id="co-name"
                type="text"
                required
                className="form-field__input"
                placeholder="e.g Rosemary"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="checkout-row">
              <div className="form-field">
                <label htmlFor="co-email" className="form-field__label display">
                  Email
                </label>
                <input
                  id="co-email"
                  type="email"
                  required
                  className="form-field__input"
                  placeholder="example@gmail.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="co-phone" className="form-field__label display">
                  Phone Number
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  required
                  className="form-field__input"
                  placeholder="+234 815 336 2341"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="co-address" className="form-field__label display">
                Delivery Address
              </label>
              <input
                id="co-address"
                type="text"
                required
                className="form-field__input"
                placeholder="Street address, apartment or landmark"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label htmlFor="co-city" className="form-field__label display">
                City / State
              </label>
              <input
                id="co-city"
                type="text"
                required
                className="form-field__input"
                placeholder="e.g Benin City, Edo State"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
              />
            </div>

            <h2 className="checkout-section-title display checkout-section-title--spaced">
              Delivery Method
            </h2>
            <div className="checkout-options">
              {DELIVERY_OPTIONS.map((opt) => (
                <label
                  key={opt.id}
                  className={`checkout-option ${deliveryId === opt.id ? 'checkout-option--active' : ''}`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryId === opt.id}
                    onChange={() => setDeliveryId(opt.id)}
                  />
                  <span className="checkout-option__label">{opt.label}</span>
                  <span className="checkout-option__price">{formatNaira(opt.fee)}</span>
                </label>
              ))}
            </div>

            <h2 className="checkout-section-title display checkout-section-title--spaced">
              Payment Method
            </h2>
            <div className="checkout-options">
              <label
                className={`checkout-option ${paymentMethod === 'online' ? 'checkout-option--active' : ''}`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'online'}
                  onChange={() => setPaymentMethod('online')}
                />
                <span className="checkout-option__label">
                  Pay Online (Card / Bank Transfer)
                </span>
              </label>
              <label
                className={`checkout-option ${paymentMethod === 'whatsapp' ? 'checkout-option--active' : ''}`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'whatsapp'}
                  onChange={() => setPaymentMethod('whatsapp')}
                />
                <span className="checkout-option__label">
                  Confirm Payment via WhatsApp (+234 815 336 2341)
                </span>
              </label>
            </div>
          </motion.div>

          {/* Right: Order Summary */}
          <motion.aside
            className="checkout-summary"
            aria-label="Order summary"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.55, ease }}
          >
            <h2 className="checkout-section-title display">Order Summary</h2>

            <div className="checkout-items">
              {items.map((item) => (
                <div key={item.id} className="checkout-item">
                  <img src={item.image} alt={item.name} className="checkout-item__img" />
                  <div className="checkout-item__info">
                    <p className="checkout-item__name display">{item.name}</p>
                    <p className="checkout-item__qty">Qty: {item.qty}</p>
                  </div>
                  <p className="checkout-item__price">{formatNaira(item.price * item.qty)}</p>
                </div>
              ))}
            </div>

            <div className="checkout-promo">
              <input
                type="text"
                className="checkout-promo__input"
                placeholder="Discount code (PHAYTE10)"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                aria-label="Discount code"
              />
              <button
                type="button"
                className="checkout-promo__btn"
                onClick={handleApplyPromo}
              >
                Apply
              </button>
            </div>
            {promoError && <p className="checkout-promo__msg">{promoError}</p>}
            {promoApplied && (
              <p className="checkout-promo__msg checkout-promo__msg--ok">
                10% discount applied!
              </p>
            )}

            <div className="checkout-totals">
              <div className="checkout-totals__row">
                <span>
                  Subtotal ({totalQty} {totalQty === 1 ? 'Wig' : 'Wigs'})
                </span>
                <span>{formatNaira(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="checkout-totals__row checkout-totals__row--discount">
                  <span>Discount (10%)</span>
                  <span>-{formatNaira(discount)}</span>
                </div>
              )}
              <div className="checkout-totals__row">
                <span>Delivery</span>
                <span>{formatNaira(deliveryFee)}</span>
              </div>
              <div className="checkout-totals__row checkout-totals__row--grand">
                <span>Total</span>
                <strong>{formatNaira(grandTotal)}</strong>
              </div>
            </div>

            <motion.button
              type="submit"
              className="btn btn--primary checkout-submit"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              <FiLock size={15} aria-hidden="true" />
              Place Order · {formatNaira(grandTotal)}
            </motion.button>
          </motion.aside>
        </form>
      )}
    </main>
  );
}
