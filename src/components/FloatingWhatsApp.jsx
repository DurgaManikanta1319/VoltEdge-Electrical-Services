import React, { useState, useEffect } from 'react';
import { MessageSquare } from 'lucide-react';

export default function FloatingWhatsApp({ themeMode }) {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(true), 3500);
    return () => clearTimeout(timer);
  }, []);

  const ringColor = themeMode === 'blue' ? 'shadow-neon-blue' : 'shadow-neon-orange';

  return (
    <div className="fixed bottom-20 lg:bottom-6 left-4 lg:left-6 z-40 flex items-center gap-3">
      <a
        href="https://wa.me/6581202153?text=Hello%20Venkat%2C%20I%20would%20like%20to%20inquire%20about%20Plumbing%20%26%20Electrical%20services."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp (+65 8120 2153)"
        className={`w-12 h-12 rounded-full bg-emerald-500 text-black flex items-center justify-center hover:scale-110 transition-transform ${ringColor}`}
      >
        <MessageSquare className="w-5 h-5" />
      </a>
      {showTooltip && (
        <button
          onClick={() => setShowTooltip(false)}
          className="hidden sm:block px-3 py-1.5 rounded-md bg-electric-grey/90 border border-white/10 text-xs text-gray-200 backdrop-blur-md"
        >
          24/7 Plumbing &amp; Electrical Chat
        </button>
      )}
    </div>
  );
}
