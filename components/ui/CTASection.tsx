import React from 'react';
import Container from './Container';
import Button from './Button';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
  secondaryText?: string;
  secondaryHref?: string;
}

export default function CTASection({
  title = 'HAVE A HEAVY FABRICATION PROJECT IN MIND?',
  subtitle = 'Submit your fabrication drawings, material specifications, or project scope to our Sharjah engineering department for a formal technical quotation.',
  buttonText = 'REQUEST A QUOTE',
  buttonHref = '/request-a-quote',
  secondaryText = 'CONTACT ENGINEERING TEAM',
  secondaryHref = '/contact',
}: CTASectionProps) {
  return (
    <section className="py-16 sm:py-20 bg-[#001F5B] text-white border-t border-white/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-brand-gradient-bar" />

      <Container size="lg" className="relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-[#C8202F]" />
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#B9C2D3]">
                HAMRIYAH FREE ZONE • SHARJAH, UAE
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-display uppercase tracking-tight leading-tight">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-[#E4E6EA] leading-relaxed font-sans">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Button href={buttonHref} variant="primary" size="lg" showArrow>
              {buttonText}
            </Button>
            {secondaryText && secondaryHref && (
              <Button href={secondaryHref} variant="secondary" size="lg">
                {secondaryText}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
