import React from 'react';
import Link from 'next/link';
import { ArrowRight, Wrench, ShieldCheck, Cpu, Layers, Flame, Hammer } from 'lucide-react';
import Badge from './Badge';

interface CapabilityCardProps {
  slug: string;
  title: string;
  description: string;
  process?: string | null;
  materials?: string | null;
  index?: string;
  variant?: 'featured' | 'compact';
}

const getIcon = (slug: string) => {
  if (slug.includes('cnc') || slug.includes('plasma')) return <Cpu className="w-5 h-5" />;
  if (slug.includes('blasting') || slug.includes('painting')) return <Flame className="w-5 h-5" />;
  if (slug.includes('piping')) return <Layers className="w-5 h-5" />;
  if (slug.includes('drawing') || slug.includes('substructure')) return <ShieldCheck className="w-5 h-5" />;
  if (slug.includes('erection') || slug.includes('installation')) return <Hammer className="w-5 h-5" />;
  return <Wrench className="w-5 h-5" />;
};

export default function CapabilityCard({
  slug,
  title,
  description,
  process,
  materials,
  index,
  variant = 'compact',
}: CapabilityCardProps) {
  const isFeatured = variant === 'featured';

  return (
    <Link
      href={`/services/${slug}`}
      className={`group relative bg-industrial-dark border border-industrial-border hover:border-industrial-red/60 rounded-lg p-6 flex flex-col justify-between transition-all duration-300 shadow-industrial-subtle hover:shadow-industrial ${
        isFeatured ? 'lg:col-span-2 bg-gradient-to-br from-industrial-dark to-industrial-surface' : ''
      }`}
    >
      <div className="space-y-4">
        {/* Header row */}
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded bg-industrial-surface border border-industrial-border group-hover:border-industrial-red text-industrial-red-bright group-hover:bg-industrial-red group-hover:text-white flex items-center justify-center transition-all duration-200">
            {getIcon(slug)}
          </div>
          {index && <Badge variant="mono">[{index}]</Badge>}
        </div>

        {/* Title & Body */}
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-white group-hover:text-industrial-red-bright transition-colors font-mono uppercase tracking-tight">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-industrial-muted leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>

        {/* Process or Specs Preview if available */}
        {isFeatured && process && (
          <div className="pt-3 border-t border-industrial-border/60 text-xs font-mono text-gray-300">
            <span className="text-industrial-red-bright font-bold uppercase">Engineering Workflow: </span>
            <span className="text-industrial-muted line-clamp-1">{process}</span>
          </div>
        )}
      </div>

      {/* Footer link */}
      <div className="pt-4 mt-4 border-t border-industrial-border/40 flex items-center justify-between text-xs font-mono font-bold text-industrial-red-bright group-hover:text-white uppercase tracking-wider transition">
        <span>VIEW SERVICE DETAILS</span>
        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
