import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ElectricBackground from './components/ElectricBackground';
import CustomCursor from './components/CustomCursor';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import BackToTop from './components/BackToTop';
import GetQuoteModal from './components/GetQuoteModal';
import MobileBottomBar from './components/MobileBottomBar';
import PageLoader from './components/PageLoader';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Gallery from './pages/Gallery';
import Testimonials from './pages/Testimonials';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Emergency from './pages/Emergency';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [themeMode, setThemeMode] = useState('blue');
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const toggleThemeMode = () => setThemeMode((prev) => (prev === 'blue' ? 'orange' : 'blue'));

  const renderPage = () => {
    switch (activePage) {
      case 'about':
        return <About themeMode={themeMode} />;
      case 'services':
        return <Services themeMode={themeMode} openQuoteModal={() => setQuoteModalOpen(true)} />;
      case 'projects':
        return <Projects themeMode={themeMode} openQuoteModal={() => setQuoteModalOpen(true)} />;
      case 'gallery':
        return <Gallery themeMode={themeMode} />;
      case 'testimonials':
        return <Testimonials themeMode={themeMode} />;
      case 'careers':
        return <Careers themeMode={themeMode} />;
      case 'contact':
        return <Contact themeMode={themeMode} />;
      case 'emergency':
        return <Emergency />;
      default:
        return (
          <Home
            setActivePage={setActivePage}
            themeMode={themeMode}
            openQuoteModal={() => setQuoteModalOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-electric-darker text-white relative pb-16 lg:pb-0">
      <PageLoader themeMode={themeMode} />
      <CustomCursor themeMode={themeMode} />
      <ElectricBackground themeMode={themeMode} />
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        themeMode={themeMode}
        toggleThemeMode={toggleThemeMode}
        openQuoteModal={() => setQuoteModalOpen(true)}
      />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer setActivePage={setActivePage} themeMode={themeMode} />
      <FloatingWhatsApp themeMode={themeMode} />
      <BackToTop themeMode={themeMode} />
      <MobileBottomBar
        activePage={activePage}
        setActivePage={setActivePage}
        themeMode={themeMode}
        toggleThemeMode={toggleThemeMode}
        openQuoteModal={() => setQuoteModalOpen(true)}
      />
      <GetQuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        themeMode={themeMode}
      />
    </div>
  );
}
