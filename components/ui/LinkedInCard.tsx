import React from 'react';
import { Linkedin, ArrowUpRight, Star } from 'lucide-react';
import Badge from './Badge';

interface LinkedInCardProps {
  author: string;
  position: string;
  postExcerpt: string;
  publishedDate: Date | string;
  postUrl: string;
  imageUrl?: string | null;
  category?: string | null;
  featured?: boolean;
}

export default function LinkedInCard({
  author,
  position,
  postExcerpt,
  publishedDate,
  postUrl,
  imageUrl,
  category,
  featured,
}: LinkedInCardProps) {
  const formattedDate = new Date(publishedDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="bg-industrial-dark border border-industrial-border hover:border-industrial-red/50 rounded-lg p-6 flex flex-col justify-between space-y-4 transition-all duration-300 group shadow-industrial-subtle relative overflow-hidden">
      {featured && (
        <div className="absolute top-0 right-0 bg-industrial-red text-white text-[9px] font-mono font-bold px-2 py-0.5 uppercase tracking-wider flex items-center gap-1 rounded-bl">
          <Star className="w-2.5 h-2.5 fill-white" /> FEATURED
        </div>
      )}

      <div className="space-y-4">
        {/* Header Metadata */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-industrial-surface border border-industrial-red/50 text-white font-mono font-bold flex items-center justify-center text-xs shrink-0">
              {author.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="text-sm font-bold text-white font-mono">{author}</div>
              <div className="text-[10px] text-industrial-red-bright font-mono uppercase">{position}</div>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-mono text-industrial-muted block">{formattedDate}</span>
            {category && <Badge variant="mono" className="mt-1">{category.toUpperCase()}</Badge>}
          </div>
        </div>

        {/* Optional Image Thumbnail */}
        {imageUrl && (
          <div className="w-full h-40 rounded overflow-hidden border border-industrial-border">
            <img src={imageUrl} alt={author} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
        )}

        {/* Excerpt */}
        <p className="text-xs sm:text-sm text-gray-300 italic leading-relaxed font-sans">
          &ldquo;{postExcerpt}&rdquo;
        </p>
      </div>

      {/* Footer Read Link */}
      <div className="pt-4 border-t border-industrial-border">
        <a
          href={postUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-mono font-bold text-industrial-red-bright hover:text-white uppercase tracking-wider transition group"
        >
          <Linkedin className="w-4 h-4 text-[#0A66C2]" />
          <span>READ ON LINKEDIN</span>
          <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>
    </div>
  );
}

