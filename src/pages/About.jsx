import React, { useState } from 'react';
import { Shield, Award, ChevronDown, ChevronUp, Phone, Mail, MessageSquare } from 'lucide-react';

const MANAGER_PHOTO = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600';

export default function About({ themeMode }) {
  const [openFaq, setOpenFaq] = useState(0);
  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';

  const faqs = [
    { q: 'Are Absolute Solution technicians licensed and insured?', a: 'Yes. Our electrical and plumbing teams operate under Singapore safety standards with full liability coverage and EMA/PUB-aligned practices.' },
    { q: 'How fast is your 24/7 emergency response in Singapore?', a: 'Our rapid-response technicians dispatch islandwide and typically arrive within 45 minutes for urgent power trips or pipe bursts.' },
    { q: 'Do you handle both plumbing and electrical works under one contract?', a: 'Yes. Absolute Solution Engineering Pte. Ltd. provides integrated M&E, plumbing, and electrical servicing for homes, offices, and industrial facilities.' },
  ];

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
      <div className="mb-14 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        <div className="lg:col-span-2">
          <span className={`text-xs font-extrabold uppercase tracking-[0.3em] ${accentText}`}>Company Profile • Reg. No: 202349696G</span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase text-white mt-2">Engineering Reliability</h1>
          <p className="text-gray-400 max-w-2xl mt-4 leading-relaxed">
            Absolute Solution Engineering Pte. Ltd., managed by Operation Manager Venkat at 68 Circular Road #02-01, Singapore 049422, delivers integrated plumbing and electrical engineering with uncompromising safety standards.
          </p>
        </div>
        <div className="p-5 rounded-2xl glass-panel border border-white/10 flex items-center gap-4">
          <img
            src={MANAGER_PHOTO}
            alt="Venkat - Operation Manager"
            className="w-20 h-20 rounded-xl object-cover border border-white/15 shrink-0"
          />
          <div>
            <span className={`text-[10px] font-extrabold uppercase tracking-widest ${accentText}`}>Operation Manager</span>
            <h3 className="text-lg font-black uppercase text-white">Venkat</h3>
            <div className="flex flex-wrap gap-2 mt-2 text-xs">
              <a href="tel:+6581202153" className="text-gray-300 hover:text-white flex items-center gap-1">
                <Phone className="w-3 h-3" /> +65 8120 2153
              </a>
              <a href="https://wa.me/6581202153" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline flex items-center gap-1">
                <MessageSquare className="w-3 h-3" /> WhatsApp
              </a>
              <a href="mailto:abssolution.vsj@gmail.com" className="text-gray-300 hover:text-white flex items-center gap-1">
                <Mail className="w-3 h-3" /> Email
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {[
          { title: 'EMA & PUB Aligned', icon: <Shield className="w-6 h-6" />, desc: 'Strict lockout/tagout, circuit protection, and water pressure compliance on every site.' },
          { title: 'Registered Singapore Firm', icon: <Award className="w-6 h-6" />, desc: 'Absolute Solution Engineering Pte. Ltd. (Reg. No: 202349696G) serving islandwide.' },
          { title: '24/7 Dual-Trade Support', icon: <Award className="w-6 h-6" />, desc: 'Single-point accountability for residential, commercial, and industrial plumbing & electrical.' },
        ].map((badge, i) => (
          <div key={i} className="p-6 rounded-xl glass-panel border border-white/10">
            <div className={`mb-3 ${accentText}`}>{badge.icon}</div>
            <h3 className="text-lg font-bold uppercase text-white mb-2">{badge.title}</h3>
            <p className="text-sm text-gray-400">{badge.desc}</p>
          </div>
        ))}
      </div>

      <div className="max-w-3xl">
        <h2 className="text-2xl font-black uppercase text-white mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="rounded-xl glass-panel border border-white/10 overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                className="w-full px-6 py-4 text-left flex items-center justify-between text-white font-bold text-sm"
              >
                {faq.q}
                {openFaq === idx ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-4 text-sm text-gray-400">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
