'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Award, ShieldCheck, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-steel-950 text-white border-t-4 border-brand-orange">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Col 1: Company Profile & ISO Badges */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-orange text-white rounded flex items-center justify-center font-black text-lg tracking-tighter">
              AN
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white uppercase tracking-tight font-mono">
                AL NAWRAS STEEL
              </h3>
              <p className="text-[10px] text-brand-orange font-bold uppercase tracking-wider">
                MIDDLE EAST FZC
              </p>
            </div>
          </div>

          <p className="text-xs text-steel-400 leading-relaxed">
            Leading ISO-certified steel fabrication company operating since 1986 in Sharjah, UAE. Specializing in oil & gas, marine, civil engineering, and heavy industrial steel fabrication across a 15,000 sqm plant.
          </p>

          <div className="space-y-2 pt-2">
            <div className="text-[10px] font-bold tracking-widest text-steel-400 uppercase">
              CERTIFIED MANAGEMENT SYSTEMS
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1 bg-steel-900 border border-steel-800 text-steel-200 px-2.5 py-1 rounded">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-orange" /> ISO 9001:2015
              </span>
              <span className="inline-flex items-center gap-1 bg-steel-900 border border-steel-800 text-steel-200 px-2.5 py-1 rounded">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-orange" /> ISO 14001:2015
              </span>
              <span className="inline-flex items-center gap-1 bg-steel-900 border border-steel-800 text-steel-200 px-2.5 py-1 rounded">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-orange" /> ISO 45001:2018
              </span>
            </div>
          </div>
        </div>

        {/* Col 2: Navigation Links */}
        <div className="space-y-4">
          <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-brand-orange border-b border-steel-800 pb-2">
            NAVIGATION
          </h4>
          <ul className="space-y-2 text-xs font-medium text-steel-300">
            <li>
              <Link href="/about" className="hover:text-white transition inline-flex items-center gap-1">
                About Al Nawras Steel <ArrowUpRight className="w-3 h-3 text-steel-500" />
              </Link>
            </li>
            <li>
              <Link href="/industries" className="hover:text-white transition inline-flex items-center gap-1">
                Industries Served <ArrowUpRight className="w-3 h-3 text-steel-500" />
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white transition inline-flex items-center gap-1">
                Fabrication Services <ArrowUpRight className="w-3 h-3 text-steel-500" />
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-white transition inline-flex items-center gap-1">
                Product Catalogue <ArrowUpRight className="w-3 h-3 text-steel-500" />
              </Link>
            </li>
            <li>
              <Link href="/case-studies" className="hover:text-white transition inline-flex items-center gap-1">
                Project Case Studies <ArrowUpRight className="w-3 h-3 text-steel-500" />
              </Link>
            </li>
            <li>
              <Link href="/insights" className="hover:text-white transition inline-flex items-center gap-1">
                Insights & Quarterly Newsletter <ArrowUpRight className="w-3 h-3 text-steel-500" />
              </Link>
            </li>
            <li>
              <Link href="/request-a-quote" className="hover:text-white transition inline-flex items-center gap-1">
                Request a Quotation <ArrowUpRight className="w-3 h-3 text-steel-500" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Core Services */}
        <div className="space-y-4">
          <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-brand-orange border-b border-steel-800 pb-2">
            VERIFIED SOLUTIONS
          </h4>
          <ul className="space-y-2 text-xs font-medium text-steel-300">
            <li>Fabrication Drawings</li>
            <li>Substructure Masts (PSL 1)</li>
            <li>Steel Structures Erection</li>
            <li>Mud Tank Systems</li>
            <li>High-Pressure Piping Solutions</li>
            <li>General Steel Fabrication</li>
            <li>CNC Plasma Cutting & Machining</li>
            <li>Blasting & Painting Facility</li>
            <li>Onsite Installation & Repair</li>
            <li>Technical Manpower Support</li>
          </ul>
        </div>

        {/* Col 4: Verified Contact Info */}
        <div className="space-y-4">
          <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-brand-orange border-b border-steel-800 pb-2">
            SHARJAH HEADQUARTERS
          </h4>
          <div className="space-y-3 text-xs text-steel-300">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">AL NAWRAS STEEL ME FZC</p>
                <p>P.O. Box 41702, Hamriyah Free Zone</p>
                <p>Plot no. 1L-28,29 — Sharjah, UAE</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-brand-orange shrink-0" />
              <div>
                <a href="tel:+97165277885" className="hover:text-white block">+971 6 527 7885</a>
                <a href="tel:+971506344624" className="hover:text-white block text-steel-400">+971 50 634 4624</a>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-brand-orange shrink-0" />
              <a href="mailto:admin@alnawrassteel.com" className="hover:text-white">
                admin@alnawrassteel.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-black/80 border-t border-steel-900 py-6 px-4 text-center text-xs text-steel-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Al Nawras Steel Middle East FZC. All rights reserved.</p>
          <div className="flex gap-6 text-steel-400 font-medium">
            <Link href="/contact" className="hover:text-white">Contact</Link>
            <Link href="/admin" className="hover:text-white">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
