import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiPlus, FiMinus } from 'react-icons/fi';
import './Faqs.css';

const ease = [0.22, 1, 0.36, 1];

const faqItems = [
  {
    q: 'How do I place an order',
    a: 'Placing an order is easy! Browse our wig collection, select your preferred style and length, add it to your cart and proceed to checkout to complete your purchase.',
  },
  {
    q: 'Do you deliver nationwide',
    a: 'Yes! We offer fast and reliable delivery across Benin City and nationwide throughout Nigeria, as well as international shipping upon request.',
  },
  {
    q: 'Can I pay online',
    a: 'Yes, we accept secure online payments via debit/credit cards and bank transfers directly at checkout, or you can confirm your order with us on WhatsApp.',
  },
  {
    q: 'Can I cancel or change my order after placing it',
    a: 'You can request a change or cancellation within 2 hours of placing your order by reaching out to us on WhatsApp (+2348153362341) before processing begins.',
  },
  {
    q: 'Can I return or exchange a wig',
    a: 'For hygiene reasons, wigs can only be exchanged if they are unworn, unaltered, with the lace intact and in original packaging within 48 hours of delivery.',
  },
];

const careSections = [
  {
    title: '1. Before Wearing Your Wig',
    tips: [
      'Gently detangle your wig before wearing it.',
      'Use a wide-tooth comb or wig brush, starting from the ends and working your way up. Avoid pulling or tugging on the hair.',
      'For curly or wavy wigs, use your fingers to gently separate the curls.',
    ],
  },
  {
    title: '2. Washing Your Wig',
    tips: [
      'Detangle the hair before washing.',
      'Use lukewarm water and a gentle, sulphate-free shampoo.',
      'Gently wash in a downward motion. Avoid rubbing or twisting the hair.',
      'Rinse thoroughly and apply a suitable conditioner.',
      'Allow the conditioner to sit briefly before rinsing.',
    ],
  },
  {
    title: '3. Drying Your Wig',
    tips: [
      'Gently squeeze out excess water using a soft towel. Do not rub.',
      'Allow your wig to air-dry whenever possible.',
      'Place it on a wig stand to maintain its shape.',
      'Avoid excessive heat when drying.',
    ],
  },
  {
    title: '4. Styling Your Wig',
    tips: [
      'Always use a heat protectant before applying heat.',
      'Use moderate heat settings and avoid frequent heat styling.',
      'Use suitable styling products without applying too much.',
      'For curly and wavy textures, avoid excessive brushing when dry to help maintain the curl pattern.',
    ],
  },
  {
    title: '5. Storing Your Wig',
    tips: [
      'Always detangle your wig before storing it.',
      'Keep it on a wig stand or mannequin head when possible.',
      'Store in a cool, dry place away from direct sunlight.',
      'Use a satin or silk bag to protect it from dust and friction.',
    ],
  },
  {
    title: '6. Everyday Care Tips',
    tips: [
      'Avoid sleeping with your wig on where possible.',
      'Keep your wig away from excessive heat.',
      'Avoid spraying perfume or harsh products directly onto the hair.',
      'Handle the lace and hairline gently.',
      'Give your wig proper care between wears.',
    ],
  },
];

export default function Faqs() {
  const [openIdx, setOpenIdx] = useState(0);

  const toggle = (idx) => {
    setOpenIdx((cur) => (cur === idx ? -1 : idx));
  };

  return (
    <main className="faqs-page">
      {/* 1. FREQUENTLY ASKED QUESTIONS */}
      <section className="faqs-hero container" aria-labelledby="faqs-heading">
        <motion.h1
          id="faqs-heading"
          className="faqs-hero__title display"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          Frequently Asked Questions
        </motion.h1>

        <div className="faqs-list">
          {faqItems.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={item.q}
                className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + idx * 0.06, duration: 0.45, ease }}
              >
                <button
                  type="button"
                  className="faq-item__trigger"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-item__question display">
                    {item.q}
                    <span className="faq-item__qmark">?</span>
                  </span>
                  <span className="faq-item__icon" aria-hidden="true">
                    {isOpen ? <FiMinus size={16} /> : <FiPlus size={16} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-item__body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease }}
                    >
                      <p className="faq-item__answer">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 2. WIG CARE GUIDE */}
      <section id="wig-care" className="care-guide" aria-labelledby="care-guide-heading">
        <div className="care-guide__overlay" aria-hidden="true" />
        <div className="care-guide__inner container">
          <motion.h2
            id="care-guide-heading"
            className="care-guide__title display"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease }}
          >
            The HairByPhayte Wig Care Guide
          </motion.h2>

          <div className="care-guide__sections">
            {careSections.map((sec, idx) => (
              <motion.div
                key={sec.title}
                className="care-block"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease }}
              >
                <h3 className="care-block__title">{sec.title}</h3>
                <ul className="care-block__list">
                  {sec.tips.map((tip) => (
                    <li key={tip} className="care-block__item">
                      · {tip}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. A LITTLE REMINDER LETTER */}
      <section className="reminder container" aria-labelledby="reminder-heading">
        <motion.div
          className="reminder__paper"
          initial={{ opacity: 0, y: 24, rotate: -0.6 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease }}
        >
          <div className="reminder__content">
            <h2 id="reminder-heading" className="reminder__title display">
              A Little Reminder
            </h2>
            <p className="reminder__copy">
              Every wig is different, and its care routine may depend on the hair type, texture and
              construction. Always follow the specific care instructions provided with your wig.
            </p>
            <p className="reminder__closing">Love your hair, care for your crown.</p>
            <p className="reminder__signature">With love, HairByPhayte.</p>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
