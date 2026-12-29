import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, Wrench, Zap, PhoneCall, LayoutGrid, X, Info, FolderKanban,
  Image, Star, Briefcase, Phone, MessageSquare, Mail, Layers
} from 'lucide-react';

export default function MobileBottomBar({
  activePage,
  setActivePage,
  themeMode,
  toggleThemeMode,
  openQuoteModal,
}) {
  const [sheetOpen, setSheetOpen] = useState(false);

  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';
  const accentGlow = themeMode === 'blue' ? 'shadow-neon-blue' : 'shadow-neon-orange';
  const beamClass = themeMode === 'blue' ? 'cyber-beam-blue' : 'cyber-beam-orange';
  const navLightingClass = themeMode === 'blue' ? 'nav-lighting-blue' : 'nav-lighting-orange';
  const sparkColor = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';

  const navigate = (page) => {
    setActivePage(page);
    setSheetOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const allSections = [
    { id: 'home', label: 'Home', icon: <Home className="w-4 h-4" /> },
    { id: 'about', label: 'About', icon: <Info className="w-4 h-4" /> },
    { id: 'services', label: 'Services', icon: <Wrench className="w-4 h-4" /> },
    { id: 'projects', label: 'Projects', icon: <FolderKanban className="w-4 h-4" /> },
    { id: 'gallery', label: 'Gallery', icon: <Image className="w-4 h-4" /> },
    { id: 'testimonials', label: 'Reviews', icon: <Star className="w-4 h-4" /> },
    { id: 'careers', label: 'Careers', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'contact', label: 'Contact', icon: <Phone className="w-4 h-4" /> },
  ];

  const sparks = [
    { left: '12%', top: '30%', delay: '0.2s' },
    { left: '38%', top: '70%', delay: '0.9s' },
    { left: '66%', top: '25%', delay: '0.5s' },
    { left: '88%', top: '65%', delay: '1.3s' },
  ];

  return (
    <>
      {/* Expandable Sections & Features Sheet above Mobile Bottom Bar */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSheetOpen(false)}
            className="lg:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className={`fixed bottom-[74px] inset-x-3 rounded-2xl bg-electric-darker/95 backdrop-blur-2xl border border-white/15 p-4 overflow-hidden ${navLightingClass}`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`text-[11px] font-extrabold uppercase tracking-[0.25em] ${accentText}`}>
                  Sections &amp; Features
                </span>
                <button
                  onClick={() => setSheetOpen(false)}
                  className="p-1.5 rounded-md bg-white/5 text-gray-300 hover:text-white"
                  aria-label="Close sections"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2 mb-4">
                {allSections.map((sec) => {
                  const isActive = activePage === sec.id;
                  return (
                    <button
                      key={sec.id}
                      onClick={() => navigate(sec.id)}
                      className={`flex flex-col items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl border text-[10px] font-bold uppercase tracking-wider transition ${
                        isActive
                          ? `${accentBg} text-black border-transparent ${accentGlow}`
                          : 'bg-white/5 border-white/10 text-gray-300 hover:text-white'
                      }`}
                    >
                      {sec.icon}
                      <span className="truncate max-w-full">{sec.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-white/10 grid grid-cols-3 gap-2">
                <a
                  href="https://wa.me/6581202153?text=Hello%20Venkat%2C%20I%20would%20like%20to%20inquire%20about%20Plumbing%20%26%20Electrical%20services."
                  target="_blank"
                  rel="noreferrer"
                  className="py-2 rounded-lg bg-emerald-500 text-black text-[11px] font-extrabold uppercase flex items-center justify-center gap-1"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
                </a>
                <a
                  href="mailto:abssolution.vsj@gmail.com"
                  className="py-2 rounded-lg bg-white/10 border border-white/15 text-white text-[11px] font-extrabold uppercase flex items-center justify-center gap-1"
                >
                  <Mail className="w-3.5 h-3.5" /> Email
                </a>
                <button
                  onClick={toggleThemeMode}
                  className={`py-2 rounded-lg bg-white/10 border border-white/15 text-[11px] font-extrabold uppercase flex items-center justify-center gap-1 ${accentText}`}
                >
                  <Layers className="w-3.5 h-3.5" /> Glow
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Small Floating Side Quote Icon for Mobile View */}
      <button
        onClick={() => {
          setSheetOpen(false);
          openQuoteModal();
        }}
        aria-label="Get Quote"
        title="Get Quote"
        className={`lg:hidden fixed bottom-36 left-4 z-40 w-11 h-11 rounded-full text-black flex items-center justify-center hover:scale-110 transition-transform ${accentBg} ${accentGlow}`}
      >
        <Zap className="w-5 h-5" />
      </button>

      {/* Fixed Mobile Bottom Bar */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className={`lg:hidden fixed bottom-0 inset-x-0 z-50 bg-electric-darker/95 backdrop-blur-xl border-t border-white/15 overflow-hidden ${navLightingClass}`}
      >
        {/* Top Cyber Lighting Sweep */}
        <div className={`absolute top-0 left-0 h-[1.5px] w-1/2 pointer-events-none ${beamClass}`} />

        {/* Subtle Cyber Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {sparks.map((sp, i) => (
            <span
              key={i}
              style={{ left: sp.left, top: sp.top, animationDelay: sp.delay }}
              className={`absolute w-1 h-1 rounded-full cyber-spark ${sparkColor} ${accentGlow}`}
            />
          ))}
        </div>

        <div className="relative z-10 grid grid-cols-5 items-center px-2 py-2">
          <button
            onClick={() => navigate('home')}
            className={`flex flex-col items-center gap-1 py-1 text-[10px] font-bold uppercase tracking-wider transition ${
              activePage === 'home' ? accentText : 'text-gray-400'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </button>

          <button
            onClick={() => navigate('services')}
            className={`flex flex-col items-center gap-1 py-1 text-[10px] font-bold uppercase tracking-wider transition ${
              activePage === 'services' ? accentText : 'text-gray-400'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>Services</span>
          </button>

          <button
            onClick={() => navigate('projects')}
            className={`flex flex-col items-center gap-1 py-1 text-[10px] font-bold uppercase tracking-wider transition ${
              activePage === 'projects' ? accentText : 'text-gray-400'
            }`}
          >
            <FolderKanban className="w-4 h-4" />
            <span>Projects</span>
          </button>

          <button
            onClick={() => navigate('emergency')}
            className={`flex flex-col items-center gap-1 py-1 text-[10px] font-bold uppercase tracking-wider transition ${
              activePage === 'emergency' ? 'text-red-400' : 'text-red-400/80'
            }`}
          >
            <PhoneCall className="w-4 h-4 animate-pulse" />
            <span>SOS</span>
          </button>

          <button
            onClick={() => setSheetOpen((prev) => !prev)}
            className={`flex flex-col items-center gap-1 py-1 text-[10px] font-bold uppercase tracking-wider transition ${
              sheetOpen ? accentText : 'text-gray-400'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span>Sections</span>
          </button>
        </div>
      </nav>
    </>
  );
}
