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
    <footer className="bg-industrial-black text-white border-t border-industrial-border">
      {/* Integrated Conversion Lead Banner */}
      <CTASection />

      {/* Brand Gradient Accent Divider */}
      <div className="h-1 w-full bg-brand-gradient-bar" />
      {/* Main Multi-Column Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Col 1: Company Profile & ISO Badges */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <img
              src="/images/brand/ansme-seal-white.png"
              alt="Al Nawras Steel Middle East"
              className="w-12 h-12 object-contain shrink-0"
            />
            <div>
              <h3 className="text-base font-extrabold text-white uppercase tracking-tight font-display">
                AL NAWRAS STEEL
              </h3>
              <p className="text-[10px] text-[#C8202F] font-bold uppercase tracking-wider font-mono">
                MIDDLE EAST FZC
              </p>
            </div>
          </div>

          <p className="text-xs text-industrial-muted leading-relaxed font-sans">
            Leading ISO-certified steel fabrication company operating since 1986 in Sharjah, UAE. Specializing in oil & gas, marine, civil engineering, and heavy industrial steel fabrication across a 15,000 sqm plant.
          </p>

          <div className="space-y-2 pt-2 font-mono">
            <div className="text-[10px] font-bold tracking-widest text-industrial-muted uppercase">
              CERTIFIED MANAGEMENT SYSTEMS
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 bg-industrial-dark border border-industrial-border text-gray-300 px-2.5 py-1 rounded">
                <ShieldCheck className="w-3.5 h-3.5 text-industrial-red-bright" /> ISO 9001:2015
              </span>
              <span className="inline-flex items-center gap-1.5 bg-industrial-dark border border-industrial-border text-gray-300 px-2.5 py-1 rounded">
                <ShieldCheck className="w-3.5 h-3.5 text-industrial-red-bright" /> ISO 14001:2015
              </span>
              <span className="inline-flex items-center gap-1.5 bg-industrial-dark border border-industrial-border text-gray-300 px-2.5 py-1 rounded">
                <ShieldCheck className="w-3.5 h-3.5 text-industrial-red-bright" /> ISO 45001:2018
              </span>
            </div>
          </div>
        </div>

        {/* Col 2: Navigation Links */}
        <div className="space-y-4 font-mono">
          <h4 className="text-xs font-bold tracking-widest uppercase text-industrial-red-bright border-b border-industrial-border pb-2">
            NAVIGATION
          </h4>
          <ul className="space-y-2.5 text-xs text-industrial-muted">
            <li>
              <Link href="/about" className="hover:text-white transition inline-flex items-center gap-1">
                About Al Nawras Steel <ArrowUpRight className="w-3 h-3 text-industrial-subtle" />
              </Link>
            </li>
            <li>
              <Link href="/industries" className="hover:text-white transition inline-flex items-center gap-1">
                Industries Served <ArrowUpRight className="w-3 h-3 text-industrial-subtle" />
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white transition inline-flex items-center gap-1">
                Fabrication Services <ArrowUpRight className="w-3 h-3 text-industrial-subtle" />
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-white transition inline-flex items-center gap-1">
                Product Catalogue <ArrowUpRight className="w-3 h-3 text-industrial-subtle" />
              </Link>
            </li>
            <li>
              <Link href="/case-studies" className="hover:text-white transition inline-flex items-center gap-1">
                Project Case Studies <ArrowUpRight className="w-3 h-3 text-industrial-subtle" />
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-white transition inline-flex items-center gap-1">
                Blog Articles <ArrowUpRight className="w-3 h-3 text-industrial-subtle" />
              </Link>
            </li>
            <li>
              <Link href="/talent" className="hover:text-white transition inline-flex items-center gap-1">
                LinkedIn Talent <ArrowUpRight className="w-3 h-3 text-industrial-subtle" />
              </Link>
            </li>
            <li>
              <Link href="/careers" className="hover:text-white transition inline-flex items-center gap-1">
                Careers <ArrowUpRight className="w-3 h-3 text-industrial-subtle" />
              </Link>
            </li>
            <li>
              <Link href="/request-a-quote" className="hover:text-white transition inline-flex items-center gap-1">
                Request a Quotation <ArrowUpRight className="w-3 h-3 text-industrial-subtle" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Core Solutions */}
        <div className="space-y-4 font-mono">
          <h4 className="text-xs font-bold tracking-widest uppercase text-industrial-red-bright border-b border-industrial-border pb-2">
            VERIFIED SOLUTIONS
          </h4>
          <ul className="space-y-2 text-xs text-industrial-muted">
            <li>• Fabrication Drawings Preparation</li>
            <li>• Substructure Masts (PSL 1)</li>
            <li>• Steel Structures Erection</li>
            <li>• Mud Tank Systems & Skids</li>
            <li>• High-Pressure Piping Spools</li>
            <li>• General Metal Fabrication</li>
            <li>• CNC Plasma Cutting & Machining</li>
            <li>• In-House Blasting & Painting</li>
            <li>• Installation & Onsite Repairs</li>
            <li>• Technical Manpower & Labour</li>
          </ul>
        </div>

        {/* Col 4: Verified Contact Info */}
        <div className="space-y-4 font-mono">
          <h4 className="text-xs font-bold tracking-widest uppercase text-industrial-red-bright border-b border-industrial-border pb-2">
            SHARJAH HEADQUARTERS
          </h4>
          <div className="space-y-3.5 text-xs text-industrial-muted">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-industrial-red-bright shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">AL NAWRAS STEEL ME FZC</p>
                <p>P.O. Box 41702, Hamriyah Free Zone</p>
                <p>Plot no. 1L-28,29 — Sharjah, UAE</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-industrial-red-bright shrink-0" />
              <div>
                <a href="tel:+97165277885" className="hover:text-white block">+971 6 527 7885</a>
                <a href="tel:+971506344624" className="hover:text-white block text-gray-400">+971 50 634 4624</a>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-industrial-red-bright shrink-0" />
              <a href="mailto:admin@alnawrassteel.com" className="hover:text-white">
                admin@alnawrassteel.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-industrial-dark border-t border-industrial-border py-6 px-4 text-xs font-mono text-industrial-muted">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Al Nawras Steel Middle East FZC. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-white">Contact</Link>
            <Link href="/admin" className="hover:text-white">Admin Portal</Link>
            <button
              onClick={scrollToTop}
              className="p-2 bg-industrial-surface hover:bg-industrial-red text-white border border-industrial-border rounded transition"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
