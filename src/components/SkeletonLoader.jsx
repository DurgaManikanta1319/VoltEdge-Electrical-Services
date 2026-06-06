import React from 'react';

export default function SkeletonLoader({ type = 'card', count = 1 }) {
  const renderSkeleton = () => {
    switch (type) {
      case 'text':
        return (
          <div className="space-y-2.5 animate-pulse">
            <div className="h-4 bg-white/10 rounded w-3/4"></div>
            <div className="h-3 bg-white/5 rounded w-full"></div>
            <div className="h-3 bg-white/5 rounded w-5/6"></div>
          </div>
        );
      case 'card':
      default:
        return (
          <div className="border border-white/5 bg-electric-grey/50 rounded-xl p-5 space-y-4 animate-pulse">
            <div className="h-32 bg-white/10 rounded-lg w-full"></div>
            <div className="space-y-2">
              <div className="h-4 bg-white/10 rounded w-2/3"></div>
              <div className="h-3 bg-white/5 rounded w-full"></div>
              <div className="h-3 bg-white/5 rounded w-4/5"></div>
            </div>
            <div className="flex gap-2">
              <div className="h-8 bg-white/10 rounded w-20"></div>
              <div className="h-8 bg-white/10 rounded w-16"></div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
      {Array.from({ length: count }).map((_, idx) => (
        <React.Fragment key={idx}>{renderSkeleton()}</React.Fragment>
      ))}
    </div>
  );
}
