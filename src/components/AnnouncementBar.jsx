import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiGift } from 'react-icons/fi';
import './AnnouncementBar.css';

export default function AnnouncementBar() {
  return (
    <motion.div
      className="announce"
      initial={{ y: '-100%' }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.p
        className="announce__text"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.5 }}
      >
        <motion.span
          className="announce__icon"
          animate={{ rotate: [0, -12, 12, -8, 0] }}
          transition={{ delay: 1, duration: 0.9, repeat: Infinity, repeatDelay: 4 }}
        >
          <FiGift aria-hidden="true" />
        </motion.span>
        Pretty Hair, Sweet Deals! Enjoy Exclusive Discounts—
        <Link to="/shop" className="announce__link">
          Shop Now
        </Link>
      </motion.p>
    </motion.div>
  );
}
