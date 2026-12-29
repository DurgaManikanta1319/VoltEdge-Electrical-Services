import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, PhoneCall, Layers, Phone, Mail, MessageSquare, MapPin } from 'lucide-react';

export default function Navbar({ activePage, setActivePage, themeMode, toggleThemeMode, openQuoteModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'careers', label: 'Careers' },
    { id: 'contact', label: 'Contact' },
  ];

  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';
  const accentGlow = themeMode === 'blue' ? 'shadow-neon-blue' : 'shadow-neon-orange';
  const beamClass = themeMode === 'blue' ? 'cyber-beam-blue' : 'cyber-beam-orange';
  const navLightingClass = themeMode === 'blue' ? 'nav-lighting-blue' : 'nav-lighting-orange';
  const sparkColor = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';

  const handleNav = (id) => {
    setActivePage(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cyberSparks = [
    { left: '8%', top: '28%', delay: '0s', size: 'w-1 h-1' },
    { left: '24%', top: '65%', delay: '0.6s', size: 'w-1.5 h-1.5' },
    { left: '48%', top: '22%', delay: '1.1s', size: 'w-1 h-1' },
    { left: '72%', top: '70%', delay: '0.4s', size: 'w-1.5 h-1.5' },
    { left: '89%', top: '32%', delay: '1.4s', size: 'w-1 h-1' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* TOP BAR (Desktop & Mobile) - Clean Corporate Strip with Cyber Lighting Beam */}
      <div className="relative overflow-hidden bg-black/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-2 text-[10px] sm:text-[11px] tracking-wider uppercase">
          <div className="flex items-center gap-2 text-gray-300 truncate">
            <span className={`font-bold ${accentText}`}>Plumbing &amp; Electrical Engineering</span>
            <span className="hidden md:inline text-gray-500">•</span>
            <span className="hidden md:inline-flex items-center gap-1 text-gray-400">
              <MapPin className="w-3 h-3" /> 68 Circular Road #02-01, Singapore 049422
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0 text-gray-400 font-semibold">
            <span className="hidden sm:inline">Reg. No: 202349696G</span>
            <a
              href="mailto:abssolution.vsj@gmail.com"
              className="flex items-center gap-1 text-gray-300 hover:text-white transition normal-case"
            >
              <Mail className={`w-3 h-3 ${accentText}`} />
              <span className="hidden sm:inline">abssolution.vsj@gmail.com</span>
              <span className="sm:hidden">Email Us</span>
            </a>
          </div>
        </div>

        {/* Animated Cyber Lighting Sweep */}
        <div className={`absolute bottom-0 left-0 h-[1.5px] w-1/2 pointer-events-none ${beamClass}`} />
      </div>

      {/* MAIN NAVBAR with Cyber Particles & Glowing Lighting Border */}
      <div
        className={`relative overflow-hidden transition-all duration-300 ${
          isScrolled
            ? `bg-electric-darker/90 backdrop-blur-xl py-2.5 ${navLightingClass}`
            : `bg-electric-darker/65 backdrop-blur-lg py-3.5 ${navLightingClass}`
        }`}
      >
        {/* Subtle Cyber Particles inside Navbar */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {cyberSparks.map((sp, i) => (
            <span
              key={i}
              style={{ left: sp.left, top: sp.top, animationDelay: sp.delay }}
              className={`absolute rounded-full cyber-spark ${sp.size} ${sparkColor} ${accentGlow}`}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 text-left group"
          >
            <img
              src="/favicon.png"
              alt="Absolute Plumbing & Electrical Logo"
              className={`w-10 h-10 rounded-full object-cover ${accentGlow} transition-transform group-hover:scale-105`}
            />
            <div>
              <span className="font-display font-black text-base sm:text-lg tracking-wider text-white block leading-none">
                ABSOLUTE <span className={accentText}>SOLUTION</span>
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-gray-400">
                Engineering Pte. Ltd.
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`relative px-3 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition ${
                  activePage === link.id
                    ? `${accentText} bg-white/10 ${accentGlow}`
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={toggleThemeMode}
              title="Switch Neon Accent"
              className={`p-2 rounded-md border border-white/15 bg-electric-grey/70 text-gray-300 hover:text-white transition ${accentGlow}`}
            >
              <Layers className={`w-4 h-4 ${accentText}`} />
            </button>

            <button
              onClick={() => handleNav('emergency')}
              className="px-3.5 py-2 rounded-md bg-red-600/20 border border-red-500/50 text-red-400 hover:bg-red-600 hover:text-white text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 transition"
            >
              <PhoneCall className="w-3.5 h-3.5 animate-pulse" />
              24/7 SOS
            </button>

            <button
              onClick={openQuoteModal}
              className={`px-4 py-2 rounded-md text-xs font-extrabold uppercase tracking-wider text-black ${accentBg} ${accentGlow} hover:opacity-90 transition`}
            >
              Get Quote
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleThemeMode}
              title="Switch Neon Accent"
              className={`p-2 rounded-md border border-white/15 bg-electric-grey/80 ${accentText} ${accentGlow}`}
              aria-label="Toggle Glow Theme"
            >
              <Layers className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`p-2 rounded-md border border-white/20 bg-electric-grey/80 text-white ${accentGlow}`}
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER with Cyber Particles & Glowing Lighting */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className={`lg:hidden relative overflow-hidden bg-electric-darker/95 backdrop-blur-2xl border-b border-white/15 px-4 py-5 space-y-2 ${navLightingClass}`}
          >
            {/* Floating Cyber Particles inside Mobile Menu */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {cyberSparks.map((sp, i) => (
                <span
                  key={i}
                  style={{ left: sp.left, top: sp.top, animationDelay: sp.delay }}
                  className={`absolute rounded-full cyber-spark ${sp.size} ${sparkColor} ${accentGlow}`}
                />
              ))}
            </div>

            <div className="relative z-10 space-y-1.5">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className={`flex items-center justify-between w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition ${
                    activePage === link.id
                      ? `${accentText} bg-white/10 border border-white/15 ${accentGlow}`
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {activePage === link.id && <span className={`w-2 h-2 rounded-full ${accentBg} ${accentGlow}`} />}
                </button>
              ))}
            </div>

            <div className="relative z-10 pt-3 grid grid-cols-2 gap-2">
              <a
                href="https://wa.me/6581202153?text=Hello%20Venkat%2C%20I%20would%20like%20to%20inquire%20about%20Plumbing%20%26%20Electrical%20services."
                target="_blank"
                rel="noreferrer"
                className="py-2.5 rounded-md bg-emerald-500 text-black text-xs font-extrabold uppercase flex items-center justify-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
              </a>
              <a
                href="mailto:abssolution.vsj@gmail.com"
                className="py-2.5 rounded-md bg-white/10 border border-white/15 text-white text-xs font-extrabold uppercase flex items-center justify-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5" /> Email
              </a>
              <button
                onClick={() => handleNav('emergency')}
                className="py-2.5 rounded-md bg-red-600/25 border border-red-500/50 text-red-400 text-xs font-extrabold uppercase"
              >
                24/7 Emergency
              </button>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  openQuoteModal();
                }}
                className={`py-2.5 rounded-md text-black text-xs font-extrabold uppercase ${accentBg} ${accentGlow}`}
              >
                Get Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
