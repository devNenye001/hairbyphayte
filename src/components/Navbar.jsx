import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiOutlineBars3 } from 'react-icons/hi2';
import { FiSearch, FiHeart, FiUser, FiShoppingBag } from 'react-icons/fi';
import Logo from './Logo';
import Sidebar from './Sidebar';
import './Navbar.css';

const iconHover = { scale: 1.12, color: '#5c0497' };
const iconTap = { scale: 0.9 };

const fadeDown = (delay = 0) => ({
  initial: { opacity: 0, y: -12 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
});

export default function Navbar({ cartCount = 0, onOpenCart }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__inner container">
          <motion.div className="navbar__left" {...fadeDown(0.2)}>
            <motion.button
              className="icon-btn navbar__menu"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              whileHover={iconHover}
              whileTap={iconTap}
            >
              <HiOutlineBars3 size={26} />
            </motion.button>
          </motion.div>

          <motion.div
            className="navbar__center"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Logo />
          </motion.div>

          <motion.nav
            className="navbar__right"
            aria-label="Quick actions"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.35 } } }}
          >
            {[
              { icon: <FiSearch size={20} />, label: 'Search', to: '/search', cls: '' },
              { icon: <FiHeart size={20} />, label: 'Wishlist', to: '/wishlist', cls: 'hide-sm' },
              { icon: <FiUser size={19} />, label: 'Account', to: '/account', cls: 'hide-sm' },
            ].map((item) => (
              <motion.div
                key={item.label}
                className={item.cls}
                variants={{ hidden: { opacity: 0, y: -10 }, show: { opacity: 1, y: 0 } }}
              >
                <motion.span className="navbar__icon-wrap" whileHover={iconHover} whileTap={iconTap}>
                  <Link to={item.to} className="icon-btn" aria-label={item.label}>
                    {item.icon}
                  </Link>
                </motion.span>
              </motion.div>
            ))}
            <motion.div variants={{ hidden: { opacity: 0, y: -10 }, show: { opacity: 1, y: 0 } }}>
              <motion.span className="navbar__icon-wrap" whileHover={iconHover} whileTap={iconTap}>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="icon-btn navbar__cart"
                  aria-label={`Cart, ${cartCount} items`}
                >
                  <FiShoppingBag size={20} />
                  {cartCount > 0 && (
                    <motion.span
                      className="navbar__badge"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </button>
              </motion.span>
            </motion.div>
          </motion.nav>
        </div>
      </header>

      <Sidebar open={menuOpen} onClose={closeMenu} onOpenCart={onOpenCart} />
    </>
  );
}
