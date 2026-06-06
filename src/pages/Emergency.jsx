import React, { useState } from 'react';
import { AlertTriangle, PhoneCall, ShieldAlert, CheckCircle2, Clock, MapPin } from 'lucide-react';

export default function Emergency({ themeMode }) {
  const [submitted, setSubmitted] = useState(false);

  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';
  const accentBorder = themeMode === 'blue' ? 'border-electric-blue/30' : 'border-electric-orange/30';
  const focusBorderRing = themeMode === 'blue' ? 'focus:border-rose-500 focus:ring-rose-500' : 'focus:border-rose-500 focus:ring-rose-500';

  const handleEmergencySubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 8000);
  };

  const steps = [
    { title: 'De-energize Grid Safe Node', desc: 'If safe and reachable, locate your main circuit breaker box and flip the main toggle switch to SHUTDOWN.' },
    { title: 'Avoid Active Current Contact', desc: 'Never touch someone experiencing electrical shock. Use a dry, non-conductive wooden/plastic object to clear them.' },
    { title: 'Never Extinguish with Water', desc: 'Electrical fire grids must never be sprayed with water. Use Class C fire extinguishers or evacuate immediately.' },
    { title: 'Evacuate & Secure Boundary', desc: 'If smoke or crackling sparks persist behind walls, evacuate all occupants and wait for our trucks outside.' }
  ];

  return (
    <div className="pt-24 pb-16 bg-electric-darker min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Warning Header */}
        <div className="bg-rose-950/40 border-2 border-rose-600/30 rounded-2xl p-8 lg:p-12 mb-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.1)_0%,transparent_80%)] pointer-events-none" />
          
          <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-rose-900/40 border border-rose-500 text-rose-500 flex items-center justify-center animate-ping mb-6">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <span className="text-rose-400 font-extrabold uppercase text-xs tracking-widest block mb-2">
              GRID PRIORITY LEVEL 1 // 24-HOUR EMERGENCY UNIT
            </span>
            <h1 className="text-4xl sm:text-6xl font-black uppercase text-white tracking-tight">
              Emergency <span className="text-rose-500">Hazard Dispatch</span>
            </h1>
            
            <p className="text-rose-200/80 text-sm sm:text-base mt-4 leading-relaxed">
              Active electrical fires, sparking breaker boxes, or chemical melting odors require immediate shutdown. Our priority dispatcher is on active standby.
            </p>

            <a
              href="tel:+18005550199"
              className="mt-8 px-8 py-4 bg-rose-600 hover:bg-rose-500 text-white font-black uppercase text-sm tracking-widest rounded flex items-center gap-3 shadow-[0_0_20px_rgba(244,63,94,0.4)] transition duration-300"
            >
              <PhoneCall className="w-5 h-5 animate-bounce" />
              <span>Call Dispatcher: +1 (800) VOLT-EDGE</span>
            </a>
          </div>
        </div>

        {/* Safety checklist and form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Critical Steps checklist */}
          <div className="space-y-6">
            <h3 className="text-white font-extrabold uppercase text-xl mb-6 tracking-wide flex items-center gap-2">
              <ShieldAlert className="text-rose-500 w-6 h-6" /> Immediate Safety Checklist
            </h3>

            <div className="space-y-4">
              {steps.map((step, idx) => (
                <div key={idx} className="bg-electric-grey border border-white/5 p-5 rounded-xl flex gap-4">
                  <span className="text-rose-500 font-black text-lg shrink-0 mt-0.5">0{idx + 1}</span>
                  <div>
                    <h4 className="text-white font-bold text-sm uppercase tracking-wide">{step.title}</h4>
                    <p className="text-gray-400 text-xs mt-1 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-electric-grey border border-white/5 p-5 rounded-xl flex items-center gap-4">
              <Clock className="w-10 h-10 text-rose-400 shrink-0" />
              <div>
                <span className="text-white font-bold text-xs uppercase block">Average Response Time</span>
                <span className="text-gray-400 text-xs block mt-0.5">Under 45 Minutes for Austin Metro region.</span>
              </div>
            </div>
          </div>

          {/* Emergency Form queue */}
          <div className="glass-panel p-8 rounded-xl border border-rose-900/30 relative bg-electric-darker/60">
            <span className="text-rose-400 text-xs font-black uppercase tracking-widest block mb-4">
              Log Emergency to Dispatch Queue
            </span>

            {submitted ? (
              <div className="py-16 text-center flex flex-col items-center gap-3">
                <CheckCircle2 className="w-12 h-12 text-rose-500 animate-pulse" />
                <h4 className="text-white font-bold uppercase text-sm mt-2">Emergency Logged!</h4>
                <p className="text-gray-400 text-xs max-w-xs leading-relaxed mt-2">
                  A certified electrician dispatcher has been alerted. We are routing a service truck to your location and will call you in under 5 minutes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleEmergencySubmit} className="space-y-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Select Hazard Type</label>
                  <select 
                    required
                    className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-xs text-white outline-none transition duration-300 focus:border-rose-500 ${focusBorderRing}`}
                  >
                    <option value="">Choose electrical issue...</option>
                    <option value="fire">Active Smoke / Sparks from Panel</option>
                    <option value="smell">Acrid Burning / Melting Odor</option>
                    <option value="shock">Electrical Shock Incident</option>
                    <option value="flood">Water Flooding near Electrical Grid</option>
                    <option value="outage">Complete Loss of Phase / Blackout</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      required
                      className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-xs text-white placeholder-gray-500 outline-none transition duration-300 focus:border-rose-500 ${focusBorderRing}`}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Contact Number (Instant Call)</label>
                    <input 
                      type="tel" 
                      placeholder="+1 (512) 555-0100" 
                      required
                      className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-xs text-white placeholder-gray-500 outline-none transition duration-300 focus:border-rose-500 ${focusBorderRing}`}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Full Address / Location</label>
                  <input 
                    type="text" 
                    placeholder="123 Spark St, Austin, TX" 
                    required
                    className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-xs text-white placeholder-gray-500 outline-none transition duration-300 focus:border-rose-500 ${focusBorderRing}`}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Severity Level</label>
                  <div className="flex gap-4">
                    {['Critical (Active Fire/Smoke)', 'High (Hot Panels/Loss of Phase)'].map((lvl, idx) => (
                      <label key={idx} className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                        <input 
                          type="radio" 
                          name="severity" 
                          defaultChecked={idx === 0}
                          className="accent-rose-500"
                        />
                        <span>{lvl}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Additional details</label>
                  <textarea 
                    rows="3"
                    placeholder="Describe sounds, panel warmth, or specific outlets involved..."
                    required
                    className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-xs text-white placeholder-gray-500 outline-none transition duration-300 resize-none focus:border-rose-500 ${focusBorderRing}`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded font-extrabold uppercase text-xs text-white bg-rose-600 hover:bg-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.4)] transition duration-300"
                >
                  Log Urgent Priority Call
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
