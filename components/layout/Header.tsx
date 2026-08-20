'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, Phone, Mail, Award, ArrowRight } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-steel-200">
      {/* Top Utility Bar */}
      <div className="bg-steel-950 text-steel-300 text-xs py-2 px-4 sm:px-8 border-b border-steel-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="flex items-center gap-1.5 text-steel-400">
              <Award className="w-3.5 h-3.5 text-brand-orange" />
              <span>ISO 9001 • ISO 14001 • ISO 45001 CERTIFIED</span>
            </span>
            <span className="hidden md:inline text-steel-700">|</span>
            <span className="hidden md:inline text-steel-300 font-mono">
              30+ YEARS EXPERIENCE (EST. 1986)
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs font-medium">
            <a href="tel:+97165277885" className="flex items-center gap-1.5 hover:text-white transition">
              <Phone className="w-3.5 h-3.5 text-brand-orange" />
              <span>+971 6 527 7885</span>
            </a>
            <a href="mailto:admin@alnawrassteel.com" className="flex items-center gap-1.5 hover:text-white transition">
              <Mail className="w-3.5 h-3.5 text-brand-orange" />
              <span>admin@alnawrassteel.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo / Typography */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 bg-steel-950 border-2 border-brand-orange rounded flex items-center justify-center font-black text-white text-lg tracking-tighter shadow-sm group-hover:bg-brand-orange transition-colors">
            AN
          </div>
          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-extrabold tracking-tight text-steel-950 uppercase leading-none font-mono">
              AL NAWRAS STEEL
            </span>
            <span className="text-[9px] sm:text-[10px] font-bold tracking-wider text-brand-orange uppercase leading-tight mt-0.5">
              MIDDLE EAST FZC • SHARJAH, UAE
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden xl:flex items-center gap-4 2xl:gap-6 text-xs 2xl:text-sm font-semibold text-steel-800 whitespace-nowrap shrink">
          <Link href="/" className="hover:text-brand-orange transition">
            HOME
          </Link>
          <Link href="/about" className="hover:text-brand-orange transition">
            ABOUT
          </Link>

          {/* Industries Dropdown */}
          <div className="relative" onMouseEnter={() => setIndustriesOpen(true)} onMouseLeave={() => setIndustriesOpen(false)}>
            <Link href="/industries" className="flex items-center gap-1 py-2 hover:text-brand-orange transition">
              INDUSTRIES <ChevronDown className="w-3.5 h-3.5 text-steel-500" />
            </Link>
            {industriesOpen && (
              <div className="absolute top-full left-0 w-64 bg-white border border-steel-200 shadow-xl rounded-b-md p-3 grid gap-1 animate-fadeIn">
                <Link href="/industries/oil-gas" className="p-2 hover:bg-steel-50 rounded text-xs font-bold text-steel-900 block hover:text-brand-orange">
                  Oil & Gas Infrastructure
                </Link>
                <Link href="/industries/marine" className="p-2 hover:bg-steel-50 rounded text-xs font-bold text-steel-900 block hover:text-brand-orange">
                  Marine & Offshore
                </Link>
                <Link href="/industries/civil-engineering" className="p-2 hover:bg-steel-50 rounded text-xs font-bold text-steel-900 block hover:text-brand-orange">
                  Civil Engineering
                </Link>
                <Link href="/industries/construction" className="p-2 hover:bg-steel-50 rounded text-xs font-bold text-steel-900 block hover:text-brand-orange">
                  Industrial Construction
                </Link>
                <Link href="/industries/industrial" className="p-2 hover:bg-steel-50 rounded text-xs font-bold text-steel-900 block hover:text-brand-orange">
                  General Manufacturing
                </Link>
                <Link href="/industries/energy" className="p-2 hover:bg-steel-50 rounded text-xs font-bold text-steel-900 block hover:text-brand-orange">
                  Energy & Power Plants
                </Link>
              </div>
            )}
          </div>

          {/* Services Link */}
          <Link href="/services" className="hover:text-brand-orange transition">
            SERVICES
          </Link>

          {/* Products Link */}
          <Link href="/products" className="hover:text-brand-orange transition">
            PRODUCTS
          </Link>

          {/* Case Studies Link */}
          <Link href="/case-studies" className="hover:text-brand-orange transition">
            CASE STUDIES
          </Link>

          {/* Insights Link */}
          <Link href="/insights" className="hover:text-brand-orange transition">
            INSIGHTS
          </Link>

          <Link href="/contact" className="hover:text-brand-orange transition">
            CONTACT
          </Link>
        </nav>

        {/* Action Button */}
        <div className="hidden xl:flex items-center shrink-0">
          <Link
            href="/request-a-quote"
            className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-bold tracking-wider uppercase px-4 py-2.5 2xl:px-5 2xl:py-3 rounded shadow-md hover:shadow-lg transition-all whitespace-nowrap"
          >
            <span>REQUEST A QUOTE</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile / Tablet Toggle (visible below xl breakpoint) */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden p-2 text-steel-800 hover:text-brand-orange shrink-0"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile / Tablet Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-steel-200 px-6 py-6 space-y-4">
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-steel-900 py-2 border-b border-steel-100">
            HOME
          </Link>
          <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-steel-900 py-2 border-b border-steel-100">
            ABOUT US
          </Link>
          <Link href="/industries" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-steel-900 py-2 border-b border-steel-100">
            INDUSTRIES
          </Link>
          <Link href="/services" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-steel-900 py-2 border-b border-steel-100">
            SERVICES
          </Link>
          <Link href="/products" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-steel-900 py-2 border-b border-steel-100">
            PRODUCTS
          </Link>
          <Link href="/case-studies" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-steel-900 py-2 border-b border-steel-100">
            CASE STUDIES
          </Link>
          <Link href="/insights" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-steel-900 py-2 border-b border-steel-100">
            INSIGHTS
          </Link>
          <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-steel-900 py-2 border-b border-steel-100">
            CONTACT
          </Link>
          <Link
            href="/request-a-quote"
            onClick={() => setMobileMenuOpen(false)}
            className="block w-full text-center bg-brand-orange text-white text-xs font-bold uppercase py-3 rounded mt-4"
          >
            REQUEST A QUOTE
          </Link>
        </div>
      )}
    </header>
  );
}
