import React from 'react';
import Container from './Container';
import Button from './Button';
import Badge from './Badge';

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
  subtitle = "Let's build something stronger together. Submit your engineering drawings or project specifications to our Sharjah team for a detailed technical proposal.",
  buttonText = 'REQUEST A QUOTE',
  buttonHref = '/request-a-quote',
  secondaryText = 'CONTACT ENGINEERING TEAM',
  secondaryHref = '/contact',
}: CTASectionProps) {
  return (
    <section className="py-16 sm:py-24 bg-industrial-dark border-y border-industrial-border relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-industrial-red/60 to-transparent" />

      <Container size="lg" className="relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Badge variant="mono">[CONVERSION LAYER]</Badge>

          <h2 className="text-3xl sm:text-5xl font-black text-white font-mono uppercase tracking-tight leading-tight">
            {title}
          </h2>

          <p className="text-sm sm:text-base text-industrial-muted leading-relaxed max-w-2xl mx-auto font-sans">
            {subtitle}
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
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
