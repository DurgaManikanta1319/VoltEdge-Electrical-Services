import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

export default function Gallery({ themeMode }) {
  const [selectedImg, setSelectedImg] = useState(null);
  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';

  const photos = [
    { src: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=900', title: 'Three-Phase Switchgear & DB Box' },
    { src: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=900', title: 'Precision Electrical Panel Assembly' },
    { src: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=900', title: 'Commercial M&E Infrastructure' },
    { src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=900', title: 'Industrial Pump & Power Room' },
    { src: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=900', title: 'Smart Lighting & Sanitary Fit-Out' },
    { src: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=900', title: 'Rapid Dispatch Service Fleet' },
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
