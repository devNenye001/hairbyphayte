import { motion } from 'framer-motion';
import './Policy.css';

const ease = [0.22, 1, 0.36, 1];

export default function PrivacyPolicy() {
  return (
    <main className="policy-page container">
      <motion.h1
        className="policy-page__title display"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
      >
        Privacy Policy
      </motion.h1>

      <motion.div
        className="policy-body"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12, duration: 0.55, ease }}
      >
        <p className="policy-body__meta">Last Updated: 6 December 2026</p>
        <p className="policy-body__intro">
          At HairByPhatye, your privacy matters to us. This Privacy Policy explains how we collect,
          use, store and protect your personal information when you visit our website or make a
          purchase.
        </p>

        <section className="policy-section">
          <h2 className="policy-section__heading">1. Information We Collect</h2>
          <p className="policy-section__p">
            When you browse our website, place an order or contact us, we may collect:
          </p>
          <ul className="policy-list">
            <li>
              Personal Information: Your name, email address, phone number and delivery address.
            </li>
            <li>Order Information: Products purchased, order history and transaction details.</li>
            <li>
              Payment Information: Payment details required to process your purchase. Card
              information is generally handled by our payment providers rather than stored directly
              by us.
            </li>
            <li>
              Technical Information: Your IP address, browser type, device information and website
              usage data.
            </li>
          </ul>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">2. How We Use Your Information</h2>
          <p className="policy-section__p">We use your information to:</p>
          <ul className="policy-list">
            <li>Process and deliver your orders.</li>
            <li>Send order confirmations and delivery updates.</li>
            <li>Respond to enquiries and provide customer support.</li>
            <li>Improve our website, products and shopping experience.</li>
            <li>Send promotional updates where you have agreed to receive them.</li>
            <li>Prevent fraudulent transactions and protect our customers.</li>
          </ul>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">3. Sharing Your Information</h2>
          <p className="policy-section__p">
            We do not sell your personal information.
            <br />
            We may share relevant information with trusted third parties that help us operate our
            business, including payment processors, delivery companies, website service providers
            and other necessary business partners.
            <br />
            These parties should only use your information for the services they provide.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">4. Cookies and Website Tracking</h2>
          <p className="policy-section__p">
            Our website may use cookies and similar technologies to improve your browsing
            experience, remember preferences and understand how visitors interact with our website.
            <br />
            You can manage or disable cookies through your browser settings. Some website features
            may not work as intended if cookies are disabled.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">5. How We Protect Your Information</h2>
          <p className="policy-section__p">
            We take reasonable steps to protect your personal information against unauthorised
            access, loss, misuse or disclosure. However, no online system or electronic
            transmission can be guaranteed to be completely secure.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">6. Your Privacy Rights</h2>
          <p className="policy-section__p">
            Depending on applicable data protection laws, you may have the right to:
          </p>
          <ul className="policy-list">
            <li>Request access to your personal information.</li>
            <li>Request correction of inaccurate information.</li>
            <li>Request deletion of certain personal information.</li>
            <li>Withdraw consent to marketing communications.</li>
            <li>Object to or restrict certain uses of your information.</li>
          </ul>
          <p className="policy-section__p">
            You can unsubscribe from promotional emails at any time.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">7. How Long We Keep Your Information</h2>
          <p className="policy-section__p">
            We retain personal information only for as long as reasonably necessary to fulfil the
            purposes described in this policy, meet legal obligations, resolve disputes and enforce
            our agreements.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">8. Changes to This Policy</h2>
          <p className="policy-section__p">
            We may update this Privacy Policy from time to time. Any changes will be published on
            this page with an updated revision date.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">9. Contact Us</h2>
          <p className="policy-section__p">
            If you have questions about this Privacy Policy or how your information is handled,
            please contact us:
          </p>
          <div className="policy-contact">
            <p>Brand: HairByPhatye</p>
            <p>Email: davejaneog45@gmail.com</p>
            <p>Phone/WhatsApp: +234 815 336 2341</p>
          </div>
          <p className="policy-closing">
            Your trust means everything to us. Thank you for shopping with HairByPhatye
          </p>
        </section>
      </motion.div>
    </main>
  );
}
