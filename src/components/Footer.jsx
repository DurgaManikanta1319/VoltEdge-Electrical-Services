import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, ArrowUpRight, X, ShieldCheck } from 'lucide-react';

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
  </svg>
);

export default function Footer({ setActivePage, themeMode }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [activePolicy, setActivePolicy] = useState(null);

  const policies = {
    privacy: {
      title: 'Privacy Policy (PDPA Singapore)',
      body: 'Absolute Solution Engineering Pte. Ltd. (Reg. No: 202349696G) respects your privacy in accordance with the Singapore Personal Data Protection Act (PDPA). Contact details, site addresses, and service inquiries submitted via WhatsApp, email, or our forms are used strictly for scheduling, quotations, and customer support, and are never sold or shared with unauthorized third parties.',
    },
    terms: {
      title: 'Terms & Conditions of Service',
      body: 'All plumbing and electrical quotations are valid for 14 days unless otherwise specified. Scope changes, concealed piping/wiring discoveries, or third-party material upgrades will be communicated for approval prior to execution. Standard payment terms apply upon completion and testing sign-off.',
    },
    warranty: {
      title: 'Workmanship & Safety Policy',
      body: 'All installations and repairs are carried out in alignment with Singapore EMA and PUB safety guidelines. Workmanship is backed by our service warranty against installation defects, excluding damage caused by misuse, unauthorized modification, or external utility surges.',
    },
  };

  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    const text = [
      '*SERVICE UPDATES SUBSCRIPTION*',
      '*Absolute Solution Engineering Pte. Ltd.*',
      '--------------------------------',
      `*Email:* ${email}`,
    ].join('\n');
    window.open(`https://wa.me/6581202153?text=${encodeURIComponent(text)}`, '_blank', 'noreferrer');
    setSubscribed(true);
    setEmail('');
  };

  const navigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-electric-darker border-t border-white/10 pt-16 pb-8 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/favicon.png"
                alt="Absolute Plumbing & Electrical Logo"
                className="w-11 h-11 rounded-full object-cover"
              />
              <span className="font-display font-black text-lg tracking-wider text-white">
                ABSOLUTE <span className={accentText}>SOLUTION</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-3">
              Industrial, commercial, and residential plumbing &amp; electrical engineering built for zero-downtime reliability across Singapore.
            </p>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-5">
              Reg. No: 202349696G
            </p>
            <div className="flex gap-3">
              <a href="#linkedin" onClick={(e) => e.preventDefault()} className="p-2 rounded-md bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition">
                <LinkedinIcon />
              </a>
              <a href="#twitter" onClick={(e) => e.preventDefault()} className="p-2 rounded-md bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition">
                <TwitterIcon />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-white mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {['home', 'about', 'services', 'projects', 'gallery'].map((page) => (
                <li key={page}>
                  <button
                    onClick={() => navigate(page)}
                    className="capitalize hover:text-white flex items-center gap-1 transition"
                  >
                    {page} <ArrowUpRight className="w-3.5 h-3.5 opacity-50" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-white mb-4">Contact &amp; Office</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2.5">
                <MapPin className={`w-4 h-4 mt-0.5 shrink-0 ${accentText}`} />
                <span>2 Kallang Ave #08-16, Singapore 339407</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className={`w-4 h-4 shrink-0 ${accentText}`} />
                <div className="flex flex-wrap items-center gap-2">
                  <a href="tel:+6581202153" className="hover:text-white transition">
                    +65 8120 2153 (Venkat)
                  </a>
                  <a
                    href="https://wa.me/6581202153"
                    target="_blank"
                    rel="noreferrer"
                    className={`text-[11px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500 hover:text-black transition`}
                  >
                    WhatsApp
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className={`w-4 h-4 shrink-0 ${accentText}`} />
                <a href="mailto:abssolution.vsj@gmail.com" className="hover:text-white transition">
                  abssolution.vsj@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-white mb-4">Service Updates</h4>
            <p className="text-gray-400 text-sm mb-3">Receive maintenance advisories and plumbing &amp; electrical engineering updates.</p>
            {subscribed ? (
              <p className={`text-xs font-bold uppercase ${accentText}`}>Subscribed to Absolute Solution Updates.</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email..."
                  className="flex-1 bg-electric-grey border border-white/10 rounded-md px-3 py-2 text-xs text-white outline-none"
                />
                <button
                  type="submit"
                  className={`p-2 rounded-md text-black ${accentBg} hover:opacity-90 transition`}
                  aria-label="Subscribe"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <span>
            © {new Date().getFullYear()} Absolute Solution Engineering Pte. Ltd. (Reg. No: 202349696G). All Rights Reserved.
          </span>
          <div className="flex flex-wrap items-center justify-center gap-4 text-gray-400">
            <button onClick={() => setActivePolicy('privacy')} className="hover:text-white transition">
              Privacy Policy
            </button>
            <button onClick={() => setActivePolicy('terms')} className="hover:text-white transition">
              Terms &amp; Conditions
            </button>
            <button onClick={() => setActivePolicy('warranty')} className="hover:text-white transition">
              Safety &amp; Warranty Policy
            </button>
          </div>
        </div>
      </div>

      {/* Policy Modal */}
      {activePolicy && (
        <div
          onClick={() => setActivePolicy(null)}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full rounded-2xl bg-electric-dark border border-white/15 p-6 shadow-2xl"
          >
            <button
              onClick={() => setActivePolicy(null)}
              className="absolute top-4 right-4 p-1.5 rounded-md text-gray-400 hover:text-white hover:bg-white/5"
              aria-label="Close policy"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className={`w-5 h-5 ${accentText}`} />
              <h4 className="text-lg font-black uppercase text-white">
                {policies[activePolicy].title}
              </h4>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed mb-5">
              {policies[activePolicy].body}
            </p>
            <button
              onClick={() => setActivePolicy(null)}
              className={`px-5 py-2 rounded-md text-xs font-extrabold uppercase text-black ${accentBg}`}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
