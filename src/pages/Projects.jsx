import React, { useState } from 'react';
import { Eye } from 'lucide-react';

export default function Projects({ themeMode, openQuoteModal }) {
  const [filter, setFilter] = useState('all');
  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';

  const items = [
    { id: 1, title: '3-Phase DB & RCCB Upgrade', category: 'commercial', img: '/images/services/WhatsApp Image 2026-12-29 at 5.32.56 PM.jpeg', specs: '3-Phase MCCB • RCCB Protection' },
    { id: 2, title: 'Stainless Sanitary & Piping Fit-Out', category: 'residential', img: '/images/services/WhatsApp Image 2026-12-29 at 5.31.52 PM (1).jpeg', specs: 'Stainless Piping • Sanitary Fit-Out' },
    { id: 3, title: 'Roof Deck Waterproofing & Drainage', category: 'industrial', img: '/images/services/WhatsApp Image 2026-12-29 at 5.31.53 PM (1).jpeg', specs: 'Waterproofing • Storm Drainage' },
    { id: 4, title: 'Industrial Switchgear & Relay Sync', category: 'industrial', img: '/images/services/WhatsApp Image 2026-12-29 at 5.32.52 PM.jpeg', specs: 'Kyoritsu Tested • Earth Leakage Relay' },
    { id: 5, title: 'Storage Water Heater Installation', category: 'residential', img: '/images/services/WhatsApp Image 2026-12-29 at 5.31.45 PM.jpeg', specs: 'Rheem 40L • Singapore Standards' },
    { id: 6, title: 'Concealed Copper & Press-Fit Piping', category: 'commercial', img: '/images/services/WhatsApp Image 2026-12-29 at 5.30.51 PM.jpeg', specs: 'Brass Gate Valves • Press-Fit' },
  ];

  const visible = filter === 'all' ? items : items.filter((i) => i.category === filter);

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div>
          <span className={`text-xs font-extrabold uppercase tracking-[0.3em] ${accentText}`}>Case Studies</span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase text-white mt-2">Project Portfolio</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {['all', 'industrial', 'commercial', 'residential'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-md text-xs font-bold uppercase border ${
                filter === cat ? `${accentBg} text-black border-transparent` : 'border-white/10 text-gray-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visible.map((p) => (
          <div key={p.id} className="rounded-2xl overflow-hidden glass-panel border border-white/10 group">
            <img src={p.img} alt={p.title} className="w-full h-64 object-cover group-hover:scale-105 transition duration-500" />
            <div className="p-6 flex items-center justify-between">
              <div>
                <span className={`text-xs font-bold uppercase ${accentText}`}>{p.specs}</span>
                <h3 className="text-xl font-black uppercase text-white mt-1">{p.title}</h3>
              </div>
              <button onClick={openQuoteModal} className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white">
                <Eye className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
