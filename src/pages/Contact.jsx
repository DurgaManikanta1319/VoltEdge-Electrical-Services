import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle2, MessageSquare } from 'lucide-react';

const MANAGER_PHOTO = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600';

export default function Contact({ themeMode }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    visitDate: '',
    timeSlot: 'Morning (8:00 AM – 12:00 PM)',
    message: '',
  });
  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Service Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPreferred Date: ${form.visitDate || 'Flexible'}\nTime Slot: ${form.timeSlot}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:abssolution.vsj@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(
      `Hello Venkat,\nName: ${form.name || 'Customer'}\nEmail: ${form.email || 'N/A'}\nPreferred Date: ${form.visitDate || 'Flexible'}\nTime Slot: ${form.timeSlot}\nInquiry: ${form.message || 'Plumbing & Electrical Services'}`
    );
    window.open(`https://wa.me/6581202153?text=${text}`, '_blank', 'noreferrer');
  };

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
      <span className={`text-xs font-extrabold uppercase tracking-[0.3em] ${accentText}`}>Get In Touch</span>
      <h1 className="text-4xl sm:text-6xl font-black uppercase text-white mt-2 mb-12">Contact Absolute Solution</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-4">
          {/* Operation Manager Card with Photo */}
          <div className="p-5 rounded-2xl glass-panel border border-white/10 flex flex-col sm:flex-row items-center gap-5">
            <img
              src={MANAGER_PHOTO}
              alt="Venkat - Operation Manager"
              className="w-24 h-24 rounded-xl object-cover border border-white/15 shrink-0"
            />
            <div className="text-center sm:text-left flex-1">
              <span className={`text-[11px] font-extrabold uppercase tracking-widest ${accentText}`}>
                Operation Manager
              </span>
              <h3 className="text-xl font-black uppercase text-white mt-0.5">Venkat</h3>
              <p className="text-xs text-gray-400 mt-1">Absolute Solution Engineering Pte. Ltd.</p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3">
                <a
                  href="https://wa.me/6581202153?text=Hello%20Venkat%2C%20I%20would%20like%20to%20inquire%20about%20Plumbing%20%26%20Electrical%20services."
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-md bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-extrabold uppercase flex items-center gap-1.5 transition"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
                </a>
                <a
                  href="mailto:abssolution.vsj@gmail.com"
                  className={`px-3 py-1.5 rounded-md text-black text-xs font-extrabold uppercase flex items-center gap-1.5 transition ${accentBg}`}
                >
                  <Mail className="w-3.5 h-3.5" /> Email
                </a>
              </div>
            </div>
          </div>

          {[
            { icon: <Phone className="w-5 h-5" />, title: '24/7 Hotline & WhatsApp', val: '+65 8120 2153', href: 'tel:+6581202153' },
            { icon: <Mail className="w-5 h-5" />, title: 'Email Desk', val: 'abssolution.vsj@gmail.com', href: 'mailto:abssolution.vsj@gmail.com' },
            { icon: <MapPin className="w-5 h-5" />, title: 'Office Address', val: '68 Circular Road #02-01, Singapore 049422' },
            { icon: <Clock className="w-5 h-5" />, title: 'Reg. No: 202349696G', val: 'Mon–Sat 8:00 AM – 8:00 PM (24/7 Emergency)' },
          ].map((c, idx) => (
            <div key={idx} className="p-5 rounded-xl glass-panel border border-white/10 flex items-center gap-4">
              <div className={`p-3 rounded-lg bg-white/5 ${accentText}`}>{c.icon}</div>
              <div>
                <span className="text-xs uppercase text-gray-400 block">{c.title}</span>
                {c.href ? (
                  <a href={c.href} className="text-white font-bold text-sm hover:underline">
                    {c.val}
                  </a>
                ) : (
                  <span className="text-white font-bold text-sm">{c.val}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="p-8 rounded-2xl glass-panel border border-white/10">
          {submitted ? (
            <div className="text-center py-12 space-y-3">
              <CheckCircle2 className={`w-12 h-12 mx-auto ${accentText}`} />
              <h3 className="text-xl font-bold uppercase text-white">Message Ready</h3>
              <p className="text-sm text-gray-400">Your inquiry has been prepared for abssolution.vsj@gmail.com.</p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-xs font-bold uppercase underline text-gray-300 hover:text-white"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Full Name"
                className="w-full bg-electric-grey border border-white/10 rounded-md px-4 py-2.5 text-sm text-white outline-none"
              />
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email Address"
                className="w-full bg-electric-grey border border-white/10 rounded-md px-4 py-2.5 text-sm text-white outline-none"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Preferred Visit Date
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
                rows="4"
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="How can our plumbing & electrical team assist you?"
                className="w-full bg-electric-grey border border-white/10 rounded-md px-4 py-2.5 text-sm text-white outline-none resize-none"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="submit"
                  className={`w-full py-3.5 rounded-md text-xs font-extrabold uppercase text-black flex items-center justify-center gap-2 ${accentBg}`}
                >
                  <Mail className="w-4 h-4" /> Send via Email
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="w-full py-3.5 rounded-md text-xs font-extrabold uppercase text-black bg-emerald-500 hover:bg-emerald-400 flex items-center justify-center gap-2 transition"
                >
                  <MessageSquare className="w-4 h-4" /> Send via WhatsApp
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Google Maps Embed */}
      <div className="mt-10 rounded-2xl overflow-hidden glass-panel border border-white/10">
        <div className="px-6 py-4 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className={`text-[10px] font-extrabold uppercase tracking-widest ${accentText}`}>Office Location</span>
            <h3 className="text-white font-bold text-sm">68 Circular Road #02-01, Singapore 049422</h3>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=68+Circular+Road+Singapore+049422"
            target="_blank"
            rel="noreferrer"
            className={`text-xs font-extrabold uppercase hover:underline ${accentText}`}
          >
            Open in Google Maps →
          </a>
        </div>
        <iframe
          title="Absolute Solution Engineering Pte. Ltd. Map"
          src="https://www.google.com/maps?q=68+Circular+Road,+Singapore+049422&output=embed"
          className="w-full h-72 border-0 grayscale contrast-125 opacity-90"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
