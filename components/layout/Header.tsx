'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, ChevronRight, Phone, Mail, Award, ArrowRight } from 'lucide-react';
import Drawer from '../ui/Drawer';
import Button from '../ui/Button';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const navigationItems = [
    { href: '/', label: 'HOME' },
    { href: '/about', label: 'ABOUT US' },
    { href: '/industries', label: 'INDUSTRIES WE SERVE' },
    { href: '/services', label: 'CORE SERVICES & CAPABILITIES' },
    { href: '/case-studies', label: 'PROJECT CASE STUDIES' },
    { href: '/blog', label: 'BLOG ARTICLES' },
    { href: '/talent', label: 'LINKEDIN TALENT' },
    { href: '/careers', label: 'CAREERS' },
    { href: '/contact', label: 'CONTACT SHARJAH PLANT' },
  ];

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
    <header className="sticky top-0 z-40 bg-white shadow-md border-b border-gray-200 font-sans">
      {/* Top Utility Bar (Desktop / Tablet) */}
      <div className="hidden sm:block bg-[#0A0D12] text-gray-400 text-[11px] py-2 px-4 sm:px-8 border-b border-gray-800 font-mono">
        <div className="max-w-7xl mx-auto flex flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-gray-300">
              <Award className="w-3.5 h-3.5 text-[#EF4444] shrink-0" />
              <span>ISO 9001:2015 • ISO 14001:2015 • ISO 45001:2018</span>
            </span>
            <span className="hidden md:inline text-gray-700">|</span>
            <span className="hidden md:inline text-[#EF4444] font-bold">
              EST. 1986 • 30+ YEARS EXPERIENCE
            </span>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 text-[11px]">
            <a
              href="tel:+97165277885"
              className="flex items-center gap-1.5 text-gray-300 hover:text-white transition"
            >
              <Phone className="w-3.5 h-3.5 text-[#EF4444]" />
              <span>+971 6 527 7885</span>
            </a>
            <a
              href="mailto:admin@alnawrassteel.com"
              className="hidden lg:flex items-center gap-1.5 text-gray-300 hover:text-white transition"
            >
              <Mail className="w-3.5 h-3.5 text-[#EF4444]" />
              <span>admin@alnawrassteel.com</span>
            </a>
            <span className="hidden xl:inline text-gray-500">• Sharjah, UAE</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 bg-white">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
          <img
            src="/images/brand/ansme-seal-color.png"
            alt="Al Nawras Steel Middle East"
            className="w-11 h-11 sm:w-12 sm:h-12 object-contain shrink-0"
          />
          <div className="flex flex-col">
            <span className="text-sm sm:text-base lg:text-lg font-extrabold tracking-tight text-[#001F5B] uppercase leading-none font-display">
              AL NAWRAS STEEL
            </span>
            <span className="text-[8px] sm:text-[9px] font-semibold tracking-wider text-[#C8202F] uppercase leading-tight mt-0.5 font-mono">
              MIDDLE EAST FZC • SHARJAH, UAE
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden xl:flex items-center gap-4 2xl:gap-5 text-[11px] 2xl:text-xs font-mono font-bold text-gray-800 uppercase tracking-wide whitespace-nowrap">
          <Link href="/" className="hover:text-[#C8202F] transition">
            HOME
          </Link>
          <Link href="/about" className="hover:text-[#C8202F] transition">
            ABOUT US
          </Link>

          {/* Industries Dropdown */}
          <div className="relative group">
            <button
              onClick={() => setIndustriesOpen(!industriesOpen)}
              className="flex items-center gap-1 hover:text-[#C8202F] py-2 transition"
            >
              <span>INDUSTRIES</span>
              <ChevronDown className="w-3 h-3 text-[#C8202F]" />
            </button>
            <div className="absolute top-full left-0 hidden group-hover:block w-64 bg-white border border-gray-200 rounded shadow-xl py-2 z-50 text-gray-800">
              <Link
                href="/industries"
                className="block px-4 py-2 text-xs font-bold text-[#C8202F] border-b border-gray-100 hover:bg-gray-50"
              >
                ALL INDUSTRIES OVERVIEW →
              </Link>
              {industriesList.map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="block px-4 py-2 text-xs hover:bg-gray-100 hover:text-[#C8202F]"
                >
                  {ind.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services Dropdown */}
          <div className="relative group">
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="flex items-center gap-1 hover:text-[#C8202F] py-2 transition"
            >
              <span>SERVICES</span>
              <ChevronDown className="w-3 h-3 text-[#C8202F]" />
            </button>
            <div className="absolute top-full left-0 hidden group-hover:block w-72 bg-white border border-gray-200 rounded shadow-xl py-2 z-50 text-gray-800">
              <Link
                href="/services"
                className="block px-4 py-2 text-xs font-bold text-[#C8202F] border-b border-gray-100 hover:bg-gray-50"
              >
                ALL SERVICES & CAPABILITIES →
              </Link>
              {servicesList.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="block px-4 py-2 text-xs hover:bg-gray-100 hover:text-[#C8202F]"
                >
                  {srv.label}
                </Link>
              ))}
            </div>
          </div>

          <Link href="/case-studies" className="hover:text-[#C8202F] transition">
            PROJECTS
          </Link>
          <Link href="/blog" className="hover:text-[#C8202F] transition">
            BLOG
          </Link>
          <Link href="/talent" className="hover:text-[#C8202F] transition">
            TALENT
          </Link>
          <Link href="/careers" className="hover:text-[#C8202F] transition">
            CAREERS
          </Link>
          <Link href="/contact" className="hover:text-[#C8202F] transition">
            CONTACT
          </Link>
        </nav>

        {/* CTA Button */}
        <div className="hidden sm:flex items-center gap-3">
          <Button href="/request-a-quote" variant="primary" size="md" showArrow className="bg-[#C8202F] hover:bg-[#A61926] text-white">
            REQUEST A QUOTE
          </Button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="xl:hidden p-2 text-gray-900 hover:text-[#C8202F] transition"
          aria-label="Open Mobile Menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Slide-out Mobile Navigation Drawer */}
      <Drawer isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)}>
        <div className="space-y-6 font-mono">
          <div className="space-y-2">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="group flex items-center justify-between p-3.5 bg-industrial-dark hover:bg-industrial-surface border border-industrial-border/70 hover:border-industrial-red rounded-lg transition-all text-white"
              >
                <span className="text-xs sm:text-sm font-bold tracking-wide uppercase group-hover:text-industrial-red-bright transition-colors">
                  {item.label}
                </span>
                <ChevronRight className="w-4 h-4 text-industrial-muted group-hover:text-industrial-red-bright group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>

          <div className="pt-2 space-y-4 border-t border-industrial-border">
            <Button
              href="/request-a-quote"
              variant="primary"
              size="lg"
              showArrow
              className="w-full text-center justify-center py-3.5 text-sm"
              onClick={() => setMobileMenuOpen(false)}
            >
              REQUEST A QUOTE
            </Button>

            <div className="p-4 bg-industrial-dark rounded-lg border border-industrial-border/60 space-y-2 text-xs font-mono text-industrial-muted">
              <div className="font-bold text-white uppercase text-xs text-industrial-red-bright">SHARJAH PLANT FACILITY</div>
              <div>Hamriyah Free Zone, Plot 1L-28,29</div>
              <div>Tel: <a href="tel:+97165277885" className="text-white hover:underline">+971 6 527 7885</a></div>
              <div>Email: <a href="mailto:admin@alnawrassteel.com" className="text-white hover:underline">admin@alnawrassteel.com</a></div>
            </div>
          </div>
        </div>
      </Drawer>
    </header>
  );
}
