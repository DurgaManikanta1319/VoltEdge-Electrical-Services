import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap, Shield, PhoneCall, Award, Users, HardHat, CheckCircle2, ChevronRight,
  Star, Quote, PenTool, Sparkles, AlertTriangle, Hammer, Wrench, Eye, MapPin, X, Droplets, MessageSquare
} from 'lucide-react';

export default function Home({ setActivePage, themeMode, openQuoteModal }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [beforeAfterVal, setBeforeAfterVal] = useState(50);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactSent, setContactSent] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    visitDate: '',
    timeSlot: 'Morning (8:00 AM – 12:00 PM)',
    message: '',
  });

  const heroRef = useRef(null);
  const [heroMouse, setHeroMouse] = useState({ x: 0, y: 0 });

  const handleHeroMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setHeroMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const [stats, setStats] = useState({ years: 0, projects: 0, response: 0, team: 0 });
  useEffect(() => {
    const steps = 40;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setStats({
        years: Math.min(15, Math.round((15 / steps) * step)),
        projects: Math.min(5000, Math.round((5000 / steps) * step)),
        response: Math.min(24, Math.round((24 / steps) * step)),
        team: Math.min(100, Math.round((100 / steps) * step)),
      });
      if (step >= steps) clearInterval(timer);
    }, 35);
    return () => clearInterval(timer);
  }, []);

  const testimonials = [
    {
      name: 'Wei Ming Tan',
      role: 'Facility Manager, Kallang Commercial Hub',
      text: 'Absolute Solution Engineering completed our commercial rewiring and main water riser replacement ahead of schedule with zero disruption to tenants.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=150',
    },
    {
      name: 'Priya Nair',
      role: 'Homeowner, Bukit Timah',
      text: 'Venkat and his team resolved our persistent DB box tripping and concealed bathroom pipe leak in a single visit. Clean workmanship and clear pricing.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150',
    },
    {
      name: 'Jason Lim',
      role: 'Operations Director, Jurong Logistics',
      text: 'Their 24/7 rapid-response crew handled both our three-phase power fault and booster pump overhaul seamlessly. Truly reliable M&E partners.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';
  const accentBorder = themeMode === 'blue' ? 'border-electric-blue/30' : 'border-electric-orange/30';
  const accentGlow = themeMode === 'blue' ? 'shadow-neon-blue' : 'shadow-neon-orange';
  const pulseBorderClass = themeMode === 'blue' ? 'pulse-border-blue' : 'pulse-border-orange-class';

  const servicesList = [
    { id: 'elec-res', title: 'Electrical Wiring & DB Box', icon: <Zap className="w-5 h-5" />, img: '/images/services/WhatsApp Image 2026-12-29 at 5.32.56 PM.jpeg', desc: 'Distribution board upgrades, full rewiring, architectural lighting, and safe residential & commercial power.' },
    { id: 'elec-ind', title: 'Industrial Electrical', icon: <HardHat className="w-5 h-5" />, img: '/images/services/WhatsApp Image 2026-12-29 at 5.32.55 PM (1).jpeg', desc: 'Three-phase power distribution, switchgear servicing, earth leakage relays, and Singapore EMA compliance.' },
    { id: 'plumb-pipe', title: 'Plumbing & Pipe Installation', icon: <Droplets className="w-5 h-5" />, img: '/images/services/WhatsApp Image 2026-12-29 at 5.31.52 PM (1).jpeg', desc: 'Stainless, copper & uPVC water supply piping, concealed leak detection, and sanitary fittings.' },
    { id: 'plumb-drain', title: 'Drainage & Waterproofing', icon: <Wrench className="w-5 h-5" />, img: '/images/services/WhatsApp Image 2026-12-29 at 5.31.53 PM (1).jpeg', desc: 'High-pressure hydro-jetting, floor trap & sewer line clearing, and roof/trench waterproofing.' },
    { id: 'plumb-pump', title: 'Water Heaters & Valves', icon: <Hammer className="w-5 h-5" />, img: '/images/services/WhatsApp Image 2026-12-29 at 5.31.45 PM.jpeg', desc: 'Storage & instant water heater installation, brass gate valves, booster pumps, and pressure calibration.' },
    { id: 'smart', title: 'Concealed Piping & Press-Fit', icon: <Shield className="w-5 h-5" />, img: '/images/services/WhatsApp Image 2026-12-29 at 5.30.51 PM.jpeg', desc: 'Precision stainless and copper press-fit piping, risers, and commercial manifold assemblies.' },
    { id: 'maint', title: 'Preventive M&E Testing', icon: <Sparkles className="w-5 h-5" />, img: '/images/services/WhatsApp Image 2026-12-29 at 5.32.52 PM.jpeg', desc: 'Insulation resistance testing, circuit mapping, pressure checks, and scheduled facility maintenance.' },
    { id: 'emerg', title: '24/7 Fault Finding', icon: <AlertTriangle className="w-5 h-5" />, img: '/images/services/WhatsApp Image 2026-12-29 at 5.32.54 PM.jpeg', desc: 'Rapid troubleshooting for incoming cable shorts, power trips, burst pipes, and urgent water leaks.' },
  ];

  const projectsList = [
    { id: 1, title: '3-Phase DB & RCCB Upgrade', category: 'commercial', img: '/images/services/WhatsApp Image 2026-12-29 at 5.32.56 PM.jpeg', client: 'Singapore Commercial Hub', year: '2025', desc: 'Complete 3-phase MCCB and RCCB distribution board upgrade with labeled circuit termination and insulation testing.' },
    { id: 2, title: 'Stainless Sanitary & Piping Fit-Out', category: 'residential', img: '/images/services/WhatsApp Image 2026-12-29 at 5.31.52 PM (1).jpeg', client: 'Residential Estate', year: '2025', desc: 'Full stainless steel water supply piping, shower mixer installation, and sanitary basin fit-out with zero leaks.' },
    { id: '3', title: 'Roof Deck Waterproofing & Drainage', category: 'industrial', img: '/images/services/WhatsApp Image 2026-12-29 at 5.31.53 PM (1).jpeg', client: 'Condominium & Commercial', year: '2025', desc: 'Multi-coat elastomeric waterproofing membrane and storm drainage restoration for long-term leak prevention.' },
    { id: 4, title: 'Industrial Switchgear & Relay Sync', category: 'industrial', img: '/images/services/WhatsApp Image 2026-12-29 at 5.32.52 PM.jpeg', client: 'Industrial Facility', year: '2025', desc: 'Control panel testing, earth leakage relay calibration, and full phase-load certification using Kyoritsu testers.' },
  ];

  const processSteps = [
    { number: '01', title: 'Site Inspection', desc: 'Electrical load audit, thermal scan, and plumbing pressure check.' },
    { number: '02', title: 'Engineering Plan', desc: 'Schematics, pipe routing, and transparent itemized quotation.' },
    { number: '03', title: 'Execution', desc: 'Clean installation by licensed plumbers and electrical technicians.' },
    { number: '04', title: 'Testing', desc: 'Circuit load certification, hydrostatic leak tests, and safety sign-off.' },
    { number: '05', title: 'Aftercare', desc: '24/7 emergency support and scheduled preventive maintenance.' },
  ];

  const filteredProjects = activeFilter === 'all'
    ? projectsList
    : projectsList.filter((p) => p.category === activeFilter);

  return (
    <div className="relative w-full">
      <div className="absolute inset-0 electric-grid opacity-5 pointer-events-none z-0" />

      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden select-none bg-electric-darker"
      >
        <div
          className="absolute hidden md:block w-[480px] h-[480px] rounded-full pointer-events-none opacity-30 blur-[80px]"
          style={{
            left: `${heroMouse.x}px`,
            top: `${heroMouse.y}px`,
            background: themeMode === 'blue'
              ? 'radial-gradient(circle, rgba(0,229,255,0.28) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(255,102,0,0.28) 0%, transparent 70%)',
            transform: 'translate(-50%, -50%)',
            zIndex: 1,
          }}
        />
        <div className="absolute inset-0 z-0 opacity-20 brightness-[0.25]">
          <img
            src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=1600"
            alt="Absolute Solution Engineering backdrop"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-electric-darker to-transparent z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-extrabold uppercase tracking-widest bg-electric-grey/60 mb-6 ${accentBorder}`}
          >
            <span className={`w-2 h-2 rounded-full animate-ping ${accentBg}`} />
            <span className={accentText}>Singapore Operations // 2 Kallang Ave</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.8 }}
            className="text-4xl sm:text-6xl lg:text-8xl font-black tracking-tight text-white mb-6 uppercase leading-[1.05]"
          >
            Plumbing &amp; Electrical <br />
            <span className={themeMode === 'blue' ? 'neon-flicker' : 'neon-flicker-orange'}>
              With Precision
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="max-w-2xl text-gray-400 text-base sm:text-xl leading-relaxed mb-10"
          >
            Absolute Solution Engineering Pte. Ltd. deploys licensed electrical engineers, master plumbers, and 24/7 rapid-response teams across Singapore.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={openQuoteModal}
              className={`w-full sm:w-auto px-8 py-4 rounded-md font-extrabold tracking-wider uppercase text-sm text-black ${accentBg} ${accentGlow} flex items-center justify-center gap-2 hover:opacity-90 transition`}
            >
              Get Quote <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActivePage('emergency')}
              className="w-full sm:w-auto px-8 py-4 rounded-md font-extrabold tracking-wider uppercase text-sm text-red-400 border border-red-500/50 bg-red-600/10 hover:bg-red-600 hover:text-white flex items-center justify-center gap-2 transition"
            >
              <PhoneCall className="w-4 h-4 animate-pulse" /> Emergency Service
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. TRUST STATS */}
      <section className="relative py-16 bg-electric-dark border-y border-white/10 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[
            { val: `${stats.years}+`, label: 'Years Experience', icon: <Award className="w-5 h-5" /> },
            { val: `${stats.projects}+`, label: 'Projects Completed', icon: <Zap className="w-5 h-5" /> },
            { val: `${stats.response}/7`, label: 'Emergency Support', icon: <PhoneCall className="w-5 h-5" /> },
            { val: `${stats.team}%`, label: 'Certified Team', icon: <Users className="w-5 h-5" /> },
          ].map((item, idx) => (
            <div key={idx} className="p-6 rounded-xl glass-panel border border-white/10">
              <div className={`inline-flex p-2.5 rounded-lg bg-white/5 mb-3 ${accentText}`}>{item.icon}</div>
              <div className="text-3xl sm:text-4xl font-black text-white">{item.val}</div>
              <div className="text-xs uppercase tracking-widest text-gray-400 mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section className="relative py-24 bg-electric-darker z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className={`text-xs font-extrabold uppercase tracking-[0.3em] mb-2 ${accentText}`}>Core Capabilities</h2>
            <h3 className="text-3xl sm:text-5xl font-black uppercase text-white">Plumbing &amp; Electrical Services</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesList.map((srv) => (
              <motion.div
                key={srv.id}
                whileHover={{ y: -6 }}
                className={`rounded-xl overflow-hidden glass-panel border border-white/10 hover:border-white/30 transition group flex flex-col ${pulseBorderClass}`}
              >
                <div className="relative h-40 overflow-hidden bg-electric-grey">
                  <img
                    src={srv.img}
                    alt={srv.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-electric-dark/90 via-transparent to-transparent" />
                  <div className={`absolute bottom-3 left-4 w-9 h-9 rounded-lg bg-electric-darker/90 border border-white/15 flex items-center justify-center ${accentText}`}>
                    {srv.icon}
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-base font-extrabold uppercase text-white mb-2">{srv.title}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed mb-4">{srv.desc}</p>
                  </div>
                  <button
                    onClick={() => setActivePage('services')}
                    className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1 ${accentText}`}
                  >
                    Explore <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT SPLIT */}
      <section className="relative py-24 bg-electric-dark border-y border-white/10 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-2xl overflow-hidden border border-white/10">
            <img
              src="/images/services/WhatsApp Image 2026-12-29 at 5.32.52 PM.jpeg"
              alt="Absolute Solution Engineer Testing Panel"
              className="w-full h-[380px] object-cover"
            />
          </div>
          <div>
            <h2 className={`text-xs font-extrabold uppercase tracking-[0.3em] mb-2 ${accentText}`}>About Absolute Solution</h2>
            <h3 className="text-3xl sm:text-4xl font-black uppercase text-white mb-4">
              Plumbing &amp; Electrical Precision Across Singapore
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Absolute Solution Engineering Pte. Ltd. (Reg. No: 202349696G), led by Operation Manager Venkat, delivers reliable commercial, industrial, and residential plumbing and electrical solutions from our Kallang Ave headquarters.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="text-white font-bold uppercase text-sm mb-1">Our Mission</h4>
                <p className="text-xs text-gray-400">Deliver zero-failure electrical and piping systems with transparent engineering diagnostics.</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="text-white font-bold uppercase text-sm mb-1">Our Vision</h4>
                <p className="text-xs text-gray-400">Be Singapore&apos;s most trusted single-source partner for M&amp;E, plumbing, and electrical care.</p>
              </div>
            </div>
            <button
              onClick={() => setActivePage('about')}
              className={`px-6 py-3 rounded-md text-xs font-extrabold uppercase text-black ${accentBg}`}
            >
              Read Full Story
            </button>
          </div>
        </div>
      </section>

      {/* 5. PROJECT SHOWCASE + BEFORE/AFTER */}
      <section className="relative py-24 bg-electric-darker z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className={`text-xs font-extrabold uppercase tracking-[0.3em] mb-2 ${accentText}`}>Portfolio</h2>
              <h3 className="text-3xl sm:text-5xl font-black uppercase text-white">Featured Installations</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['all', 'industrial', 'commercial', 'residential'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider border transition ${
                    activeFilter === cat
                      ? `${accentBg} text-black border-transparent`
                      : 'border-white/10 text-gray-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {filteredProjects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => setSelectedProject(proj)}
                className="group relative rounded-xl overflow-hidden border border-white/10 cursor-pointer bg-electric-grey"
              >
                <img
                  src={proj.img}
                  alt={proj.title}
                  className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="p-4">
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${accentText}`}>{proj.category}</span>
                  <h4 className="text-white font-bold uppercase mt-1 flex items-center justify-between">
                    {proj.title} <Eye className="w-4 h-4 text-gray-400" />
                  </h4>
                </div>
              </div>
            ))}
          </div>

          {/* Before/After Comparison Slider */}
          <div className="p-6 sm:p-8 rounded-2xl glass-panel border border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <h4 className="text-lg font-extrabold uppercase text-white">System Modernization: Before &amp; After</h4>
              <span className="text-xs text-gray-400">Drag slider to compare legacy vs. Absolute Solution upgraded systems</span>
            </div>
            <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden select-none">
              <img
                src="/images/services/WhatsApp Image 2026-12-29 at 5.32.56 PM.jpeg"
                alt="After upgrade"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${beforeAfterVal}%` }}
              >
                <img
                  src="/images/services/WhatsApp Image 2026-12-29 at 5.32.53 PM (1).jpeg"
                  alt="Before upgrade"
                  className="w-full h-full object-cover grayscale contrast-125"
                />
              </div>
              <div
                className={`absolute inset-y-0 w-0.5 ${accentBg}`}
                style={{ left: `${beforeAfterVal}%` }}
              />
            </div>
            <input
              type="range"
              min="5"
              max="95"
              value={beforeAfterVal}
              onChange={(e) => setBeforeAfterVal(Number(e.target.value))}
              className="w-full mt-4 accent-cyan-400 cursor-pointer"
            />
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="relative py-20 bg-electric-dark border-y border-white/10 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'EMA & PUB Standards', desc: 'Every electrical and plumbing installation passes strict Singapore safety and pressure checks.' },
            { title: 'Rapid Singapore Dispatch', desc: 'Equipped service teams ready for urgent electrical faults, pipe leaks, and chokes islandwide.' },
            { title: 'Workmanship Warranty', desc: 'Backed by clear testing reports, quality materials, and scheduled preventive servicing.' },
          ].map((item, i) => (
            <div key={i} className={`p-6 rounded-xl glass-panel border border-white/10 ${pulseBorderClass}`}>
              <CheckCircle2 className={`w-6 h-6 mb-3 ${accentText}`} />
              <h4 className="text-white font-bold uppercase mb-2">{item.title}</h4>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="relative py-24 bg-electric-darker z-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
          <Quote className={`w-14 h-14 mx-auto opacity-20 mb-6 ${accentText}`} />
          <h3 className="text-2xl sm:text-4xl font-extrabold uppercase text-white mb-10">
            What Our <span className={accentText}>Clients Say</span>
          </h3>
          <div className="min-h-[210px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col items-center"
              >
                <p className="text-gray-300 text-lg italic max-w-2xl">
                  &ldquo;{testimonials[activeTestimonial].text}&rdquo;
                </p>
                <div className="flex gap-1 mt-5">
                  {Array.from({ length: testimonials[activeTestimonial].rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="flex items-center gap-3 mt-5 text-left">
                  <img
                    src={testimonials[activeTestimonial].avatar}
                    alt={testimonials[activeTestimonial].name}
                    className="w-11 h-11 rounded-full object-cover border border-white/10"
                  />
                  <div>
                    <h4 className="text-white font-bold text-sm uppercase">{testimonials[activeTestimonial].name}</h4>
                    <span className="text-gray-500 text-xs">{testimonials[activeTestimonial].role}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`w-3 h-3 rounded-full transition ${
                  activeTestimonial === idx ? accentBg : 'bg-white/20'
                }`}
                aria-label={`Testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 8. PROCESS SECTION */}
      <section className="relative py-20 bg-electric-dark border-y border-white/10 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className={`text-xs font-extrabold uppercase tracking-[0.3em] mb-2 ${accentText}`}>Workflow</h2>
            <h3 className="text-3xl font-black uppercase text-white">5-Step Execution Protocol</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {processSteps.map((step) => (
              <div key={step.number} className="p-5 rounded-xl glass-panel border border-white/10">
                <span className={`text-2xl font-black ${accentText}`}>{step.number}</span>
                <h4 className="text-white font-bold uppercase mt-2 mb-1">{step.title}</h4>
                <p className="text-xs text-gray-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. EMERGENCY BANNER */}
      <section className="relative py-14 bg-gradient-to-r from-red-950/60 via-red-900/30 to-red-950/60 border-b border-red-500/30 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <AlertTriangle className="w-10 h-10 text-red-500 animate-pulse shrink-0" />
            <div>
              <h3 className="text-xl sm:text-2xl font-black uppercase text-white">24/7 Plumbing &amp; Electrical Emergency</h3>
              <p className="text-sm text-gray-300">Power trip, burst pipe, or urgent water leak? Immediate dispatch across Singapore available now.</p>
            </div>
          </div>
          <button
            onClick={() => setActivePage('emergency')}
            className="px-7 py-3.5 rounded-md bg-red-600 hover:bg-red-500 text-white font-extrabold uppercase text-xs tracking-wider shrink-0 transition"
          >
            Call Emergency Dispatch
          </button>
        </div>
      </section>

      {/* 10. CONTACT SECTION */}
      <section className="relative py-24 bg-electric-darker z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="p-8 rounded-2xl glass-panel border border-white/10 flex flex-col justify-between gap-6">
            <div>
              <h3 className="text-2xl font-black uppercase text-white mb-2">Direct Singapore Dispatch</h3>
              <p className="text-sm text-gray-400 mb-6">
                Visit our Kallang Ave office or contact Venkat (Operation Manager) directly via phone, WhatsApp, or email.
              </p>
              <div className="p-5 rounded-2xl bg-white/5 border border-white/15">
                <div>
                  <span className={`text-[10px] font-extrabold uppercase tracking-widest ${accentText}`}>Operation Manager</span>
                  <h4 className="text-white font-black uppercase text-base">Venkat</h4>
                  <div className="flex flex-wrap gap-3 mt-1.5 text-xs">
                    <a href="tel:+6581202153" className="text-gray-300 hover:text-white">+65 8120 2153</a>
                    <a
                      href="https://wa.me/6581202153"
                      target="_blank"
                      rel="noreferrer"
                      className="text-emerald-400 font-bold hover:underline"
                    >
                      WhatsApp
                    </a>
                    <a href="mailto:abssolution.vsj@gmail.com" className="text-gray-300 hover:text-white">
                      abssolution.vsj@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-52 rounded-xl overflow-hidden border border-white/10 bg-electric-grey">
              <iframe
                title="Absolute Solution Engineering Location"
                src="https://www.google.com/maps?q=2+Kallang+Ave,+Singapore+339407&output=embed"
                className="w-full h-full border-0 grayscale contrast-125 opacity-90"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href="https://www.google.com/maps/search/?api=1&query=2+Kallang+Ave+Singapore+339407"
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-2.5 right-2.5 px-3 py-1.5 rounded-md bg-black/80 backdrop-blur-md border border-white/15 text-[11px] font-bold uppercase text-white hover:bg-black transition flex items-center gap-1"
              >
                <MapPin className={`w-3 h-3 ${accentText}`} /> Open Map
              </a>
            </div>
          </div>

          <div className="p-8 rounded-2xl glass-panel border border-white/10">
            {contactSent ? (
              <div className="text-center py-12 space-y-3">
                <CheckCircle2 className={`w-12 h-12 mx-auto ${accentText}`} />
                <h4 className="text-xl font-bold uppercase text-white">WhatsApp Ready</h4>
                <p className="text-sm text-gray-400">Your inquiry has been opened in WhatsApp (+65 8120 2153).</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const message = [
                    '*NEW SERVICE INQUIRY*',
                    '*Absolute Solution Engineering Pte. Ltd.*',
                    '--------------------------------',
                    `*Name:* ${contactForm.name}`,
                    `*Email:* ${contactForm.email}`,
                    `*Preferred Date:* ${contactForm.visitDate || 'Flexible'}`,
                    `*Time Slot:* ${contactForm.timeSlot}`,
                    `*Details:* ${contactForm.message}`,
                  ].join('\n');
                  window.open(`https://wa.me/6581202153?text=${encodeURIComponent(message)}`, '_blank', 'noreferrer');
                  setContactSent(true);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Your Name"
                    className="bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-sm text-white outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="Email Address"
                    className="bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-sm text-white outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                      Preferred Visit Date
                    </label>
                    <input
                      type="date"
                      value={contactForm.visitDate}
                      onChange={(e) => setContactForm({ ...contactForm, visitDate: e.target.value })}
                      className="w-full bg-electric-grey border border-white/10 rounded-md py-2 px-3 text-sm text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                      Preferred Time Slot
                    </label>
                    <select
                      value={contactForm.timeSlot}
                      onChange={(e) => setContactForm({ ...contactForm, timeSlot: e.target.value })}
                      className="w-full bg-electric-grey border border-white/10 rounded-md py-2 px-3 text-sm text-white outline-none"
                    >
                      <option>Morning (8:00 AM – 12:00 PM)</option>
                      <option>Afternoon (12:00 PM – 4:00 PM)</option>
                      <option>Evening (4:00 PM – 8:00 PM)</option>
                      <option>Urgent / ASAP</option>
                    </select>
                  </div>
                </div>
                <textarea
                  rows="4"
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Provide details about your plumbing or electrical requirements..."
                  className="w-full bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-sm text-white outline-none resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-md font-extrabold uppercase text-xs tracking-wider text-black bg-emerald-500 hover:bg-emerald-400 flex items-center justify-center gap-2 transition"
                >
                  <MessageSquare className="w-4 h-4" /> Send Inquiry via WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* PROJECT MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div className="relative max-w-xl w-full rounded-2xl bg-electric-dark border border-white/15 overflow-hidden">
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white"
              >
                <X className="w-4 h-4" />
              </button>
              <img src={selectedProject.img} alt={selectedProject.title} className="w-full h-60 object-cover" />
              <div className="p-6">
                <span className={`text-xs font-bold uppercase ${accentText}`}>
                  {selectedProject.client} • {selectedProject.year}
                </span>
                <h4 className="text-2xl font-black uppercase text-white mt-1 mb-3">{selectedProject.title}</h4>
                <p className="text-sm text-gray-300 leading-relaxed">{selectedProject.desc}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
