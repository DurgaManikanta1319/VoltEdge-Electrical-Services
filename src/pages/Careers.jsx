import React, { useState } from 'react';
import { Shield, Zap, MapPin, Calendar, Briefcase, FileText, Send, CheckCircle2 } from 'lucide-react';

export default function Careers({ themeMode }) {
  const [submitted, setSubmitted] = useState(false);
  const [selectedJob, setSelectedJob] = useState('');

  const accentText = themeMode === 'blue' ? 'text-electric-blue' : 'text-electric-orange';
  const accentBg = themeMode === 'blue' ? 'bg-electric-blue' : 'bg-electric-orange';
  const accentBorder = themeMode === 'blue' ? 'border-electric-blue/30' : 'border-electric-orange/30';
  const focusBorderRing = themeMode === 'blue' ? 'focus:border-electric-blue focus:ring-electric-blue' : 'focus:border-electric-orange focus:ring-electric-orange';

  const jobs = [
    { id: 'ind-lead', title: 'Lead Industrial Electrician', type: 'Full-Time', location: 'Austin, TX', pay: '$95,000 - $125,000 / year', desc: 'Manage heavy transformer installation, 3-phase load balance analysis, and direct sub-station testing field crews. Must hold Master license and OSHA-30.', requirements: ['Master Electrician License in Texas', 'Minimum 6 years industrial panel experience', 'Expert knowledge of NEC codes and thermal imaging tools'] },
    { id: 'smart-prog', title: 'Smart Grid Automation Programmer', type: 'Full-Time', location: 'Austin, TX (Hybrid)', pay: '$85,000 - $110,000 / year', desc: 'Configure low-voltage smart relays, program centralized residential control modules, and integrate digital client dashboards.', requirements: ['B.S. in Electrical/Computer Engineering or equivalent experience', '2+ years programming Lutron, Crestron, or KNX systems', 'Basic understanding of TCP/IP networks and power line carrier harmonics'] },
    { id: 'apprentice', title: 'Electrical Apprentice', type: 'Full-Time', location: 'Austin, TX', pay: '$25.00 - $35.00 / hour', desc: 'Assist certified master electricians in commercial conduit layouts, smart lighting installs, and emergency diagnostics.', requirements: ['Valid Apprentice License in Texas', 'Strong mathematical skills and blueprint comprehension', 'Willingness to undergo training in thermal telemetry and diagnostics'] }
  ];

  const handleSubmitApplication = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
    }, 6000);
  };

  return (
    <div className="pt-24 pb-16 bg-electric-darker min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest bg-electric-grey/60 mb-4 ${accentBorder}`}>
            Join the VoltEdge Union Team // Austin TX
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase text-white tracking-tight">
            Career <span className={accentText}>GRID OPENINGS</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base mt-3">
            We train certified technicians in thermal imaging diagnostics, low-voltage control scripting, and OSHA hazard controls.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Active Job Boards */}
          <div className="lg:col-span-2 space-y-6">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-4">
              Open Positions:
            </span>

            {jobs.map((job) => (
              <div 
                key={job.id} 
                className="bg-electric-grey border border-white/5 p-6 rounded-xl hover:border-white/20 transition-all duration-300 relative"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold uppercase text-white tracking-wide">{job.title}</h3>
                    <div className="flex gap-4 items-center mt-1.5 flex-wrap text-gray-500 text-xs font-semibold">
                      <span className="flex items-center gap-1 uppercase">
                        <Briefcase className="w-3.5 h-3.5" /> {job.type}
                      </span>
                      <span>|</span>
                      <span className="flex items-center gap-1 uppercase">
                        <MapPin className="w-3.5 h-3.5" /> {job.location}
                      </span>
                      <span>|</span>
                      <span className={`font-mono font-bold ${accentText}`}>{job.pay}</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => {
                      setSelectedJob(job.id);
                      const el = document.getElementById('apply-form');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded border transition duration-300 ${
                      themeMode === 'blue' 
                        ? 'border-electric-blue/20 text-electric-blue hover:bg-electric-blue/10' 
                        : 'border-electric-orange/20 text-electric-orange hover:bg-electric-orange/10'
                    }`}
                  >
                    Apply Now
                  </button>
                </div>

                <p className="text-gray-400 text-xs leading-relaxed mb-4">
                  {job.desc}
                </p>

                <div className="border-t border-white/5 pt-4">
                  <span className="text-white text-xs font-bold uppercase tracking-wider block mb-2">Requirements:</span>
                  <ul className="space-y-1.5">
                    {job.requirements.map((req, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2">
                        <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${accentText}`} />
                        <span className="text-gray-400 text-xs leading-relaxed">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Application Form panel */}
          <div id="apply-form" className="glass-panel p-8 rounded-xl border border-white/5 relative lg:sticky lg:top-24">
            <span className={`text-xs font-black uppercase tracking-widest block mb-4 ${accentText}`}>
              Carrier Application Form
            </span>

            {submitted ? (
              <div className="py-12 text-center flex flex-col items-center gap-3">
                <CheckCircle2 className={`w-12 h-12 ${accentText} animate-pulse`} />
                <h4 className="text-white font-bold uppercase text-sm mt-2">Application Received!</h4>
                <p className="text-gray-400 text-xs max-w-xs leading-relaxed">
                  Our Austin HR office will review your certifications and contact you for a technical assessment within 3 business days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitApplication} className="space-y-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Position Selection</label>
                  <select
                    value={selectedJob}
                    onChange={(e) => setSelectedJob(e.target.value)}
                    required
                    className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-xs text-white outline-none transition duration-300 focus:border-current ${focusBorderRing}`}
                  >
                    <option value="">Select a vacancy...</option>
                    <option value="ind-lead">Lead Industrial Electrician</option>
                    <option value="smart-prog">Smart Grid Automation Programmer</option>
                    <option value="apprentice">Electrical Apprentice</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Full Name</label>
                  <input
                    type="text"
                    placeholder="Jane Smith"
                    required
                    className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-xs text-white placeholder-gray-600 outline-none transition duration-300 focus:border-current ${focusBorderRing}`}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    placeholder="jane.smith@example.com"
                    required
                    className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-xs text-white placeholder-gray-600 outline-none transition duration-300 focus:border-current ${focusBorderRing}`}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Contact Number</label>
                  <input
                    type="tel"
                    placeholder="+1 (512) 555-0100"
                    required
                    className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-xs text-white placeholder-gray-600 outline-none transition duration-300 focus:border-current ${focusBorderRing}`}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Certifications & Licensing ID</label>
                  <input
                    type="text"
                    placeholder="TX Master Lic #584102 / OSHA-30"
                    required
                    className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-xs text-white placeholder-gray-600 outline-none transition duration-300 focus:border-current ${focusBorderRing}`}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Resume Upload (Plaintext Link or Bio)</label>
                  <textarea
                    rows="3"
                    placeholder="Insert link to online portfolio/LinkedIn, or summarize your training history..."
                    required
                    className={`bg-electric-grey border border-white/10 rounded-md py-2.5 px-4 text-xs text-white placeholder-gray-600 outline-none transition duration-300 resize-none focus:border-current ${focusBorderRing}`}
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full py-3.5 rounded font-extrabold uppercase text-xs text-white transition duration-300 ${accentBg} shadow-2xl`}
                >
                  Submit Application Queue
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
