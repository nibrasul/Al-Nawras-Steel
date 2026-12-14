'use client';

import React, { useEffect } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[App Error Boundary]:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-white text-[#1D2330] font-sans flex flex-col justify-between">
      <Header />

      <main className="py-20 sm:py-28 bg-[#F5F7FA] border-b border-[#B9C2D3]/50 flex-1 flex items-center">
        <Container size="md">
          <div className="bg-white border border-[#B9C2D3]/70 rounded-sm p-8 sm:p-12 space-y-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-brand-gradient-bar" />

            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-[#C8202F]" />
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#C8202F]">
                SYSTEM ERROR • TEMPORARY FAULT
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-tight text-[#001F5B]">
              SOMETHING WENT WRONG
            </h1>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl font-sans">
              An unexpected error occurred while loading this page. You can retry loading the page or return to the homepage.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Button onClick={() => reset()} variant="primary" size="md">
                Try Again
              </Button>
              <Button href="/" variant="navy" size="md" showArrow>
                Return to Homepage
              </Button>
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
