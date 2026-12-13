'use client';

import React from 'react';
import Link from 'next/link';
import { FileText, Download, ArrowRight } from 'lucide-react';
import Badge from './Badge';
import { trackLinkedInConversion } from '@/lib/linkedin/tracking';

interface ArticleCardProps {
  quarter?: string;
  year?: number;
  title: string;
  pdfUrl?: string;
  highlights?: string | null;
}

export default function ArticleCard({
  quarter = 'Q3',
  year = 2026,
  title,
  pdfUrl = '#',
  highlights,
}: ArticleCardProps) {
  const handleDownload = () => {
    trackLinkedInConversion({
      eventName: 'gated_download',
      customData: { title, quarter, year },
    });
  };

  return (
    <div className="bg-industrial-dark border border-industrial-border hover:border-industrial-red/50 rounded-lg p-6 flex flex-col justify-between space-y-4 transition-all duration-300 group">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="w-9 h-9 rounded bg-industrial-surface border border-industrial-border text-industrial-red-bright flex items-center justify-center">
            <FileText className="w-4 h-4" />
          </div>
          <Badge variant="mono">{quarter} {year}</Badge>
        </div>

        <h3 className="text-lg font-bold text-white group-hover:text-industrial-red-bright transition-colors font-mono leading-snug">
          {title}
        </h3>

        {highlights && (
          <p className="text-xs text-industrial-muted leading-relaxed line-clamp-3">
            {highlights}
          </p>
        )}
      </div>

      <div className="pt-4 border-t border-industrial-border/60">
        <a
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleDownload}
          className="inline-flex items-center gap-2 bg-industrial-surface hover:bg-industrial-red text-gray-200 hover:text-white border border-industrial-border text-xs font-mono font-bold uppercase tracking-wider px-4 py-2.5 rounded transition w-full justify-center"
        >
          <Download className="w-3.5 h-3.5" />
          <span>DOWNLOAD NEWSLETTER (PDF)</span>
        </a>
      </div>
    </div>
  );
}

