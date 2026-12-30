import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

export default function Gallery({ themeMode }) {
  const [selectedImg, setSelectedImg] = useState(null);
  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';

  const photos = [
    { src: '/images/services/WhatsApp Image 2026-12-29 at 5.32.56 PM.jpeg', title: '3-Phase DB Box & RCCB Upgrade' },
    { src: '/images/services/WhatsApp Image 2026-12-29 at 5.32.52 PM.jpeg', title: 'Control Panel Insulation Testing' },
    { src: '/images/services/WhatsApp Image 2026-12-29 at 5.31.52 PM (1).jpeg', title: 'Stainless Pipe & Basin Fit-Out' },
    { src: '/images/services/WhatsApp Image 2026-12-29 at 5.30.51 PM.jpeg', title: 'Copper & Stainless Press-Fit Valves' },
    { src: '/images/services/WhatsApp Image 2026-12-29 at 5.31.45 PM.jpeg', title: 'Rheem 40L Water Heater Installation' },
    { src: '/images/services/WhatsApp Image 2026-12-29 at 5.31.53 PM (1).jpeg', title: 'Roof Deck Waterproofing Finish' },
    { src: '/images/services/WhatsApp Image 2026-12-29 at 5.32.55 PM (1).jpeg', title: 'Earth Leakage Relay & 300A MCCB' },
    { src: '/images/services/WhatsApp Image 2026-12-29 at 5.31.05 PM.jpeg', title: 'Shower Mixer & Stainless Piping' },
    { src: '/images/services/WhatsApp Image 2026-12-29 at 5.31.47 PM (1).jpeg', title: 'Drainage & Driveway Restoration' },
    { src: '/images/services/WhatsApp Image 2026-12-29 at 5.31.40 PM.jpeg', title: 'Concealed Pipe Press-Fit Repair' },
    { src: '/images/services/WhatsApp Image 2026-12-29 at 5.31.49 PM (1).jpeg', title: 'Trench & Floor Waterproofing' },
    { src: '/images/services/WhatsApp Image 2026-12-29 at 5.32.54 PM.jpeg', title: 'Electrical Short-Circuit Diagnostics' },
  ];

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
      <span className={`text-xs font-extrabold uppercase tracking-[0.3em] ${accentText}`}>Field Archive</span>
      <h1 className="text-4xl sm:text-6xl font-black uppercase text-white mt-2 mb-12">Installation Gallery</h1>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {photos.map((photo, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedImg(photo)}
            className="relative break-inside-avoid rounded-xl overflow-hidden border border-white/10 cursor-pointer group"
          >
            <img src={photo.src} alt={photo.title} className="w-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
              <ZoomIn className="w-7 h-7 text-white" />
            </div>
          </div>
        ))}
      </div>

      {selectedImg && (
        <div
          onClick={() => setSelectedImg(null)}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <button className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white">
            <X className="w-5 h-5" />
          </button>
          <img src={selectedImg.src} alt={selectedImg.title} className="max-h-[85vh] rounded-xl border border-white/15" />
        </div>
      )}
    </div>
  );
}
