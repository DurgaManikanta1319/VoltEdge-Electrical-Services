import React, { useState } from 'react';
import { AlertTriangle, PhoneCall, CheckCircle2, ShieldAlert, MessageSquare } from 'lucide-react';

export default function Emergency() {
  const [dispatched, setDispatched] = useState(false);
  const [siteAddress, setSiteAddress] = useState('');
  const [phone, setPhone] = useState('');

  const handleDispatch = (e) => {
    e.preventDefault();
    const text = [
      '*URGENT 24/7 EMERGENCY DISPATCH*',
      '*Absolute Solution Engineering Pte. Ltd.*',
      '--------------------------------',
      `*Site Address:* ${siteAddress}`,
      `*Callback Number:* ${phone}`,
    ].join('\n');
    window.open(`https://wa.me/6581202153?text=${encodeURIComponent(text)}`, '_blank', 'noreferrer');
    setDispatched(true);
  };

  return (
    <div className="pt-28 pb-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
      <div className="p-6 rounded-2xl bg-red-950/50 border border-red-500/50 flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
        <div className="flex items-center gap-4">
          <AlertTriangle className="w-10 h-10 text-red-500 animate-pulse shrink-0" />
          <div>
            <h1 className="text-2xl sm:text-4xl font-black uppercase text-white">24/7 Emergency Dispatch</h1>
            <p className="text-sm text-red-200">Rapid Singapore response for critical electrical faults, power trips, and burst pipes.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <a
            href="tel:+6581202153"
            className="px-5 py-3 rounded-md bg-red-600 hover:bg-red-500 text-white font-extrabold uppercase text-xs flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4" /> Call +65 8120 2153
          </a>
          <a
            href="https://wa.me/6581202153?text=URGENT%20EMERGENCY%3A%20Need%20immediate%20plumbing%20%2F%20electrical%20assistance."
            target="_blank"
            rel="noreferrer"
            className="px-5 py-3 rounded-md bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold uppercase text-xs flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4" /> WhatsApp
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 rounded-2xl glass-panel border border-white/10 space-y-4">
          <div className="flex items-center gap-2 text-red-400 font-bold uppercase text-sm">
            <ShieldAlert className="w-5 h-5" /> Immediate Safety Protocol
          </div>
          <ul className="space-y-3 text-sm text-gray-300">
            <li>1. Do not touch sparking DB boxes, wet outlets, or exposed wiring.</li>
            <li>2. For burst pipes, shut off the main water stopcock immediately.</li>
            <li>3. Switch off the main circuit breaker if water is near electrical points.</li>
          </ul>
        </div>

        <div className="p-6 rounded-2xl glass-panel border border-white/10">
          {dispatched ? (
            <div className="text-center py-8 space-y-3">
              <CheckCircle2 className="w-12 h-12 mx-auto text-red-400" />
              <h3 className="text-xl font-bold uppercase text-white">Unit Dispatched</h3>
              <p className="text-sm text-gray-400">Venkat&apos;s emergency plumbing &amp; electrical response team is ready on WhatsApp &amp; phone.</p>
            </div>
          ) : (
            <form onSubmit={handleDispatch} className="space-y-4">
              <h3 className="text-lg font-black uppercase text-white">Priority Callback Form</h3>
              <input
                type="text"
                required
                value={siteAddress}
                onChange={(e) => setSiteAddress(e.target.value)}
                placeholder="Site Address (Singapore)"
                className="w-full bg-electric-grey border border-white/10 rounded-md px-4 py-2.5 text-sm text-white outline-none"
              />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Direct Phone Number"
                className="w-full bg-electric-grey border border-white/10 rounded-md px-4 py-2.5 text-sm text-white outline-none"
              />
              <button type="submit" className="w-full py-3 rounded-md bg-red-600 hover:bg-red-500 text-white text-xs font-extrabold uppercase">
                Send Emergency WhatsApp Dispatch
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
