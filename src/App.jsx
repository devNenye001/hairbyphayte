import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Shop from './pages/Shop';
import Faqs from './pages/Faqs';
import Profile from './pages/Profile';
import Contact from './pages/Contact';
import SignUp from './pages/SignUp';
import NotFound from './pages/NotFound';

function AppShell() {
  const { pathname, hash } = useLocation();
  const [cartCount, setCartCount] = useState(0);
  const isAuthPage = pathname === '/signup';

  const handleAddToCart = useCallback(() => {
    setCartCount((c) => c + 1);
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
      {!isAuthPage && <Navbar cartCount={cartCount} />}
      <Routes>
        <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop onAddToCart={handleAddToCart} />} />
        <Route path="/shop/:category" element={<Shop onAddToCart={handleAddToCart} />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/account" element={<Profile />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="*" element={<NotFound onAddToCart={handleAddToCart} />} />
      </Routes>
      {!isAuthPage && <Footer />}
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
