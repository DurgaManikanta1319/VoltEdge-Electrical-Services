import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Zap, Shield, PhoneCall, Award, Users, HardHat, CheckCircle2, ChevronRight, 
  ArrowRight, Star, Quote, Clock, PenTool, Sparkles, AlertTriangle, Hammer, Wrench, Eye, MapPin
} from 'lucide-react';

export default function Home({ setActivePage, themeMode, openQuoteModal }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [beforeAfterVal, setBeforeAfterVal] = useState(50);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  
  // Custom interactive mouse position overlay inside hero
  const heroRef = useRef(null);
  const [heroMouse, setHeroMouse] = useState({ x: 0, y: 0 });

  const handleHeroMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setHeroMouse({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  // Stats Counters state
  const [stats, setStats] = useState({ years: 0, projects: 0, response: 0, team: 0 });
  useEffect(() => {
    const duration = 2000;
    const steps = 50;
    const stepTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setStats({
        years: Math.min(15, Math.round((15 / steps) * step)),
        projects: Math.min(5000, Math.round((5000 / steps) * step)),
        response: Math.min(24, Math.round((24 / steps) * step)),
        team: Math.min(100, Math.round((100 / steps) * step))
      });
      if (step >= steps) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  // Auto sliding testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Theme settings
  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';
  const accentBorder = themeMode === 'blue' ? 'border-electric-blue/30' : 'border-electric-orange/30';
  const accentHoverBorder = themeMode === 'blue' ? 'hover:border-electric-blue' : 'hover:border-electric-orange';
  const accentGlow = themeMode === 'blue' ? 'shadow-[0_0_20px_rgba(0,229,255,0.4)]' : 'shadow-[0_0_20px_rgba(255,102,0,0.4)]';
  const pulseBorderClass = themeMode === 'blue' ? 'pulse-border-blue' : 'pulse-border-orange-class';
  const accentHoverBg = themeMode === 'blue' ? 'hover:bg-electric-blue/10' : 'hover:bg-electric-orange/10';

  const servicesList = [
    { id: 'res', title: 'Residential Wiring', icon: <Zap className="w-6 h-6" />, desc: 'Elite smart panels, premium light installations, and hazard-free wiring for high-end residential estates.', img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=600' },
    { id: 'ind', title: 'Industrial Operations', icon: <HardHat className="w-6 h-6" />, desc: 'Three-phase electrical grids, sub-station distribution, heavy transformer logistics, and safety checks.', img: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=600' },
    { id: 'sol', title: 'Solar Grid Systems', icon: <Sparkles className="w-6 h-6" />, desc: 'Industrial photovoltaic grid integration, battery bank automation, and net metering setups.', img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=600' },
    { id: 'cc', title: 'Security & CCTV Systems', icon: <Shield className="w-6 h-6" />, desc: 'High-definition digital monitoring nodes, biometric grid locks, and complete secure routing.', img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600' },
    { id: 'smart', title: 'Smart Home Automation', icon: <PenTool className="w-6 h-6" />, desc: 'Centralized control system programming, dynamic lighting controllers, and temperature grids.', img: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=600' },
    { id: 'maint', title: 'Grid Diagnostics & Repair', icon: <Wrench className="w-6 h-6" />, desc: 'Thermal diagnostic imaging, high-precision circuit mapping, and load stress diagnostics.', img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=600' },
    { id: 'gen', title: 'Backup Power Systems', icon: <Hammer className="w-6 h-6" />, desc: 'High-output automatic diesel generator networks, transfer switch wiring, and backup UPS nodes.', img: 'https://images.unsplash.com/photo-1508873696983-2df519f0397e?q=80&w=600' },
    { id: 'ev', title: 'EV Charging Grid', icon: <Zap className="w-6 h-6" />, desc: 'Tesla Wall Connector, Level 2 and Level 3 DC rapid charging stations integrated with home power panels.', img: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=600' }
  ];

  const projectsList = [
    { id: 1, title: 'Tesla Plaza Substation', category: 'industrial', img: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=800', client: 'Tesla Inc.', year: '2025', desc: 'Overhauled a 100MW substation grid node with zero downtime, integrating computerized thermal diagnostic sensors and automatic safety interlocks.' },
    { id: 2, title: 'Luminary Eco-Mansion', category: 'residential', img: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=800', client: 'Vance Group', year: '2025', desc: 'Complete smart integration covering solar generation, storage batteries, EV chargers, and voice-activated lighting grids.' },
    { id: 3, title: 'Solaria PV Farms', category: 'commercial', img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800', client: 'Solaria Power', year: '2024', desc: 'Connected a 15MW solar field network to the municipal grid system using fiber optic relays and high-voltage converters.' },
    { id: 4, title: 'Neo-City Server Vaults', category: 'industrial', img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800', client: 'Aether Data', year: '2025', desc: 'Fitted dual-redundant UPS server vaults, automated diesel switch gears, and biometric security systems.' }
  ];

  const testimonials = [
    { name: 'Dr. Evelyn Harris', role: 'Operations VP, Tesla Plaza', text: 'VoltEdge completed our substation overhaul 4 days ahead of schedule. Their thermal diagnostics uncovered critical load imbalances before they caused failures. Masterclass service!', rating: 5, avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150' },
    { name: 'Marcus Vance', role: 'Owner, Vance Estates', text: 'Our smart home integration is absolutely flawless. The backup battery automatic switchover is so fast that we do not even lose connection to the internet during storm outages.', rating: 5, avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=150' },
    { name: 'Sylvia Sterling', role: 'Director, Solaria Power', text: 'Integrating 15MW of clean solar power into the local utility lines required precise engineering. VoltEdge handled the complex grid sync effortlessly. Highly recommended.', rating: 5, avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150' }
  ];

  const processSteps = [
    { number: '01', title: 'Consultation & Load Study', desc: 'We calculate your electrical load profiles, analyze current grids using thermal imaging, and pinpoint structural inefficiencies.' },
    { number: '02', title: 'Digital Grid Blueprinting', desc: 'Our certified engineers compile blueprints and single-line schematics to optimize power flow and balance phases.' },
    { number: '03', title: 'Precision Assembly', desc: 'Industrial-grade wiring, high-voltage breakers, and components are installed by our certified union electricians.' },
    { number: '04', title: 'Thermal & Harmonic Testing', desc: 'We load-test the installation, check for harmonics, scan with thermal cameras, and issue performance certification.' },
    { number: '05', title: 'Predictive Grid Maintenance', desc: 'VoltEdge monitors grid nodes remotely, performing preemptive servicing to maintain 100% operational uptime.' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projectsList 
    : projectsList.filter(p => p.category === activeFilter);

  return (
    <div className="relative w-full">
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 electric-grid opacity-5 pointer-events-none z-0"></div>

      {/* ==================================
          1. HERO SECTION
         ================================== */}
      <section
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden select-none bg-electric-darker"
      >
        {/* Dynamic mouse halo background */}
        <div 
          className="absolute hidden md:block w-[500px] h-[500px] rounded-full pointer-events-none opacity-30 transition-all duration-300 blur-[80px]"
          style={{
            left: `${heroMouse.x}px`,
            top: `${heroMouse.y}px`,
            background: themeMode === 'blue' 
              ? 'radial-gradient(circle, rgba(0, 229, 255, 0.25) 0%, transparent 70%)' 
              : 'radial-gradient(circle, rgba(255, 102, 0, 0.25) 0%, transparent 70%)',
            transform: 'translate(-50%, -50%)',
            zIndex: 1
          }}
        />

        {/* Video Overlay Simulation: Dark glowing overlays and grid patterns */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#040405_90%)] z-10 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-electric-darker to-transparent z-10 pointer-events-none" />
        
        {/* Cinematic Background Image Panel */}
        <div className="absolute inset-0 z-0 opacity-20 filter brightness-[0.25] contrast-125">
          <img 
            src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=1600" 
            alt="VoltEdge industrial lighting backdrop" 
            className="w-full h-full object-cover scale-110 animate-pulse-slow"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center flex flex-col items-center">
          
          {/* Tag Pill */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-extrabold uppercase tracking-widest bg-electric-grey/60 mb-6 ${accentBorder}`}
          >
            <span className={`w-2 h-2 rounded-full animate-ping ${accentBg}`}></span>
            <span className={accentText}>Grid Node Active // Austin TX</span>
          </motion.div>

          {/* Heading with typing look */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="text-4xl sm:text-6xl lg:text-8xl font-black tracking-tight text-white mb-6 uppercase leading-[1.05]"
          >
            Powering Your Future <br />
            <span className={`relative ${themeMode === 'blue' ? 'neon-flicker' : 'neon-flicker-orange'}`}>
              With Precision
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="max-w-2xl text-gray-400 text-base sm:text-xl font-normal leading-relaxed mb-10"
          >
            VoltEdge deploys certified high-voltage technicians, smart home automation programmers, and backup power grids to power operations with absolute accuracy.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto"
          >
            {/* Get Quote button */}
            <button
              onClick={openQuoteModal}
              className={`w-full sm:w-auto px-8 py-4 rounded-md font-extrabold tracking-wider uppercase text-sm text-white relative overflow-hidden group transition-all duration-300 ${accentGlow}`}
            >
              <span className={`absolute inset-0 w-full h-full transition-all duration-500 bg-gradient-to-r ${
                themeMode === 'blue' ? 'from-[#00a8cc] to-electric-blue' : 'from-electric-orange to-[#ffaa00]'
              }`}></span>
              <span className="relative z-10 flex items-center justify-center gap-2">
                Get Precision Quote <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition duration-300" />
              </span>
            </button>

            {/* Emergency Hotline button */}
            <button
              onClick={() => { setActivePage('emergency'); window.scrollTo({top: 0, behavior: 'smooth'}); }}
              className={`w-full sm:w-auto px-8 py-4 rounded-md font-extrabold tracking-wider uppercase text-sm border-2 transition-all duration-300 flex items-center justify-center gap-2.5 ${
                themeMode === 'blue' 
                  ? 'border-electric-blue/40 text-electric-blue bg-electric-blue/5 hover:bg-electric-blue/15' 
                  : 'border-electric-orange/40 text-electric-orange bg-electric-orange/5 hover:bg-electric-orange/15'
              } ${pulseBorderClass}`}
            >
              <PhoneCall className="w-4 h-4 text-rose-500 animate-bounce" />
              <span>EMERGENCY DISPATCH</span>
            </button>
          </motion.div>
        </div>

        {/* Floating animated electric spark indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 opacity-60 animate-bounce cursor-pointer">
          <span className="text-[10px] font-bold tracking-[0.25em] uppercase">Scan Grid System</span>
          <div className={`w-1 h-8 rounded-full bg-gradient-to-b ${themeMode === 'blue' ? 'from-electric-blue' : 'from-electric-orange'} to-transparent`} />
        </div>
      </section>

      {/* ==================================
          2. TRUST STATS SECTION
         ================================== */}
      <section className="relative py-12 bg-electric-grey border-y border-white/5 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-white/5">
            {[
              { value: `${stats.years}+`, label: 'Years Grid Experience', icon: <Award className="w-5 h-5 text-gray-400" /> },
              { value: `${stats.projects}+`, label: 'Projects Completed', icon: <CheckCircle2 className="w-5 h-5 text-gray-400" /> },
              { value: `24/7`, label: 'Emergency Support', icon: <PhoneCall className="w-5 h-5 text-rose-500 animate-pulse" /> },
              { value: `${stats.team}%`, label: 'Certified Electricians', icon: <Users className="w-5 h-5 text-gray-400" /> }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-6 justify-center">
                <div className="mb-2">{stat.icon}</div>
                <span className={`text-4xl sm:text-5xl font-black tracking-tight text-white ${accentText} drop-shadow-[0_0_8px_currentColor]`}>
                  {stat.value}
                </span>
                <span className="text-gray-400 font-bold uppercase text-xs tracking-widest mt-2">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================
          3. SERVICES SECTION
         ================================== */}
      <section className="relative py-24 bg-electric-darker z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-3 flex items-center justify-center gap-2">
              <Zap className={`w-4 h-4 ${accentText}`} /> What We Do
            </h2>
            <h3 className="text-3xl sm:text-5xl font-extrabold uppercase text-white tracking-wide">
              Certified Grid <span className={accentText}>Solutions</span>
            </h3>
            <p className="text-gray-400 mt-4">
              We execute high-voltage operations, residential panel conversions, and smart automation systems using specialized protective tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesList.map((svc, idx) => (
              <div
                key={idx}
                className="group relative rounded-xl overflow-hidden glass-panel border border-white/5 hover:border-current p-6 transition-all duration-500 cursor-pointer flex flex-col justify-between h-[360px]"
                style={{
                  '--hover-color': themeMode === 'blue' ? 'rgba(0, 229, 255, 0.25)' : 'rgba(255, 102, 0, 0.25)',
                  boxShadow: 'none'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = themeMode === 'blue' ? '#00e5ff' : '#ff6600';
                  e.currentTarget.style.boxShadow = themeMode === 'blue' 
                    ? '0 0 15px rgba(0, 229, 255, 0.15)' 
                    : '0 0 15px rgba(255, 102, 0, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Background Image overlay with hover reveal */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-0">
                  <img src={svc.img} alt={svc.title} className="w-full h-full object-cover" />
                </div>
                
                {/* Card Top Icon */}
                <div className="relative z-10">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 transition-all duration-500 ${
                    themeMode === 'blue' 
                      ? 'bg-electric-blue/10 text-electric-blue group-hover:bg-electric-blue group-hover:text-white' 
                      : 'bg-electric-orange/10 text-electric-orange group-hover:bg-electric-orange group-hover:text-white'
                  }`}>
                    {svc.icon}
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3 group-hover:text-white uppercase transition-colors duration-300">
                    {svc.title}
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {svc.desc}
                  </p>
                </div>

                {/* Card Bottom Link */}
                <div className="relative z-10 mt-6 flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-gray-500 group-hover:text-white transition-colors duration-300" onClick={() => { setActivePage('services'); window.scrollTo({top:0, behavior:'smooth'}); }}>
                  <span>Explore Spec</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => { setActivePage('services'); window.scrollTo({top:0, behavior:'smooth'}); }}
              className={`px-8 py-3.5 rounded border-2 uppercase font-bold text-sm tracking-widest transition-all duration-300 ${
                themeMode === 'blue' 
                  ? 'border-electric-blue text-electric-blue bg-transparent hover:bg-electric-blue hover:text-black hover:shadow-[0_0_15px_#00e5ff]' 
                  : 'border-electric-orange text-electric-orange bg-transparent hover:bg-electric-orange hover:text-black hover:shadow-[0_0_15px_#ff6600]'
              }`}
            >
              View Full Service Catalog
            </button>
          </div>
        </div>
      </section>

      {/* ==================================
          4. ABOUT COMPANY SECTION
         ================================== */}
      <section className="relative py-24 bg-electric-grey border-y border-white/5 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Image grid */}
            <div className="relative">
              {/* Graphic orange box outline */}
              <div className={`absolute -top-4 -left-4 w-full h-full border border-dashed rounded-lg pointer-events-none -z-10 ${
                themeMode === 'blue' ? 'border-electric-blue/20' : 'border-electric-orange/20'
              }`} />
              
              <div className="rounded-lg overflow-hidden border border-white/5 shadow-2xl relative">
                <img 
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800" 
                  alt="VoltEdge industrial electric engineers" 
                  className="w-full object-cover h-[500px]"
                />
                
                {/* Floating mini stat card */}
                <div className="absolute bottom-6 right-6 glass-panel p-5 rounded-lg border border-white/10 max-w-[240px] shadow-2xl">
                  <span className={`text-3xl font-black uppercase ${accentText} block`}>100% Union</span>
                  <span className="text-white text-xs font-bold uppercase tracking-wider block mt-1">Grid Certified Electricians</span>
                  <span className="text-gray-400 text-[11px] leading-relaxed block mt-2">
                    Every team member undergoes comprehensive safety and grid harmonics training.
                  </span>
                </div>
              </div>
            </div>

            {/* Right Information Column */}
            <div className="flex flex-col gap-6">
              <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 flex items-center gap-2">
                <Zap className={`w-4 h-4 ${accentText}`} /> VoltEdge Heritage
              </h2>
              <h3 className="text-3xl sm:text-5xl font-extrabold uppercase text-white tracking-wide">
                Engineered to <span className={accentText}>Uphold</span> Power
              </h3>
              
              <p className="text-gray-300 leading-relaxed">
                VoltEdge started with a singular vision: to bring heavy engineering design and absolute diagnostic telemetry to the commercial and residential electrical sectors. We build high-voltage nodes that protect human assets and maintain productivity.
              </p>

              {/* Timeline Items */}
              <div className="flex flex-col gap-4 mt-4">
                {[
                  { year: '2011', title: 'Founded in Austin TX', desc: 'Started with three master union electricians focusing on high-amp industrial panels.' },
                  { year: '2017', title: 'Solar PV & Storage Launch', desc: 'Integrated custom solar batteries and grid synchronization meters for high-tech farms.' },
                  { year: '2023', title: 'Smart Grid OS Integration', desc: 'Released web monitoring metrics dashboard for remote diagnostics of commercial panels.' }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 border-l-2 border-white/5 pl-4 relative group">
                    <span className={`absolute left-0 top-0 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 bg-electric-grey transition-all duration-300 group-hover:scale-125 ${
                      themeMode === 'blue' ? 'border-electric-blue' : 'border-electric-orange'
                    }`} />
                    <div>
                      <span className={`text-xs font-black uppercase tracking-wider ${accentText}`}>{item.year}</span>
                      <h4 className="text-white font-bold text-sm uppercase">{item.title}</h4>
                      <p className="text-gray-400 text-xs mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => { setActivePage('about'); window.scrollTo({top:0, behavior:'smooth'}); }}
                  className={`px-6 py-3 rounded text-sm uppercase font-bold tracking-widest text-white border transition duration-300 flex items-center justify-center gap-2 ${
                    themeMode === 'blue' 
                      ? 'border-electric-blue/30 bg-electric-blue/5 hover:bg-electric-blue/10 hover:border-electric-blue' 
                      : 'border-electric-orange/30 bg-electric-orange/5 hover:bg-electric-orange/10 hover:border-electric-orange'
                  }`}
                >
                  <span>Our Mission & Team</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==================================
          5. PROJECT SHOWCASE
         ================================== */}
      <section className="relative py-24 bg-electric-darker z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-16">
            <div>
              <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-3 flex items-center gap-2">
                <Zap className={`w-4 h-4 ${accentText}`} /> Portfolio
              </h2>
              <h3 className="text-3xl sm:text-5xl font-extrabold uppercase text-white tracking-wide">
                Industrial <span className={accentText}>GRID DEPLOYMENTS</span>
              </h3>
            </div>
            
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'All Projects' },
                { id: 'industrial', label: 'Heavy Industrial' },
                { id: 'residential', label: 'High-End Smart Home' },
                { id: 'commercial', label: 'Solar & Commercial' }
              ].map(filt => (
                <button
                  key={filt.id}
                  onClick={() => setActiveFilter(filt.id)}
                  className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    activeFilter === filt.id
                      ? accentBg + ' text-black shadow-md'
                      : 'bg-electric-grey text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {filt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Layout of Projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {filteredProjects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => setSelectedProject(proj)}
                className="group relative rounded-xl overflow-hidden border border-white/5 bg-electric-grey cursor-pointer transition-all duration-500 hover:border-current"
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = themeMode === 'blue' ? '#00e5ff' : '#ff6600';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                }}
              >
                <div className="relative h-[340px] overflow-hidden">
                  <img
                    src={proj.img}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Neon shade tint on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-electric-darker via-electric-darker/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                  
                  {/* Floating View Details Button */}
                  <div className="absolute top-4 right-4 p-2 bg-electric-darker/60 backdrop-blur rounded-full border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Eye className="w-5 h-5" />
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-extrabold uppercase tracking-widest ${accentText}`}>
                      {proj.category}
                    </span>
                    <span className="text-gray-500 text-xs font-semibold">{proj.year}</span>
                  </div>
                  <h4 className="text-2xl font-bold uppercase text-white mb-2">{proj.title}</h4>
                  <p className="text-gray-400 text-xs line-clamp-2">{proj.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ==================================
              INTERACTIVE BEFORE/AFTER SLIDER
             ================================== */}
          <div className="bg-electric-grey border border-white/5 rounded-2xl p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className={`text-xs font-extrabold uppercase tracking-widest ${accentText} mb-2 block`}>
                  Precision Showdown
                </span>
                <h4 className="text-3xl font-extrabold text-white uppercase tracking-wider mb-4">
                  Panel Modernization comparison
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Drag the slider to contrast an outdated, hazardous commercial breaker panel with VoltEdge's premium, clean, computerized automatic-transfer system. Hover to inspect wire safety channels.
                </p>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-rose-950 border border-rose-500 flex items-center justify-center text-[10px] text-rose-500 font-bold">B</div>
                    <span className="text-gray-400 text-xs font-semibold">Before: Messy cabling, hot nodes, thermal imbalance risk.</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-950 border border-emerald-500 flex items-center justify-center text-[10px] text-emerald-500 font-bold">A</div>
                    <span className="text-gray-400 text-xs font-semibold">After: VoltEdge smart panel, computer diagnostics, thermal sensor channels.</span>
                  </div>
                </div>
              </div>

              {/* Slider View container */}
              <div className="relative h-[350px] rounded-xl overflow-hidden border border-white/10 select-none">
                {/* Before Image */}
                <div className="absolute inset-0">
                  <img
                    src="https://images.unsplash.com/photo-1508873696983-2df519f0397e?q=80&w=800"
                    alt="Before outdated circuit breaker panel"
                    className="w-full h-full object-cover filter grayscale contrast-125 opacity-80"
                  />
                  <div className="absolute bottom-4 left-4 bg-rose-600/90 text-white px-3 py-1 rounded text-xs font-black uppercase">
                    BEFORE (Hazardous Grid)
                  </div>
                </div>

                {/* After Image Container (clipped width based on state) */}
                <div 
                  className="absolute inset-y-0 left-0 overflow-hidden z-10 transition-all duration-75"
                  style={{ width: `${beforeAfterVal}%` }}
                >
                  <div className="absolute inset-0 h-[350px] w-[500px] lg:w-[600px]">
                    <img
                      src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800"
                      alt="After modernized VoltEdge smart panel"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-4 right-4 bg-emerald-600/90 text-white px-3 py-1 rounded text-xs font-black uppercase whitespace-nowrap">
                      AFTER (VoltEdge Precision Grid)
                    </div>
                  </div>
                </div>

                {/* Slider Drag Line */}
                <div 
                  className="absolute top-0 bottom-0 w-1 bg-white z-20 pointer-events-none cursor-ew-resize"
                  style={{ left: `${beforeAfterVal}%` }}
                >
                  <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-bold text-xs shadow-2xl`}>
                    ↔
                  </div>
                </div>

                {/* Invisible input overlay */}
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={beforeAfterVal} 
                  onChange={(e) => setBeforeAfterVal(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 z-30 cursor-ew-resize"
                />
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ==================================
          6. WHY CHOOSE US
         ================================== */}
      <section className="relative py-24 bg-electric-grey border-y border-white/5 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="flex flex-col gap-6">
              <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 flex items-center gap-2">
                <Zap className={`w-4 h-4 ${accentText}`} /> Diagnostics & Safety
              </h2>
              <h3 className="text-3xl sm:text-5xl font-extrabold uppercase text-white tracking-wide">
                VoltEdge High-Amp <span className={accentText}>Guarantees</span>
              </h3>
              <p className="text-gray-300">
                We handle delicate electronic components and heavy machinery loads using safety procedures that exceed standard regulatory guidelines.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                {[
                  '100% OSHA Compliance Certification',
                  'Thermal Diagnostic Camera Reports',
                  '5-Year Complete Workmanship Warranty',
                  'Redundant Fail-Safe Systems Layout',
                  'Real-Time Harmonic Analysis',
                  'Emergency Grid Priority Response'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <CheckCircle2 className={`w-5 h-5 shrink-0 ${accentText}`} />
                    <span className="text-gray-300 text-sm font-semibold">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: 'Thermal Imaging Diagnostics', desc: 'We scan every panel with FLIR cameras to verify load distribution and find hot contacts before failures occur.', value: 'FLIR Reports' },
                { title: 'Harmonics Neutralization', desc: 'Filtering electronic line noises from microprocessors to prevent damage to solar and computer equipment.', value: 'Clean Power' }
              ].map((card, idx) => (
                <div 
                  key={idx} 
                  className={`p-6 rounded-xl border bg-electric-darker/60 flex flex-col justify-between h-[250px] relative ${
                    themeMode === 'blue' ? 'border-electric-blue/10 hover:border-electric-blue/30' : 'border-electric-orange/10 hover:border-electric-orange/30'
                  }`}
                >
                  <div>
                    <span className={`text-[10px] font-black uppercase tracking-wider ${accentText}`}>{card.value}</span>
                    <h4 className="text-white font-bold text-lg uppercase mt-2">{card.title}</h4>
                    <p className="text-gray-400 text-xs mt-3 leading-relaxed">{card.desc}</p>
                  </div>
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-xs font-bold text-white ${
                    themeMode === 'blue' ? 'border-electric-blue/20 text-electric-blue' : 'border-electric-orange/20 text-electric-orange'
                  }`}>
                    ✓
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ==================================
          7. TESTIMONIALS (Glassmorphism Slider)
         ================================== */}
      <section className="relative py-24 bg-electric-darker z-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
          
          <Quote className={`w-16 h-16 mx-auto opacity-10 mb-8 ${accentText}`} />
          
          <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-3 flex items-center justify-center gap-2">
            <Zap className={`w-4 h-4 ${accentText}`} /> Client Testimonials
          </h2>
          <h3 className="text-2xl sm:text-4xl font-extrabold uppercase text-white tracking-wide mb-12">
            What the <span className={accentText}>Experts Say</span>
          </h3>

          <div className="min-h-[220px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center"
              >
                <p className="text-gray-300 text-lg sm:text-xl italic leading-relaxed max-w-2xl">
                  "{testimonials[activeTestimonial].text}"
                </p>
                
                {/* Rating stars */}
                <div className="flex gap-1 mt-6">
                  {Array.from({ length: testimonials[activeTestimonial].rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <div className="flex items-center gap-3 mt-6 text-left">
                  <img
                    src={testimonials[activeTestimonial].avatar}
                    alt={testimonials[activeTestimonial].name}
                    className="w-12 h-12 rounded-full object-cover border border-white/10"
                  />
                  <div>
                    <h4 className="text-white font-bold text-sm uppercase">{testimonials[activeTestimonial].name}</h4>
                    <span className="text-gray-500 text-xs">{testimonials[activeTestimonial].role}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2.5 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeTestimonial === idx 
                    ? themeMode === 'blue' 
                      ? 'bg-electric-blue shadow-[0_0_8px_#00e5ff]' 
                      : 'bg-electric-orange shadow-[0_0_8px_#ff6600]'
                    : 'bg-white/10 hover:bg-white/20'
                }`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* ==================================
          8. PROCESS SECTION (Step-by-step)
         ================================== */}
      <section className="relative py-24 bg-electric-grey border-y border-white/5 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-3 flex items-center justify-center gap-2">
              <Zap className={`w-4 h-4 ${accentText}`} /> Integration Workflow
            </h2>
            <h3 className="text-3xl sm:text-5xl font-extrabold uppercase text-white tracking-wide">
              How VoltEdge <span className={accentText}>Operates</span>
            </h3>
            <p className="text-gray-400 mt-4">
              We execute project delivery with precision following a strict 5-stage protocol.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {processSteps.map((step, idx) => (
              <div key={idx} className="flex flex-col gap-4 relative group">
                {/* Horizontal connection line for desktop */}
                {idx < processSteps.length - 1 && (
                  <div className={`hidden lg:block absolute top-7 left-full w-full h-[2px] -ml-2 -translate-y-1/2 bg-gradient-to-r ${
                    themeMode === 'blue' ? 'from-electric-blue/30 to-transparent' : 'from-electric-orange/30 to-transparent'
                  }`} />
                )}

                {/* Step Circle */}
                <div className={`w-14 h-14 rounded-full border-2 bg-electric-darker flex items-center justify-center font-black text-lg transition duration-500 ${
                  themeMode === 'blue' 
                    ? 'border-electric-blue/20 text-electric-blue group-hover:border-electric-blue group-hover:shadow-[0_0_15px_rgba(0,229,255,0.4)]' 
                    : 'border-electric-orange/20 text-electric-orange group-hover:border-electric-orange group-hover:shadow-[0_0_15px_rgba(255,102,0,0.4)]'
                }`}>
                  {step.number}
                </div>

                <div>
                  <h4 className="text-white font-bold text-base uppercase mb-2 group-hover:text-white transition duration-300">{step.title}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================
          9. EMERGENCY BANNER
         ================================== */}
      <section className="relative bg-rose-950 py-16 overflow-hidden border-y border-rose-800/20 z-20">
        {/* Animated background lines */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.15)_0%,transparent_75%)] pointer-events-none" />
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="flex items-center gap-4 flex-col md:flex-row">
            <div className="w-16 h-16 rounded-full bg-rose-900/50 border border-rose-500 flex items-center justify-center text-rose-500 shrink-0 animate-pulse">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <div>
              <span className="text-rose-400 font-extrabold uppercase text-xs tracking-widest block mb-1">
                Immediate Hazard Dispatcher Active
              </span>
              <h4 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wider">
                Electrical Emergency? Sparks or Blackout?
              </h4>
              <p className="text-rose-200/70 text-xs mt-1 max-w-xl">
                Do not touch hot panels or live wires. Our local Austin technicians are on standby with certified safety tools to assist within 45 minutes.
              </p>
            </div>
          </div>

          <button
            onClick={() => { setActivePage('emergency'); window.scrollTo({top: 0, behavior: 'smooth'}); }}
            className="px-8 py-4 bg-rose-600 hover:bg-rose-500 text-white font-black uppercase text-sm tracking-widest rounded shadow-[0_0_20px_rgba(244,63,94,0.4)] transition-all duration-300 shrink-0"
          >
            Call Now: +1 (800) VOLT-EDGE
          </button>
        </div>
      </section>

      {/* ==================================
          10. CONTACT SECTION
         ================================== */}
      <section className="relative py-24 bg-electric-darker z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact info cards */}
            <div className="flex flex-col gap-6">
              <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 flex items-center gap-2">
                <Zap className={`w-4 h-4 ${accentText}`} /> Get Connected
              </h2>
              <h3 className="text-3xl sm:text-5xl font-extrabold uppercase text-white tracking-wide">
                Start Your <span className={accentText}>Grid Overhaul</span>
              </h3>
              <p className="text-gray-400">
                VoltEdge operates high-voltage integrations, solar setups, and smart home arrays. Submit your details for a certified technician callback.
              </p>

              <div className="flex flex-col gap-6 mt-4">
                <div className="p-6 rounded-xl border border-white/5 bg-electric-grey/60 flex items-start gap-4">
                  <Clock className={`w-6 h-6 shrink-0 mt-0.5 ${accentText}`} />
                  <div>
                    <h4 className="text-white font-bold text-sm uppercase">Operational Availability</h4>
                    <p className="text-gray-400 text-xs mt-1">Monday - Friday: 7:00 AM - 6:00 PM</p>
                    <p className="text-gray-400 text-xs">Emergency Hotline: 24 Hours / 7 Days</p>
                  </div>
                </div>

                {/* Google Map Embed Placeholder */}
                <div className="relative h-[220px] rounded-xl overflow-hidden border border-white/5 bg-electric-grey flex items-center justify-center text-center">
                  <div className="absolute inset-0 bg-cover bg-center filter grayscale opacity-40 brightness-50" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600')` }}></div>
                  <div className="relative z-10 px-4">
                    <MapPin className={`w-8 h-8 mx-auto mb-2 ${accentText}`} />
                    <span className="text-white font-bold text-xs uppercase tracking-wider block">VoltEdge Tech Center</span>
                    <span className="text-gray-400 text-[10px] block mt-1">Austin, Texas, United States</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div className="glass-panel p-8 rounded-2xl border border-white/5 relative">
              <span className={`text-xs font-black uppercase tracking-widest block mb-4 ${accentText}`}>
                Direct Dispatcher Form
              </span>
              
              <form onSubmit={(e) => { e.preventDefault(); alert("Message logged to VoltEdge dispatcher queue."); }} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-gray-400 text-xs font-bold uppercase tracking-wider">Your Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      required
                      className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-sm text-white placeholder-gray-500 outline-none transition duration-300 ${
                        themeMode === 'blue' ? 'focus:border-electric-blue focus:ring-1 focus:ring-electric-blue' : 'focus:border-electric-orange focus:ring-1 focus:ring-electric-orange'
                      }`}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-gray-400 text-xs font-bold uppercase tracking-wider">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com" 
                      required
                      className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-sm text-white placeholder-gray-500 outline-none transition duration-300 ${
                        themeMode === 'blue' ? 'focus:border-electric-blue focus:ring-1 focus:ring-electric-blue' : 'focus:border-electric-orange focus:ring-1 focus:ring-electric-orange'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-gray-400 text-xs font-bold uppercase tracking-wider">Service Type</label>
                    <select 
                      required
                      className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-sm text-white outline-none transition duration-300 ${
                        themeMode === 'blue' ? 'focus:border-electric-blue focus:ring-1 focus:ring-electric-blue' : 'focus:border-electric-orange focus:ring-1 focus:ring-electric-orange'
                      }`}
                    >
                      <option value="residential">Residential Services</option>
                      <option value="industrial">Heavy Industrial works</option>
                      <option value="solar">Solar Energy Solutions</option>
                      <option value="charger">EV Charging Setup</option>
                      <option value="other">Other Inquiry</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-gray-400 text-xs font-bold uppercase tracking-wider">Contact Number</label>
                    <input 
                      type="tel" 
                      placeholder="+1 (512) 555-0100" 
                      required
                      className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-sm text-white placeholder-gray-500 outline-none transition duration-300 ${
                        themeMode === 'blue' ? 'focus:border-electric-blue focus:ring-1 focus:ring-electric-blue' : 'focus:border-electric-orange focus:ring-1 focus:ring-electric-orange'
                      }`}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-gray-400 text-xs font-bold uppercase tracking-wider">Message Detail</label>
                  <textarea 
                    rows="4"
                    placeholder="Provide details about your current panel capacity or installation requirements..." 
                    required
                    className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-sm text-white placeholder-gray-500 outline-none transition duration-300 resize-none ${
                      themeMode === 'blue' ? 'focus:border-electric-blue focus:ring-1 focus:ring-electric-blue' : 'focus:border-electric-orange focus:ring-1 focus:ring-electric-orange'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full py-4 rounded-md font-extrabold uppercase text-sm text-white transition-all duration-300 ${accentBg} ${accentGlow}`}
                >
                  Submit Inquiry Queue
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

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
              {/* Image Header */}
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

              {/* Modal Body */}
              <div className="p-8">
                <div className="flex items-center gap-3 mb-2">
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
