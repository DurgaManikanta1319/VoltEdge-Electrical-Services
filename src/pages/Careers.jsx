import React, { useState } from 'react';
import { Briefcase, MapPin, CheckCircle2, MessageSquare } from 'lucide-react';

export default function Careers({ themeMode }) {
  const [applied, setApplied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', license: '' });
  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';

  const jobs = [
    { title: 'Licensed Electrician (EMA)', location: 'Singapore', type: 'Full-Time • Competitive SGD Package' },
    { title: 'Licensed Plumber & Pipefitter (PUB)', location: 'Singapore', type: 'Full-Time • Competitive SGD Package' },
    { title: 'M&E Maintenance Technician', location: '2 Kallang Ave / Islandwide', type: 'Full-Time • Competitive SGD Package' },
  ];

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
      <span className={`text-xs font-extrabold uppercase tracking-[0.3em] ${accentText}`}>Join Our Team</span>
      <h1 className="text-4xl sm:text-6xl font-black uppercase text-white mt-2 mb-12">Plumbing &amp; Electrical Careers</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-4">
          {jobs.map((job, idx) => (
            <div key={idx} className="p-6 rounded-xl glass-panel border border-white/10">
              <div className={`flex items-center gap-2 text-xs font-bold uppercase mb-2 ${accentText}`}>
                <Briefcase className="w-4 h-4" /> {job.type}
              </div>
              <h3 className="text-xl font-bold uppercase text-white">{job.title}</h3>
              <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5" /> {job.location}
              </p>
            </div>
          ))}
        </div>

        <div className="p-8 rounded-2xl glass-panel border border-white/10">
          {applied ? (
            <div className="text-center py-12 space-y-3">
              <CheckCircle2 className={`w-12 h-12 mx-auto ${accentText}`} />
              <h3 className="text-xl font-bold uppercase text-white">Application Submitted</h3>
              <p className="text-sm text-gray-400">Our recruitment lead will review your credentials.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const text = [
                  '*NEW JOB APPLICATION*',
                  '*Absolute Solution Engineering Pte. Ltd.*',
                  '--------------------------------',
                  `*Applicant Name:* ${form.name}`,
                  `*Email:* ${form.email}`,
                  `*License / Certification:* ${form.license}`,
                ].join('\n');
                window.open(`https://wa.me/6581202153?text=${encodeURIComponent(text)}`, '_blank', 'noreferrer');
                setApplied(true);
              }}
              className="space-y-4"
            >
              <h3 className="text-xl font-black uppercase text-white mb-2">Apply via WhatsApp</h3>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Full Name"
                className="w-full bg-electric-grey border border-white/10 rounded-md px-4 py-2.5 text-sm text-white outline-none"
              />
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email Address"
                className="w-full bg-electric-grey border border-white/10 rounded-md px-4 py-2.5 text-sm text-white outline-none"
              />
              <input
                type="text"
                required
                value={form.license}
                onChange={(e) => setForm({ ...form, license: e.target.value })}
                placeholder="License / Certification (e.g., EMA LEW, PUB Plumber)"
                className="w-full bg-electric-grey border border-white/10 rounded-md px-4 py-2.5 text-sm text-white outline-none"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-md text-xs font-extrabold uppercase text-black bg-emerald-500 hover:bg-emerald-400 flex items-center justify-center gap-2 transition"
              >
                <MessageSquare className="w-4 h-4" /> Send Application via WhatsApp
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
