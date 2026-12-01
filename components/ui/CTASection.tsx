import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Container from './Container';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
  secondaryText?: string;
  secondaryHref?: string;
}

export default function CTASection({
  title = 'Ready to discuss your next fabrication project?',
  subtitle = 'Share your engineering drawings or tender specifications with our Sharjah estimation team for a structured technical proposal.',
  buttonText = 'Request a Quote',
  buttonHref = '/request-a-quote',
  secondaryText = 'Contact Sharjah Plant',
  secondaryHref = '/contact',
}: CTASectionProps) {
  return (
    <section className="py-16 sm:py-20 bg-graphite-800 border-b border-canvas-border-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-architectural-grid-dark opacity-40 pointer-events-none" />
      <Container size="lg" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-accent-red-light">
              Commercial &amp; Engineering Enquiries
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-tight leading-[1.15]">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-graphite-300 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3.5">
            <Link
              href={buttonHref}
              className="inline-flex items-center justify-center gap-2 bg-accent-red hover:bg-accent-red-hover text-white px-6 py-3.5 text-sm font-semibold tracking-tight transition-colors"
            >
              <span>{buttonText}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            {secondaryText && secondaryHref && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white border border-graphite-600 hover:border-white transition-colors"
              >
                {secondaryText}
              </Link>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
