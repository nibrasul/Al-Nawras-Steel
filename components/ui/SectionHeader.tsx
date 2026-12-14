import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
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
  theme?: 'light' | 'dark';
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  titleAccent,
  description,
  actionLink,
  actionText = 'VIEW ALL',
  align = 'left',
  theme = 'light',
  className = '',
}: SectionHeaderProps) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <FadeIn direction="up" className={`mb-10 sm:mb-14 ${className}`}>
      <div
        className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b pb-6 ${
          isDark ? 'border-white/15' : 'border-[#B9C2D3]/60'
        } ${isCentered ? 'items-center text-center' : ''}`}
      >
        <div className={`space-y-2.5 max-w-3xl ${isCentered ? 'mx-auto' : ''}`}>
          {eyebrow && (
            <div className={`flex items-center gap-3 ${isCentered ? 'justify-center' : ''}`}>
              <span className="w-6 h-0.5 bg-[#C8202F]" />
              <span
                className={`text-xs font-mono font-semibold uppercase tracking-widest ${
                  isDark ? 'text-[#E4E6EA]' : 'text-[#C8202F]'
                }`}
              >
                {eyebrow}
              </span>
            </div>
          )}

          <h2
            className={`text-2xl sm:text-4xl font-extrabold uppercase tracking-tight font-display leading-tight ${
              isDark ? 'text-white' : 'text-[#001F5B]'
            }`}
          >
            {title}{' '}
            {titleAccent && (
              <span className={isDark ? 'text-[#E4E6EA]' : 'text-[#C8202F]'}>
                {titleAccent}
              </span>
            )}
          </h2>

          {description && (
            <p
              className={`text-sm sm:text-base leading-relaxed max-w-2xl font-sans ${
                isDark ? 'text-[#B9C2D3]' : 'text-[#475569]'
              }`}
            >
              {description}
            </p>
          )}
        </div>

        {actionLink && (
          <div className="shrink-0 pt-2 sm:pt-0">
            <Link
              href={actionLink}
              className={`inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-wider transition group ${
                isDark
                  ? 'text-white hover:text-[#B9C2D3]'
                  : 'text-[#001F5B] hover:text-[#C8202F]'
              }`}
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
