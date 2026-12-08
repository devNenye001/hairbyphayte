import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import BestSellers from '../components/BestSellers';
import './NotFound.css';

const ease = [0.22, 1, 0.36, 1];

export default function NotFound({ onAddToCart, wishlistIds, onToggleWishlist }) {
  return (
    <main className="not-found">
      <section className="not-found__hero container">
        <motion.h1
          className="not-found__title display"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease }}
        >
          Page not found
        </motion.h1>

        <motion.p
          className="not-found__copy"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.55, ease }}
        >
          Unfortunately the page you’re looking for doesn’t seem to exist.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.26, duration: 0.45, ease }}
        >
          <motion.span
            className="not-found__btn-wrap"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
          >
            <Link to="/" className="btn btn--primary not-found__btn">
              Go Home
            </Link>
          </motion.span>
        </motion.div>
      </section>

      <BestSellers
        onAddToCart={onAddToCart}
        wishlistIds={wishlistIds}
        onToggleWishlist={onToggleWishlist}
      />
    </main>
  );
}
