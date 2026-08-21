import React from 'react';

export default function LoadingState({ count = 3 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-industrial-dark border border-industrial-border rounded-lg p-6 space-y-4 animate-pulse"
        >
          <div className="h-6 bg-industrial-surface rounded w-3/4" />
          <div className="h-4 bg-industrial-surface rounded w-full" />
          <div className="h-4 bg-industrial-surface rounded w-5/6" />
          <div className="h-10 bg-industrial-surface rounded w-full pt-4" />
        </div>
      ))}
    </div>
  );
}
