import React, { useState, useEffect } from 'react';
import { Shield, Zap, Menu, X, PhoneCall, Award, Layers } from 'lucide-react';

export default function Navbar({ activePage, setActivePage, themeMode, toggleThemeMode, openQuoteModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'careers', label: 'Careers' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (pageId) => {
    setActivePage(pageId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentGlowColor = themeMode === 'blue' ? 'border-electric-blue text-electric-blue' : 'border-electric-orange text-electric-orange';
  const currentBgGlow = themeMode === 'blue' ? 'rgba(0, 229, 255, 0.1)' : 'rgba(255, 102, 0, 0.1)';

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-electric-darker/80 backdrop-blur-md border-b border-white/5 py-3 shadow-lg'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => handleLinkClick('home')}
          >
            <div className="relative">
              <Zap
                className={`w-8 h-8 transition-all duration-300 ${
                  themeMode === 'blue' 
                    ? 'text-electric-blue drop-shadow-[0_0_8px_#00e5ff] group-hover:scale-110' 
                    : 'text-electric-orange drop-shadow-[0_0_8px_#ff6600] group-hover:scale-110'
                }`}
              />
              <span className="absolute -inset-1 rounded-full blur-md bg-current opacity-30 group-hover:opacity-75 transition duration-500"></span>
            </div>
            <div>
              <span className="font-extrabold text-2xl tracking-wider text-white">
                VOLT<span className={themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange'}>EDGE</span>
              </span>
              <div className="text-[9px] tracking-[0.25em] text-gray-400 font-bold uppercase -mt-1">
                Electrical Services
              </div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`px-4 py-2 rounded-md text-sm font-semibold tracking-wide uppercase transition-all duration-300 relative overflow-hidden group ${
                    isActive
                      ? themeMode === 'blue'
                        ? 'text-electric-blue'
                        : 'text-electric-orange'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  {isActive && (
                    <span
                      className={`absolute bottom-0 left-2 right-2 h-0.5 rounded-full ${
                        themeMode === 'blue' ? 'bg-electric-blue shadow-[0_0_8px_#00e5ff]' : 'bg-electric-orange shadow-[0_0_8px_#ff6600]'
                      }`}
                    />
                  )}
                  <span
                    className={`absolute inset-0 w-full h-full scale-0 rounded-md transition-all duration-300 -z-0 group-hover:scale-100 ${
                      themeMode === 'blue' ? 'bg-electric-blue/5' : 'bg-electric-orange/5'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Action buttons */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleThemeMode}
              className={`p-2 rounded-full border transition-all duration-300 ${
                themeMode === 'blue' 
                  ? 'border-electric-blue/30 text-electric-blue hover:bg-electric-blue/10 hover:border-electric-blue' 
                  : 'border-electric-orange/30 text-electric-orange hover:bg-electric-orange/10 hover:border-electric-orange'
              }`}
              title="Switch Visual Accent"
            >
              <Zap className="w-4 h-4" />
            </button>

            {/* Main CTA */}
            <button
              onClick={openQuoteModal}
              className="relative px-5 py-2.5 rounded-md font-bold tracking-wide uppercase text-sm text-white overflow-hidden group transition-all duration-300"
            >
              <span className={`absolute inset-0 w-full h-full transition-all duration-500 bg-gradient-to-r ${
                themeMode === 'blue' 
                  ? 'from-[#00a8cc] to-electric-blue group-hover:from-electric-blue group-hover:to-[#00a8cc]' 
                  : 'from-electric-orange to-[#ffaa00] group-hover:from-[#ffaa00] group-hover:to-electric-orange'
              }`}></span>
              <span className="relative z-10">Get Quote</span>
            </button>

            {/* Emergency Hotline Button */}
            <button
              onClick={() => handleLinkClick('emergency')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md font-bold text-sm tracking-wide uppercase border-2 pulse-border transition-all duration-300 ${
                themeMode === 'blue'
                  ? 'border-electric-blue/40 text-electric-blue hover:bg-electric-blue/10 shadow-[0_0_10px_rgba(0,229,255,0.2)]'
                  : 'border-electric-orange/40 text-electric-orange hover:bg-electric-orange/10 shadow-[0_0_10px_rgba(255,102,0,0.2)]'
              } animate-pulse-slow`}
            >
              <PhoneCall className="w-4 h-4 text-rose-500 animate-bounce" />
              <span>EMERGENCY 24/7</span>
            </button>
          </div>

          {/* Mobile controllers */}
          <div className="flex items-center gap-3 lg:hidden">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleThemeMode}
              className={`p-2 rounded-full border transition-all duration-300 ${
                themeMode === 'blue' 
                  ? 'border-electric-blue/30 text-electric-blue' 
                  : 'border-electric-orange/30 text-electric-orange'
              }`}
            >
              <Zap className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white p-2 hover:bg-white/5 rounded-md"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-electric-darker/95 backdrop-blur-lg border-b border-white/10 px-4 py-6 flex flex-col gap-4 animate-fade-in shadow-2xl">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-left px-4 py-3 rounded-md font-bold tracking-wide uppercase text-base transition-all duration-300 ${
                    isActive
                      ? themeMode === 'blue'
                        ? 'text-electric-blue bg-electric-blue/5 border-l-4 border-electric-blue'
                        : 'text-electric-orange bg-electric-orange/5 border-l-4 border-electric-orange'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <div className="h-px bg-white/5 my-2"></div>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                openQuoteModal();
              }}
              className={`w-full py-3 rounded-md font-bold tracking-wide uppercase text-sm text-center text-white bg-gradient-to-r ${
                themeMode === 'blue' ? 'from-[#00a8cc] to-electric-blue' : 'from-electric-orange to-[#ffaa00]'
              }`}
            >
              Get Quote
            </button>
            <button
              onClick={() => handleLinkClick('emergency')}
              className={`w-full py-3 rounded-md font-bold tracking-wide uppercase text-sm text-center flex items-center justify-center gap-2 border-2 ${
                themeMode === 'blue' 
                  ? 'border-electric-blue text-electric-blue bg-electric-blue/5' 
                  : 'border-electric-orange text-electric-orange bg-electric-orange/5'
              }`}
            >
              <PhoneCall className="w-4 h-4 text-rose-500 animate-bounce" />
              <span>Emergency 24/7 Support</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
