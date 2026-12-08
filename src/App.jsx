import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import SalesPopup from './components/SalesPopup';
import Home from './pages/Home';
import About from './pages/About';
import Shop from './pages/Shop';
import Faqs from './pages/Faqs';
import Profile from './pages/Profile';
import Contact from './pages/Contact';
import SignUp from './pages/SignUp';
import Orders, { sampleOrders } from './pages/Orders';
import Wishlist from './pages/Wishlist';
import Search from './pages/Search';
import Checkout from './pages/Checkout';
import ShippingPolicy from './pages/ShippingPolicy';
import Terms from './pages/Terms';
import PrivacyPolicy from './pages/PrivacyPolicy';
import NotFound from './pages/NotFound';
import { products } from './data/products';

function AppShell() {
  const { pathname, hash } = useLocation();
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistIds, setWishlistIds] = useState([
    'cooperate-girly',
    'dollface-hair',
    'glossy-girl',
  ]);
  const [orders, setOrders] = useState(sampleOrders);
  const isAuthPage = pathname === '/signup';

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const wishlistItems = products.filter((p) => wishlistIds.includes(p.id));

  const handleToggleWishlist = useCallback((id) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleAddToCart = useCallback((product) => {
    if (!product) return;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }, []);

  const handleUpdateQty = useCallback((id, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: nextQty } : item))
    );
  }, []);

  const handleRemoveItem = useCallback((id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handlePlaceOrder = useCallback(({ orderNumber, items }) => {
    const today = new Date().toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    const created = items.map((item, idx) => ({
      id: `${orderNumber}-${item.id}-${idx}`,
      orderNumber,
      status: 'Processing',
      name: item.name,
      price: item.price,
      image: item.image,
      date: `Placed on ${today}`,
      qty: item.qty,
    }));
    setOrders((prev) => [...created, ...prev]);
    setCartItems([]);
  }, []);

  useEffect(() => {
    if (hash) {
      const scrollToTarget = () => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };

      if (!scrollToTarget()) {
        const t = setTimeout(scrollToTarget, 120);
        return () => clearTimeout(t);
      }
      return;
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      {!isAuthPage && <AnnouncementBar />}
      {!isAuthPage && (
        <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />
      )}
      <Routes>
        <Route
          path="/"
          element={
            <Home
              onAddToCart={handleAddToCart}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
            />
          }
        />
        <Route path="/about" element={<About />} />
        <Route
          path="/shop"
          element={
            <Shop
              onAddToCart={handleAddToCart}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
            />
          }
        />
        <Route
          path="/shop/:category"
          element={
            <Shop
              onAddToCart={handleAddToCart}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
            />
          }
        />
        <Route
          path="/wishlist"
          element={
            <Wishlist
              items={wishlistItems}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onAddToCart={handleAddToCart}
            />
          }
        />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/account" element={<Profile />} />
        <Route
          path="/orders"
          element={
            <Orders
              orders={orders}
              onAddToCart={handleAddToCart}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
            />
          }
        />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signup" element={<SignUp />} />
        <Route
          path="/search"
          element={
            <Search
              onAddToCart={handleAddToCart}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
            />
          }
        />
        <Route
          path="/checkout"
          element={<Checkout items={cartItems} onPlaceOrder={handlePlaceOrder} />}
        />
        <Route path="/shipping" element={<ShippingPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route
          path="*"
          element={
            <NotFound
              onAddToCart={handleAddToCart}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
            />
          }
        />
      </Routes>
      {!isAuthPage && <Footer />}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
      />
      {!isAuthPage && <SalesPopup />}
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
