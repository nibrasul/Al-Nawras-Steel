'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, ShieldCheck, ArrowUpRight, ArrowUp } from 'lucide-react';
import CTASection from '../ui/CTASection';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1D2330] text-white font-sans">
      <CTASection />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
        {/* Col 1: Company Profile & ISO Badges */}
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <img
              src="/images/brand/ansme-seal-white.png"
              alt="Al Nawras Steel Middle East FZC"
              className="w-12 h-12 object-contain shrink-0"
            />
            <div>
              <h3 className="text-base font-extrabold text-white uppercase tracking-tight font-display">
                AL NAWRAS STEEL
              </h3>
              <p className="text-[10px] text-[#B9C2D3] font-mono font-semibold uppercase tracking-widest">
                MIDDLE EAST FZC
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#B9C2D3] leading-relaxed font-sans">
            ISO-certified heavy steel fabrication and engineering company operating from a 15,000 sqm facility in Hamriyah Free Zone, Sharjah, UAE, serving clients across the Middle East and internationally since 1986.
          </p>

          <div className="space-y-2 pt-1">
            <div className="text-[10px] font-mono font-bold text-[#E4E6EA] uppercase tracking-widest">
              CERTIFIED MANAGEMENT SYSTEMS
            </div>
            <div className="flex flex-wrap gap-2">
              {['ISO 9001:2015', 'ISO 14001:2015', 'ISO 45001:2018'].map((iso) => (
                <span
                  key={iso}
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono text-white bg-[#001F5B] border border-white/15 px-2.5 py-1 rounded-sm"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C8202F]" />
                  {iso}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Col 2: Corporate Navigation */}
        <div className="space-y-4">
          <h4 className="text-xs font-display font-bold tracking-widest uppercase text-white border-b border-white/15 pb-2.5">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#B9C2D3]">
            {[
              { href: '/about', label: 'About Al Nawras Steel' },
              { href: '/industries', label: 'Industries Served' },
              { href: '/services', label: 'Fabrication Services' },
              { href: '/case-studies', label: 'Projects & Case Studies' },
              { href: '/blog', label: 'Blog & Technical Articles' },
              { href: '/talent', label: 'LinkedIn Talent' },
              { href: '/careers', label: 'Careers' },
              { href: '/request-a-quote', label: 'Request a Quote' },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="hover:text-white transition inline-flex items-center gap-1"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C8202F]" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Industries & Core Services */}
        <div className="space-y-4">
          <h4 className="text-xs font-display font-bold tracking-widest uppercase text-white border-b border-white/15 pb-2.5">
            Sectors &amp; Capabilities
          </h4>
          <ul className="space-y-2 text-xs sm:text-sm text-[#B9C2D3]">
            <li>
              <Link href="/industries/oil-gas" className="hover:text-white transition">
                Oil &amp; Gas Infrastructure
              </Link>
            </li>
            <li>
              <Link href="/industries/marine" className="hover:text-white transition">
                Marine &amp; Offshore Engineering
              </Link>
            </li>
            <li>
              <Link href="/industries/civil-engineering" className="hover:text-white transition">
                Civil Engineering &amp; Steel Structures
              </Link>
            </li>
            <li>
              <Link href="/industries/industrial" className="hover:text-white transition">
                Industrial Manufacturing
              </Link>
            </li>
            <li className="pt-2 border-t border-white/10">
              <Link href="/services/substructure-mast-manufacturing" className="hover:text-white transition">
                PSL 1 Substructure Masts
              </Link>
            </li>
            <li>
              <Link href="/services/mud-tank-systems" className="hover:text-white transition">
                Mud Tank Systems &amp; Skids
              </Link>
            </li>
            <li>
              <Link href="/services/piping-solutions" className="hover:text-white transition">
                High-Pressure Piping Solutions
              </Link>
            </li>
            <li>
              <Link href="/services/blasting-and-painting" className="hover:text-white transition">
                In-House Blasting &amp; Painting
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Sharjah Plant Contact */}
        <div className="space-y-4">
          <h4 className="text-xs font-display font-bold tracking-widest uppercase text-white border-b border-white/15 pb-2.5">
            Sharjah Headquarters
          </h4>
          <div className="space-y-3.5 text-xs sm:text-sm text-[#B9C2D3]">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#C8202F] shrink-0 mt-1" />
              <div className="leading-relaxed">
                <div className="font-semibold text-white">Al Nawras Steel Middle East FZC</div>
                P.O. Box 41702, Plot No. 1L-28,29
                <br />
                Hamriyah Free Zone, Sharjah, UAE
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#C8202F] shrink-0" />
              <a href="tel:+97165277885" className="hover:text-white font-mono transition">
                +971 6 527 7885
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#C8202F] shrink-0" />
              <a href="mailto:admin@alnawrassteel.com" className="hover:text-white font-mono transition">
                admin@alnawrassteel.com
              </a>
            </div>
          </div>

          <button
            onClick={scrollToTop}
            className="w-full py-2.5 bg-[#001F5B] hover:bg-[#001642] border border-white/15 rounded-sm text-xs font-display font-bold text-white uppercase tracking-wider flex items-center justify-center gap-2 transition"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[#141923] border-t border-white/10 py-5 px-4 sm:px-8 text-[11px] text-[#B9C2D3] font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <div>
            © {new Date().getFullYear()} Al Nawras Steel Middle East FZC. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <Link href="/terms-and-conditions" className="hover:text-white transition">
              Terms &amp; Conditions
            </Link>
            <span className="text-white/20">•</span>
            <Link href="/contact" className="hover:text-white transition">
              Contact Plant
            </Link>
            <span className="text-white/20">•</span>
            <Link href="/request-a-quote" className="hover:text-white transition">
              Request Quotation
            </Link>
            <span className="text-white/20">•</span>
            <Link href="/admin" className="hover:text-white transition">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
