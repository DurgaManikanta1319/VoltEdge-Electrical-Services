import React from 'react';

export default function SkeletonLoader({ type = 'card', count = 1 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="p-6 rounded-xl bg-electric-grey/60 border border-white/10 animate-pulse space-y-4">
          {type === 'card' && <div className="h-40 rounded-lg bg-white/5" />}
          <div className="h-4 w-2/3 rounded bg-white/10" />
          <div className="h-3 w-full rounded bg-white/5" />
          <div className="h-3 w-4/5 rounded bg-white/5" />
        </div>
      ))}
    </div>
  );
}
