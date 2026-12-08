import { motion } from 'framer-motion';
import './Policy.css';

const ease = [0.22, 1, 0.36, 1];

export default function Terms() {
  return (
    <main className="policy-page container">
      <motion.h1
        className="policy-page__title display"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
      >
        Terms and Conditions
      </motion.h1>

      <motion.div
        className="policy-body"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12, duration: 0.55, ease }}
      >
        <p className="policy-body__meta">Last Updated: 6 December 2026</p>
        <p className="policy-body__intro">
          Welcome to HairByPhatye. By accessing or using our website, you agree to the following
          Terms &amp; Conditions. Please read them carefully before placing an order.
        </p>

        <section className="policy-section">
          <h2 className="policy-section__heading">1. General Information</h2>
          <p className="policy-section__p">This website is owned and operated by HairByPhatye.</p>
          <p className="policy-section__p">
            Throughout this website, the terms “we”, “us” and “our” refer to HairByPhatye, while
            “you” and “your” refer to anyone visiting, browsing or purchasing from our website.
          </p>
          <p className="policy-section__p">
            We reserve the right to update these terms at any time. Changes will take effect once
            published on this page.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">2. Products and Descriptions</h2>
          <p className="policy-section__p">
            We make reasonable efforts to ensure that product descriptions, images, prices and other
            details are accurate.
          </p>
          <p className="policy-section__p">However:</p>
          <ul className="policy-list policy-list--dash">
            <li>- Product colours may appear slightly different depending on your screen settings.</li>
            <li>- Hair texture, appearance and styling may vary slightly.</li>
            <li>
              - Customers should review product specifications, including length, texture and
              construction, before purchasing.
            </li>
          </ul>
          <p className="policy-section__p">
            Please contact us if you need clarification about a product before placing an order.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">3. Pricing and Payments</h2>
          <p className="policy-section__p">
            All prices displayed on our website are subject to change without prior notice.
          </p>
          <p className="policy-section__p">
            Orders must be paid for using the available payment methods provided at checkout.
          </p>
          <p className="policy-section__p">
            An order is not considered confirmed until payment has been successfully received and
            verified.
          </p>
          <p className="policy-section__p">
            We reserve the right to cancel or decline an order where payment cannot be verified or
            where there is a suspected fraudulent transaction.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">4. Orders and Availability</h2>
          <p className="policy-section__p">
            All orders are subject to product availability and confirmation.
          </p>
          <p className="policy-section__p">
            We reserve the right to limit quantities, discontinue products or cancel orders where
            necessary.
          </p>
          <p className="policy-section__p">
            If an order is cancelled after payment has been received, we will communicate the
            appropriate refund arrangements.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">5. Shipping and Delivery</h2>
          <p className="policy-section__p">
            Delivery timelines and charges may vary depending on your location and selected delivery
            method.
          </p>
          <p className="policy-section__p">
            Customers are responsible for providing accurate contact and delivery information.
          </p>
          <p className="policy-section__p">
            Please refer to our Shipping &amp; Delivery Policy for additional details.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">6. Returns and Exchanges</h2>
          <p className="policy-section__p">
            All return and exchange requests are subject to our Returns &amp; Exchanges Policy.
          </p>
          <p className="policy-section__p">
            Please review the policy before purchasing. Nothing in our policies excludes rights that
            cannot legally be excluded under applicable law.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">7. Intellectual Property</h2>
          <p className="policy-section__p">
            All content on this website, including text, images, graphics, logos, product
            photographs and branding, belongs to HairByPhatye or is used with appropriate
            permission.
          </p>
          <p className="policy-section__p">
            You may not copy, reproduce, distribute or commercially use any website content without
            prior written permission.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">8. Website Use</h2>
          <p className="policy-section__p">You agree not to:</p>
          <ul className="policy-list policy-list--dash">
            <li>- Use this website for unlawful activities.</li>
            <li>- Attempt to interfere with the website’s security or functionality.</li>
            <li>- Submit false or misleading information.</li>
            <li>- Use our website in a way that may harm our business or other customers.</li>
          </ul>
          <p className="policy-section__p">
            We reserve the right to restrict access where these terms are violated.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">9. Third-Party Services</h2>
          <p className="policy-section__p">
            Our website may contain links to third-party platforms or use external services,
            including payment providers and delivery partners.
          </p>
          <p className="policy-section__p">
            We are not responsible for the content, policies or practices of independent third-party
            services. Their own terms and privacy policies may apply.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">10. Limitation of Liability</h2>
          <p className="policy-section__p">
            To the extent permitted by applicable law, HairByPhatye will not be responsible for
            indirect losses arising from the use of this website or delays caused by circumstances
            beyond our reasonable control.
          </p>
          <p className="policy-section__p">
            Nothing in these terms excludes liability that cannot legally be excluded.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">11. Privacy</h2>
          <p className="policy-section__p">
            Your use of our website is also subject to our Privacy Policy, which explains how we
            collect, use and protect your personal information.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">12. Governing Law</h2>
          <p className="policy-section__p">
            These Terms &amp; Conditions shall be interpreted in accordance with the applicable laws
            of the Federal Republic of Nigeria, subject to any mandatory consumer protection laws
            that apply.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">13. Contact Information</h2>
          <p className="policy-section__p">
            If you have questions about these Terms &amp; Conditions, please contact us:
          </p>
          <div className="policy-contact">
            <p>Brand: HairByPhatye</p>
            <p>Email: davejaneog45@gmail.com</p>
            <p>Phone/WhatsApp: +234 815 336 2341</p>
          </div>
          <p className="policy-closing">
            Thank you for choosing HairByPhatye. We appreciate your trust and support.
          </p>
        </section>
      </motion.div>
    </main>
  );
}
