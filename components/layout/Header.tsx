'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, Phone, Mail, Award, ArrowRight } from 'lucide-react';
import Drawer from '../ui/Drawer';
import Button from '../ui/Button';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const industriesList = [
    { slug: 'oil-gas', label: 'Oil & Gas Infrastructure' },
    { slug: 'marine', label: 'Marine & Offshore' },
    { slug: 'civil-engineering', label: 'Civil Engineering' },
    { slug: 'construction', label: 'Industrial Construction' },
    { slug: 'industrial', label: 'General Manufacturing' },
    { slug: 'energy', label: 'Energy & Power Plants' },
  ];

  const servicesList = [
    { slug: 'substructure-mast-manufacturing', label: 'Substructure Masts (PSL 1)' },
    { slug: 'mud-tank-systems', label: 'Mud Tank Systems' },
    { slug: 'piping-solutions', label: 'Piping Solutions' },
    { slug: 'steel-structure-fabrication-erection', label: 'Steel Structure Fabrication' },
    { slug: 'cnc-plasma-cutting', label: 'CNC Plasma Cutting & Machining' },
    { slug: 'blasting-and-painting', label: 'In-House Blasting & Painting' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-industrial-black/95 backdrop-blur-md border-b border-industrial-border">
      {/* Top Utility Bar (Desktop / Tablet) */}
      <div className="hidden sm:block bg-industrial-dark text-industrial-muted text-[11px] py-2 px-4 sm:px-8 border-b border-industrial-border/60 font-mono">
        <div className="max-w-7xl mx-auto flex flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-gray-300">
              <Award className="w-3.5 h-3.5 text-industrial-red-bright shrink-0" />
              <span>ISO 9001 • ISO 14001 • ISO 45001 CERTIFIED</span>
            </span>
            <span className="hidden md:inline text-industrial-border">|</span>
            <span className="hidden md:inline text-industrial-red-bright font-bold">
              EST. 1986 • 30+ YEARS EXPERIENCE
            </span>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 text-[11px]">
            <a
              href="tel:+97165277885"
              className="flex items-center gap-1.5 text-gray-300 hover:text-white transition"
            >
              <Phone className="w-3.5 h-3.5 text-industrial-red-bright" />
              <span>+971 6 527 7885</span>
            </a>
            <a
              href="mailto:admin@alnawrassteel.com"
              className="hidden lg:flex items-center gap-1.5 text-gray-300 hover:text-white transition"
            >
              <Mail className="w-3.5 h-3.5 text-industrial-red-bright" />
              <span>admin@alnawrassteel.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 bg-industrial-dark border-2 border-industrial-red rounded flex items-center justify-center font-black text-white text-base sm:text-lg tracking-tighter shadow-industrial group-hover:bg-industrial-red transition-colors font-mono">
            AN
          </div>
          <div className="flex flex-col">
            <span className="text-sm sm:text-base lg:text-lg font-extrabold tracking-tight text-white uppercase leading-none font-mono">
              AL NAWRAS STEEL
            </span>
            <span className="text-[8px] sm:text-[9px] font-bold tracking-wider text-industrial-red-bright uppercase leading-tight mt-0.5 font-mono">
              MIDDLE EAST FZC • SHARJAH, UAE
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden xl:flex items-center gap-6 text-xs font-mono font-bold text-gray-300 whitespace-nowrap">
          <Link href="/" className="hover:text-industrial-red-bright transition">
            HOME
          </Link>

          <Link href="/about" className="hover:text-industrial-red-bright transition">
            ABOUT
          </Link>

          {/* Industries Dropdown */}
          <div
            className="relative py-4"
            onMouseEnter={() => setIndustriesOpen(true)}
            onMouseLeave={() => setIndustriesOpen(false)}
          >
            <Link
              href="/industries"
              className="flex items-center gap-1 hover:text-industrial-red-bright transition"
            >
              <span>INDUSTRIES</span>
              <ChevronDown className="w-3.5 h-3.5 text-industrial-muted" />
            </Link>

            {industriesOpen && (
              <div className="absolute top-full left-0 w-64 bg-industrial-dark border border-industrial-border shadow-2xl rounded-b p-3 space-y-1 animate-fadeIn">
                {industriesList.map((ind) => (
                  <Link
                    key={ind.slug}
                    href={`/industries/${ind.slug}`}
                    className="p-2 rounded text-xs font-mono text-gray-300 hover:bg-industrial-surface hover:text-industrial-red-bright block transition"
                  >
                    {ind.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Services Dropdown */}
          <div
            className="relative py-4"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              href="/services"
              className="flex items-center gap-1 hover:text-industrial-red-bright transition"
            >
              <span>SERVICES</span>
              <ChevronDown className="w-3.5 h-3.5 text-industrial-muted" />
            </Link>

            {servicesOpen && (
              <div className="absolute top-full left-0 w-72 bg-industrial-dark border border-industrial-border shadow-2xl rounded-b p-3 space-y-1 animate-fadeIn">
                {servicesList.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="p-2 rounded text-xs font-mono text-gray-300 hover:bg-industrial-surface hover:text-industrial-red-bright block transition"
                  >
                    {s.label}
                  </Link>
                ))}
                <div className="pt-2 border-t border-industrial-border/60">
                  <Link
                    href="/services"
                    className="p-2 text-[11px] font-mono font-bold text-industrial-red-bright hover:underline block"
                  >
                    VIEW ALL 12 SERVICES →
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link href="/case-studies" className="hover:text-industrial-red-bright transition">
            PROJECTS
          </Link>

          <Link href="/products" className="hover:text-industrial-red-bright transition">
            PRODUCTS
          </Link>

          <Link href="/insights" className="hover:text-industrial-red-bright transition">
            INSIGHTS
          </Link>

          <Link href="/contact" className="hover:text-industrial-red-bright transition">
            CONTACT
          </Link>
        </nav>

        {/* Primary Quote CTA */}
        <div className="hidden xl:flex items-center shrink-0">
          <Button href="/request-a-quote" variant="primary" size="sm" showArrow>
            REQUEST A QUOTE
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="xl:hidden p-2 text-gray-300 hover:text-industrial-red-bright shrink-0"
          aria-label="Open Navigation Drawer"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Slide-out Mobile Navigation Drawer */}
      <Drawer isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)}>
        <div className="space-y-6 font-mono">
          <div className="space-y-3">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-bold text-white hover:text-industrial-red-bright py-2 border-b border-industrial-border"
            >
              HOME
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-bold text-white hover:text-industrial-red-bright py-2 border-b border-industrial-border"
            >
              ABOUT US
            </Link>
            <Link
              href="/industries"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-bold text-white hover:text-industrial-red-bright py-2 border-b border-industrial-border"
            >
              INDUSTRIES WE SERVE
            </Link>
            <Link
              href="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-bold text-white hover:text-industrial-red-bright py-2 border-b border-industrial-border"
            >
              CORE CAPABILITIES & SERVICES
            </Link>
            <Link
              href="/case-studies"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-bold text-white hover:text-industrial-red-bright py-2 border-b border-industrial-border"
            >
              CASE STUDIES & PROJECTS
            </Link>
            <Link
              href="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-bold text-white hover:text-industrial-red-bright py-2 border-b border-industrial-border"
            >
              B2B PRODUCTS & EQUIPMENT
            </Link>
            <Link
              href="/insights"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-bold text-white hover:text-industrial-red-bright py-2 border-b border-industrial-border"
            >
              NEWSLETTER & INSIGHTS
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-bold text-white hover:text-industrial-red-bright py-2 border-b border-industrial-border"
            >
              CONTACT SHARJAH PLANT
            </Link>
          </div>

          <div className="pt-4 space-y-4">
            <Button
              href="/request-a-quote"
              variant="primary"
              size="lg"
              showArrow
              className="w-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              REQUEST A QUOTE
            </Button>

            <div className="p-4 bg-industrial-surface rounded border border-industrial-border space-y-2 text-xs text-industrial-muted">
              <div className="font-bold text-white">Hamriyah Free Zone Facility</div>
              <div>Plot 1L-28,29, Sharjah, UAE</div>
              <div>Phone: +971 6 527 7885</div>
            </div>
          </div>
        </div>
      </Drawer>
    </header>
  );
}
