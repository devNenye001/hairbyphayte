import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { products, formatNaira } from '../data/products';
import './BestSellers.css';

const ease = [0.22, 1, 0.36, 1];

export default function BestSellers({
  id,
  title = 'Best sellers',
  items = products,
  onAddToCart,
  wishlistIds,
  onToggleWishlist,
}) {
  const trackRef = useRef(null);
  const [localLiked, setLocalLiked] = useState({});
  const [addedId, setAddedId] = useState(null);
  const headingId = `${title.toLowerCase().replace(/\s+/g, '-')}-heading`;

  const scrollByCards = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('.bs-card');
    const step = card ? card.offsetWidth + 20 : 320;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const toggleLike = (prodId) => {
    if (onToggleWishlist) {
      onToggleWishlist(prodId);
    } else {
      setLocalLiked((prev) => ({ ...prev, [prodId]: !prev[prodId] }));
    }
  };

  const handleAdd = (product) => {
    setAddedId(product.id);
    onAddToCart?.(product);
    setTimeout(() => setAddedId((cur) => (cur === product.id ? null : cur)), 1400);
  };

  return (
    <section id={id} className="bestsellers container" aria-labelledby={headingId}>
      <div className="bestsellers__head">
        <motion.h2
          id={headingId}
          className="bestsellers__title display"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease }}
        >
          {title}
        </motion.h2>

        <motion.div
          className="bestsellers__arrows"
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease }}
        >
          <motion.button
            type="button"
            className="bestsellers__arrow"
            onClick={() => scrollByCards(-1)}
            aria-label="Scroll best sellers left"
            whileHover={{ scale: 1.08, borderColor: '#5c0497', color: '#5c0497' }}
            whileTap={{ scale: 0.92 }}
          >
            <FiChevronLeft size={18} />
          </motion.button>
          <motion.button
            type="button"
            className="bestsellers__arrow"
            onClick={() => scrollByCards(1)}
            aria-label="Scroll best sellers right"
            whileHover={{ scale: 1.08, borderColor: '#5c0497', color: '#5c0497' }}
            whileTap={{ scale: 0.92 }}
          >
            <FiChevronRight size={18} />
          </motion.button>
        </motion.div>
      </div>

      <div className="bestsellers__track" ref={trackRef}>
        {items.map((product, index) => {
          const isLiked = wishlistIds
            ? wishlistIds.includes(product.id)
            : !!localLiked[product.id];
          const isAdded = addedId === product.id;

          return (
            <motion.article
              key={product.id}
              className="bs-card"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease }}
            >
              <div className="bs-card__media">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="bs-card__img"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6, ease }}
                />

                <motion.button
                  type="button"
                  className={`bs-card__wish ${isLiked ? 'bs-card__wish--active' : ''}`}
                  onClick={() => toggleLike(product.id)}
                  aria-label={isLiked ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.85 }}
                >
                  {isLiked ? <FaHeart size={16} /> : <FiHeart size={17} />}
                </motion.button>

                <motion.button
                  type="button"
                  className={`bs-card__cta ${isAdded ? 'bs-card__cta--added' : ''}`}
                  onClick={() => handleAdd(product)}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                >
                  {isAdded ? 'Added!' : 'Add to Cart'}
                </motion.button>
              </div>

              <div className="bs-card__meta">
                <h3 className="bs-card__name display">{product.name}</h3>
                <div className="bs-card__prices">
                  <span className="bs-card__price">{formatNaira(product.price)}</span>
                  {product.oldPrice && (
                    <span className="bs-card__old">{formatNaira(product.oldPrice)}</span>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
