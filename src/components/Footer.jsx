import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiMail } from 'react-icons/fi';
import './Footer.css';

const ease = [0.22, 1, 0.36, 1];

const shopLinks = [
  { label: 'New Arrivals', to: '/#new-arrivals' },
  { label: 'Best Sellers', to: '/#best-sellers' },
  { label: 'Curly Wigs', to: '/shop/curly-wigs' },
  { label: 'Closure & Frontal Wigs', to: '/shop/closure-frontal-wigs' },
  { label: 'Bob Wigs', to: '/shop/bob-wigs' },
];

const discoverLinks = [
  { label: 'Contact Us', to: '/contact' },
  { label: 'Wig Care Guides', to: '/faqs#wig-care' },
  { label: 'FAQs', to: '/faqs' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__divider" />

        <motion.div
          className="footer__grid"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease }}
        >
          <div className="footer__col">
            <h3 className="footer__heading display">Shop</h3>
            <ul className="footer__list">
              {shopLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading display">Discover</h3>
            <ul className="footer__list">
              {discoverLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__newsletter">
            <h3 className="footer__heading display">A Little Hair Love in Your Inbox</h3>
            <p className="footer__copy">
              Be the first to know about new arrivals, exclusive deals, hair tips and special offers.
            </p>

            <form className="footer__form" onSubmit={handleSubmit}>
              <label className="footer__input-wrap">
                <FiMail className="footer__mail-icon" aria-hidden="true" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Your email address"
                  className="footer__input"
                  aria-label="Your email address"
                />
              </label>

              <motion.button
                type="submit"
                className="btn btn--primary footer__submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
              >
                {subscribed ? 'Subscribed' : 'Subscribe'}
              </motion.button>
            </form>
          </div>
        </motion.div>

        <div className="footer__bottom">
          <p className="footer__legal">© 2026 HairByPhatye. All rights reserved.</p>
          <div className="footer__policies">
            <Link to="/privacy-policy" className="footer__policy-link">
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/terms" className="footer__policy-link">
              Terms &amp; Conditions
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/shipping" className="footer__policy-link">
              Shipping &amp; Returns
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
