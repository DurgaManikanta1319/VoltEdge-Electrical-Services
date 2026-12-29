import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Zap, Mail, MessageSquare } from 'lucide-react';

export default function GetQuoteModal({ isOpen, onClose, themeMode }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    service: 'Commercial & Industrial Electrical Wiring',
    visitDate: '',
    timeSlot: 'Morning (8:00 AM – 12:00 PM)',
    details: '',
  });

  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';

  const buildMessage = () =>
    `Name/Company: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\nPreferred Date: ${form.visitDate || 'Flexible'}\nTime Slot: ${form.timeSlot}\nDetails: ${form.details}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Quote Request: ${form.service} - ${form.name}`);
    const body = encodeURIComponent(buildMessage());
    window.location.href = `mailto:abssolution.vsj@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(`Hello Venkat, I would like a quote:\n${buildMessage()}`);
    window.open(`https://wa.me/6581202153?text=${text}`, '_blank', 'noreferrer');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-lg rounded-2xl bg-electric-dark border border-white/15 p-6 sm:p-8 shadow-2xl"
          >
            <button
              onClick={resetAndClose}
              className="absolute top-4 right-4 p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/5"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <CheckCircle2 className={`w-14 h-14 mx-auto ${accentText}`} />
                <h3 className="text-2xl font-extrabold uppercase text-white">Quote Request Logged</h3>
                <p className="text-sm text-gray-400">
                  Venkat (Operation Manager) or an Absolute Solution engineer will contact you within 2 business hours.
                </p>
                <button
                  onClick={resetAndClose}
                  className={`px-6 py-2.5 rounded-md text-xs font-extrabold uppercase text-black ${accentBg}`}
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 mb-2">
                  <Zap className={`w-5 h-5 ${accentText}`} />
                  <h3 className="text-xl font-extrabold uppercase text-white">Request Plumbing &amp; Electrical Quote</h3>
                </div>
                <p className="text-xs text-gray-400 mb-6">
                  Specify your property type and plumbing or electrical scope for a precision estimate.
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full Name / Company"
                    className="w-full bg-electric-grey border border-white/10 rounded-md px-4 py-2.5 text-sm text-white outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Work Email"
                    className="w-full bg-electric-grey border border-white/10 rounded-md px-4 py-2.5 text-sm text-white outline-none"
                  />
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full bg-electric-grey border border-white/10 rounded-md px-4 py-2.5 text-sm text-white outline-none"
                  >
                    <option>Commercial &amp; Industrial Electrical Wiring</option>
                    <option>Residential Electrical &amp; DB Box Upgrade</option>
                    <option>Plumbing, Piping &amp; Sanitary Installation</option>
                    <option>Leak Detection &amp; Drain Choke Clearing</option>
                    <option>24/7 Emergency Plumbing &amp; Electrical</option>
                  </select>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                        Preferred Site Visit Date
                      </label>
                      <input
                        type="date"
                        value={form.visitDate}
                        onChange={(e) => setForm({ ...form, visitDate: e.target.value })}
                        className="w-full bg-electric-grey border border-white/10 rounded-md px-3 py-2 text-sm text-white outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                        Preferred Time Slot
                      </label>
                      <select
                        value={form.timeSlot}
                        onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
                        className="w-full bg-electric-grey border border-white/10 rounded-md px-3 py-2 text-sm text-white outline-none"
                      >
                        <option>Morning (8:00 AM – 12:00 PM)</option>
                        <option>Afternoon (12:00 PM – 4:00 PM)</option>
                        <option>Evening (4:00 PM – 8:00 PM)</option>
                        <option>Urgent / ASAP</option>
                      </select>
                    </div>
                  </div>
                  <textarea
                    rows="3"
                    required
                    value={form.details}
                    onChange={(e) => setForm({ ...form, details: e.target.value })}
                    placeholder="Describe your plumbing or electrical requirements, location, or timeline..."
                    className="w-full bg-electric-grey border border-white/10 rounded-md px-4 py-2.5 text-sm text-white outline-none resize-none"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="submit"
                      className={`w-full py-3 rounded-md text-xs font-extrabold uppercase tracking-wider text-black flex items-center justify-center gap-2 ${accentBg}`}
                    >
                      <Mail className="w-4 h-4" /> Send via Email
                    </button>
                    <button
                      type="button"
                      onClick={handleWhatsApp}
                      className="w-full py-3 rounded-md text-xs font-extrabold uppercase tracking-wider text-black bg-emerald-500 hover:bg-emerald-400 flex items-center justify-center gap-2 transition"
                    >
                      <MessageSquare className="w-4 h-4" /> WhatsApp Venkat
                    </button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
