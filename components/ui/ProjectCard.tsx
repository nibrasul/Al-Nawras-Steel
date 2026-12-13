import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Badge from './Badge';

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
  const fallbackImage = '/images/hero-bg.jpg';

  const resolvedImage =
    !imageUrl || imageUrl.includes('unsplash.com') ? fallbackImage : imageUrl;

  return (
    <Link
      href={`/case-studies/${slug}`}
      className="group relative bg-industrial-dark border border-industrial-border hover:border-industrial-red/60 rounded-lg overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-industrial-subtle hover:shadow-industrial"
    >
      {/* Project Image Banner */}
      <div className="relative h-52 sm:h-60 w-full overflow-hidden bg-industrial-surface">
        <Image
          src={resolvedImage}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transform group-hover:scale-105 transition-transform duration-500 filter brightness-90 group-hover:brightness-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-industrial-dark via-industrial-dark/50 to-transparent" />

        {/* Category Badge & Index */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
          {index && <Badge variant="mono">[{index}]</Badge>}
          <Badge variant="red">{category}</Badge>
        </div>

        {/* Action Icon */}
        <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded bg-industrial-dark/80 border border-industrial-border group-hover:border-industrial-red group-hover:bg-industrial-red text-white flex items-center justify-center transition-all">
          <ArrowUpRight className="w-5 h-5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-white group-hover:text-industrial-red-bright transition-colors font-mono uppercase tracking-tight">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-industrial-muted line-clamp-2 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Verified Outcome Metric line if present */}
        {outcome && (
          <div className="pt-3 border-t border-industrial-border/60 flex items-center gap-2 text-xs font-mono text-gray-300">
            <CheckCircle2 className="w-4 h-4 text-industrial-red-bright shrink-0" />
            <span className="text-industrial-muted line-clamp-1">{outcome}</span>
          </div>
        )}

        <div className="pt-2 flex items-center gap-1 text-xs font-mono font-bold text-industrial-red-bright group-hover:text-white uppercase tracking-wider transition">
          <span>READ CASE STUDY</span>
          <span>→</span>
        </div>
      </div>
    </Link>
  );
}
