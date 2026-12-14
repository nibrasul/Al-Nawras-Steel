'use client';

import React from 'react';
import Container from './Container';
import Breadcrumbs from './Breadcrumbs';
import Button from './Button';
import { FadeIn } from './Motion';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  description?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  badgeText?: string;
  bgImage?: string;
  showVideo?: boolean;
  videoUrl?: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  stats?: Array<{ value: string; label: string }>;
}

export default function PageHero({
  title,
  subtitle,
  eyebrow,
  description,
  breadcrumbs = [],
  bgImage = '/images/hero-bg.jpg',
  showVideo = true,
  videoUrl = '/videos/steel.mp4',
  primaryCtaText = 'REQUEST A QUOTE',
  primaryCtaHref = '/request-a-quote',
  secondaryCtaText,
  secondaryCtaHref,
  stats,
}: PageHeroProps) {
  let mainTitle = title;
  let accentTitle = subtitle || '';

  if (!subtitle && title.includes(' FABRICATION SOLUTIONS')) {
    const parts = title.split(' FABRICATION SOLUTIONS');
    mainTitle = parts[0];
    accentTitle = 'FABRICATION SOLUTIONS';
  }

  return (
    <section className="relative min-h-[54vh] flex items-center bg-[#001F5B] text-white overflow-hidden border-b border-[#001F5B]">
      {/* Background Media — Single Clean Layer */}
      <div className="absolute inset-0 z-0">
        {showVideo ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={bgImage}
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        ) : (
          <img
            src={bgImage}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
      </div>

      {/* Authoritative Nawras Navy Shadow Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#001F5B]/95 via-[#001F5B]/78 to-[#001F5B]/45 z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#001F5B]/85 via-transparent to-[#001F5B]/55 z-10" />

      {/* Hero Content */}
      <Container size="lg" className="relative z-20 py-14 sm:py-20">
        <div className="max-w-4xl space-y-5">
          {breadcrumbs.length > 0 && (
            <FadeIn direction="up" delay={0.04}>
              <Breadcrumbs items={breadcrumbs} />
            </FadeIn>
          )}

          {eyebrow && (
            <FadeIn direction="up" delay={0.08}>
              <div className="flex items-center gap-3 pt-1">
                <span className="w-8 h-0.5 bg-[#C8202F]" />
                <span className="text-xs font-mono font-semibold text-[#E4E6EA] uppercase tracking-widest">
                  {eyebrow}
                </span>
              </div>
            </FadeIn>
          )}

          <FadeIn direction="up" delay={0.14}>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white font-display uppercase tracking-tight leading-[1.06]">
              {mainTitle}{' '}
              {accentTitle && (
                <span className="text-[#B9C2D3] block sm:inline">{accentTitle}</span>
              )}
            </h1>
          </FadeIn>

          {description && (
            <FadeIn direction="up" delay={0.2}>
              <p className="text-sm sm:text-lg text-[#E4E6EA] leading-relaxed max-w-2xl font-sans">
                {description}
              </p>
            </FadeIn>
          )}

          {stats && stats.length > 0 && (
            <FadeIn direction="up" delay={0.24}>
              <div className="pt-4 grid grid-cols-3 gap-6 max-w-xl border-t border-white/15">
                {stats.map((st, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <div className="text-xl sm:text-2xl font-extrabold text-white font-display">
                      {st.value}
                    </div>
                    <div className="text-[11px] text-[#B9C2D3] font-mono uppercase tracking-wider">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          )}

          {(primaryCtaText || secondaryCtaText) && (
            <FadeIn direction="up" delay={0.28}>
              <div className="pt-3 flex flex-wrap items-center gap-3.5">
                {primaryCtaText && primaryCtaHref && (
                  <Button href={primaryCtaHref} variant="primary" size="md" showArrow>
                    {primaryCtaText}
                  </Button>
                )}
                {secondaryCtaText && secondaryCtaHref && (
                  <Button href={secondaryCtaHref} variant="secondary" size="md">
                    {secondaryCtaText}
                  </Button>
                )}
              </div>
            </FadeIn>
          )}
        </div>
      </Container>
    </section>
  );
}
