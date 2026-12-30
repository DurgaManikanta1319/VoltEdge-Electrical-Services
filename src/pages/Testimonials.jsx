import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials({ themeMode }) {
  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';

  const reviews = [
    { name: 'Wei Ming Tan', role: 'Facility Manager, Kallang Commercial Hub', text: 'Absolute Solution Engineering completed our commercial rewiring and main water riser replacement ahead of schedule with zero disruption.' },
    { name: 'Priya Nair', role: 'Homeowner, Bukit Timah', text: 'Venkat and his team resolved our DB box tripping and concealed bathroom pipe leak in a single visit. Clean workmanship and clear pricing.' },
    { name: 'Jason Lim', role: 'Operations Director, Jurong Logistics', text: 'Their 24/7 rapid-response crew handled both our three-phase power fault and booster pump overhaul seamlessly.' },
  ];

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
      <span className={`text-xs font-extrabold uppercase tracking-[0.3em] ${accentText}`}>Client Feedback</span>
      <h1 className="text-4xl sm:text-6xl font-black uppercase text-white mt-2 mb-12">Verified Testimonials</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((rev, idx) => (
          <div key={idx} className="p-6 rounded-2xl glass-panel border border-white/10">
            <Quote className={`w-8 h-8 mb-4 opacity-50 ${accentText}`} />
            <p className="text-gray-300 text-sm leading-relaxed mb-6">&ldquo;{rev.text}&rdquo;</p>
            <div className="flex gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <h3 className="text-white font-bold uppercase text-sm">{rev.name}</h3>
            <span className="text-xs text-gray-500">{rev.role}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
