import React from 'react';
import Link from 'next/link';
import { Package, ArrowRight, Check } from 'lucide-react';
import Badge from './Badge';

interface ProductCardProps {
  slug: string;
  title: string;
  category: string;
  description: string;
  specifications?: string | null; // JSON string or text
}

export default function ProductCard({
  slug,
  title,
  category,
  description,
  specifications,
}: ProductCardProps) {
  let specsObj: Record<string, string> = {};
  if (specifications) {
    try {
      specsObj = JSON.parse(specifications);
    } catch (e) {
      // plain text fallback
    }
  }

  return (
    <div className="group bg-industrial-dark border border-industrial-border hover:border-industrial-red/60 rounded-lg p-6 flex flex-col justify-between transition-all duration-300 shadow-industrial-subtle hover:shadow-industrial">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded bg-industrial-surface border border-industrial-border group-hover:border-industrial-red text-industrial-red-bright flex items-center justify-center">
            <Package className="w-5 h-5" />
          </div>
          <Badge variant="red">{category}</Badge>
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-bold text-white group-hover:text-industrial-red-bright transition-colors font-mono uppercase tracking-tight">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-industrial-muted leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>

        {/* Specifications list if present */}
        {Object.keys(specsObj).length > 0 && (
          <div className="pt-3 border-t border-industrial-border/60 space-y-1">
            <div className="text-[10px] font-mono font-bold text-industrial-red-bright uppercase tracking-widest">
              PRODUCT SPECIFICATIONS
            </div>
            <div className="grid grid-cols-1 gap-1 pt-1">
              {Object.entries(specsObj).slice(0, 3).map(([key, val]) => (
                <div key={key} className="flex justify-between text-xs font-mono">
                  <span className="text-industrial-muted">{key}:</span>
                  <span className="text-gray-200 font-bold">{val}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="pt-6 border-t border-industrial-border/40 flex items-center justify-between gap-2">
        <Link
          href={`/products/${slug}`}
          className="text-xs font-mono font-bold text-industrial-muted hover:text-white uppercase tracking-wider transition flex items-center gap-1"
        >
          <span>SPECS SHEET</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        <Link
          href={`/request-a-quote?product=${encodeURIComponent(title)}`}
          className="bg-industrial-red hover:bg-industrial-red-hover text-white text-xs font-mono font-bold uppercase tracking-wider px-3 py-2 rounded transition shadow-sm"
        >
          REQUEST QUOTE
        </Link>
      </div>
    </div>
  );
}
