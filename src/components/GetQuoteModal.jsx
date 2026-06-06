import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Zap, Calendar } from 'lucide-react';

export default function GetQuoteModal({ isOpen, onClose, themeMode }) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';
  const accentBorder = themeMode === 'blue' ? 'border-electric-blue/30' : 'border-electric-orange/30';
  const focusBorderRing = themeMode === 'blue' ? 'focus:border-electric-blue focus:ring-electric-blue' : 'focus:border-electric-orange focus:ring-electric-orange';

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 6000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <div 
        className="bg-electric-grey border border-white/10 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/90 transition"
        >
          ✕
        </button>

        <div className="p-8">
          {submitted ? (
            <div className="py-12 text-center flex flex-col items-center gap-3">
              <CheckCircle2 className={`w-12 h-12 ${accentText} animate-pulse`} />
              <h4 className="text-white font-bold uppercase text-base mt-2">Request Cataloged!</h4>
              <p className="text-gray-400 text-xs max-w-xs leading-relaxed">
                Your layout requirements have been submitted. A certified project engineer will call you in under 24 hours to schedule a diagnostic panel scan.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 mb-2">
                <Zap className={`w-5 h-5 ${accentText}`} />
                <span className="text-white font-bold text-xs uppercase tracking-widest">
                  VoltEdge Design Study
                </span>
              </div>
              <h3 className="text-2xl font-black uppercase text-white mb-6">
                Get Precision <span className={accentText}>Quote</span>
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col gap-1">
                  <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    required
                    className={`bg-electric-darker border border-white/10 rounded-md py-2 px-3 text-xs text-white placeholder-gray-600 outline-none transition duration-300 ${focusBorderRing}`}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com" 
                      required
                      className={`bg-electric-darker border border-white/10 rounded-md py-2 px-3 text-xs text-white placeholder-gray-600 outline-none transition duration-300 ${focusBorderRing}`}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+1 (512) 555-0100" 
                      required
                      className={`bg-electric-darker border border-white/10 rounded-md py-2 px-3 text-xs text-white placeholder-gray-600 outline-none transition duration-300 ${focusBorderRing}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Category</label>
                    <select 
                      required
                      className={`bg-electric-darker border border-white/10 rounded-md py-2 px-3 text-xs text-white outline-none transition duration-300 ${focusBorderRing}`}
                    >
                      <option value="residential">Residential wiring</option>
                      <option value="industrial">Heavy Industrial grid</option>
                      <option value="solar">Solar Energy array</option>
                      <option value="ev">EV Charger setup</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Estimated Panel Amps</label>
                    <select 
                      required
                      className={`bg-electric-darker border border-white/10 rounded-md py-2 px-3 text-xs text-white outline-none transition duration-300 ${focusBorderRing}`}
                    >
                      <option value="100">100A Service</option>
                      <option value="200">200A Service</option>
                      <option value="400">400A Service</option>
                      <option value="industrial-3">Industrial 3-Phase</option>
                      <option value="unknown">Not Sure / Scan Required</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Project details</label>
                  <textarea 
                    rows="3"
                    placeholder="Describe load capacities, blueprints, or panel sizes..."
                    required
                    className={`bg-electric-darker border border-white/10 rounded-md py-2 px-3 text-xs text-white placeholder-gray-600 outline-none transition duration-300 resize-none ${focusBorderRing}`}
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full py-3 rounded font-extrabold uppercase text-xs text-white transition duration-300 ${accentBg} shadow-2xl`}
                >
                  Book Design Consultation
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
