import { motion } from 'framer-motion';
import './Policy.css';

const ease = [0.22, 1, 0.36, 1];

export default function ShippingPolicy() {
  return (
    <main className="policy-page container">
      <motion.h1
        className="policy-page__title display"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
      >
        Shipping and Delivery Policy
      </motion.h1>

      <motion.div
        className="policy-body"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12, duration: 0.55, ease }}
      >
        <p className="policy-body__intro">
          At HairByPhatye, we want your shopping experience to be as smooth as possible. Here’s
          everything you need to know about how we process and deliver your orders.
        </p>

        <section className="policy-section">
          <h2 className="policy-section__heading">1. Order Processing</h2>
          <ul className="policy-list">
            <li>Orders are processed after payment has been successfully confirmed.</li>
            <li>
              Please ensure that your contact details and delivery address are correct when placing
              your order.
            </li>
            <li>Processing times may vary depending on product availability and order volume.</li>
            <li>You will be contacted if there are any unexpected delays with your order.</li>
          </ul>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">2. Delivery Locations</h2>
          <p className="policy-section__p">
            We currently offer delivery to [Insert locations served, e.g. selected locations across
            Nigeria / nationwide].
            <br />
            Delivery availability may depend on your location and the delivery service covering your
            area.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">3. Delivery Timelines</h2>
          <p className="policy-section__p">
            Estimated delivery timelines will be communicated during checkout or through our
            customer service channels.
            <br />
            Please note that delivery may take longer due to public holidays, weather conditions,
            logistics disruptions or other circumstances beyond our control.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">4. Delivery Fees</h2>
          <p className="policy-section__p">
            Delivery fees may vary depending on your location, order size and the delivery method
            selected.
            <br />
            The applicable delivery fee will be communicated before your order is confirmed.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">5. Order Tracking</h2>
          <p className="policy-section__p">
            Where tracking is available, your tracking details will be shared once your order has
            been dispatched.
            <br />
            You may also contact us through our official customer service channels for updates.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">6. Incorrect Delivery Information</h2>
          <p className="policy-section__p">
            Customers are responsible for providing accurate delivery information.
            <br />
            HairByPhatye cannot guarantee successful delivery where incorrect or incomplete
            information has been provided. Additional delivery charges may apply if an order needs
            to be redirected or redelivered.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">7. Delayed or Missing Orders</h2>
          <p className="policy-section__p">
            If your order has not arrived within the communicated delivery timeframe, please contact
            us with your order details so we can investigate.
          </p>
        </section>

        <section className="policy-section">
          <h2 className="policy-section__heading">8. Contact Us</h2>
          <p className="policy-section__p">For shipping enquiries or delivery assistance:</p>
          <div className="policy-contact">
            <p>Email: davejaneog45@gmail.com</p>
            <p>Phone/WhatsApp: +234 815 336 2341</p>
          </div>
          <p className="policy-closing">
            Thank you for choosing HairByPhatye. We look forward to delivering your beautiful new
            look!
          </p>
        </section>
      </motion.div>
    </main>
  );
}
