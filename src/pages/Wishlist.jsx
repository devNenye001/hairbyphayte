import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import BestSellers from '../components/BestSellers';
import { formatNaira } from '../data/products';
import './Wishlist.css';

const ease = [0.22, 1, 0.36, 1];

export default function Wishlist({
  items = [],
  wishlistIds = [],
  onToggleWishlist,
  onAddToCart,
}) {
  const [addedId, setAddedId] = useState(null);

  const handleAdd = (product) => {
    setAddedId(product.id);
    onAddToCart?.(product);
    setTimeout(() => setAddedId((cur) => (cur === product.id ? null : cur)), 1400);
  };

  return (
    <main className="wishlist-page">
      <div className="container">
        <motion.h1
          className="wishlist-page__title display"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          Wishlist
        </motion.h1>

        {items.length === 0 ? (
          <motion.section
            className="empty-state"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.55, ease }}
          >
            <h2 className="empty-state__title display">Nothing just saved yet</h2>
            <p className="empty-state__copy">
              Found a wig you love? Tap the heart icon to save it here and keep your favourites
              close.
            </p>
            <motion.span
              className="inline-wrap"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              <Link to="/shop" className="btn btn--primary empty-state__btn">
                Explore our Wigs
              </Link>
            </motion.span>
          </motion.section>
        ) : (
          <section className="wishlist-grid" aria-label="Saved wigs">
            <AnimatePresence>
              {items.map((product) => {
                const isAdded = addedId === product.id;
                return (
                  <motion.article
                    key={product.id}
                    className="shop-card"
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.4, ease }}
                  >
                    <div className="shop-card__media">
                      <motion.img
                        src={product.image}
                        alt={product.name}
                        className="shop-card__img"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.6, ease }}
                      />

                      <motion.button
                        type="button"
                        className="shop-card__wish shop-card__wish--active"
                        onClick={() => onToggleWishlist?.(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.85 }}
                      >
                        <FaHeart size={16} />
                      </motion.button>

                      <motion.button
                        type="button"
                        className={`shop-card__cta ${isAdded ? 'shop-card__cta--added' : ''}`}
                        onClick={() => handleAdd(product)}
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.96 }}
                      >
                        {isAdded ? 'Added!' : 'Add to Cart'}
                      </motion.button>
                    </div>

                    <div className="shop-card__meta">
                      <h2 className="shop-card__name display">{product.name}</h2>
                      <div className="shop-card__prices">
                        <span className="shop-card__price">{formatNaira(product.price)}</span>
                        {product.oldPrice && (
                          <span className="shop-card__old">{formatNaira(product.oldPrice)}</span>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </section>
        )}
      </div>

      {items.length === 0 && (
        <BestSellers
          onAddToCart={onAddToCart}
          wishlistIds={wishlistIds}
          onToggleWishlist={onToggleWishlist}
        />
      )}
    </main>
  );
}
