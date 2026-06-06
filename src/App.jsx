import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';

// Import Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ElectricBackground from './components/ElectricBackground';
import CustomCursor from './components/CustomCursor';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import BackToTop from './components/BackToTop';
import GetQuoteModal from './components/GetQuoteModal';

// Import Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Gallery from './pages/Gallery';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Emergency from './pages/Emergency';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [themeMode, setThemeMode] = useState('blue'); // 'blue' or 'orange'
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadPercentage, setLoadPercentage] = useState(0);

  // 1. Initial Loading Screen Animation Timer
  useEffect(() => {
    const duration = 2000; // 2 seconds
    const intervalTime = 20; // ms
    const steps = duration / intervalTime;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const pct = Math.min(100, Math.floor((step / steps) * 100));
      setLoadPercentage(pct);
      
      if (step >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          setLoading(false);
        }, 500);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  // 2. Lenis Smooth Scrolling Initialization
  useEffect(() => {
    if (loading) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [loading]);

  const toggleThemeMode = () => {
    setThemeMode((prev) => (prev === 'blue' ? 'orange' : 'blue'));
  };

  const renderActivePage = () => {
    switch (activePage) {
      case 'about':
        return <About themeMode={themeMode} />;
      case 'services':
        return <Services themeMode={themeMode} openQuoteModal={() => setIsQuoteOpen(true)} />;
      case 'projects':
        return <Projects themeMode={themeMode} openQuoteModal={() => setIsQuoteOpen(true)} />;
      case 'gallery':
        return <Gallery themeMode={themeMode} />;
      case 'careers':
        return <Careers themeMode={themeMode} />;
      case 'contact':
        return <Contact themeMode={themeMode} />;
      case 'emergency':
        return <Emergency themeMode={themeMode} />;
      case 'home':
      default:
        return (
          <Home
            setActivePage={setActivePage}
            themeMode={themeMode}
            openQuoteModal={() => setIsQuoteOpen(true)}
          />
        );
    }
  };

  return (
    <>
      {/* Cinematic Loading screen */}
      {loading && (
        <div className="fixed inset-0 z-[9999] bg-electric-darker flex flex-col items-center justify-center select-none font-sans px-4">
          <div className="relative flex flex-col items-center text-center max-w-sm w-full">
            
            {/* Pulsing loading logo */}
            <div className="relative mb-6 animate-pulse">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-electric-blue/15 to-electric-orange/15 border border-white/10 flex items-center justify-center">
                <span className="text-2xl font-black text-white tracking-widest">VE</span>
              </div>
              <div className="absolute -inset-1.5 rounded-full blur-md bg-electric-blue/30 animate-pulse"></div>
            </div>

            {/* Diagnostic system code log */}
            <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-4 space-y-1">
              <div>// VOLTEDGE SYSTEMS CORE //</div>
              <div className="text-emerald-500">BOOTING TECHNICAL MODULES... OK</div>
              <div>SCANNING INDUSTRIAL METRICS... {loadPercentage}%</div>
            </div>

            {/* Progress bar */}
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden relative border border-white/5">
              <div 
                className="h-full bg-gradient-to-r from-electric-blue to-electric-orange transition-all duration-75 ease-out shadow-[0_0_10px_#00e5ff]"
                style={{ width: `${loadPercentage}%` }}
              />
            </div>
            
            <span className="text-white text-xs uppercase font-black tracking-[0.3em] mt-4">
              Loading Precision Grid
            </span>
          </div>
        </div>
      )}

      {/* Main App Container */}
      {!loading && (
        <div className="relative min-h-screen text-slate-200 overflow-x-hidden glow-container bg-electric-darker selection:bg-electric-orange selection:text-black">
          {/* Global Noise Backdrop overlay */}
          <div className="noise-bg" />

          {/* Interactive Electric Canvas Background particles */}
          <ElectricBackground />

          {/* Custom Electric Mouse follow cursor */}
          <CustomCursor />

          {/* Sticky header */}
          <Navbar
            activePage={activePage}
            setActivePage={setActivePage}
            themeMode={themeMode}
            toggleThemeMode={toggleThemeMode}
            openQuoteModal={() => setIsQuoteOpen(true)}
          />

          {/* Render active page with entry animation reveal wrapper */}
          <main className="relative z-10 w-full animate-fade-in min-h-[80vh]">
            {renderActivePage()}
          </main>

          {/* Premium Footer section */}
          <Footer setActivePage={setActivePage} themeMode={themeMode} />

          {/* Floating interactive plugins */}
          <FloatingWhatsApp themeMode={themeMode} />
          <BackToTop themeMode={themeMode} />

          {/* Get Quote overlay Modal sheet */}
          <GetQuoteModal
            isOpen={isQuoteOpen}
            onClose={() => setIsQuoteOpen(false)}
            themeMode={themeMode}
          />
        </div>
      )}
    </>
  );
}
