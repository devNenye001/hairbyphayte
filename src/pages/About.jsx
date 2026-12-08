import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiPlay, FiPause, FiScissors, FiTruck, FiStar } from 'react-icons/fi';
import { FaInstagram, FaTiktok } from 'react-icons/fa';
import './About.css';

const ease = [0.22, 1, 0.36, 1];

const galleryImages = [
  { src: '/wig4.jpeg', alt: 'Dollface Hair luxury curly wig' },
  { src: '/wig2.jpeg', alt: 'Cooperate Girly wavy wig' },
  { src: '/wig3.jpeg', alt: 'Clara Baby sleek bob wig' },
];

const whyFeatures = [
  {
    icon: <FiScissors size={19} />,
    title: 'Custom Installations',
    copy: 'We also help you style and install it professionally.',
  },
  {
    icon: <FiTruck size={19} />,
    title: 'Fast and Reliable Delivery',
    copy: 'Quick and secure delivery across Benin City and nationwide.',
  },
  {
    icon: <FiStar size={19} />,
    title: 'Premium Quality Hair',
    copy: 'Our wigs are soft, durable, luxury, and worth the money.',
  },
];

const reviewVideos = [
  { id: 'rev1', src: '/review1.mp4', label: 'Customer review 1' },
  { id: 'rev2', src: '/review2.mp4', label: 'Customer review 2' },
  { id: 'rev3', src: '/review3.mp4', label: 'Customer review 3' },
  { id: 'rev4', src: '/review4.mp4', label: 'Customer review 4' },
];

export default function About() {
  const [pausedVideos, setPausedVideos] = useState({});
  const videoRefs = useRef({});

  const toggleReviewVideo = (id) => {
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
    <main className="about-page">
      {/* 1. STORY HERO */}
      <section className="about-hero container" aria-labelledby="about-hero-heading">
        <motion.h1
          id="about-hero-heading"
          className="about-hero__title display"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease }}
        >
          More Than Hair. Its Your Crown.
        </motion.h1>

        <motion.div
          className="about-hero__copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.65, ease }}
        >
          <p className="about-hero__p about-hero__p--lead">
            At HairByPhayte, we believe great hair is more than just a look — it’s a feeling. It’s
            the confidence that comes with looking good, the excitement of trying a new style and
            the joy of feeling beautiful in your own way.
          </p>
          <p className="about-hero__p about-hero__p--fade">
            We’re passionate about bringing you gorgeous, quality wigs that make it easy to express
            yourself, switch up your look and show up with confidence. Whether you love sleek and
            elegant styles, soft waves or full bouncy curls, we’re here to help you find a look that
            feels like you.
          </p>
        </motion.div>

        <motion.p
          className="about-hero__signature"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.28, duration: 0.6, ease }}
        >
          With love, HairByPhayte.
        </motion.p>
      </section>

      {/* 2. FULL-WIDTH 3-IMAGE GALLERY */}
      <section className="about-gallery" aria-label="HairByPhayte collection showcase">
        {galleryImages.map((img, idx) => (
          <motion.div
            key={img.src}
            className="about-gallery__item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: idx * 0.08, ease }}
          >
            <motion.img
              src={img.src}
              alt={img.alt}
              className="about-gallery__img"
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.6, ease }}
            />
          </motion.div>
        ))}
      </section>

      {/* 3. WHY CHOOSE US */}
      <section className="about-why container" aria-labelledby="about-why-heading">
        <span className="eyebrow">Why Choose Us</span>
        <motion.h2
          id="about-why-heading"
          className="about-why__title display"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease }}
        >
          Premium Wigs For Premium Girls.
        </motion.h2>

        <div className="about-why__grid">
          {whyFeatures.map((feat, idx) => (
            <motion.div
              key={feat.title}
              className="about-why__card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease }}
            >
              <motion.div
                className="about-why__icon"
                whileHover={{ scale: 1.1, rotate: -6 }}
                transition={{ duration: 0.25 }}
              >
                {feat.icon}
              </motion.div>
              <h3 className="about-why__card-title">{feat.title}</h3>
              <p className="about-why__card-copy">{feat.copy}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. REVIEWS - OUR CUSTOMERS */}
      <section className="about-reviews container" aria-labelledby="about-reviews-heading">
        <span className="eyebrow">Reviews</span>
        <motion.h2
          id="about-reviews-heading"
          className="about-reviews__title display"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease }}
        >
          Our Customers
        </motion.h2>

        <div className="about-reviews__grid">
          {reviewVideos.map((vid, idx) => {
            const isPlaying = !pausedVideos[vid.id];
            return (
              <motion.div
                key={vid.id}
                className="review-card"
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
                  className="review-card__video"
                  autoPlay
                  muted
                  loop
                  playsInline
                  onClick={() => toggleReviewVideo(vid.id)}
                />
                <motion.button
                  type="button"
                  className={`review-card__play ${isPlaying ? 'review-card__play--playing' : ''}`}
                  onClick={() => toggleReviewVideo(vid.id)}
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
      </section>

      {/* 5. FOLLOW US (IG & TIKTOK ONLY) */}
      <section className="about-follow container" aria-labelledby="about-follow-heading">
        <motion.h2
          id="about-follow-heading"
          className="about-follow__title display"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease }}
        >
          Follow Us
        </motion.h2>

        <motion.div
          className="about-follow__icons"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.1, duration: 0.5, ease }}
        >
          <motion.a
            href="https://www.instagram.com/Hairbyphayte/"
            target="_blank"
            rel="noreferrer"
            className="about-follow__btn"
            aria-label="Follow HairByPhayte on Instagram"
            whileHover={{ scale: 1.12, backgroundColor: '#5c0497', color: '#ffffff' }}
            whileTap={{ scale: 0.92 }}
          >
            <FaInstagram size={18} />
          </motion.a>
          <motion.a
            href="https://www.tiktok.com/@hairbyphaytee"
            target="_blank"
            rel="noreferrer"
            className="about-follow__btn"
            aria-label="Follow HairByPhayte on TikTok"
            whileHover={{ scale: 1.12, backgroundColor: '#5c0497', color: '#ffffff' }}
            whileTap={{ scale: 0.92 }}
          >
            <FaTiktok size={17} />
          </motion.a>
        </motion.div>
      </section>

      {/* 6. FINAL CTA BANNER */}
      <section className="final-cta" aria-labelledby="about-cta-heading">
        <div className="final-cta__overlay" aria-hidden="true" />
        <motion.div
          className="final-cta__inner container"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease }}
        >
          <h2 id="about-cta-heading" className="final-cta__title display">
            Find Your Next Hair Crush.
          </h2>
          <p className="final-cta__copy">
            Your dream hair is waiting. Find the perfect wig, switch up your look and let your
            confidence do the talking.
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
