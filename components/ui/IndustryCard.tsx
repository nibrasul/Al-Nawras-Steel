import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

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
  imageUrl = '/images/hero-bg.jpg',
  index,
}: IndustryCardProps) {
  const resolvedImage =
    !imageUrl || imageUrl.includes('unsplash.com') ? '/images/hero-bg.jpg' : imageUrl;

  return (
    <Link
      href={`/industries/${slug}`}
      className="group bg-white border border-[#B9C2D3]/70 hover:border-[#001F5B] rounded-sm overflow-hidden flex flex-col justify-between transition-colors duration-200"
    >
      <div>
        <div className="relative h-48 w-full overflow-hidden bg-[#1D2330]">
          <Image
            src={resolvedImage}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001F5B]/75 via-[#001F5B]/20 to-transparent" />
          {index && (
            <span className="absolute top-3 left-3 bg-[#001F5B] text-white font-mono text-[10px] font-semibold tracking-widest px-2 py-0.5 rounded-sm">
              {index}
            </span>
          )}
        </div>

        <div className="p-5 sm:p-6 space-y-2.5">
          <h3 className="text-base sm:text-lg font-extrabold text-[#001F5B] group-hover:text-[#C8202F] transition-colors font-display uppercase tracking-tight leading-snug">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-3 font-sans">
            {description}
          </p>
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#E4E6EA] flex items-center justify-between text-xs font-display font-bold text-[#001F5B] group-hover:text-[#C8202F] uppercase tracking-wider transition-colors">
        <span>Explore Sector</span>
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
