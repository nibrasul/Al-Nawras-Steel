'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Phone,
  Mail,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';

const INDUSTRIES_MENU = [
  {
    slug: 'oil-gas',
    label: 'Oil & Gas',
    desc: 'PSL 1 substructure masts, mud tank systems, and high-pressure piping.',
  },
  {
    slug: 'marine',
    label: 'Marine Engineering',
    desc: 'Offshore structural frames, skids, and SA 2.5 marine protective coatings.',
  },
  {
    slug: 'civil-engineering',
    label: 'Steel Structures',
    desc: 'Structural detailing, plant steelwork fabrication, and onsite erection.',
  },
  {
    slug: 'industrial',
    label: 'Heavy Industrial Machine Manufacturing',
    desc: 'CNC plasma cutting, plant machinery frames, and custom skid assemblies.',
  },
];

const SERVICES_MENU = [
  { slug: 'preparation-of-fabrication-drawings', label: 'Fabrication Drawings & Detailing' },
  { slug: 'substructure-mast-manufacturing', label: 'Substructure Masts (PSL 1)' },
  { slug: 'mud-tank-systems', label: 'Mud Tank Systems' },
  { slug: 'piping-solutions', label: 'Piping Solutions' },
  { slug: 'steel-structure-fabrication-erection', label: 'Steel Structure Fabrication & Erection' },
  { slug: 'cnc-plasma-cutting', label: 'CNC Plasma Cutting & Machining' },
  { slug: 'blasting-and-painting', label: 'In-House Blasting & Painting' },
];

export default function Header() {
  const pathname = usePathname() || '/';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<'industries' | 'services' | null>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileSubmenu(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navLinkClass = (href: string) =>
    `relative py-2 text-[13px] font-medium tracking-tight transition-colors ${
      isActive(href)
        ? 'text-graphite-900 font-semibold'
        : 'text-graphite-500 hover:text-graphite-900'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-canvas-border">
      {/* Slim Corporate Metadata Bar */}
      <div className="hidden md:block bg-graphite-900 text-graphite-300 border-b border-canvas-border-dark">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-9 flex items-center justify-between text-[11px] font-mono">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-white/90">
              <ShieldCheck className="w-3.5 h-3.5 text-accent-red-light shrink-0" />
              <span>ISO 9001:2015 • ISO 14001:2015 • ISO 45001:2018</span>
            </span>
            <span className="text-graphite-600">|</span>
            <span className="text-graphite-300">Est. 1986 • Hamriyah Free Zone, Sharjah, UAE</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="tel:+97165277885" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-3 h-3 text-accent-red-light" />
              <span>+971 6 527 7885</span>
            </a>
            <a href="mailto:admin@alnawrassteel.com" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="w-3 h-3 text-accent-red-light" />
              <span>admin@alnawrassteel.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4">
        {/* Brand Mark */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-9 h-9 bg-graphite-900 group-hover:bg-accent-red text-white flex items-center justify-center font-mono font-bold text-sm tracking-tighter transition-colors">
            AN
          </div>
          <div className="flex flex-col">
            <span className="text-[15px] font-bold tracking-tight text-graphite-900 leading-none">
              Al Nawras Steel
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-graphite-400 mt-1 leading-none">
              Middle East FZC
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7 whitespace-nowrap">
          <Link href="/about" className={navLinkClass('/about')}>
            About
            {isActive('/about') && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-red" />
            )}
          </Link>

          {/* Industries Mega Menu */}
          <div className="relative group">
            <Link
              href="/industries"
              className={`${navLinkClass('/industries')} inline-flex items-center gap-1`}
            >
              <span>Industries</span>
              <ChevronDown className="w-3.5 h-3.5 text-graphite-400 group-hover:text-graphite-900 transition-transform group-hover:rotate-180" />
              {isActive('/industries') && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-red" />
              )}
            </Link>

            <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150 absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[540px] z-50">
              <div className="bg-white border border-canvas-border shadow-editorial-lg p-5">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-canvas-border">
                  <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-graphite-400">
                    Core Industrial Sectors
                  </span>
                  <Link
                    href="/industries"
                    className="text-xs font-medium text-accent-red hover:underline inline-flex items-center gap-1"
                  >
                    View all sectors <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {INDUSTRIES_MENU.map((ind) => (
                    <Link
                      key={ind.slug}
                      href={`/industries/${ind.slug}`}
                      className="p-3 hover:bg-canvas-warm transition-colors border border-transparent hover:border-canvas-border"
                    >
                      <div className="text-xs font-semibold text-graphite-900">{ind.label}</div>
                      <div className="text-[11px] text-graphite-400 mt-1 leading-relaxed line-clamp-2 whitespace-normal">
                        {ind.desc}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Services Mega Menu */}
          <div className="relative group">
            <Link
              href="/services"
              className={`${navLinkClass('/services')} inline-flex items-center gap-1`}
            >
              <span>Services</span>
              <ChevronDown className="w-3.5 h-3.5 text-graphite-400 group-hover:text-graphite-900 transition-transform group-hover:rotate-180" />
              {isActive('/services') && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-red" />
              )}
            </Link>

            <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150 absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[440px] z-50">
              <div className="bg-white border border-canvas-border shadow-editorial-lg p-5">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-canvas-border">
                  <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-graphite-400">
                    Fabrication &amp; Engineering
                  </span>
                  <Link
                    href="/services"
                    className="text-xs font-medium text-accent-red hover:underline inline-flex items-center gap-1"
                  >
                    All 12 services <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="space-y-1">
                  {SERVICES_MENU.map((srv) => (
                    <Link
                      key={srv.slug}
                      href={`/services/${srv.slug}`}
                      className="flex items-center justify-between px-3 py-2 text-xs font-medium text-graphite-700 hover:text-graphite-900 hover:bg-canvas-warm transition-colors"
                    >
                      <span>{srv.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-graphite-300" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Link href="/case-studies" className={navLinkClass('/case-studies')}>
            Case Studies
            {isActive('/case-studies') && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-red" />
            )}
          </Link>

          <Link href="/blog" className={navLinkClass('/blog')}>
            Blog
            {isActive('/blog') && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-red" />
            )}
          </Link>

          <Link href="/insights" className={navLinkClass('/insights')}>
            Insights
            {isActive('/insights') && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-red" />
            )}
          </Link>

          <Link href="/contact" className={navLinkClass('/contact')}>
            Contact
            {isActive('/contact') && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-red" />
            )}
          </Link>
        </nav>

        {/* Primary CTA & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/request-a-quote"
            className={`hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-tight transition-colors whitespace-nowrap ${
              isActive('/request-a-quote')
                ? 'bg-accent-red text-white'
                : 'bg-graphite-900 hover:bg-accent-red text-white'
            }`}
          >
            <span>Request a Quote</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 text-graphite-900 hover:text-accent-red transition-colors"
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="fixed inset-0 bg-graphite-950/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-sm bg-white h-full overflow-y-auto flex flex-col justify-between shadow-2xl border-l border-canvas-border">
            <div>
              <div className="flex items-center justify-between px-6 h-16 border-b border-canvas-border">
                <span className="text-sm font-bold text-graphite-900">Navigation</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-graphite-500 hover:text-graphite-900"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-1">
                <Link
                  href="/"
                  className={`block py-3 text-base font-medium border-b border-canvas-border ${
                    isActive('/') ? 'text-accent-red font-semibold' : 'text-graphite-900'
                  }`}
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  className={`block py-3 text-base font-medium border-b border-canvas-border ${
                    isActive('/about') ? 'text-accent-red font-semibold' : 'text-graphite-900'
                  }`}
                >
                  About
                </Link>

                {/* Mobile Industries Accordion */}
                <div className="border-b border-canvas-border">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSubmenu(mobileSubmenu === 'industries' ? null : 'industries')
                    }
                    className={`w-full flex items-center justify-between py-3 text-base font-medium ${
                      isActive('/industries') ? 'text-accent-red font-semibold' : 'text-graphite-900'
                    }`}
                  >
                    <span>Industries</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileSubmenu === 'industries' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileSubmenu === 'industries' && (
                    <div className="pb-3 pl-3 space-y-2">
                      <Link href="/industries" className="block text-xs font-semibold text-accent-red">
                        All Industries Overview →
                      </Link>
                      {INDUSTRIES_MENU.map((ind) => (
                        <Link
                          key={ind.slug}
                          href={`/industries/${ind.slug}`}
                          className="block py-1 text-sm text-graphite-600 hover:text-graphite-900"
                        >
                          {ind.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Mobile Services Accordion */}
                <div className="border-b border-canvas-border">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSubmenu(mobileSubmenu === 'services' ? null : 'services')
                    }
                    className={`w-full flex items-center justify-between py-3 text-base font-medium ${
                      isActive('/services') ? 'text-accent-red font-semibold' : 'text-graphite-900'
                    }`}
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileSubmenu === 'services' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileSubmenu === 'services' && (
                    <div className="pb-3 pl-3 space-y-2">
                      <Link href="/services" className="block text-xs font-semibold text-accent-red">
                        All 12 Services →
                      </Link>
                      {SERVICES_MENU.map((srv) => (
                        <Link
                          key={srv.slug}
                          href={`/services/${srv.slug}`}
                          className="block py-1 text-sm text-graphite-600 hover:text-graphite-900"
                        >
                          {srv.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  href="/case-studies"
                  className={`block py-3 text-base font-medium border-b border-canvas-border ${
                    isActive('/case-studies') ? 'text-accent-red font-semibold' : 'text-graphite-900'
                  }`}
                >
                  Case Studies
                </Link>
                <Link
                  href="/blog"
                  className={`block py-3 text-base font-medium border-b border-canvas-border ${
                    isActive('/blog') ? 'text-accent-red font-semibold' : 'text-graphite-900'
                  }`}
                >
                  Blog
                </Link>
                <Link
                  href="/insights"
                  className={`block py-3 text-base font-medium border-b border-canvas-border ${
                    isActive('/insights') ? 'text-accent-red font-semibold' : 'text-graphite-900'
                  }`}
                >
                  Insights
                </Link>
                <Link
                  href="/contact"
                  className={`block py-3 text-base font-medium border-b border-canvas-border ${
                    isActive('/contact') ? 'text-accent-red font-semibold' : 'text-graphite-900'
                  }`}
                >
                  Contact
                </Link>
              </div>
            </div>

            <div className="p-6 bg-canvas-warm border-t border-canvas-border space-y-4">
              <Link
                href="/request-a-quote"
                className="w-full inline-flex items-center justify-center gap-2 bg-graphite-900 hover:bg-accent-red text-white py-3 px-4 text-sm font-semibold transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <div className="text-xs text-graphite-500 space-y-1 font-mono">
                <div className="font-semibold text-graphite-900">Hamriyah Free Zone, Sharjah</div>
                <div>Plot 1L-28,29 • P.O. Box 41702</div>
                <div>+971 6 527 7885</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
