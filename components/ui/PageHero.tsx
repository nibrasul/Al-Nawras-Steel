'use client';

import React from 'react';
import Container from './Container';
import Breadcrumbs from './Breadcrumbs';
import Badge from './Badge';
import Button from './Button';
import { FadeIn, ParallaxBox } from './Motion';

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
  badgeText,
  bgImage = '/images/hero-bg.jpg',
  showVideo = true,
  videoUrl = '/videos/steel.mp4',
  primaryCtaText = 'REQUEST A QUOTE',
  primaryCtaHref = '/request-a-quote',
  secondaryCtaText,
  secondaryCtaHref,
  stats,
}: PageHeroProps) {
  // Split title if subtitle is not explicitly passed
  let mainTitle = title;
  let accentTitle = subtitle || '';

  if (!subtitle && title.includes(' FABRICATION SOLUTIONS')) {
    const parts = title.split(' FABRICATION SOLUTIONS');
    mainTitle = parts[0];
    accentTitle = 'FABRICATION SOLUTIONS';
  }

  return (
    <section className="relative min-h-[65vh] flex items-center bg-[#07090D] text-white overflow-hidden border-b border-gray-800 font-sans">
      {/* Background Image & Video Overlay */}
      <ParallaxBox offset={25} className="absolute inset-0 z-0">
        <img
          src={bgImage}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover filter brightness-[0.7] contrast-[1.1] scale-105"
        />
        {showVideo && (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={bgImage}
            className="absolute inset-0 w-full h-full object-cover filter brightness-[0.75] opacity-60 scale-105"
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        )}
      </ParallaxBox>

      {/* Gradient Vignette Overlays for High Legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#07090D]/95 via-[#07090D]/75 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#07090D] via-transparent to-[#07090D]/40 z-10" />

      {/* Hero Content */}
      <Container size="lg" className="relative z-20 py-16 sm:py-24">
        <div className="max-w-4xl space-y-5">
          {breadcrumbs.length > 0 && (
            <FadeIn direction="up" delay={0.05}>
              <Breadcrumbs items={breadcrumbs} />
            </FadeIn>
          )}

          <FadeIn direction="up" delay={0.1}>
            <div className="flex items-center gap-2.5 pt-1 font-mono">
              {badgeText && (
                <span className="bg-[#DC2626] text-white font-mono font-bold text-[10px] uppercase px-2.5 py-1 rounded">
                  [{badgeText}]
                </span>
              )}
              {eyebrow && (
                <span className="text-xs font-mono font-bold text-[#EF4444] uppercase tracking-widest">
                  {eyebrow}
                </span>
              )}
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white font-mono uppercase tracking-tight leading-[1.05]">
              {mainTitle}
              {accentTitle && (
                <>
                  <br />
                  <span className="text-[#DC2626]">{accentTitle}</span>
                </>
              )}
            </h1>
          </FadeIn>

          {description && (
            <FadeIn direction="up" delay={0.3}>
              <p className="text-sm sm:text-lg text-gray-300 leading-relaxed max-w-3xl font-sans">
                {description}
              </p>
            </FadeIn>
          )}

          {/* Optional Micro Stats */}
          {stats && stats.length > 0 && (
            <FadeIn direction="up" delay={0.35}>
              <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-gray-800/80 max-w-xl font-mono">
                {stats.map((s, idx) => (
                  <div key={idx}>
                    <div className="text-2xl sm:text-3xl font-black text-white">{s.value}</div>
                    <div className="text-[10px] sm:text-xs text-[#EF4444] font-bold uppercase mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
          )}

          {/* Action CTAs */}
          <FadeIn direction="up" delay={0.4} className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            {primaryCtaHref && (
              <Button href={primaryCtaHref} variant="primary" size="lg" showArrow className="bg-[#DC2626] hover:bg-[#B91C1C] text-white">
                {primaryCtaText}
              </Button>
            )}
            {secondaryCtaHref && secondaryCtaText && (
              <Button href={secondaryCtaHref} variant="secondary" size="lg" className="border-gray-600 text-white hover:bg-white/10">
                {secondaryCtaText}
              </Button>
            )}
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}


