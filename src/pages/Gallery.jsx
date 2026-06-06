import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, ZoomIn, X, Camera, Grid } from 'lucide-react';

export default function Gallery({ themeMode }) {
  const [activeTab, setActiveTab] = useState('all');
  const [lightboxImg, setLightboxImg] = useState(null);

  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';
  const accentBorder = themeMode === 'blue' ? 'border-electric-blue/30' : 'border-electric-orange/30';

  const galleryImages = [
    { id: 1, category: 'industrial', title: 'High-Amp Bus Duct Install', img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=800' },
    { id: 2, category: 'industrial', title: 'Main Distribution Substation', img: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=800' },
    { id: 3, category: 'residential', title: 'Smart Low-Voltage Home Rack', img: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=800' },
    { id: 4, category: 'commercial', title: 'Monocrystalline Solar Field', img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800' },
    { id: 5, category: 'industrial', title: 'Redundant UPS Server Vaults', img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800' },
    { id: 6, category: 'residential', title: 'Electric Car Home Charging Node', img: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=800' },
    { id: 7, category: 'residential', title: 'Architectural Smart LED Grid', img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800' },
    { id: 8, category: 'industrial', title: 'Heavy Substation Breaker Box', img: 'https://images.unsplash.com/photo-1508873696983-2df519f0397e?q=80&w=800' }
  ];

  const filteredImages = activeTab === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeTab);

  return (
    <div className="pt-24 pb-16 bg-electric-darker min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest bg-electric-grey/60 mb-4 ${accentBorder}`}>
            <Camera className="w-3.5 h-3.5" /> High-Resolution Inspection Logs // Austin TX
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase text-white tracking-tight">
            Visual <span className={accentText}>GRID GALLERY</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base mt-3">
            High-fidelity photographic logs showcasing completed conduits, balanced three-phase arrays, and solar installations.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex gap-2 justify-center mb-12">
          {[
            { id: 'all', label: 'All Photos' },
            { id: 'industrial', label: 'Industrial Grid' },
            { id: 'residential', label: 'Residential Smart' },
            { id: 'commercial', label: 'Solar & Commercial' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeTab === tab.id
                  ? accentBg + ' text-black shadow-md'
                  : 'bg-electric-grey text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredImages.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImg(item)}
              className="relative rounded-xl overflow-hidden border border-white/5 bg-electric-grey group cursor-pointer transition-all duration-300 hover:border-current break-inside-avoid"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = themeMode === 'blue' ? '#00e5ff' : '#ff6600';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
              }}
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-103"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-electric-darker via-electric-darker/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />
              
              <div className="absolute bottom-4 left-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-between">
                <div>
                  <span className={`text-[9px] font-black uppercase tracking-widest ${accentText} block`}>
                    {item.category}
                  </span>
                  <span className="text-white text-sm font-bold uppercase tracking-wide block mt-0.5">
                    {item.title}
                  </span>
                </div>
                <div className="p-2 bg-black/60 backdrop-blur rounded-full text-white">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4"
            onClick={() => setLightboxImg(null)}
          >
            <button
              onClick={() => setLightboxImg(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-lg transition duration-300"
            >
              <X className="w-6 h-6" />
            </button>
            
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="max-w-4xl max-h-[85vh] overflow-hidden rounded-xl border border-white/10 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxImg.img}
                alt={lightboxImg.title}
                className="max-w-full max-h-[85vh] object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 backdrop-blur-sm p-4 border-t border-white/10 text-center">
                <span className={`text-xs font-black uppercase tracking-widest ${accentText}`}>
                  {lightboxImg.category}
                </span>
                <h4 className="text-white font-bold text-base uppercase mt-0.5">{lightboxImg.title}</h4>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
