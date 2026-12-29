import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Droplets } from 'lucide-react';

export default function PageLoader({ themeMode = 'blue', onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  const isBlue = themeMode === 'blue';
  const accentText = isBlue ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = isBlue ? 'bg-electric-blue' : 'bg-electric-orange';
  const accentGlow = isBlue ? 'shadow-neon-blue' : 'shadow-neon-orange';
  const beamClass = isBlue ? 'cyber-beam-blue' : 'cyber-beam-orange';
  const ringBorder = isBlue ? 'border-t-electric-blue border-r-sky-400' : 'border-t-electric-orange border-r-amber-400';

  useEffect(() => {
    const start = performance.now();
    const duration = 1450;
    let frameId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          if (onComplete) onComplete();
        }, 180);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete]);

  const sparks = [
    { left: '15%', top: '20%', delay: '0s' },
    { left: '82%', top: '24%', delay: '0.4s' },
    { left: '22%', top: '76%', delay: '0.8s' },
    { left: '78%', top: '72%', delay: '0.2s' },
    { left: '50%', top: '14%', delay: '1.0s' },
    { left: '48%', top: '86%', delay: '0.6s' },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="fixed inset-0 z-[200] bg-electric-darker flex flex-col items-center justify-center px-6 overflow-hidden select-none"
        >
          {/* Ambient Grid & Radial Glow */}
          <div className="absolute inset-0 electric-grid opacity-10 pointer-events-none" />
          <div
            className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-[110px] opacity-25 pointer-events-none"
            style={{ background: isBlue ? '#00e5ff' : '#ff6600' }}
          />

          {/* Floating Cyber Particles */}
          <div className="absolute inset-0 pointer-events-none">
            {sparks.map((sp, idx) => (
              <span
                key={idx}
                style={{ left: sp.left, top: sp.top, animationDelay: sp.delay }}
                className={`absolute w-1.5 h-1.5 rounded-full cyber-spark ${accentBg} ${accentGlow}`}
              />
            ))}
          </div>

          {/* Dual Rotating Energy + Water Ring & Center Logo */}
          <div className="relative flex items-center justify-center mb-8">
            {/* Outer Electric Arc */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'linear' }}
              className={`w-28 h-28 sm:w-36 sm:h-36 rounded-full border-2 border-transparent ${ringBorder} ${accentGlow}`}
            />
            {/* Inner Counter-Rotating Plumbing Flow Ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 3.2, ease: 'linear' }}
              className="absolute w-24 h-24 sm:w-32 sm:h-32 rounded-full border border-dashed border-sky-400/50"
            />
            {/* Logo */}
            <motion.img
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              src="/favicon.png"
              alt="Absolute Solution Engineering Logo"
              className={`absolute w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover ${accentGlow}`}
            />
          </div>

          {/* Brand & Dual-Trade Badges */}
          <div className="text-center relative z-10 max-w-sm w-full">
            <h2 className="font-display font-black text-xl sm:text-2xl tracking-wider text-white uppercase">
              ABSOLUTE <span className={accentText}>SOLUTION</span>
            </h2>
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-gray-400 mt-1 mb-5">
              Engineering Pte. Ltd. • Singapore
            </p>

            {/* Electrical & Plumbing Live Indicators */}
            <div className="flex items-center justify-center gap-4 mb-5 text-[11px] font-bold uppercase tracking-wider">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-200">
                <Zap className={`w-3.5 h-3.5 animate-pulse ${accentText}`} />
                <span>Electrical</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-200">
                <Droplets className="w-3.5 h-3.5 text-sky-400 animate-bounce" />
                <span>Plumbing</span>
              </div>
            </div>

            {/* Progress Bar with Lighting Sweep */}
            <div className="relative w-full h-1.5 rounded-full bg-white/10 overflow-hidden mb-2.5">
              <div
                className={`h-full rounded-full transition-all duration-75 ${accentBg} ${accentGlow}`}
                style={{ width: `${progress}%` }}
              />
              <div className={`absolute inset-y-0 left-0 w-1/3 pointer-events-none ${beamClass}`} />
            </div>

            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-gray-400">
              <span>Initializing Systems</span>
              <span className={accentText}>{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
