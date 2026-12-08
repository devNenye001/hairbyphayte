import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { IoCloseOutline } from 'react-icons/io5';
import { FiChevronRight, FiChevronLeft, FiChevronDown, FiSearch, FiShoppingBag } from 'react-icons/fi';
import Logo from './Logo';
import useMediaQuery from '../hooks/useMediaQuery';
import { menuItems, featuredWig, formatNaira } from '../data/products';
import './Sidebar.css';

const ease = [0.22, 1, 0.36, 1];

const panelVariants = {
  enter: (dir) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.4, ease } },
  exit: (dir) => ({ x: dir > 0 ? -60 : 60, opacity: 0, transition: { duration: 0.25, ease } }),
};

const listVariants = {
  center: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
};

const itemVariants = {
  enter: { opacity: 0, x: -16 },
  center: { opacity: 1, x: 0, transition: { duration: 0.35, ease } },
};

export default function Sidebar({ open, onClose, onOpenCart }) {
  const isMobile = useMediaQuery('(max-width: 640px)');
  const [view, setView] = useState('main');
  const [direction, setDirection] = useState(1);
  const location = useLocation();
  const closeBtnRef = useRef(null);

  const activeItem = menuItems.find((i) => i.label === view);

  // Close when the route or hash changes
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.hash]);

  // Scroll lock, Escape key, focus, reset view
  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => setView('main'), 400);
      return () => clearTimeout(t);
    }
    document.body.classList.add('no-scroll');
    closeBtnRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const openSub = (label) => {
    setDirection(1);
    setView(label);
  };

  const goBack = () => {
    setDirection(-1);
    setView('main');
  };

  const width = isMobile ? '100%' : view === 'main' ? 400 : 620;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="sidebar__backdrop"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />

          <motion.aside
            className="sidebar"
            role="dialog"
            aria-modal="true"
            aria-label="Main menu"
            initial={{ x: '-100%' }}
            animate={{ x: 0, width }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.45, ease }}
          >
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              {view === 'main' ? (
                <motion.div
                  key="main"
                  className="sidebar__panel"
                  custom={direction}
                  variants={panelVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  {/* Header */}
                  <div className="sidebar__head">
                    <motion.button
                      ref={closeBtnRef}
                      className="icon-btn sidebar__close"
                      onClick={onClose}
                      aria-label="Close menu"
                      whileHover={{ rotate: 90 }}
                      transition={{ duration: 0.25 }}
                    >
                      <IoCloseOutline size={22} />
                    </motion.button>
                    <div className="sidebar__mobile-logo">
                      <Logo size="sm" onClick={onClose} />
                    </div>
                    <div className="sidebar__mobile-actions">
                      <Link to="/search" className="icon-btn" aria-label="Search">
                        <FiSearch size={17} />
                      </Link>
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label="Cart"
                        onClick={() => {
                          onClose();
                          onOpenCart?.();
                        }}
                      >
                        <FiShoppingBag size={17} />
                      </button>
                    </div>
                  </div>

                  {/* Links */}
                  <motion.ul className="sidebar__list" variants={listVariants}>
                    {menuItems.map((item) => (
                      <motion.li key={item.label} variants={itemVariants}>
                        {item.submenu ? (
                          <button className="sidebar__link" onClick={() => openSub(item.label)}>
                            <span>{item.label}</span>
                            <FiChevronRight className="sidebar__chev" />
                          </button>
                        ) : item.to === '/cart' ? (
                          <button
                            type="button"
                            className="sidebar__link"
                            onClick={() => {
                              onClose();
                              onOpenCart?.();
                            }}
                          >
                            <span>{item.label}</span>
                            <FiChevronRight className="sidebar__chev" />
                          </button>
                        ) : (
                          <Link to={item.to} className="sidebar__link" onClick={onClose}>
                            <span>{item.label}</span>
                            <FiChevronRight className="sidebar__chev" />
                          </Link>
                        )}
                      </motion.li>
                    ))}
                  </motion.ul>

                  {/* Footer */}
                  <motion.div
                    className="sidebar__foot"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <button className="sidebar__locale">
                      <img src="/us-flag.jpg" alt="" className="sidebar__flag" aria-hidden="true" />
                      United States
                      <span className="sidebar__sep">|</span>
                      English
                      <FiChevronDown size={12} />
                    </button>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key={view}
                  className="sidebar__panel"
                  custom={direction}
                  variants={panelVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  <div className="sidebar__head sidebar__head--sub">
                    <button className="icon-btn sidebar__back" onClick={goBack} aria-label="Back">
                      <FiChevronLeft size={18} />
                    </button>
                    <span className="sidebar__title">{activeItem?.label}</span>
                    <motion.button
                      className="icon-btn"
                      onClick={onClose}
                      aria-label="Close menu"
                      whileHover={{ rotate: 90 }}
                      transition={{ duration: 0.25 }}
                    >
                      <IoCloseOutline size={22} />
                    </motion.button>
                  </div>

                  <div className="sidebar__sub">
                    <motion.ul className="sidebar__sublist" variants={listVariants}>
                      {activeItem?.submenu.links.map((link) => (
                        <motion.li key={link.label} variants={itemVariants}>
                          <Link to={link.to} className="sidebar__sublink" onClick={onClose}>
                            {link.label}
                          </Link>
                        </motion.li>
                      ))}
                      <motion.li variants={itemVariants}>
                        <Link
                          to={activeItem?.submenu.allLink.to}
                          className="sidebar__sublink sidebar__sublink--all"
                          onClick={onClose}
                        >
                          {activeItem?.submenu.allLink.label}
                        </Link>
                      </motion.li>
                    </motion.ul>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25, duration: 0.5, ease }}
                    >
                      <Link
                        to={`/shop/${featuredWig.id}`}
                        className="sidebar__feature"
                        onClick={onClose}
                      >
                        <motion.img
                          src={featuredWig.image}
                          alt={featuredWig.name}
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.6, ease }}
                        />
                        <span className="sidebar__feature-info">
                          <span className="sidebar__feature-name display">{featuredWig.name}</span>
                          <span className="sidebar__feature-price">{formatNaira(featuredWig.price)}</span>
                        </span>
                      </Link>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
