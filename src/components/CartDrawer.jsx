import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { IoCloseOutline } from 'react-icons/io5';
import { FiHeart, FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { formatNaira } from '../data/products';
import './CartDrawer.css';

const ease = [0.22, 1, 0.36, 1];

export default function CartDrawer({ open, onClose, items, onUpdateQty, onRemove }) {
  const navigate = useNavigate();
  const [liked, setLiked] = useState({});

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('no-scroll');
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const totalQty = items.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleContinue = () => {
    onClose();
    navigate('/shop');
  };

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="cart-backdrop"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          />

          <motion.aside
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease }}
          >
            <div className="cart-drawer__head">
              <h2 className="cart-drawer__title display">Cart</h2>
              <motion.button
                type="button"
                className="icon-btn"
                onClick={onClose}
                aria-label="Close cart"
                whileHover={{ rotate: 90 }}
                transition={{ duration: 0.25 }}
              >
                <IoCloseOutline size={24} />
              </motion.button>
            </div>

            {items.length === 0 ? (
              <motion.div
                className="cart-empty"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.45, ease }}
              >
                <img
                  src="/cart-pic.png"
                  alt="Empty shopping cart"
                  className="cart-empty__img"
                />
                <h3 className="cart-empty__heading">
                  Your cart is looking a
                  <br />
                  little empty!
                </h3>
                <p className="cart-empty__copy">
                  Looks like you haven’t added anything to your cart yet. Explore our wigs and find
                  something you love.
                </p>
                <motion.button
                  type="button"
                  className="btn btn--primary cart-drawer__cta"
                  onClick={handleContinue}
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                >
                  Continue Shopping
                </motion.button>
              </motion.div>
            ) : (
              <div className="cart-filled">
                <div className="cart-items">
                  <AnimatePresence initial={false}>
                    {items.map((item) => {
                      const isLiked = !!liked[item.id];
                      return (
                        <motion.div
                          key={item.id}
                          className="cart-item"
                          layout
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 40 }}
                          transition={{ duration: 0.28, ease }}
                        >
                          <div className="cart-item__top">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="cart-item__img"
                            />
                            <div className="cart-item__info">
                              <span className="cart-item__tag">New</span>
                              <h3 className="cart-item__name display">{item.name}</h3>
                              <p className="cart-item__price">{formatNaira(item.price)}</p>
                            </div>
                          </div>

                          <div className="cart-item__controls">
                            <div className="cart-qty">
                              <button
                                type="button"
                                className="cart-qty__btn"
                                onClick={() => onUpdateQty(item.id, item.qty - 1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                              >
                                <FiMinus size={13} />
                              </button>
                              <span className="cart-qty__val">{item.qty}</span>
                              <button
                                type="button"
                                className="cart-qty__btn"
                                onClick={() => onUpdateQty(item.id, item.qty + 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                              >
                                <FiPlus size={13} />
                              </button>
                            </div>

                            <div className="cart-item__actions">
                              <button
                                type="button"
                                className={`cart-item__icon ${isLiked ? 'cart-item__icon--liked' : ''}`}
                                onClick={() =>
                                  setLiked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                                }
                                aria-label={`Save ${item.name} to wishlist`}
                              >
                                {isLiked ? <FaHeart size={14} /> : <FiHeart size={15} />}
                              </button>
                              <span className="cart-item__sep" aria-hidden="true">
                                |
                              </span>
                              <button
                                type="button"
                                className="cart-item__icon"
                                onClick={() => onRemove(item.id)}
                                aria-label={`Remove ${item.name} from cart`}
                              >
                                <FiTrash2 size={15} />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>

                <div className="cart-footer">
                  <div className="cart-summary">
                    <div className="cart-summary__row">
                      <span>Order Summary:</span>
                      <span>
                        {totalQty} {totalQty === 1 ? 'Wig' : 'Wigs'}
                      </span>
                    </div>
                    <div className="cart-summary__row">
                      <span>Delivery:</span>
                      <span>Calculated at checkout</span>
                    </div>
                    <div className="cart-summary__row cart-summary__row--total">
                      <span>Total:</span>
                      <strong>{formatNaira(totalPrice)}</strong>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    className="btn btn--primary cart-drawer__cta"
                    onClick={handleCheckout}
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    Proceed to Checkout
                  </motion.button>

                  <button
                    type="button"
                    className="cart-drawer__continue"
                    onClick={handleContinue}
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
