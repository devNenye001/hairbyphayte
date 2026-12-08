import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHeart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { products, formatNaira } from '../data/products';
import './Shop.css';

const ease = [0.22, 1, 0.36, 1];

// 3 rows of 4 cards matching the Shop page design
const shopCatalog = [
  { ...products[2], uid: 'shop-1' }, // Dollface Hair
  { ...products[1], uid: 'shop-2' }, // Cooperate Girly
  { ...products[3], uid: 'shop-3' }, // Glossy Girl
  { ...products[0], uid: 'shop-4' }, // Clara Baby
  { ...products[1], uid: 'shop-5' }, // Cooperate Girly
  { ...products[0], uid: 'shop-6' }, // Clara Baby
  { ...products[2], uid: 'shop-7' }, // Dollface Hair
  { ...products[3], uid: 'shop-8' }, // Glossy Girl
  { ...products[0], uid: 'shop-9' }, // Clara Baby
  { ...products[2], uid: 'shop-10' }, // Dollface Hair
  { ...products[3], uid: 'shop-11' }, // Glossy Girl
  { ...products[1], uid: 'shop-12' }, // Cooperate Girly
];

export default function Shop({ onAddToCart }) {
  const [liked, setLiked] = useState({});
  const [addedUid, setAddedUid] = useState(null);

  const toggleLike = (uid) => {
    setLiked((prev) => ({ ...prev, [uid]: !prev[uid] }));
  };

  const handleAdd = (item) => {
    setAddedUid(item.uid);
    onAddToCart?.(item);
    setTimeout(() => setAddedUid((cur) => (cur === item.uid ? null : cur)), 1400);
  };

  return (
    <main className="shop-page container">
      <motion.h1
        className="shop-page__title display"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
      >
        Shop
      </motion.h1>

      <section className="shop-grid" aria-label="All wigs">
        {shopCatalog.map((product, index) => {
          const isLiked = !!liked[product.uid];
          const isAdded = addedUid === product.uid;

          return (
            <motion.article
              key={product.uid}
              className="shop-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.06, ease }}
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
                  className={`shop-card__wish ${isLiked ? 'shop-card__wish--active' : ''}`}
                  onClick={() => toggleLike(product.uid)}
                  aria-label={
                    isLiked
                      ? `Remove ${product.name} from wishlist`
                      : `Add ${product.name} to wishlist`
                  }
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.85 }}
                >
                  {isLiked ? <FaHeart size={16} /> : <FiHeart size={17} />}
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
      </section>
    </main>
  );
}
