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
  imageUrl = '/images/hero-bg.jpg',
  capabilities = [],
  index,
}: IndustryCardProps) {
  const resolvedImage =
    !imageUrl || imageUrl.includes('unsplash.com') ? '/images/hero-bg.jpg' : imageUrl;

  return (
    <Link
      href={`/industries/${slug}`}
      className="group relative bg-white border border-gray-200 hover:border-[#C8202F] rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-xl"
    >
      {/* Background Image Container */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-gray-100">
        <Image
          src={resolvedImage}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 20vw"
          className="object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Red Icon Badge */}
        <div className="absolute -bottom-4 left-6 z-10 w-10 h-10 rounded-lg bg-white border border-gray-200 text-[#C8202F] flex items-center justify-center shadow-md group-hover:bg-[#C8202F] group-hover:text-white transition-colors duration-300">
          <ArrowUpRight className="w-5 h-5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-6 pt-7 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="text-lg font-black text-gray-900 group-hover:text-[#C8202F] transition-colors font-mono uppercase tracking-tight">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 line-clamp-2 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-gray-100 text-xs font-mono font-bold text-[#C8202F] uppercase tracking-wider">
          <span>EXPLORE SECTOR</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </div>
    </Link>
  );
}
