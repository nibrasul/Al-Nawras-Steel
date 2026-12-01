import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface ProjectCardProps {
  slug: string;
  title: string;
  category: string;
  description: string;
  outcome?: string | null;
  imageUrl?: string | null;
  index?: string;
}

export default function ProjectCard({
  slug,
  title,
  category,
  description,
  outcome,
  imageUrl,
  index,
}: ProjectCardProps) {
  const hasRealImage = Boolean(imageUrl && !imageUrl.includes('images.unsplash.com'));

  return (
    <Link
      href={`/case-studies/${slug}`}
      className="group bg-white border border-canvas-border hover:border-graphite-900 flex flex-col justify-between transition-all duration-200 hover:shadow-editorial overflow-hidden"
    >
      {/* Specimen / Project Visual Frame */}
      <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-graphite-900 border-b border-canvas-border">
        {hasRealImage && imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 bg-graphite-900 bg-architectural-grid-dark flex flex-col justify-between p-5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-graphite-400">
                {index ? `CASE ${index}` : 'CASE STUDY'}
              </span>
              <span className="w-7 h-7 border border-graphite-700 text-graphite-300 group-hover:bg-accent-red group-hover:border-accent-red group-hover:text-white flex items-center justify-center transition-colors">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="space-y-1">
              <div className="text-[10px] font-mono uppercase tracking-widest text-accent-red-light">
                {category}
              </div>
              <div className="text-xs font-mono text-graphite-400">
                Project Photography — Pending Client Asset
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-accent-red">
            {category}
          </div>
          <h3 className="text-lg font-semibold tracking-tight text-graphite-900 group-hover:text-accent-red transition-colors">
            {title}
          </h3>
          <p className="text-sm text-graphite-500 leading-relaxed line-clamp-2">
            {description}
          </p>
        </div>

        {outcome && (
          <div className="pt-3 border-t border-canvas-border flex items-start gap-2 text-xs text-graphite-600">
            <CheckCircle2 className="w-3.5 h-3.5 text-accent-red shrink-0 mt-0.5" />
            <span className="line-clamp-2">{outcome}</span>
          </div>
        )}
      </div>
    </Link>
  );
}
