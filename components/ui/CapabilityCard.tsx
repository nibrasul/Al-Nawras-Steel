import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Wrench, ShieldCheck, Cpu, Layers, Flame, Hammer } from 'lucide-react';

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
  if (slug.includes('cnc') || slug.includes('plasma')) return <Cpu className="w-4 h-4" />;
  if (slug.includes('blasting') || slug.includes('painting')) return <Flame className="w-4 h-4" />;
  if (slug.includes('piping')) return <Layers className="w-4 h-4" />;
  if (slug.includes('drawing') || slug.includes('substructure')) return <ShieldCheck className="w-4 h-4" />;
  if (slug.includes('erection') || slug.includes('installation')) return <Hammer className="w-4 h-4" />;
  return <Wrench className="w-4 h-4" />;
};

export default function CapabilityCard({
  slug,
  title,
  description,
  materials,
  index,
  variant = 'compact',
}: CapabilityCardProps) {
  const isFeatured = variant === 'featured';

  return (
    <Link
      href={`/services/${slug}`}
      className={`group bg-white border border-canvas-border hover:border-graphite-900 p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:shadow-editorial ${
        isFeatured ? 'lg:col-span-2 bg-canvas-warm/40' : ''
      }`}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-8 h-8 bg-canvas-warm border border-canvas-border group-hover:bg-graphite-900 group-hover:text-white text-graphite-900 flex items-center justify-center transition-colors">
              {getIcon(slug)}
            </span>
            {index && (
              <span className="text-[11px] font-mono text-graphite-400">
                {index}
              </span>
            )}
          </div>
          <ArrowUpRight className="w-4 h-4 text-graphite-300 group-hover:text-accent-red transition-colors" />
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-semibold tracking-tight text-graphite-900 group-hover:text-accent-red transition-colors">
            {title}
          </h3>
          <p className="text-sm text-graphite-500 leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>
      </div>

      {materials && (
        <div className="pt-4 mt-5 border-t border-canvas-border text-[11px] font-mono text-graphite-400 line-clamp-1">
          Materials: <span className="text-graphite-700">{materials}</span>
        </div>
      )}
    </Link>
  );
}
