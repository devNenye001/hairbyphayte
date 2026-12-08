import { useState } from 'react';
import { motion } from 'framer-motion';
import './Contact.css';

const ease = [0.22, 1, 0.36, 1];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <main className="contact-page container">
      <motion.h1
        className="contact-page__title display"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
      >
        Contact Us
      </motion.h1>

      <motion.form
        className="contact-form"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12, duration: 0.55, ease }}
      >
        <div className="form-field">
          <label htmlFor="contact-name" className="form-field__label display">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            className="form-field__input"
            placeholder="e.g Rosemary"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-email" className="form-field__label display">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            className="form-field__input"
            placeholder="example@gmail.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-phone" className="form-field__label display">
            Phone Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            className="form-field__input"
            placeholder="000 000 0000 000"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-message" className="form-field__label display">
            Message
          </label>
          <textarea
            id="contact-message"
            required
            rows={5}
            className="contact-form__textarea"
            placeholder="10 inches Clara wig, is it a high quality futura wig"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
        </div>

        {submitted && (
          <p className="contact-form__status" role="status">
            Thank you! Your message has been sent — we’ll get back to you shortly.
          </p>
        )}

        <div className="contact-form__actions">
          <motion.button
            type="submit"
            className="btn btn--primary contact-submit"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.96 }}
          >
            {submitted ? 'Sent!' : 'Submit'}
          </motion.button>
        </div>
      </motion.form>
    </main>
  );
}
