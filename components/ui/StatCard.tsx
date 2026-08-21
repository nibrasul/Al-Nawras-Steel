import React from 'react';
import AnimatedCounter from './AnimatedCounter';

interface StatCardProps {
  value: string;
  label: string;
  sublabel?: string;
  index?: string;
  className?: string;
}

export default function StatCard({
  value,
  label,
  sublabel,
  index,
  className = '',
}: StatCardProps) {
  return (
    <div className={`bg-industrial-dark/90 border border-industrial-border hover:border-industrial-red/50 p-6 rounded-lg transition-all duration-300 relative group overflow-hidden ${className}`}>
      <div className="absolute top-0 left-0 w-1 h-full bg-industrial-red/40 group-hover:bg-industrial-red transition-colors" />
      
      <div className="flex items-start justify-between mb-3">
        <span className="text-3xl sm:text-4xl font-black text-white font-mono tracking-tight">
          <AnimatedCounter value={value} />
        </span>
        {index && (
          <span className="text-[10px] font-mono text-industrial-muted font-bold tracking-widest uppercase">
            [{index}]
          </span>
        )}
      </div>

      <div className="space-y-1">
        <h4 className="text-xs sm:text-sm font-bold text-gray-200 uppercase tracking-wider font-mono">
          {label}
        </h4>
        {sublabel && (
          <p className="text-[11px] text-industrial-muted leading-snug">
            {sublabel}
          </p>
        )}
      </div>
    </div>
  );
}
