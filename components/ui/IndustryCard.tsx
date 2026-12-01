import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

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
  capabilities = [],
  index,
}: IndustryCardProps) {
  return (
    <Link
      href={`/industries/${slug}`}
      className="group bg-white border border-canvas-border hover:border-graphite-900 p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:shadow-editorial"
    >
      <div className="space-y-5">
        <div className="flex items-center justify-between border-b border-canvas-border pb-4">
          <span className="text-xs font-mono font-semibold text-accent-red tracking-wider">
            {index || '01'}
          </span>
          <span className="w-8 h-8 border border-canvas-border group-hover:bg-graphite-900 group-hover:border-graphite-900 group-hover:text-white text-graphite-700 flex items-center justify-center transition-colors">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xl font-semibold tracking-tight text-graphite-900 group-hover:text-accent-red transition-colors">
            {title}
          </h3>
          <p className="text-sm text-graphite-500 leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>

        {capabilities.length > 0 && (
          <ul className="space-y-1.5 pt-2 border-t border-canvas-border/60">
            {capabilities.slice(0, 3).map((cap, idx) => (
              <li key={idx} className="text-xs text-graphite-600 flex items-start gap-2">
                <span className="w-1 h-1 rounded-full bg-accent-red mt-1.5 shrink-0" />
                <span className="line-clamp-1">{cap}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="pt-6 mt-6 border-t border-canvas-border flex items-center justify-between text-xs font-mono uppercase tracking-wider text-graphite-700 group-hover:text-accent-red transition-colors">
        <span>Explore Sector</span>
        <span>→</span>
      </div>
    </Link>
  );
}
