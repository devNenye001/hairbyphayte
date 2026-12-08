import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { IoCloseOutline } from 'react-icons/io5';
import { FiArrowRight } from 'react-icons/fi';
import './SalesPopup.css';

const ease = [0.22, 1, 0.36, 1];
const STORAGE_KEY = 'hbp_sales_popup_seen';

function isHolidaySeason(date = new Date()) {
  const month = date.getMonth(); // 0-indexed: 10 = Nov, 11 = Dec
  const day = date.getDate();
  return (month === 10 && day >= 28) || (month === 11 && day <= 28);
}

export default function SalesPopup({ forceVariant }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const params = new URLSearchParams(location.search);
  const queryVariant = params.get('popup');
  const activeVariant =
    forceVariant ||
    (queryVariant === 'holiday' || queryVariant === 'normal'
      ? queryVariant
      : isHolidaySeason()
        ? 'holiday'
        : 'normal');

  useEffect(() => {
    // Allow explicit preview via ?popup=normal or ?popup=holiday on any route
    if (queryVariant === 'holiday' || queryVariant === 'normal') {
      setOpen(true);
      return;
    }

    // Show automatically once per session for first-time visitors on Home
    if (location.pathname !== '/') return;
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    const timer = setTimeout(() => {
      setOpen(true);
      sessionStorage.setItem(STORAGE_KEY, '1');
    }, 1500);

    return () => clearTimeout(timer);
  }, [location.pathname, queryVariant]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const handleClose = () => setOpen(false);

  const handleShop = () => {
    setOpen(false);
    navigate('/shop');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="popup-backdrop"
          onClick={handleClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
        >
          {activeVariant === 'holiday' ? (
            <motion.div
              className="popup-holiday"
              role="dialog"
              aria-modal="true"
              aria-labelledby="popup-holiday-title"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ duration: 0.4, ease }}
            >
              <motion.button
                type="button"
                className="popup-close popup-close--holiday"
                onClick={handleClose}
                aria-label="Close holiday sale popup"
                whileHover={{ rotate: 90, scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
              >
                <IoCloseOutline size={20} />
              </motion.button>

              <div className="popup-holiday__paper" onClick={handleShop} role="button" tabIndex={0}>
                <img
                  src="/christmas-decor.png"
                  alt="Christmas wreath decoration"
                  className="popup-holiday__wreath"
                />

                <h2 id="popup-holiday-title" className="popup-holiday__title display">
                  Holiday
                  <br />
                  sale<span className="popup-bang">!</span>
                </h2>

                <p className="popup-copy">
                  Your next hair obsession comes with a little discount. Sign up to unlock exclusive
                  offers and new arrivals.
                </p>

                <p className="popup-holiday__dates">Nov. 28 - Dec. 28</p>

                <p className="popup-holiday__note display">
                  Enjoy special discounts on selected wigs
                  <br />
                  while the offer lasts.
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              className="popup-normal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="popup-normal-title"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ duration: 0.4, ease }}
            >
              <motion.button
                type="button"
                className="popup-close popup-close--normal"
                onClick={handleClose}
                aria-label="Close discount sale popup"
                whileHover={{ rotate: 90, scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
              >
                <IoCloseOutline size={20} />
              </motion.button>

              <img
                src="/purple-ribbon.png"
                alt="Purple ribbon bow"
                className="popup-normal__ribbon"
              />

              <h2 id="popup-normal-title" className="popup-normal__title display">
                Discount
                <br />
                sale<span className="popup-bang">!</span>
              </h2>

              <p className="popup-copy">
                Your next hair obsession comes with a little discount. Sign up to unlock exclusive
                offers and new arrivals.
              </p>

              <motion.button
                type="button"
                className="btn btn--primary popup-normal__cta"
                onClick={handleShop}
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.96 }}
              >
                Shop Now
                <FiArrowRight size={15} aria-hidden="true" />
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
