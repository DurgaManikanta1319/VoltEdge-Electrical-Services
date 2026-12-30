import React, { useState } from 'react';
import { Zap, CheckCircle2 } from 'lucide-react';

export default function Services({ themeMode, openQuoteModal }) {
  const [loads, setLoads] = useState({ hvac: true, ev: true, solar: false, workshop: false });
  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';

  const totalAmps = 100 + (loads.hvac ? 40 : 0) + (loads.ev ? 50 : 0) + (loads.solar ? 30 : 0) + (loads.workshop ? 60 : 0);
  const recommendedPanel = totalAmps <= 150 ? '200A Smart Panel' : '400A Heavy-Duty Service';

  const catalog = [
    { title: 'Electrical Wiring & DB Box', price: 'From S$350', img: '/images/services/WhatsApp Image 2026-12-29 at 5.32.56 PM.jpeg', items: ['DB Box & Circuit Breaker Upgrades', 'Full Home & Office Rewiring', 'Lighting, Power Points & Fault Finding'] },
    { title: 'Plumbing, Piping & Sanitary', price: 'From S$180', img: '/images/services/WhatsApp Image 2026-12-29 at 5.31.52 PM (1).jpeg', items: ['Concealed & Exposed Pipe Repair', 'Choke Clearing & Hydro-Jetting', 'Water Heater, Tap & WC Installation'] },
    { title: 'Commercial & Industrial M&E', price: 'Custom Quote', img: '/images/services/WhatsApp Image 2026-12-29 at 5.32.52 PM.jpeg', items: ['Three-Phase Power & Switchgear', 'Booster Pumps & Water Tank Piping', 'Preventive Thermal & Pressure Audits'] },
  ];

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
      <span className={`text-xs font-extrabold uppercase tracking-[0.3em] ${accentText}`}>Service Catalog</span>
      <h1 className="text-4xl sm:text-6xl font-black uppercase text-white mt-2 mb-12">Plumbing &amp; Electrical Systems</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {catalog.map((tier, idx) => (
          <div key={idx} className="rounded-2xl overflow-hidden glass-panel border border-white/10 flex flex-col justify-between group">
            <div>
              <div className="relative h-44 overflow-hidden bg-electric-grey">
                <img
                  src={tier.img}
                  alt={tier.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-electric-dark/90 via-transparent to-transparent" />
                <Zap className={`w-6 h-6 absolute bottom-3 left-5 ${accentText}`} />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-black uppercase text-white">{tier.title}</h3>
                <p className={`text-sm font-bold mt-1 mb-5 ${accentText}`}>{tier.price}</p>
                <ul className="space-y-2.5 text-sm text-gray-300 mb-6">
                  {tier.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${accentText}`} /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="px-6 pb-6">
              <button
                onClick={openQuoteModal}
                className={`w-full py-3 rounded-md text-xs font-extrabold uppercase text-black ${accentBg}`}
              >
                Book Consultation
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Load Estimator */}
      <div className="p-8 rounded-2xl glass-panel border border-white/10">
        <h2 className="text-2xl font-black uppercase text-white mb-2">Interactive Load Estimator</h2>
        <p className="text-sm text-gray-400 mb-6">Toggle your major electrical loads to estimate required main panel capacity.</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { key: 'hvac', label: 'Central HVAC (40A)' },
            { key: 'ev', label: 'EV Charger (50A)' },
            { key: 'solar', label: 'Solar Inverter (30A)' },
            { key: 'workshop', label: 'Workshop / CNC (60A)' },
          ].map((opt) => (
            <button
              key={opt.key}
              onClick={() => setLoads((prev) => ({ ...prev, [opt.key]: !prev[opt.key] }))}
              className={`p-4 rounded-xl border text-left text-xs font-bold uppercase transition ${
                loads[opt.key]
                  ? `${accentBg} text-black border-transparent`
                  : 'bg-electric-grey border-white/10 text-gray-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
          <div>
            <span className="text-xs uppercase text-gray-400 block">Estimated Peak Demand</span>
            <span className="text-3xl font-black text-white">{totalAmps} Amps</span>
          </div>
          <div>
            <span className="text-xs uppercase text-gray-400 block">Recommended Upgrade</span>
            <span className={`text-xl font-black uppercase ${accentText}`}>{recommendedPanel}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
