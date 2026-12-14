'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ChevronDown, ChevronRight, Phone, Mail, ShieldCheck, MapPin } from 'lucide-react';
import Drawer from '../ui/Drawer';
import Button from '../ui/Button';

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navigationItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/industries', label: 'Industries' },
    { href: '/services', label: 'Services' },
    { href: '/case-studies', label: 'Projects' },
    { href: '/blog', label: 'Blog' },
    { href: '/careers', label: 'Careers' },
    { href: '/contact', label: 'Contact' },
  ];

  const industriesList = [
    { slug: 'oil-gas', label: 'Oil & Gas Infrastructure' },
    { slug: 'marine', label: 'Marine & Offshore' },
    { slug: 'civil-engineering', label: 'Civil Engineering & Steel Structures' },
    { slug: 'industrial', label: 'Heavy Industrial Manufacturing' },
    { slug: 'construction', label: 'Industrial Construction' },
    { slug: 'energy', label: 'Energy & Power Plants' },
  ];

  const servicesList = [
    { slug: 'preparation-of-fabrication-drawings', label: 'Preparation of Fabrication Drawings' },
    { slug: 'substructure-mast-manufacturing', label: 'Substructure Masts (PSL 1)' },
    { slug: 'steel-structure-fabrication-erection', label: 'Steel Structure Fabrication & Erection' },
    { slug: 'mud-tank-systems', label: 'Mud Tank Systems' },
    { slug: 'piping-solutions', label: 'Piping Solutions' },
    { slug: 'cnc-plasma-cutting', label: 'CNC Plasma Cutting & Machining' },
    { slug: 'blasting-and-painting', label: 'In-House Blasting & Painting' },
  ];

  const linkClass = (href: string) =>
    `py-2 border-b-2 transition-colors ${
      isActive(href)
        ? 'border-[#C8202F] text-[#001F5B]'
        : 'border-transparent text-[#1D2330] hover:text-[#001F5B]'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#B9C2D3]/60 font-sans">
      {/* Top Corporate Utility Bar */}
      <div className="bg-[#001F5B] text-white text-[11px] py-2 border-b border-white/10 hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4 font-mono">
            <span className="flex items-center gap-1.5 text-[#E4E6EA]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C8202F]" />
              <span>ISO 9001 • ISO 14001 • ISO 45001</span>
            </span>
            <span className="text-white/25">|</span>
            <span className="text-[#B9C2D3] tracking-wider uppercase">
              Serving Middle East &amp; International Markets Since 1986
            </span>
          </div>

          <div className="flex items-center gap-5 font-mono">
            <a
              href="tel:+97165277885"
              className="hover:text-white text-[#E4E6EA] transition flex items-center gap-1.5"
            >
              <Phone className="w-3 h-3 text-[#C8202F]" /> +971 6 527 7885
            </a>
            <a
              href="mailto:admin@alnawrassteel.com"
              className="hover:text-white text-[#E4E6EA] transition flex items-center gap-1.5"
            >
              <Mail className="w-3 h-3 text-[#C8202F]" /> admin@alnawrassteel.com
            </a>
            <span className="hidden lg:inline-flex items-center gap-1 text-[#B9C2D3]">
              <MapPin className="w-3 h-3 text-[#C8202F]" /> Hamriyah Free Zone, Sharjah
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4 bg-white">
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <img
            src="/images/brand/ansme-seal-color.png"
            alt="Al Nawras Steel Middle East FZC"
            className="w-11 h-11 sm:w-12 sm:h-12 object-contain shrink-0"
          />
          <div className="flex flex-col">
            <span className="text-sm sm:text-base lg:text-lg font-extrabold tracking-tight text-[#001F5B] uppercase leading-none font-display">
              AL NAWRAS STEEL
            </span>
            <span className="text-[9px] font-semibold tracking-widest text-[#C8202F] uppercase leading-tight mt-0.5 font-mono">
              MIDDLE EAST FZC • SHARJAH, UAE
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6 text-xs font-display font-bold uppercase tracking-wider"
        >
          <Link href="/" className={linkClass('/')}>
            Home
          </Link>
          <Link href="/about" className={linkClass('/about')}>
            About
          </Link>

          {/* Industries Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIndustriesOpen(true)}
            onMouseLeave={() => setIndustriesOpen(false)}
          >
            <button
              type="button"
              className={`flex items-center gap-1 uppercase ${linkClass('/industries')}`}
            >
              <span>Industries</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#C8202F]" />
            </button>
            {industriesOpen && (
              <div className="absolute left-0 top-full w-72 bg-white border border-[#B9C2D3] shadow-lg py-2 z-50 rounded-sm">
                <Link
                  href="/industries"
                  className="block px-4 py-2.5 text-xs font-display font-bold text-[#001F5B] border-b border-[#E4E6EA] hover:bg-[#F5F7FA]"
                >
                  All Industrial Sectors →
                </Link>
                {industriesList.map((ind) => (
                  <Link
                    key={ind.slug}
                    href={`/industries/${ind.slug}`}
                    className="block px-4 py-2 text-xs font-sans font-medium text-[#1D2330] hover:bg-[#F5F7FA] hover:text-[#001F5B]"
                  >
                    {ind.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className={`flex items-center gap-1 uppercase ${linkClass('/services')}`}
            >
              <span>Services</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#C8202F]" />
            </button>
            {servicesOpen && (
              <div className="absolute left-0 top-full w-80 bg-white border border-[#B9C2D3] shadow-lg py-2 z-50 rounded-sm">
                <Link
                  href="/services"
                  className="block px-4 py-2.5 text-xs font-display font-bold text-[#001F5B] border-b border-[#E4E6EA] hover:bg-[#F5F7FA]"
                >
                  All 12 Fabrication Services →
                </Link>
                {servicesList.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className="block px-4 py-2 text-xs font-sans font-medium text-[#1D2330] hover:bg-[#F5F7FA] hover:text-[#001F5B]"
                  >
                    {srv.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/case-studies" className={linkClass('/case-studies')}>
            Projects
          </Link>
          <Link href="/blog" className={linkClass('/blog')}>
            Blog
          </Link>
          <Link href="/careers" className={linkClass('/careers')}>
            Careers
          </Link>
          <Link href="/contact" className={linkClass('/contact')}>
            Contact
          </Link>
        </nav>

        {/* Primary CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Button href="/request-a-quote" variant="primary" size="md" showArrow>
            Request a Quote
          </Button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="xl:hidden p-2 text-[#001F5B] hover:text-[#C8202F] transition"
          aria-label="Open Navigation Menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <Drawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        title="AL NAWRAS STEEL ME"
      >
        <nav className="flex flex-col space-y-1">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="group flex items-center justify-between p-3 rounded-sm hover:bg-white/5 text-white border border-transparent hover:border-white/10 transition"
            >
              <span className="text-xs sm:text-sm font-display font-bold tracking-wide uppercase group-hover:text-[#E4E6EA]">
                {item.label}
              </span>
              <ChevronRight className="w-4 h-4 text-[#B9C2D3] group-hover:text-white transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </nav>

        <div className="pt-6 border-t border-white/15 space-y-4">
          <Button
            href="/request-a-quote"
            variant="primary"
            size="lg"
            showArrow
            className="w-full"
            onClick={() => setMobileMenuOpen(false)}
          >
            Request a Quote
          </Button>

          <div className="p-4 bg-[#1D2330] border border-white/10 rounded-sm text-xs text-[#B9C2D3] space-y-1.5 font-sans">
            <div className="font-display font-bold text-white uppercase text-xs">
              Sharjah Plant Facility
            </div>
            <p>P.O. Box 41702, Plot 1L-28,29, Hamriyah Free Zone, Sharjah, UAE</p>
            <p className="text-white font-mono pt-1">+971 6 527 7885</p>
          </div>
        </div>
      </Drawer>
    </header>
  );
}
