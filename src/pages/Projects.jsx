import React, { useState } from 'react';
import { Eye } from 'lucide-react';

export default function Projects({ themeMode, openQuoteModal }) {
  const [filter, setFilter] = useState('all');
  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';

  const items = [
    { id: 1, title: 'Circular Road Shophouse M&E', category: 'commercial', img: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=800', specs: '3-Phase Rewiring • Copper Piping' },
    { id: 2, title: 'Bukit Timah Smart Residence', category: 'residential', img: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=800', specs: 'DB Box Upgrade • Hot Water Loop' },
    { id: 3, title: 'Jurong Industrial Plant', category: 'industrial', img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800', specs: 'Switchgear • Booster Pump Station' },
    { id: 4, title: 'Orchard Retail & F&B Hub', category: 'commercial', img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800', specs: 'Sub-Panels • Grease-Trap Drainage' },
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
