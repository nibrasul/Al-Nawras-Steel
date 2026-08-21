'use client';

import React from 'react';
import Container from './Container';
import Breadcrumbs from './Breadcrumbs';
import Badge from './Badge';
import Button from './Button';
import { FadeIn, ParallaxBox } from './Motion';

interface PageHeroProps {
  title: string;
  eyebrow?: string;
  description?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  badgeText?: string;
  bgImage?: string;
  showVideo?: boolean;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  stats?: Array<{ value: string; label: string }>;
}

export default function PageHero({
  title,
  eyebrow,
  description,
  breadcrumbs = [],
  badgeText,
  bgImage = '/images/hero-bg.jpg',
  showVideo = true,
  primaryCtaText = 'REQUEST A QUOTE',
  primaryCtaHref = '/request-a-quote',
  secondaryCtaText,
  secondaryCtaHref,
  stats,
}: PageHeroProps) {
  return (
    <section className="relative min-h-[55vh] flex items-center bg-industrial-black text-white overflow-hidden border-b border-industrial-border">
      {/* Background Industrial Image & Parallax Video */}
      <ParallaxBox offset={25} className="absolute inset-0 z-0">
        <img
          src={bgImage}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover filter brightness-[0.75] contrast-[1.08] saturate-[1.1] scale-105"
        />
        {showVideo && (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={bgImage}
            className="absolute inset-0 w-full h-full object-cover filter brightness-[0.7] opacity-25 mix-blend-screen scale-105"
          >
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-welder-working-with-sparks-42861-large.mp4"
              type="video/mp4"
            />
          </video>
        )}
      </ParallaxBox>

      {/* Gradient Vignette Overlays for High Legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-industrial-black/95 via-industrial-black/75 to-industrial-black/50 z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-industrial-black via-transparent to-industrial-black/50 z-10" />

      {/* Hero Content */}
      <Container size="lg" className="relative z-20 py-16 sm:py-24">
        <div className="max-w-3xl space-y-5">
          {breadcrumbs.length > 0 && (
            <FadeIn direction="up" delay={0.05}>
              <Breadcrumbs items={breadcrumbs} />
            </FadeIn>
          )}

          <FadeIn direction="up" delay={0.1}>
            <div className="flex items-center gap-3 pt-1">
              {badgeText && <Badge variant="mono">{badgeText}</Badge>}
              {eyebrow && (
                <span className="text-xs font-mono font-bold text-industrial-red-bright uppercase tracking-widest">
                  {eyebrow}
                </span>
              )}
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white font-mono uppercase tracking-tight leading-tight">
              {title}
            </h1>
          </FadeIn>

          {description && (
            <FadeIn direction="up" delay={0.3}>
              <p className="text-sm sm:text-lg text-gray-200 leading-relaxed max-w-3xl font-sans">
                {description}
              </p>
            </FadeIn>
          )}

          {/* Optional Micro Stats */}
          {stats && stats.length > 0 && (
            <FadeIn direction="up" delay={0.35}>
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-industrial-border/60 max-w-xl font-mono">
                {stats.map((s, idx) => (
                  <div key={idx}>
                    <div className="text-xl sm:text-2xl font-black text-white">{s.value}</div>
                    <div className="text-[10px] sm:text-xs text-industrial-red-bright font-bold uppercase mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
          )}

          {/* Action CTAs */}
          <FadeIn direction="up" delay={0.4} className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
            {primaryCtaHref && (
              <Button href={primaryCtaHref} variant="primary" size="md" showArrow className="w-full sm:w-auto text-center justify-center">
                {primaryCtaText}
              </Button>
            )}
            {secondaryCtaHref && secondaryCtaText && (
              <Button href={secondaryCtaHref} variant="secondary" size="md" className="w-full sm:w-auto text-center justify-center">
                {secondaryCtaText}
              </Button>
            )}
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}


