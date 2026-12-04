'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, ShieldCheck, ArrowUpRight, ArrowUp } from 'lucide-react';
import CTASection from '../ui/CTASection';

export default function Footer() {
  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-graphite-900 text-white border-t border-canvas-border-dark">
      <CTASection />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
        {/* Col 1: Brand & Certifications */}
        <div className="lg:col-span-4 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white text-graphite-900 flex items-center justify-center font-mono font-bold text-sm tracking-tighter">
              AN
            </div>
            <div>
              <div className="text-base font-bold text-white tracking-tight">Al Nawras Steel</div>
              <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-graphite-400">
                Middle East FZC • Est. 1986
              </div>
            </div>
          </div>

          <p className="text-sm text-graphite-300 leading-relaxed max-w-sm">
            ISO-certified heavy steel fabrication and engineering contractor in Hamriyah Free Zone, Sharjah, UAE, serving Oil &amp; Gas, Marine Engineering, Steel Structures, and Heavy Industrial Manufacturing.
          </p>

          <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px]">
            <span className="inline-flex items-center gap-1.5 bg-graphite-800 border border-canvas-border-dark text-graphite-200 px-2.5 py-1">
              <ShieldCheck className="w-3.5 h-3.5 text-accent-red-light" /> ISO 9001:2015
            </span>
            <span className="inline-flex items-center gap-1.5 bg-graphite-800 border border-canvas-border-dark text-graphite-200 px-2.5 py-1">
              <ShieldCheck className="w-3.5 h-3.5 text-accent-red-light" /> ISO 14001:2015
            </span>
            <span className="inline-flex items-center gap-1.5 bg-graphite-800 border border-canvas-border-dark text-graphite-200 px-2.5 py-1">
              <ShieldCheck className="w-3.5 h-3.5 text-accent-red-light" /> ISO 45001:2018
            </span>
          </div>
        </div>

        {/* Col 2: Navigation */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-[11px] font-mono uppercase tracking-[0.15em] text-graphite-400 pb-2 border-b border-canvas-border-dark">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-sm text-graphite-300">
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/industries" className="hover:text-white transition-colors">
                Industries
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white transition-colors">
                Services
              </Link>
            </li>
            <li>
              <Link href="/case-studies" className="hover:text-white transition-colors">
                Case Studies
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-white transition-colors">
                Blog Articles
              </Link>
            </li>
            <li>
              <Link href="/insights" className="hover:text-white transition-colors">
                Insights
              </Link>
            </li>
            <li>
              <Link href="/request-a-quote" className="hover:text-white transition-colors inline-flex items-center gap-1 text-white font-medium">
                Request a Quote <ArrowUpRight className="w-3.5 h-3.5 text-accent-red-light" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Capabilities */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-[11px] font-mono uppercase tracking-[0.15em] text-graphite-400 pb-2 border-b border-canvas-border-dark">
            Core Capabilities
          </h4>
          <ul className="space-y-2.5 text-sm text-graphite-300">
            <li>
              <Link href="/services/substructure-mast-manufacturing" className="hover:text-white transition-colors">
                Substructure Masts (PSL 1)
              </Link>
            </li>
            <li>
              <Link href="/services/mud-tank-systems" className="hover:text-white transition-colors">
                Mud Tank Systems
              </Link>
            </li>
            <li>
              <Link href="/services/piping-solutions" className="hover:text-white transition-colors">
                High-Pressure Piping
              </Link>
            </li>
            <li>
              <Link href="/services/steel-structure-fabrication-erection" className="hover:text-white transition-colors">
                Steel Structure Fabrication
              </Link>
            </li>
            <li>
              <Link href="/services/cnc-plasma-cutting" className="hover:text-white transition-colors">
                CNC Plasma Cutting
              </Link>
            </li>
            <li>
              <Link href="/services/blasting-and-painting" className="hover:text-white transition-colors">
                In-House Blasting &amp; Painting
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Sharjah Plant */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-[11px] font-mono uppercase tracking-[0.15em] text-graphite-400 pb-2 border-b border-canvas-border-dark">
            Sharjah Plant
          </h4>
          <div className="space-y-3.5 text-sm text-graphite-300">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-accent-red-light shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-white">Al Nawras Steel ME FZC</p>
                <p className="text-xs text-graphite-400 mt-0.5">
                  P.O. Box 41702, Hamriyah Free Zone
                  <br />
                  Plot 1L-28,29 — Sharjah, UAE
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-accent-red-light shrink-0 mt-1" />
              <div className="text-xs space-y-0.5 font-mono">
                <a href="tel:+97165277885" className="hover:text-white block">
                  +971 6 527 7885
                </a>
                <a href="tel:+971506344624" className="hover:text-white block text-graphite-400">
                  +971 50 634 4624
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-accent-red-light shrink-0" />
              <a href="mailto:admin@alnawrassteel.com" className="text-xs font-mono hover:text-white">
                admin@alnawrassteel.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-canvas-border-dark bg-graphite-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-graphite-400">
          <p>© {new Date().getFullYear()} Al Nawras Steel Middle East FZC. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link href="/admin" className="hover:text-white transition-colors">
              Admin Portal
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 bg-graphite-800 hover:bg-accent-red text-white border border-canvas-border-dark transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
