import React, { useState } from 'react';
import { Zap, Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';

export default function Contact({ themeMode }) {
  const [submitted, setSubmitted] = useState(false);

  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';
  const accentBorder = themeMode === 'blue' ? 'border-electric-blue/30' : 'border-electric-orange/30';
  const focusBorderRing = themeMode === 'blue' ? 'focus:border-electric-blue focus:ring-electric-blue' : 'focus:border-electric-orange focus:ring-electric-orange';

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactCards = [
    { title: 'Main Support Hotline', icon: <Phone className="w-5 h-5" />, value: '+1 (800) VOLT-EDGE', desc: 'Active Toll-Free // 24-Hour Emergency Priority' },
    { title: 'Austin Tech Center', icon: <MapPin className="w-5 h-5" />, value: 'Tesla Industrial Plaza', desc: '7840 Voltage Boulevard, Suite 500, Austin, TX' },
    { title: 'Email Dispatch Queue', icon: <Mail className="w-5 h-5" />, value: 'support@voltedgeservices.com', desc: 'Average feedback loop: under 4 hours' }
  ];

  return (
    <div className="pt-24 pb-16 bg-electric-darker min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest bg-electric-grey/60 mb-4 ${accentBorder}`}>
            Grid Communications // Austin TX
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase text-white tracking-tight">
            Connect <span className={accentText}>With Us</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base mt-3">
            Inquire about grid upgrades, commercial load analysis, or request an emergency technician callback.
          </p>
        </div>

        {/* Contact info cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {contactCards.map((card, idx) => (
            <div 
              key={idx} 
              className="bg-electric-grey border border-white/5 p-6 rounded-xl hover:border-white/20 transition-all duration-300 flex items-start gap-4"
            >
              <div className={`p-3 rounded-lg bg-electric-darker border ${accentBorder} ${accentText}`}>
                {card.icon}
              </div>
              <div>
                <h4 className="text-white font-bold text-sm uppercase tracking-wide">{card.title}</h4>
                <p className="text-white text-base font-extrabold mt-1.5">{card.value}</p>
                <p className="text-gray-500 text-xs mt-1">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form and Hours */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Business hours and Map */}
          <div className="space-y-6">
            <div className="bg-electric-grey border border-white/5 p-6 rounded-xl">
              <h3 className="text-white font-bold uppercase text-base mb-6 tracking-wide flex items-center gap-2">
                <Clock className={`w-5 h-5 ${accentText}`} /> Operational Hours
              </h3>
              
              <div className="divide-y divide-white/5 text-sm">
                {[
                  { days: 'Monday - Friday', hours: '7:00 AM - 6:00 PM' },
                  { days: 'Saturday', hours: '8:00 AM - 3:00 PM' },
                  { days: 'Sunday', hours: 'Emergency Support Only' },
                  { days: '24/7 Emergency Dispatch', hours: 'Operational 365 Days' }
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between py-3">
                    <span className="text-gray-400 font-semibold">{item.days}</span>
                    <span className="text-white font-bold uppercase tracking-wide">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Simulated Live Status */}
            <div className="bg-electric-grey border border-white/5 p-6 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
                </span>
                <div>
                  <span className="text-white font-bold text-sm block uppercase">Dispatcher Status</span>
                  <span className="text-gray-500 text-xs block">Technical crews fully active in Austin</span>
                </div>
              </div>
              <span className={`text-xs font-mono font-bold ${accentText}`}>Response: Under 45 Min</span>
            </div>
          </div>

          {/* Contact form */}
          <div className="glass-panel p-8 rounded-xl border border-white/5 relative">
            <span className={`text-xs font-black uppercase tracking-widest block mb-4 ${accentText}`}>
              Direct Technical Inquiry
            </span>

            {submitted ? (
              <div className="py-16 text-center flex flex-col items-center gap-3">
                <span className={`w-12 h-12 rounded-full border border-current flex items-center justify-center text-xl font-bold ${accentText} animate-bounce`}>
                  ✓
                </span>
                <h4 className="text-white font-bold uppercase text-sm mt-2">Message Dispatched!</h4>
                <p className="text-gray-400 text-xs max-w-xs leading-relaxed">
                  Your inquiry has been cataloged. Our technical leads will review and respond shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Your Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      required
                      className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-xs text-white placeholder-gray-500 outline-none transition duration-300 ${focusBorderRing}`}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com" 
                      required
                      className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-xs text-white placeholder-gray-500 outline-none transition duration-300 ${focusBorderRing}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Project Category</label>
                    <select 
                      required
                      className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-xs text-white outline-none transition duration-300 ${focusBorderRing}`}
                    >
                      <option value="residential">Residential wiring</option>
                      <option value="industrial">Heavy industrial operations</option>
                      <option value="solar">Solar Energy array</option>
                      <option value="ev">EV Charger Sync</option>
                      <option value="diagnostics">Thermal Diagnostics scan</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+1 (512) 555-0100" 
                      required
                      className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-xs text-white placeholder-gray-500 outline-none transition duration-300 ${focusBorderRing}`}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Message Details</label>
                  <textarea 
                    rows="5"
                    placeholder="Describe load capacities, blueprints, or panel sizes..."
                    required
                    className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-xs text-white placeholder-gray-500 outline-none transition duration-300 resize-none ${focusBorderRing}`}
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full py-4 rounded font-extrabold uppercase text-xs text-white transition duration-300 ${accentBg} shadow-2xl`}
                >
                  Dispatch Ticket
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
