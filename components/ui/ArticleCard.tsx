import React from 'react';
import { FileText, Download } from 'lucide-react';

interface ArticleCardProps {
  quarter: string;
  year: number;
  title: string;
  pdfUrl: string;
  highlights?: string | null;
}

export default function ArticleCard({
  quarter,
  year,
  title,
  pdfUrl,
  highlights,
}: ArticleCardProps) {
  return (
    <div className="bg-white border border-canvas-border p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:border-graphite-900 transition-colors">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono uppercase tracking-[0.15em] px-2.5 py-1 bg-canvas-warm border border-canvas-border text-graphite-900 font-semibold">
            {quarter} {year}
          </span>
          <FileText className="w-4 h-4 text-graphite-400" />
        </div>
        <h3 className="text-xl font-semibold tracking-tight text-graphite-900">{title}</h3>
        {highlights && (
          <p className="text-sm text-graphite-500 leading-relaxed">{highlights}</p>
        )}
      </div>

      <div className="pt-4 border-t border-canvas-border">
        <a
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold text-graphite-900 hover:text-accent-red transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Download Newsletter PDF</span>
        </a>
      </div>
    </div>
  );
}
