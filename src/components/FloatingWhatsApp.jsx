import React, { useState, useEffect } from 'react';
import { MessageSquare } from 'lucide-react';

export default function FloatingWhatsApp({ themeMode }) {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 5 seconds to prompt interaction
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 6000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {showTooltip && (
        <div className="bg-electric-dark border border-white/10 px-3 py-2 rounded-lg text-xs font-semibold text-white shadow-2xl relative animate-fade-in whitespace-nowrap">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            Chat with an Electrician
          </span>
          <button 
            onClick={() => setShowTooltip(false)}
            className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center text-[10px]"
          >
            ✕
          </button>
          <div className="absolute right-3 top-full w-2 h-2 bg-electric-dark border-r border-b border-white/10 rotate-45 -mt-1"></div>
        </div>
      )}
      <a
        href="https://wa.me/1234567890?text=Hello%20VoltEdge,%20I%20have%20an%20electrical%20service%20inquiry."
        target="_blank"
        rel="noopener noreferrer"
        className={`w-14 h-14 rounded-full flex items-center justify-center text-white transition-all duration-300 relative group shadow-2xl ${
          themeMode === 'blue' 
            ? 'bg-emerald-600 hover:bg-emerald-500 hover:shadow-[0_0_20px_#10b981]' 
            : 'bg-emerald-600 hover:bg-emerald-500 hover:shadow-[0_0_20px_#10b981]'
        }`}
      >
        <MessageSquare className="w-7 h-7 group-hover:scale-110 transition duration-300" />
        <span className="absolute -inset-1 rounded-full blur-md bg-emerald-500 opacity-20 group-hover:opacity-75 transition duration-500"></span>
      </a>
    </div>
  );
}
