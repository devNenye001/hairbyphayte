import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiPlay, FiPause, FiAward, FiTruck, FiFeather } from 'react-icons/fi';
import BestSellers from '../components/BestSellers';
import { products } from '../data/products';
import './Home.css';

const ease = [0.22, 1, 0.36, 1];

// Order matching the homepage design
const homeBestSellers = [products[3], products[1], products[0], products[2]];
const homeNewArrivals = [products[1], products[0], products[2], products[3]];

const categories = [
  { label: 'Curly Wigs', image: '/wig4.jpeg', to: '/shop/curly-wigs' },
  { label: 'Closure & Frontal Wigs', image: '/wig2.jpeg', to: '/shop/closure-frontal-wigs' },
  { label: 'Bob Wigs', image: '/wig3.jpeg', to: '/shop/bob-wigs' },
];

const features = [
  {
    icon: <FiAward size={20} />,
    title: '100% Virgin Human Hair',
    copy: 'Silky, tangle-free strands sourced for lasting softness and natural shine.',
  },
  {
    icon: <FiTruck size={20} />,
    title: 'Fast & Reliable Delivery',
    copy: 'Quick nationwide and international shipping straight to your doorstep.',
  },
  {
    icon: <FiFeather size={20} />,
    title: 'Effortless Comfort',
    copy: 'Lightweight, breathable lace caps designed for all-day, headache-free wear.',
  },
];

const testimonials = [
  {
    quote:
      '“My absolute favorite thing about my wigs are how lightweight it feels! As a girl that hates how heavy wigs feel, it’s a breath of fresh air, literally”',
    author: '- @Shelley',
  },
  {
    quote:
      '“The lace melted so seamlessly my friends thought it was growing straight out of my scalp! Easily the softest luxury wig I have ever owned.”',
    author: '- @Amara',
  },
  {
    quote:
      '“Ordered the Dollface Hair on Tuesday and wore it to brunch on Friday. Zero shedding, bouncy curls all day, and non-stop compliments!”',
    author: '- @Chidinma',
  },
  {
    quote:
      '“Finally a wig brand that delivers true-to-photo quality. My Clara Baby bob still looks brand new and silky months later.”',
    author: '- @Toluwani',
  },
];

const socialVideos = [
  { id: 'vid1', src: '/video1.mp4', label: 'Hair diary video 1' },
  { id: 'vid2', src: '/video2.mp4', label: 'Hair diary video 2' },
  { id: 'vid3', src: '/video3.mp4', label: 'Hair diary video 3' },
  { id: 'vid4', src: '/video4.mp4', label: 'Hair diary video 4' },
];

export default function Home({ onAddToCart, wishlistIds, onToggleWishlist }) {
  const [pausedVideos, setPausedVideos] = useState({});
  const [reviewIdx, setReviewIdx] = useState(0);
  const [reviewPaused, setReviewPaused] = useState(false);
  const videoRefs = useRef({});

  useEffect(() => {
    if (reviewPaused) return;
    const timer = setInterval(() => {
      setReviewIdx((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [reviewPaused]);

  const toggleSocialVideo = (id) => {
    const target = videoRefs.current[id];
    if (!target) return;

    if (target.paused) {
      target.play().catch(() => {});
      setPausedVideos((prev) => ({ ...prev, [id]: false }));
    } else {
      target.pause();
      setPausedVideos((prev) => ({ ...prev, [id]: true }));
    }
  };

  return (
    <main className="home">
      {/* 1. HERO SECTION */}
      <section className="hero" aria-label="Hero">
        <div className="hero__video-stage" aria-hidden="true">
          <video
            className="hero__video"
            src="/hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          />
          <div className="hero__video-fade" />
        </div>

        <div className="hero__inner container">
          <motion.div
            className="hero__content"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
          >
            <h1 className="hero__title display">
              Good Hair, Great Mood,
              <br />
              Unmatched Confidence.
            </h1>

            <p className="hero__copy">
              Discover luxury wigs made to boost your beauty, elevate your style, and give you
              effortless confidence every single day.
            </p>

            <motion.span
              className="hero__btn-wrap"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              <Link to="/shop" className="btn btn--primary hero__btn">
                Explore Wigs
              </Link>
            </motion.span>
          </motion.div>
        </div>
      </section>

      {/* 2. BEST SELLERS */}
      <BestSellers
        id="best-sellers"
        title="Best sellers"
        items={homeBestSellers}
        onAddToCart={onAddToCart}
        wishlistIds={wishlistIds}
        onToggleWishlist={onToggleWishlist}
      />

      {/* 3. SHOP BY CATEGORY */}
      <section className="categories" aria-labelledby="categories-heading">
        <motion.h2
          id="categories-heading"
          className="categories__heading display container"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease }}
        >
          Shop By Category
        </motion.h2>

        <div className="categories__grid">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.label}
              className="category-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease }}
            >
              <Link to={cat.to} className="category-card__link">
                <motion.img
                  src={cat.image}
                  alt={cat.label}
                  className="category-card__img"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6, ease }}
                />
                <span className="category-card__label">{cat.label}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. TESTIMONIAL BANNER */}
      <section
        className="testimonial"
        aria-label="Customer testimonials"
        onMouseEnter={() => setReviewPaused(true)}
        onMouseLeave={() => setReviewPaused(false)}
      >
        <div className="testimonial__inner container">
          <div className="testimonial__stage">
            <AnimatePresence mode="wait">
              <motion.div
                key={reviewIdx}
                className="testimonial__slide"
                initial={{ opacity: 0, x: 48 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -48 }}
                transition={{ duration: 0.45, ease }}
              >
                <blockquote className="testimonial__quote">
                  {testimonials[reviewIdx].quote}
                </blockquote>
                <p className="testimonial__author">{testimonials[reviewIdx].author}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="testimonial__dots" role="tablist" aria-label="Select testimonial">
            {testimonials.map((item, idx) => (
              <button
                key={item.author}
                type="button"
                role="tab"
                aria-selected={idx === reviewIdx}
                aria-label={`Show review by ${item.author}`}
                className={`testimonial__dot ${idx === reviewIdx ? 'testimonial__dot--active' : ''}`}
                onClick={() => setReviewIdx(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED WIG (UCHE MOTANA) */}
      <section className="featured container" aria-labelledby="featured-heading">
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, ease }}
        >
          Featured Wig
        </motion.span>

        <motion.h2
          id="featured-heading"
          className="featured__title display"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.08, duration: 0.55, ease }}
        >
          Uche Motana
        </motion.h2>

        <motion.div
          className="featured__media"
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease }}
        >
          <motion.img
            src="/uche-motana.png"
            alt="Uche Motana luxury wig"
            className="featured__img"
            whileHover={{ y: -6, scale: 1.03 }}
            transition={{ duration: 0.45, ease }}
          />
        </motion.div>

        <motion.p
          className="featured__copy"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease }}
        >
          A gorgeous, silky body-wave unit crafted to frame your face effortlessly and elevate your
          beauty with grace and confidence.
        </motion.p>

        <motion.span
          className="inline-wrap"
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.96 }}
        >
          <Link to="/shop/uche-motana" className="btn btn--primary">
            Shop Uche Motana
            <FiArrowRight size={15} aria-hidden="true" />
          </Link>
        </motion.span>
      </section>

      {/* 6. NEW ARRIVALS */}
      <BestSellers
        id="new-arrivals"
        title="New Arrivals"
        items={homeNewArrivals}
        onAddToCart={onAddToCart}
        wishlistIds={wishlistIds}
        onToggleWishlist={onToggleWishlist}
      />

      {/* 7. ABOUT US */}
      <section className="about container" aria-labelledby="about-heading">
        <motion.div
          className="about__text"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease }}
        >
          <span className="eyebrow">About Us</span>
          <h2 id="about-heading" className="about__title display">
            Because Every Girl Deserves to Feel Beautiful.
          </h2>
          <p className="about__copy">
            At HairByPhayte, we believe good hair is more than just a finishing touch—it’s
            confidence, self-expression, and joy. We create pieces that make you feel amazing!
            Whether it’s bouncy curls, sleek bobs, or effortless waves, we have a luxury wig that
            complements your style and brings out your inner shine.
          </p>
          <motion.span
            className="inline-wrap"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
          >
            <Link to="/about" className="btn btn--primary">
              Learn More
            </Link>
          </motion.span>
        </motion.div>

        <motion.div
          className="about__visual"
          initial={{ opacity: 0, x: 28, rotate: 4 }}
          whileInView={{ opacity: 1, x: 0, rotate: 6 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease }}
          whileHover={{ rotate: 3, scale: 1.02 }}
        >
          <div className="about__frame" aria-hidden="true" />
          <img
            src="/wig2.jpeg"
            alt="HairByPhayte luxury wig"
            className="about__img"
          />
        </motion.div>
      </section>

      {/* 8. WHY CHOOSE US */}
      <section className="why container" aria-labelledby="why-heading">
        <span className="eyebrow">Why Choose Us</span>
        <motion.h2
          id="why-heading"
          className="why__title display"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease }}
        >
          Premium Wigs For Premium Girls.
        </motion.h2>

        <div className="why__grid">
          {features.map((feat, idx) => (
            <motion.div
              key={feat.title}
              className="why__card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease }}
            >
              <motion.div
                className="why__icon"
                whileHover={{ scale: 1.1, rotate: -6 }}
                transition={{ duration: 0.25 }}
              >
                {feat.icon}
              </motion.div>
              <h3 className="why__card-title">{feat.title}</h3>
              <p className="why__card-copy">{feat.copy}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 9. SOCIALS / HAIR DIARIES */}
      <section className="socials container" aria-labelledby="socials-heading">
        <span className="eyebrow">Socials</span>
        <motion.h2
          id="socials-heading"
          className="socials__title display"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease }}
        >
          Follow our hair diaries
        </motion.h2>

        <div className="socials__grid">
          {socialVideos.map((vid, idx) => {
            const isPlaying = !pausedVideos[vid.id];
            return (
              <motion.div
                key={vid.id}
                className="social-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease }}
              >
                <video
                  ref={(el) => {
                    videoRefs.current[vid.id] = el;
                  }}
                  src={vid.src}
                  className="social-card__video"
                  autoPlay
                  muted
                  loop
                  playsInline
                  onClick={() => toggleSocialVideo(vid.id)}
                />
                <motion.button
                  type="button"
                  className={`social-card__play ${isPlaying ? 'social-card__play--playing' : ''}`}
                  onClick={() => toggleSocialVideo(vid.id)}
                  aria-label={isPlaying ? `Pause ${vid.label}` : `Play ${vid.label}`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.92 }}
                >
                  {isPlaying ? <FiPause size={22} /> : <FiPlay size={22} style={{ marginLeft: 3 }} />}
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        <motion.span
          className="inline-wrap"
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.96 }}
        >
          <a
            href="https://www.tiktok.com/@hairbyphaytee"
            target="_blank"
            rel="noreferrer"
            className="btn btn--primary"
          >
            Follow us on TikTok
            <FiArrowRight size={15} aria-hidden="true" />
          </a>
        </motion.span>
      </section>

      {/* 10. FINAL CTA BANNER */}
      <section className="final-cta" aria-labelledby="cta-heading">
        <div className="final-cta__overlay" aria-hidden="true" />
        <motion.div
          className="final-cta__inner container"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease }}
        >
          <h2 id="cta-heading" className="final-cta__title display">
            Find Your Next Hair Crush.
          </h2>
          <p className="final-cta__copy">
            Your dream wig is waiting. Explore our luxury collection and step into effortless
            beauty today.
          </p>
          <motion.span
            className="inline-wrap"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
          >
            <Link to="/shop" className="btn btn--primary">
              Shop Now
              <FiArrowRight size={15} aria-hidden="true" />
            </Link>
          </motion.span>
        </motion.div>
      </section>
    </main>
  );
}
