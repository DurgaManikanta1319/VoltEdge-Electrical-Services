import React, { useState } from 'react';
import { Zap, Wrench, Shield, CheckCircle2, ChevronRight, PenTool, Sparkles, HardHat } from 'lucide-react';

export default function Services({ themeMode, openQuoteModal }) {
  // Calculator State
  const [selectedLoads, setSelectedLoads] = useState([]);
  
  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';
  const accentBorder = themeMode === 'blue' ? 'border-electric-blue/30' : 'border-electric-orange/30';
  const focusBorderRing = themeMode === 'blue' ? 'focus:border-electric-blue focus:ring-1 focus:ring-electric-blue' : 'focus:border-electric-orange focus:ring-1 focus:ring-electric-orange';

  const loadOptions = [
    { id: 'lighting', label: 'LED & Accent Lighting Networks', amps: 15, desc: 'General residential and architectural smart lighting.' },
    { id: 'ac', label: 'Central HVAC / Heat Pumps', amps: 40, desc: 'Heavy cooling compressor motors.' },
    { id: 'ev', label: 'Level 2 EV Wall Connector', amps: 50, desc: 'Rapid vehicle battery chargers.' },
    { id: 'dryer', label: 'Electric Clothes Dryer / Range', amps: 30, desc: 'High-current resistance heating.' },
    { id: 'solar', label: 'PV Inverter Integration', amps: -40, desc: 'Energy generation (deducts from grid load).' },
    { id: 'machinery', label: '3-Phase Heavy Machinery', amps: 80, desc: 'Industrial grade manufacturing gear.' },
    { id: 'server', label: 'Continuous Server Arrays', amps: 30, desc: 'Non-stop IT cooling & UPS units.' }
  ];

  const handleToggleLoad = (loadId) => {
    if (selectedLoads.includes(loadId)) {
      setSelectedLoads(selectedLoads.filter(id => id !== loadId));
    } else {
      setSelectedLoads([...selectedLoads, loadId]);
    }
  };

  // Compute estimated amperage
  const totalAmps = selectedLoads.reduce((sum, loadId) => {
    const item = loadOptions.find(opt => opt.id === loadId);
    return sum + (item ? item.amps : 0);
  }, 0);

  // Panel size recommendation
  let recommendation = '100A Panel (Standard Residential)';
  let recommendationDesc = 'Sufficient for minor lighting and basic utility appliances. Not recommended for EV charging or high-power AC systems.';
  
  if (totalAmps > 300) {
    recommendation = '400A 3-Phase Industrial Service';
    recommendationDesc = 'Crucial for manufacturing gear, data racks, and multiple EV rapid chargers. Involves transformer synchronization.';
  } else if (totalAmps > 150) {
    recommendation = '400A Split-Phase Service';
    recommendationDesc = 'Ideal for larger modern smart homes with multiple AC zones, heated pool setups, and dual EV wall connectors.';
  } else if (totalAmps > 80) {
    recommendation = '200A Panel (Modern Residential Standard)';
    recommendationDesc = 'Highly recommended for modern homes utilizing high-current appliances, solar storage, or single EV charge terminals.';
  }

  const catalog = [
    { title: 'Sub-Panel Upgrades', icon: <Zap className="w-5 h-5 text-amber-500" />, points: ['Eliminates flicker glitches', 'Increases circuit capacity', 'Prepares grid for solar/EV integrations', 'Meets NECA electrical safety code'] },
    { title: 'Industrial Logistics', icon: <HardHat className="w-5 h-5 text-amber-500" />, points: ['Three-phase load balancing', 'Transformer assembly & sync', 'Continuous UPS grid links', 'Harmonic wave filtration'] },
    { title: 'Solar & Battery Banks', icon: <Sparkles className="w-5 h-5 text-amber-500" />, points: ['Photovoltaic farm linkages', 'ATS automatic switch installation', 'Smart battery control setups', 'Utility net metering setup'] }
  ];

  const tiers = [
    { name: 'Grid Diagnostic Scan', price: '$249', period: 'flat fee', desc: 'Complete thermal FLIR inspection of main panels to spot weak connections and load imbalances.', features: ['Full thermal imaging printout', 'Voltage drop diagnostics', 'Ground node check', 'Harmonics scan report'] },
    { name: 'EV Wall Charger Sync', price: '$799', period: 'installation base', desc: 'Fitting standard Tesla or Universal Level 2 chargers, adding a safety breaker, and running conduit channels.', features: ['Level 2 rapid charge sync', '50A safety breaker inclusion', 'Up to 30ft metal conduit run', 'City inspection certification'] },
    { name: 'Smart Home Automation Integration', price: 'Custom Quote', period: 'engineering study required', desc: 'Centralizing lights, blinds, and thermostats under customizable controllers with phone app overlays.', features: ['Central control system assembly', 'Smart dimmer modules integration', 'Voice automation triggers', 'Diagnostics battery layout'] }
  ];

  return (
    <div className="pt-24 pb-16 bg-electric-darker min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ==================================
            1. SERVICES HEADER
           ================================== */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest bg-electric-grey/60 mb-4 ${accentBorder}`}>
            Professional Service Portfolio // Austin TX
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase text-white tracking-tight">
            Certified <span className={accentText}>GRID SPECS</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg mt-4">
            Custom high-amp setups, thermal FLIR reports, and safety-verified smart automation networks.
          </p>
        </div>

        {/* ==================================
            2. DETAILED SERVICE CATALOG
           ================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-28">
          {catalog.map((cat, idx) => (
            <div key={idx} className="glass-panel border border-white/5 p-8 rounded-xl flex flex-col justify-between hover:border-white/10 transition-all duration-300">
              <div>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-6 bg-electric-grey border ${accentBorder} ${accentText}`}>
                  {cat.icon}
                </div>
                <h3 className="text-2xl font-bold uppercase text-white mb-6 tracking-wide">{cat.title}</h3>
                
                <ul className="space-y-4">
                  {cat.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-3">
                      <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${accentText}`} />
                      <span className="text-gray-400 text-sm leading-relaxed">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <button
                onClick={openQuoteModal}
                className={`w-full py-3 border text-xs font-black uppercase tracking-widest text-center mt-8 rounded transition duration-300 ${
                  themeMode === 'blue' 
                    ? 'border-electric-blue/20 text-electric-blue hover:bg-electric-blue/10 hover:border-electric-blue' 
                    : 'border-electric-orange/20 text-electric-orange hover:bg-electric-orange/10 hover:border-electric-orange'
                }`}
              >
                Inquire Specs
              </button>
            </div>
          ))}
        </div>

        {/* ==================================
            3. INTERACTIVE LOAD ESTIMATOR
           ================================== */}
        <div className="bg-electric-grey border border-white/5 rounded-2xl p-8 lg:p-12 mb-28">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className={`text-xs font-black uppercase tracking-widest block mb-2 ${accentText}`}>
              Electrical Load Calculator
            </span>
            <h3 className="text-3xl font-extrabold uppercase text-white tracking-wide">
              Panel Capacity <span className={accentText}>Estimator</span>
            </h3>
            <p className="text-gray-400 text-xs mt-2">
              Toggle appliances to estimate cumulative current draw and obtain panel recommendations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Checklist Options */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-4">
                Toggle Load Items:
              </span>
              {loadOptions.map((opt) => {
                const isSelected = selectedLoads.includes(opt.id);
                return (
                  <div
                    key={opt.id}
                    onClick={() => handleToggleLoad(opt.id)}
                    className={`p-4 rounded-xl border cursor-pointer select-none transition-all duration-300 flex items-center justify-between ${
                      isSelected
                        ? themeMode === 'blue'
                          ? 'border-electric-blue bg-electric-blue/5'
                          : 'border-electric-orange bg-electric-orange/5'
                        : 'border-white/5 hover:bg-white/5'
                    }`}
                  >
                    <div>
                      <span className="text-white text-sm font-semibold block uppercase tracking-wide">
                        {opt.label}
                      </span>
                      <span className="text-gray-500 text-xs block mt-0.5">{opt.desc}</span>
                    </div>
                    <span className={`text-xs font-bold font-mono px-2 py-1 rounded bg-electric-darker border border-white/10 ${accentText}`}>
                      {opt.amps > 0 ? `+${opt.amps}A` : `${opt.amps}A`}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Calculations Result */}
            <div className="glass-panel p-8 rounded-xl border border-white/10 flex flex-col justify-between h-full bg-electric-darker/50">
              <div>
                <span className="text-gray-500 text-xs font-bold uppercase tracking-wider block">
                  Estimator Metrics
                </span>
                
                <div className="mt-8 flex items-baseline gap-2">
                  <span className={`text-6xl font-black ${accentText} drop-shadow-[0_0_10px_currentColor] transition-all duration-300`}>
                    {totalAmps}
                  </span>
                  <span className="text-white text-xl font-bold uppercase">Estimated Amps</span>
                </div>

                <div className="h-px bg-white/10 my-8"></div>

                <div className="space-y-2">
                  <span className="text-white font-bold text-xs uppercase tracking-widest block">
                    Recommended Panel Sync:
                  </span>
                  <span className="text-xl font-extrabold text-white block uppercase">
                    {recommendation}
                  </span>
                  <p className="text-gray-400 text-xs leading-relaxed mt-2">
                    {recommendationDesc}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={openQuoteModal}
                  className={`w-full py-4 text-xs font-black uppercase tracking-widest text-center text-white rounded transition-all duration-300 ${accentBg} shadow-2xl`}
                >
                  Book Grid Upgrade Quote
                </button>
                <span className="text-[10px] text-gray-500 text-center block mt-3 leading-relaxed">
                  *Calculator provides preliminary calculations. A certified master electrician must perform a physical service demand calculation in compliance with NEC Article 220 before upgrading.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ==================================
            4. PRICING SOLUTIONS
           ================================== */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className={`text-xs font-black uppercase tracking-widest block mb-2 ${accentText}`}>
              Service Tiers
            </span>
            <h4 className="text-3xl font-extrabold uppercase text-white">
              Pricing & Spec <span className={accentText}>Schedules</span>
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tiers.map((tier, idx) => (
              <div key={idx} className="glass-panel border border-white/5 rounded-xl p-8 flex flex-col justify-between hover:border-white/10 transition-all duration-300">
                <div>
                  <h5 className="text-white font-bold text-lg uppercase mb-2">{tier.name}</h5>
                  <div className="flex items-baseline gap-1.5 mb-4">
                    <span className={`text-3xl font-black ${accentText}`}>{tier.price}</span>
                    <span className="text-gray-500 text-xs">/ {tier.period}</span>
                  </div>
                  <p className="text-gray-400 text-xs leading-relaxed mb-6">
                    {tier.desc}
                  </p>

                  <div className="h-px bg-white/5 my-6"></div>

                  <ul className="space-y-3">
                    {tier.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2">
                        <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${accentText}`} />
                        <span className="text-gray-400 text-xs">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={openQuoteModal}
                  className={`w-full py-3.5 border text-xs font-black uppercase tracking-widest text-center text-white mt-8 rounded transition duration-300 ${
                    themeMode === 'blue' 
                      ? 'border-electric-blue/20 bg-electric-blue/5 hover:bg-electric-blue hover:text-black' 
                      : 'border-electric-orange/20 bg-electric-orange/5 hover:bg-electric-orange hover:text-black'
                  }`}
                >
                  Book Solution
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
