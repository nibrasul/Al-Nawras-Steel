import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Badge from './Badge';
import { FadeIn } from './Motion';

interface SectionHeaderProps {
  index?: string;
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  description?: string;
  actionLink?: string;
  actionText?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeader({
  index,
  eyebrow,
  title,
  titleAccent,
  description,
  actionLink,
  actionText = 'VIEW ALL',
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  const isCentered = align === 'center';

  return (
    <FadeIn direction="up" className={`space-y-4 mb-12 sm:mb-16 ${className}`}>
      <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-industrial-border/60 pb-6 ${isCentered ? 'items-center text-center' : ''}`}>
        <div className={`space-y-3 max-w-3xl ${isCentered ? 'mx-auto' : ''}`}>
          {(index || eyebrow) && (
            <div className={`flex items-center gap-2.5 ${isCentered ? 'justify-center' : ''}`}>
              {index && <Badge variant="mono">[{index}]</Badge>}
              {eyebrow && <span className="text-xs font-mono font-bold text-industrial-red-bright uppercase tracking-widest">{eyebrow}</span>}
            </div>
          )}

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white font-mono leading-none">
            {title} {titleAccent && <span className="text-industrial-red">{titleAccent}</span>}
          </h2>

          {description && (
            <p className="text-sm sm:text-base text-industrial-muted leading-relaxed max-w-2xl font-sans pt-1">
              {description}
            </p>
          )}
        </div>

        {actionLink && (
          <div className="shrink-0 pt-2 sm:pt-0">
            <Link
              href={actionLink}
              className="inline-flex items-center gap-2 text-xs font-mono font-bold text-industrial-red-bright hover:text-white uppercase tracking-wider transition group"
            >
              <span>{actionText}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </FadeIn>
  );
}

