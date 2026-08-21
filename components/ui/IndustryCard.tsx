import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import Badge from './Badge';

interface IndustryCardProps {
  slug: string;
  title: string;
  description: string;
  imageUrl?: string;
  capabilities?: string[];
  index?: string;
}

export default function IndustryCard({
  slug,
  title,
  description,
  imageUrl = 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
  capabilities = [],
  index,
}: IndustryCardProps) {
  return (
    <Link
      href={`/industries/${slug}`}
      className="group relative bg-industrial-dark border border-industrial-border hover:border-industrial-red/60 rounded-lg overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-industrial-subtle hover:shadow-industrial"
    >
      {/* Background Image Container with Gradient Overlay */}
      <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-industrial-surface">
        <Image
          src={imageUrl}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transform group-hover:scale-105 transition-transform duration-500 filter brightness-90 group-hover:brightness-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-industrial-dark via-industrial-dark/60 to-transparent" />
        
        {/* Index Badge */}
        {index && (
          <div className="absolute top-4 left-4 z-10">
            <Badge variant="mono">[{index}]</Badge>
          </div>
        )}

        {/* Action Icon */}
        <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded bg-industrial-dark/80 border border-industrial-border group-hover:border-industrial-red group-hover:bg-industrial-red text-white flex items-center justify-center transition-all duration-200">
          <ArrowUpRight className="w-5 h-5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-white group-hover:text-industrial-red-bright transition-colors font-mono uppercase tracking-tight">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-industrial-muted line-clamp-2 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Capability Chips */}
        {capabilities.length > 0 && (
          <div className="pt-2 border-t border-industrial-border/60 flex flex-wrap gap-1.5">
            {capabilities.slice(0, 2).map((cap, i) => (
              <span
                key={i}
                className="text-[10px] font-mono text-gray-300 bg-industrial-surface px-2 py-0.5 rounded border border-industrial-border line-clamp-1"
              >
                • {cap}
              </span>
            ))}
          </div>
        )}

        <div className="pt-2 flex items-center gap-1 text-xs font-mono font-bold text-industrial-red-bright group-hover:text-white uppercase tracking-wider transition">
          <span>EXPLORE SECTOR</span>
          <span>→</span>
        </div>
      </div>
    </Link>
  );
}
