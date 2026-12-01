import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface SectionHeaderProps {
  index?: string;
  eyebrow: string;
  title: string;
  titleAccent?: string;
  description?: string;
  actionText?: string;
  actionHref?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export default function SectionHeader({
  index,
  eyebrow,
  title,
  titleAccent,
  description,
  actionText,
  actionHref,
  align = 'left',
  theme = 'light',
  className = '',
}: SectionHeaderProps) {
  const isDark = theme === 'dark';

  return (
    <div
      className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 ${
        align === 'center' ? 'text-center md:flex-col md:items-center' : ''
      } ${className}`}
    >
      <div className="max-w-2xl space-y-3">
        <div className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.16em]">
          {index && <span className="text-accent-red font-semibold">{index}</span>}
          {index && <span className={isDark ? 'text-graphite-600' : 'text-graphite-300'}>/</span>}
          <span className={isDark ? 'text-graphite-300' : 'text-graphite-500'}>{eyebrow}</span>
        </div>

        <h2
          className={`text-2xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] ${
            isDark ? 'text-white' : 'text-graphite-900'
          }`}
        >
          {title}{' '}
          {titleAccent && <span className="text-accent-red">{titleAccent}</span>}
        </h2>

        {description && (
          <p
            className={`text-sm sm:text-base leading-relaxed ${
              isDark ? 'text-graphite-300' : 'text-graphite-500'
            }`}
          >
            {description}
          </p>
        )}
      </div>

      {actionText && actionHref && (
        <Link
          href={actionHref}
          className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider shrink-0 transition-colors ${
            isDark
              ? 'text-white hover:text-accent-red-light'
              : 'text-graphite-900 hover:text-accent-red'
          }`}
        >
          <span>{actionText}</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}
