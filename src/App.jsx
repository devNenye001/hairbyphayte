import { useCallback, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

export default function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = useCallback(() => {
    setCartCount((c) => c + 1);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AnnouncementBar />
        <Navbar cartCount={cartCount} />
        <Routes>
          <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
          <Route path="*" element={<NotFound onAddToCart={handleAddToCart} />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </MotionConfig>
  );
}
