import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Eye, Calendar, User, Layout, ArrowRight } from 'lucide-react';

export default function Projects({ themeMode, openQuoteModal }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';
  const accentBorder = themeMode === 'blue' ? 'border-electric-blue/30' : 'border-electric-orange/30';
  const focusBorderRing = themeMode === 'blue' ? 'focus:border-electric-blue' : 'focus:border-electric-orange';

  const projectsList = [
    { id: 1, title: 'Tesla Plaza Substation', category: 'industrial', img: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=800', client: 'Tesla Inc.', year: '2025', desc: 'Overhauled a 100MW substation grid node with zero downtime, integrating computerized thermal diagnostic sensors and automatic safety interlocks.' },
    { id: 2, title: 'Luminary Eco-Mansion', category: 'residential', img: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=800', client: 'Vance Group', year: '2025', desc: 'Complete smart integration covering solar generation, storage batteries, EV chargers, and voice-activated lighting grids.' },
    { id: 3, title: 'Solaria PV Farms', category: 'commercial', img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800', client: 'Solaria Power', year: '2024', desc: 'Connected a 15MW solar field network to the municipal grid system using fiber optic relays and high-voltage converters.' },
    { id: 4, title: 'Neo-City Server Vaults', category: 'industrial', img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800', client: 'Aether Data', year: '2025', desc: 'Fitted dual-redundant UPS server vaults, automated diesel switch gears, and biometric security systems.' },
    { id: 5, title: 'Omega Tech Park Wiring', category: 'commercial', img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=800', client: 'Omega Corp', year: '2024', desc: 'Installed safety conduit networks, high-voltage bus ducts, and smart lighting panels for a 5-building technology campus.' },
    { id: 6, title: 'Aura Luxury Penthouse', category: 'residential', img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800', client: 'Aura Devs', year: '2024', desc: 'Fitted customized low-voltage control racks, integrated lighting keypads, and automated blinds linked with HVAC sensors.' }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projectsList
    : projectsList.filter(p => p.category === activeFilter);

  return (
    <div className="pt-24 pb-16 bg-electric-darker min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest bg-electric-grey/60 mb-4 ${accentBorder}`}>
            Engineering Case Files // Austin TX
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase text-white tracking-tight">
            Case <span className={accentText}>Deployments</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base mt-3">
            Review detailed case reports from our industrial electrical operations, solar arrays, and high-end residential smart grids.
          </p>
        </div>

        {/* Filter categories */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'industrial', label: 'Heavy Industrial' },
            { id: 'residential', label: 'High-End Smart Home' },
            { id: 'commercial', label: 'Solar & Commercial' }
          ].map(filt => (
            <button
              key={filt.id}
              onClick={() => setActiveFilter(filt.id)}
              className={`px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeFilter === filt.id
                  ? accentBg + ' text-black shadow-md'
                  : 'bg-electric-grey text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {filt.label}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setSelectedProject(proj)}
              className="group relative rounded-xl overflow-hidden border border-white/5 bg-electric-grey cursor-pointer transition-all duration-500 hover:border-current flex flex-col justify-between h-[440px]"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = themeMode === 'blue' ? '#00e5ff' : '#ff6600';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
              }}
            >
              <div className="relative h-[240px] overflow-hidden shrink-0">
                <img
                  src={proj.img}
                  alt={proj.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-electric-grey to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                <div className="absolute top-4 right-4 p-2 bg-electric-darker/60 backdrop-blur rounded-full border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Eye className="w-4 h-4" />
                </div>
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[10px] font-extrabold uppercase tracking-widest ${accentText}`}>
                      {proj.category}
                    </span>
                    <span className="text-gray-500 text-[10px] font-semibold">{proj.year}</span>
                  </div>
                  <h4 className="text-xl font-bold uppercase text-white mb-2 line-clamp-1">{proj.title}</h4>
                  <p className="text-gray-400 text-xs line-clamp-3 leading-relaxed">{proj.desc}</p>
                </div>
                
                <div className="mt-4 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-500 group-hover:text-white transition duration-300">
                  <span>View Full Schematics</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* ==================================
          PORTFOLIO POPUP MODAL
         ================================== */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-electric-grey border border-white/10 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-[280px] w-full relative">
                <img
                  src={selectedProject.img}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/90"
                >
                  ✕
                </button>
                <div className="absolute inset-0 bg-gradient-to-t from-electric-grey to-transparent" />
              </div>

              <div className="p-8">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <span className={`text-xs font-black uppercase tracking-widest ${accentText}`}>
                    {selectedProject.category}
                  </span>
                  <span className="text-gray-500 text-xs">|</span>
                  <span className="text-gray-400 text-xs font-semibold">Client: {selectedProject.client}</span>
                  <span className="text-gray-500 text-xs">|</span>
                  <span className="text-gray-400 text-xs font-semibold">Year: {selectedProject.year}</span>
                </div>
                <h4 className="text-3xl font-black uppercase text-white mb-4">{selectedProject.title}</h4>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  {selectedProject.desc}
                </p>

                <div className="flex gap-4">
                  <button
                    onClick={() => { setSelectedProject(null); openQuoteModal(); }}
                    className={`px-6 py-3 rounded text-xs font-black uppercase tracking-widest text-black ${accentBg} hover:opacity-90`}
                  >
                    Discuss Similar Project
                  </button>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-6 py-3 rounded text-xs font-black uppercase tracking-widest text-white border border-white/10 hover:bg-white/5"
                  >
                    Close Viewer
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
