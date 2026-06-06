import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Zap, Award, CheckCircle2, ChevronDown, ChevronUp, Users, Target, BookOpen } from 'lucide-react';

export default function About({ themeMode }) {
  const [activeFaq, setActiveFaq] = useState(null);

  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';
  const accentBorder = themeMode === 'blue' ? 'border-electric-blue/30' : 'border-electric-orange/30';

  const team = [
    { name: 'Sarah Sterling', role: 'Chief Executive & Founder', certs: 'M.S. Electrical Engineering', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300' },
    { name: 'David Vance', role: 'Director of Industrial Operations', certs: 'Master Union Electrician, OSHA-30', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300' },
    { name: 'Dr. Evelyn Harris', role: 'Head of Smart Grid Automation', certs: 'Ph.D. Renewable Systems & Control', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300' }
  ];

  const faqs = [
    { q: 'Is VoltEdge fully insured and certified for industrial voltage operations?', a: 'Yes. VoltEdge holds premium master-level licensing across all operational states. We are fully bonded and insured for up to $10,000,000 for heavy industrial and commercial projects. All onsite field crew are OSHA-30 certified and union trained.' },
    { q: 'What is a harmonic load analysis, and do I need one for my office or home?', a: 'Electrical harmonics are distortions in electrical current caused by computer switch-mode power supplies, variable speed motors, and heavy digital devices. Left unchecked, harmonics cause hot conductors, system trips, and premature transformer burnout. We run complete thermal diagnostics and harmonic analysis on panels to neutralize these distorted currents.' },
    { q: 'How fast can an emergency response technician arrive at my location?', a: 'Our Austin dispatcher network maintains trucks on active standby 24/7. Average arrival time within the municipal region is under 45 minutes. For immediate priority, call +1 (800) VOLT-EDGE directly rather than using online email forms.' },
    { q: 'Does VoltEdge support net-metering and battery backups for custom solar systems?', a: 'Absolutely. We integrate high-capacity home and industrial batteries (including Tesla Powerwall, Enphase, and commercial units) with advanced automatic transfer switches (ATS) that sync grid metrics, allowing net-metering solar sellbacks.' }
  ];

  const toggleFaq = (idx) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <div className="pt-24 pb-16 bg-electric-darker min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ==================================
            1. PAGE HERO HEADER
           ================================== */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest bg-electric-grey/60 mb-4 ${accentBorder}`}>
            <Shield className="w-3.5 h-3.5" /> Established 2011 // Austin TX
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase text-white tracking-tight">
            About <span className={accentText}>VoltEdge</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg mt-4">
            Industrial grade design, cybernetic energy distribution, and certified technical safety systems.
          </p>
        </div>

        {/* ==================================
            2. BRAND STORY & BADGES
           ================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-28">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-white mb-6">
              Our Blueprint for <span className={accentText}>Resilient Energy</span>
            </h2>
            <div className="space-y-4 text-gray-300">
              <p>
                Founded in Austin, Texas, VoltEdge was established to bridge the gap between heavy industrial-grade engineering practices and high-end residential/commercial client requirements. We operate under a single code: <strong>Precision over compromises.</strong>
              </p>
              <p>
                From simple lighting arrays to multi-megawatt commercial substations, every conductor, conduit channel, and grid node we assemble is modeled, balanced, and load-tested using thermal sensors.
              </p>
            </div>
            
            {/* Badges */}
            <div className="flex flex-wrap gap-4 mt-8">
              {[
                { title: 'OSHA-30 Certified', desc: 'Safety compliance' },
                { title: 'NECA Member', desc: 'Electrical standard' },
                { title: 'IEEE Certified', desc: 'Technical engineering' }
              ].map((badge, idx) => (
                <div key={idx} className="bg-electric-grey border border-white/5 p-4 rounded-lg flex flex-col items-center text-center w-[130px]">
                  <Award className={`w-6 h-6 ${accentText} mb-1`} />
                  <span className="text-white text-xs font-bold block">{badge.title}</span>
                  <span className="text-gray-500 text-[10px] block mt-0.5">{badge.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className={`absolute -top-4 -right-4 w-full h-full border border-dashed rounded-lg pointer-events-none -z-10 ${
              themeMode === 'blue' ? 'border-electric-blue/20' : 'border-electric-orange/20'
            }`} />
            <div className="rounded-lg overflow-hidden border border-white/5 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=800" 
                alt="VoltEdge technical lab" 
                className="w-full object-cover h-[380px]"
              />
            </div>
          </div>
        </div>

        {/* ==================================
            3. MEET THE TEAM
           ================================== */}
        <div className="mb-28">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h3 className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-2">
              Leadership Board
            </h3>
            <h4 className="text-3xl font-extrabold uppercase text-white">
              The VoltEdge <span className={accentText}>Grid Experts</span>
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div 
                key={idx} 
                className="glass-panel border border-white/5 rounded-xl overflow-hidden hover:border-white/20 transition-all duration-300 flex flex-col h-[420px]"
              >
                <div className="h-[260px] overflow-hidden">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h5 className="text-white font-bold text-lg uppercase">{member.name}</h5>
                    <span className={`text-xs font-semibold ${accentText}`}>{member.role}</span>
                  </div>
                  <span className="text-gray-500 text-xs mt-3 block border-t border-white/5 pt-3">
                    {member.certs}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ==================================
            4. FAQ ACCORDION
           ================================== */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className={`text-xs font-black uppercase tracking-widest block mb-2 ${accentText}`}>
              FAQ System
            </span>
            <h4 className="text-3xl font-extrabold uppercase text-white">
              Got Technical <span className={accentText}>Questions?</span>
            </h4>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="bg-electric-grey border border-white/5 rounded-xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left p-6 flex justify-between items-center text-white hover:bg-white/5 transition-colors"
                  >
                    <span className="font-bold text-base sm:text-lg uppercase tracking-wide pr-6">
                      {faq.q}
                    </span>
                    {isOpen ? <ChevronUp className={`w-5 h-5 shrink-0 ${accentText}`} /> : <ChevronDown className="w-5 h-5 text-gray-500 shrink-0" />}
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="p-6 pt-0 text-gray-400 text-sm border-t border-white/5 leading-relaxed bg-electric-darker/35">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
