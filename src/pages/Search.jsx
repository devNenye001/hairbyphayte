import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiSearch, FiHeart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { IoCloseOutline } from 'react-icons/io5';
import BestSellers from '../components/BestSellers';
import { products, formatNaira } from '../data/products';
import './Search.css';

const ease = [0.22, 1, 0.36, 1];

const searchableProducts = [
  { ...products[0], tags: ['bob', 'straight', 'clara', 'ash', 'closure'] },
  { ...products[1], tags: ['wavy', 'brown', 'frontal', 'closure', 'cooperate'] },
  { ...products[2], tags: ['curly', 'black', 'dollface', 'bouncy', 'frontal'] },
  { ...products[3], tags: ['blonde', 'wavy', 'bangs', 'glossy', 'fringe'] },
];

const quickFilters = ['All', 'Clara', 'Cooperate Girly', 'Dollface', 'Glossy', 'Bob', 'Curly'];

export default function Search({ onAddToCart, wishlistIds = [], onToggleWishlist }) {
  const [query, setQuery] = useState('');
  const [addedId, setAddedId] = useState(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || q === 'all') return searchableProducts;
    return searchableProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q)) ||
        String(p.price).includes(q)
    );
  }, [query]);

  const handleAdd = (product) => {
    setAddedId(product.id);
    onAddToCart?.(product);
    setTimeout(() => setAddedId((cur) => (cur === product.id ? null : cur)), 1400);
  };

  return (
    <main className="search-page">
      <div className="container">
        <motion.h1
          className="search-page__title display"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          Search
        </motion.h1>

        <motion.div
          className="search-bar"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5, ease }}
        >
          <FiSearch className="search-bar__icon" size={19} aria-hidden="true" />
          <input
            type="search"
            className="search-bar__input"
            placeholder="Search wigs by name or style (e.g. Clara, Curly, Bob)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search wigs"
            autoFocus
          />
          {query && (
            <button
              type="button"
              className="search-bar__clear"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <IoCloseOutline size={20} />
            </button>
          )}
        </motion.div>

        <div className="search-pills" role="group" aria-label="Quick search filters">
          {quickFilters.map((label) => {
            const active =
              (label === 'All' && !query.trim()) ||
              query.trim().toLowerCase() === label.toLowerCase();
            return (
              <button
                key={label}
                type="button"
                className={`search-pill ${active ? 'search-pill--active' : ''}`}
                onClick={() => setQuery(label === 'All' ? '' : label)}
              >
                {label}
              </button>
            );
          })}
        </div>

        {results.length === 0 ? (
          <motion.section
            className="empty-state"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease }}
          >
            <h2 className="empty-state__title display">No matching wigs found</h2>
            <p className="empty-state__copy">
              We couldn’t find any wigs matching “{query}”. Try another keyword or explore our best
              sellers below.
            </p>
            <motion.button
              type="button"
              className="btn btn--primary empty-state__btn"
              onClick={() => setQuery('')}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
            >
              Clear Search
            </motion.button>
          </motion.section>
        ) : (
          <>
            <p className="search-count">
              Showing {results.length} {results.length === 1 ? 'wig' : 'wigs'}
              {query.trim() ? ` for “${query.trim()}”` : ''}
            </p>

            <section className="search-grid" aria-label="Search results">
              <AnimatePresence>
                {results.map((product) => {
                  const isLiked = wishlistIds.includes(product.id);
                  const isAdded = addedId === product.id;
                  return (
                    <motion.article
                      key={product.id}
                      className="shop-card"
                      layout
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.94 }}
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
                          className={`shop-card__wish ${isLiked ? 'shop-card__wish--active' : ''}`}
                          onClick={() => onToggleWishlist?.(product.id)}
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
              </AnimatePresence>
            </section>
          </>
        )}
      </div>

      {results.length === 0 && (
        <BestSellers
          onAddToCart={onAddToCart}
          wishlistIds={wishlistIds}
          onToggleWishlist={onToggleWishlist}
        />
      )}
    </main>
  );
}
