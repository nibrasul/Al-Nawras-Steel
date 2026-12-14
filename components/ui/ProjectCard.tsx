import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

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
      className="group bg-white border border-[#B9C2D3]/70 hover:border-[#001F5B] rounded-sm overflow-hidden flex flex-col justify-between transition-colors duration-200"
    >
      <div>
        <div className="relative h-56 w-full overflow-hidden bg-[#1D2330]">
          <Image
            src={resolvedImage}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001F5B]/80 via-[#001F5B]/20 to-transparent" />
          <div className="absolute top-3 left-3 flex items-center gap-2">
            {index && (
              <span className="bg-[#1D2330]/90 text-white font-mono text-[10px] font-semibold px-2 py-0.5 rounded-sm">
                {index}
              </span>
            )}
            <span className="bg-[#C8202F] text-white font-mono text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-sm">
              {category}
            </span>
          </div>
        </div>

        <div className="p-6 space-y-3">
          <h3 className="text-lg sm:text-xl font-extrabold text-[#001F5B] group-hover:text-[#C8202F] transition-colors font-display uppercase tracking-tight leading-snug">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-3 font-sans">
            {description}
          </p>
          {outcome && (
            <div className="pt-2 border-t border-[#E4E6EA] text-xs text-[#1D2330] font-sans line-clamp-2">
              <span className="font-mono font-semibold text-[#001F5B] uppercase text-[10px] mr-1.5">
                Outcome:
              </span>
              {outcome}
            </div>
          )}
        </div>
      </div>

      <div className="px-6 pb-5 pt-3 border-t border-[#E4E6EA] flex items-center justify-between text-xs font-display font-bold text-[#001F5B] group-hover:text-[#C8202F] uppercase tracking-wider transition-colors">
        <span>View Case Study</span>
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
