import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import BestSellers from '../components/BestSellers';
import { formatNaira } from '../data/products';
import './Orders.css';

const ease = [0.22, 1, 0.36, 1];

export const sampleOrders = [
  {
    id: 'ord-1',
    orderNumber: 'Order #CC1024',
    status: 'In Transit',
    name: 'Dollface Hair',
    price: 55000,
    image: '/wig4.jpeg',
    date: 'Placed on 24 December 2026',
    qty: 1,
  },
  {
    id: 'ord-2',
    orderNumber: 'Order #CC1024',
    status: 'In Transit',
    name: 'Cooperate Girly',
    price: 45000,
    image: '/wig2.jpeg',
    date: 'Placed on 24 December 2026',
    qty: 1,
  },
  {
    id: 'ord-3',
    orderNumber: 'Order #CC1024',
    status: 'In Transit',
    name: 'Clara Baby',
    price: 45000,
    image: '/wig3.jpeg',
    date: 'Placed on 24 December 2026',
    qty: 1,
  },
];

export default function Orders({
  orders = sampleOrders,
  onAddToCart,
  wishlistIds = [],
  onToggleWishlist,
}) {
  return (
    <main className="orders-page">
      <div className="container">
        <motion.h1
          className="orders-page__title display"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          Orders
        </motion.h1>

        {orders.length === 0 ? (
          <motion.section
            className="empty-state"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.55, ease }}
          >
            <h2 className="empty-state__title display">No order has been made yet</h2>
            <p className="empty-state__copy">
              Your next hair obsession is waiting for you. Explore our gorgeous wig collection and
              find the perfect match.
            </p>
            <motion.span
              className="inline-wrap"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              <Link to="/shop" className="btn btn--primary empty-state__btn">
                Start Shopping
              </Link>
            </motion.span>
          </motion.section>
        ) : (
          <section className="orders-list" aria-label="Your orders">
            {orders.map((order, idx) => (
              <motion.article
                key={order.id}
                className="order-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + idx * 0.08, duration: 0.5, ease }}
              >
                <div className="order-card__top">
                  <span className="order-card__num">{order.orderNumber}</span>
                  <span className="order-card__status">{order.status}</span>
                </div>

                <div className="order-card__mid">
                  <img src={order.image} alt={order.name} className="order-card__img" />
                  <div className="order-card__info">
                    <h2 className="order-card__name display">{order.name}</h2>
                    <p className="order-card__price">{formatNaira(order.price)}</p>
                  </div>
                </div>

                <div className="order-card__bottom">
                  <span className="order-card__date">{order.date}</span>
                  <span className="order-card__qty">Quantity: {order.qty}</span>
                </div>
              </motion.article>
            ))}
          </section>
        )}
      </div>

      {orders.length === 0 && (
        <BestSellers
          onAddToCart={onAddToCart}
          wishlistIds={wishlistIds}
          onToggleWishlist={onToggleWishlist}
        />
      )}
    </main>
  );
}
