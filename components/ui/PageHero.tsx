import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Container from './Container';
import Breadcrumbs from './Breadcrumbs';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface StatItem {
  value: string;
  label: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  description?: string;
  badgeText?: string;
  bgImage?: string;
  videoUrl?: string;
  showVideo?: boolean;
  theme?: 'light' | 'dark';
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  stats?: StatItem[];
  breadcrumbs?: BreadcrumbItem[];
}

export default function PageHero({
  title,
  subtitle,
  eyebrow,
  description,
  badgeText,
  videoUrl,
  showVideo = false,
  theme = 'light',
  primaryCtaText,
  primaryCtaHref,
  secondaryCtaText,
  secondaryCtaHref,
  stats,
  breadcrumbs = [],
}: PageHeroProps) {
  const isDark = theme === 'dark' || (showVideo && Boolean(videoUrl));
  const fullTitle = subtitle ? `${title} — ${subtitle}` : title;

  return (
    <section
      className={`relative overflow-hidden border-b ${
        isDark
          ? 'bg-graphite-900 text-white border-canvas-border-dark'
          : 'bg-canvas-warm text-graphite-900 border-canvas-border'
      }`}
    >
      {/* Video Backdrop ONLY when a specific sector videoUrl is provided */}
      {showVideo && videoUrl ? (
        <>
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-graphite-950/95 via-graphite-900/80 to-graphite-900/50" />
        </>
      ) : (
        <div
          className={`absolute inset-0 pointer-events-none ${
            isDark ? 'bg-architectural-grid-dark opacity-70' : 'bg-architectural-grid opacity-80'
          }`}
        />
      )}

      <Container size="lg" className="relative z-10 py-14 sm:py-20 lg:py-24">
        <div className="max-w-4xl space-y-6">
          {breadcrumbs.length > 0 && (
            <div className="text-xs">
              <Breadcrumbs items={breadcrumbs} />
            </div>
          )}

          {(badgeText || eyebrow) && (
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
              {badgeText && (
                <span className="px-2.5 py-1 bg-accent-red text-white font-semibold">
                  {badgeText}
                </span>
              )}
              {eyebrow && (
                <span className={isDark ? 'text-graphite-300' : 'text-graphite-500'}>
                  {eyebrow}
                </span>
              )}
            </div>
          )}

          <h1
            className={`text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.08] ${
              isDark ? 'text-white' : 'text-graphite-900'
            }`}
          >
            {fullTitle}
          </h1>

          {description && (
            <p
              className={`text-base sm:text-lg leading-relaxed max-w-2xl ${
                isDark ? 'text-graphite-300' : 'text-graphite-500'
              }`}
            >
              {description}
            </p>
          )}

          {(primaryCtaHref || secondaryCtaHref) && (
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              {primaryCtaHref && primaryCtaText && (
                <Link
                  href={primaryCtaHref}
                  className="inline-flex items-center gap-2 bg-accent-red hover:bg-accent-red-hover text-white px-6 py-3 text-sm font-semibold tracking-tight transition-colors"
                >
                  <span>{primaryCtaText}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              )}
              {secondaryCtaHref && secondaryCtaText && (
                <Link
                  href={secondaryCtaHref}
                  className={`inline-flex items-center px-6 py-3 text-sm font-semibold border transition-colors ${
                    isDark
                      ? 'border-graphite-600 text-white hover:border-white'
                      : 'border-canvas-border bg-white text-graphite-900 hover:border-graphite-900'
                  }`}
                >
                  {secondaryCtaText}
                </Link>
              )}
            </div>
          )}

          {stats && stats.length > 0 && (
            <div
              className={`pt-8 mt-4 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 border-t max-w-3xl ${
                isDark ? 'border-canvas-border-dark' : 'border-canvas-border'
              }`}
            >
              {stats.map((s, idx) => (
                <div key={idx} className="min-w-0">
                  <div
                    className={`text-lg sm:text-xl font-semibold tracking-tight font-mono ${
                      isDark ? 'text-white' : 'text-graphite-900'
                    }`}
                  >
                    {s.value}
                  </div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-graphite-400 mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
