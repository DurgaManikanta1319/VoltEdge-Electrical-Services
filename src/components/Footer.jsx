import React, { useState } from 'react';
import { Zap, Mail, Phone, MapPin, Send, ArrowUpRight } from 'lucide-react';

// Custom inline SVG brand icons to avoid compilation issues due to lucide-react version differences
const LinkedinIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function Footer({ setActivePage, themeMode }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const services = [
    { label: 'Residential Wiring', id: 'services' },
    { label: 'Industrial Operations', id: 'services' },
    { label: 'Smart Home Automation', id: 'services' },
    { label: 'Solar & Renewable Systems', id: 'services' },
    { label: 'EV Charging Infrastructure', id: 'services' },
    { label: '24/7 Emergency Dispatch', id: 'emergency' }
  ];

  const quickLinks = [
    { label: 'Home Page', id: 'home' },
    { label: 'About Company', id: 'about' },
    { label: 'Expert Services', id: 'services' },
    { label: 'Project Portfolio', id: 'projects' },
    { label: 'Visual Gallery', id: 'gallery' },
    { label: 'Career Openings', id: 'careers' },
    { label: 'Contact Team', id: 'contact' }
  ];

  const accentColor = themeMode === 'blue' ? 'text-electric-blue border-electric-blue/20 hover:border-electric-blue' : 'text-electric-orange border-electric-orange/20 hover:border-electric-orange';
  const glowText = themeMode === 'blue' ? 'text-electric-blue hover:text-white' : 'text-electric-orange hover:text-white';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue hover:bg-electric-blue/80' : 'bg-electric-orange hover:bg-electric-orange/80';
  const accentBorderFocus = themeMode === 'blue' ? 'focus:border-electric-blue focus:ring-1 focus:ring-electric-blue' : 'focus:border-electric-orange focus:ring-1 focus:ring-electric-orange';

  return (
    <footer className="relative bg-electric-darker border-t border-white/5 pt-20 pb-8 overflow-hidden z-10">
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 electric-grid opacity-10 pointer-events-none"></div>

      {/* Decorative Glow */}
      <div className="absolute -top-40 right-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-electric-blue/5 to-electric-orange/5 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info & Newsletter */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setActivePage('home'); window.scrollTo({top: 0, behavior: 'smooth'}); }}>
              <Zap className={`w-8 h-8 ${themeMode === 'blue' ? 'text-electric-blue drop-shadow-[0_0_8px_#00e5ff]' : 'text-electric-orange drop-shadow-[0_0_8px_#ff6600]'}`} />
              <span className="font-extrabold text-2xl tracking-wider text-white">
                VOLT<span className={themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange'}>EDGE</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Industrial grade precision. Future-ready electrical grid designs, heavy commercial machinery logistics, and advanced residential smart wiring.
            </p>
            
            {/* Newsletter */}
            <div className="flex flex-col gap-3 mt-2">
              <span className="text-xs font-bold tracking-widest text-white uppercase">Subscribe to grid logs</span>
              <form onSubmit={handleSubscribe} className="relative flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  required
                  className={`w-full bg-electric-grey/80 border border-white/10 rounded-md py-2.5 pl-4 pr-12 text-sm text-white placeholder-gray-500 outline-none transition-all duration-300 ${accentBorderFocus}`}
                />
                <button
                  type="submit"
                  className={`absolute right-1 top-1 bottom-1 w-10 rounded-md flex items-center justify-center text-white transition-all duration-300 ${accentBg}`}
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              {subscribed && (
                <span className="text-xs text-emerald-400 font-semibold animate-fade-in">
                  Subscribed successfully to newsletter feed!
                </span>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold tracking-wider uppercase text-sm mb-6 relative">
              Quick Nav
              <span className={`absolute bottom-0 left-0 w-8 h-0.5 mt-2 block ${themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange'}`}></span>
            </h3>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => { setActivePage(link.id); window.scrollTo({top:0, behavior:'smooth'}); }}
                    className="text-gray-400 hover:text-white text-sm transition-all duration-300 flex items-center gap-1 group"
                  >
                    <ArrowUpRight className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-1 group-hover:translate-x-0 ${themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange'}`} />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Portfolio */}
          <div>
            <h3 className="text-white font-bold tracking-wider uppercase text-sm mb-6 relative">
              Expert Solutions
              <span className={`absolute bottom-0 left-0 w-8 h-0.5 mt-2 block ${themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange'}`}></span>
            </h3>
            <ul className="flex flex-col gap-3">
              {services.map((svc, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => { setActivePage(svc.id); window.scrollTo({top:0, behavior:'smooth'}); }}
                    className="text-gray-400 hover:text-white text-sm transition-all duration-300 text-left flex items-center gap-1 group"
                  >
                    <ArrowUpRight className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-1 group-hover:translate-x-0 ${themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange'}`} />
                    <span>{svc.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="text-white font-bold tracking-wider uppercase text-sm mb-6 relative">
                Grid Headquarters
                <span className={`absolute bottom-0 left-0 w-8 h-0.5 mt-2 block ${themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange'}`}></span>
              </h3>
              <ul className="flex flex-col gap-4">
                <li className="flex items-start gap-3">
                  <MapPin className={`w-5 h-5 mt-0.5 shrink-0 ${themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange'}`} />
                  <span className="text-gray-400 text-sm">
                    7840 Voltage Boulevard, Suite 500, Tesla Industrial Plaza, Austin, TX 78701
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className={`w-5 h-5 shrink-0 ${themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange'}`} />
                  <span className="text-gray-400 text-sm font-semibold hover:text-white transition duration-300">
                    +1 (800) VOLT-EDGE / +1 (512) 555-0199
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className={`w-5 h-5 shrink-0 ${themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange'}`} />
                  <span className="text-gray-400 text-sm hover:text-white transition duration-300">
                    support@voltedgeservices.com
                  </span>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="h-px bg-white/5 w-full my-8"></div>

        {/* Bottom Socials & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">
            &copy; {new Date().getFullYear()} VoltEdge Electrical Services LLC. All rights reserved.
          </p>
          
          <div className="flex gap-4">
            {[
              { icon: <LinkedinIcon />, url: '#' },
              { icon: <TwitterIcon />, url: '#' },
              { icon: <InstagramIcon />, url: '#' },
              { icon: <FacebookIcon />, url: '#' }
            ].map((soc, idx) => (
              <a
                key={idx}
                href={soc.url}
                className={`p-2.5 rounded-full border transition-all duration-300 bg-electric-grey/50 ${accentColor}`}
              >
                {soc.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
