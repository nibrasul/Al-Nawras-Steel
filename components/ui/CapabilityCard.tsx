import React from 'react';
import Link from 'next/link';
import { ArrowRight, Wrench, ShieldCheck, Cpu, Layers, Flame, Hammer } from 'lucide-react';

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
  index,
  variant = 'compact',
}: CapabilityCardProps) {
  const isFeatured = variant === 'featured';

  return (
    <Link
      href={`/services/${slug}`}
      className={`group bg-white border border-[#B9C2D3]/70 hover:border-[#001F5B] rounded-sm p-6 flex flex-col justify-between transition-colors duration-200 ${
        isFeatured ? 'lg:col-span-2 bg-[#F5F7FA]' : ''
      }`}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded-sm bg-[#001F5B] text-white group-hover:bg-[#C8202F] flex items-center justify-center transition-colors">
            {getIcon(slug)}
          </div>
          {index && (
            <span className="font-mono text-xs font-semibold text-[#64748B] tracking-widest">
              {index}
            </span>
          )}
        </div>

        <div className="space-y-2">
          <h3 className="text-base sm:text-lg font-extrabold text-[#001F5B] group-hover:text-[#C8202F] transition-colors font-display uppercase tracking-tight leading-snug">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-3 font-sans">
            {description}
          </p>
        </div>

        {isFeatured && process && (
          <div className="pt-3 border-t border-[#E4E6EA] text-xs font-sans text-[#1D2330]">
            <span className="text-[#001F5B] font-bold uppercase font-mono text-[11px] mr-1.5">
              Workflow:
            </span>
            <span className="text-[#475569] line-clamp-1">{process}</span>
          </div>
        )}
      </div>

      <div className="pt-4 mt-5 border-t border-[#E4E6EA] flex items-center justify-between text-xs font-display font-bold text-[#001F5B] group-hover:text-[#C8202F] uppercase tracking-wider transition-colors">
        <span>Technical Specifications</span>
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
