import React from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  CheckCircle2,
  Building2,
  Award,
  Users,
  Wrench,
  Factory,
  Cog,
  Layers,
  Truck,
  ArrowUpRight,
  Play,
  Linkedin,
  Newspaper,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import IndustryCard from '@/components/ui/IndustryCard';
import ProjectCard from '@/components/ui/ProjectCard';
import QuoteForm from '@/components/forms/QuoteForm';
import { FadeIn, StaggerContainer, StaggerItem, ParallaxBox } from '@/components/ui/Motion';
import JsonLd from '@/components/seo/JsonLd';
import { getIndustries, getCaseStudies } from '@/lib/content';

export const revalidate = 60; // Revalidate dynamic content every minute

export default async function HomePage() {
  const [industries, caseStudies] = await Promise.all([
    getIndustries(false),
    getCaseStudies(3),
  ]);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-[#C8202F] selection:text-white relative">
      <JsonLd type="Organization" data={{}} />
      <Header />

      {/* 01 — HERO SECTION (High-Res Industrial Welder Photo Hero + High Contrast Dark Vignette Overlay) */}
      <section className="relative min-h-[85vh] flex items-center bg-[#07090D] text-white overflow-hidden border-b border-gray-800">
        <ParallaxBox offset={25} className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover filter brightness-[0.8] saturate-[1.1] scale-105"
          >
            <source src="/videos/steel.mp4" type="video/mp4" />
          </video>
        </ParallaxBox>

        {/* High-Contrast Gradient Overlays for 100% White Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07090D]/95 via-[#07090D]/75 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07090D] via-transparent to-[#07090D]/40 z-10" />

        {/* Hero Content */}
        <Container size="lg" className="relative z-20 py-16 sm:py-24 lg:py-32">
          <div className="max-w-3xl space-y-5">
            <FadeIn direction="up" delay={0.1}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[#C8202F] text-white font-mono font-bold text-[10px] uppercase px-2.5 py-1 rounded">
                  [EST. 1986]
                </span>
                <span className="text-xs font-mono font-bold text-[#EF4444] uppercase tracking-widest">
                  30+ YEARS OF ENGINEERING EXCELLENCE IN UAE
                </span>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.2}>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight font-mono leading-none text-white">
                ENGINEERED FOR <span className="text-[#C8202F]">STRENGTH.</span> <br />
                BUILT FOR INDUSTRY.
              </h1>
            </FadeIn>

            <FadeIn direction="up" delay={0.3}>
              <p className="text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed font-sans max-w-2xl">
                Advanced steel fabrication and engineering solutions for Oil & Gas, Marine, Industrial, and Infrastructure projects operating out of our 15,000 m² Sharjah facility in Hamriyah Free Zone.
              </p>
            </FadeIn>

            {/* Action Buttons */}
            <FadeIn direction="up" delay={0.4}>
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Button href="/request-a-quote" variant="primary" size="lg" showArrow className="bg-[#C8202F] hover:bg-[#A61926] text-white">
                  REQUEST A QUOTE
                </Button>
                <Button href="/services" variant="secondary" size="lg" className="border-gray-600 text-white hover:bg-white/10">
                  EXPLORE CAPABILITIES
                </Button>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* 02 — STATS COUNTER BAR (Pure Light/White Bar) */}
      <section className="bg-white border-b border-gray-200 py-8 text-gray-900 font-mono">
        <Container size="lg">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="flex items-center gap-4 pt-4 lg:pt-0 lg:px-4">
              <div className="w-12 h-12 rounded-lg bg-red-50 text-[#C8202F] flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-black text-gray-900">15,000+ m²</div>
                <div className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">TOTAL FACILITY AREA</div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 lg:pt-0 lg:px-4">
              <div className="w-12 h-12 rounded-lg bg-red-50 text-[#C8202F] flex items-center justify-center shrink-0">
                <Cog className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-black text-gray-900">100+</div>
                <div className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">MACHINES & EQUIPMENT</div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 lg:pt-0 lg:px-4">
              <div className="w-12 h-12 rounded-lg bg-red-50 text-[#C8202F] flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-black text-gray-900">150+</div>
                <div className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">SKILLED PROFESSIONALS</div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 lg:pt-0 lg:px-4">
              <div className="w-12 h-12 rounded-lg bg-red-50 text-[#C8202F] flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-black text-gray-900">500+</div>
                <div className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">SUCCESSFUL PROJECTS</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 03 — INDUSTRIES WE SERVE (Light Background Section) */}
      <section className="py-20 bg-[#F8FAFC] border-b border-gray-200">
        <Container size="lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 font-mono">
            <div>
              <div className="flex items-center gap-2 text-[#C8202F] font-bold text-sm uppercase">
                <span>INDUSTRIES WE SERVE</span>
                <span className="w-8 h-0.5 bg-[#C8202F]" />
              </div>
            </div>
            <Link href="/industries" className="text-xs font-bold text-gray-700 hover:text-[#C8202F] uppercase flex items-center gap-1">
              <span>VIEW ALL INDUSTRIES</span>
              <span>→</span>
            </Link>
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {industries.slice(0, 5).map((ind, i) => (
              <StaggerItem key={ind.id}>
                <IndustryCard
                  slug={ind.slug}
                  title={ind.title}
                  description={ind.metaDesc}
                  index={`0${i + 1}`}
                  capabilities={JSON.parse(ind.capabilities || '[]')}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* 04 — OUR CORE CAPABILITIES (Dark Obsidian Section) */}
      <section className="py-20 bg-[#0B0D12] text-white border-b border-gray-800">
        <Container size="lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 font-mono">
            <div>
              <div className="flex items-center gap-2 text-[#EF4444] font-bold text-sm uppercase">
                <span>OUR CORE CAPABILITIES</span>
                <span className="w-8 h-0.5 bg-[#EF4444]" />
              </div>
            </div>
            <Link href="/services" className="text-xs font-bold text-gray-400 hover:text-white uppercase flex items-center gap-1">
              <span>VIEW ALL CAPABILITIES</span>
              <span>→</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 font-mono">
            <Link href="/services/preparation-of-fabrication-drawings" className="bg-[#1D2330] border border-gray-800 hover:border-[#C8202F] p-6 rounded-xl text-center space-y-3 group transition-all">
              <div className="w-12 h-12 rounded-lg bg-red-950/60 border border-red-800 text-[#EF4444] flex items-center justify-center mx-auto group-hover:bg-[#C8202F] group-hover:text-white transition">
                <Wrench className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-white group-hover:text-[#EF4444] uppercase tracking-tight">ENGINEERING & DESIGN</div>
            </Link>

            <Link href="/services/steel-structure-fabrication-erection" className="bg-[#1D2330] border border-gray-800 hover:border-[#C8202F] p-6 rounded-xl text-center space-y-3 group transition-all">
              <div className="w-12 h-12 rounded-lg bg-red-950/60 border border-red-800 text-[#EF4444] flex items-center justify-center mx-auto group-hover:bg-[#C8202F] group-hover:text-white transition">
                <Factory className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-white group-hover:text-[#EF4444] uppercase tracking-tight">STEEL FABRICATION</div>
            </Link>

            <Link href="/services/cnc-plasma-cutting" className="bg-[#1D2330] border border-gray-800 hover:border-[#C8202F] p-6 rounded-xl text-center space-y-3 group transition-all">
              <div className="w-12 h-12 rounded-lg bg-red-950/60 border border-red-800 text-[#EF4444] flex items-center justify-center mx-auto group-hover:bg-[#C8202F] group-hover:text-white transition">
                <Cog className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-white group-hover:text-[#EF4444] uppercase tracking-tight">CNC PLASMA CUTTING</div>
            </Link>

            <Link href="/services/blasting-and-painting" className="bg-[#1D2330] border border-gray-800 hover:border-[#C8202F] p-6 rounded-xl text-center space-y-3 group transition-all">
              <div className="w-12 h-12 rounded-lg bg-red-950/60 border border-red-800 text-[#EF4444] flex items-center justify-center mx-auto group-hover:bg-[#C8202F] group-hover:text-white transition">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-white group-hover:text-[#EF4444] uppercase tracking-tight">BLASTING & PAINTING</div>
            </Link>

            <Link href="/services/piping-solutions" className="bg-[#1D2330] border border-gray-800 hover:border-[#C8202F] p-6 rounded-xl text-center space-y-3 group transition-all">
              <div className="w-12 h-12 rounded-lg bg-red-950/60 border border-red-800 text-[#EF4444] flex items-center justify-center mx-auto group-hover:bg-[#C8202F] group-hover:text-white transition">
                <Layers className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-white group-hover:text-[#EF4444] uppercase tracking-tight">PIPING FABRICATION</div>
            </Link>

            <Link href="/services/installation-and-repair" className="bg-[#1D2330] border border-gray-800 hover:border-[#C8202F] p-6 rounded-xl text-center space-y-3 group transition-all">
              <div className="w-12 h-12 rounded-lg bg-red-950/60 border border-red-800 text-[#EF4444] flex items-center justify-center mx-auto group-hover:bg-[#C8202F] group-hover:text-white transition">
                <Truck className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-white group-hover:text-[#EF4444] uppercase tracking-tight">INSTALLATION & ERECTION</div>
            </Link>
          </div>
        </Container>
      </section>

      {/* 05 — FEATURED PROJECTS (Dark Background Section) */}
      <section className="py-20 bg-[#0F1218] text-white border-b border-gray-800">
        <Container size="lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 font-mono">
            <div>
              <div className="flex items-center gap-2 text-[#EF4444] font-bold text-sm uppercase">
                <span>FEATURED PROJECTS</span>
                <span className="w-8 h-0.5 bg-[#EF4444]" />
              </div>
            </div>
            <Link href="/case-studies" className="text-xs font-bold text-gray-400 hover:text-white uppercase flex items-center gap-1">
              <span>VIEW ALL PROJECTS</span>
              <span>→</span>
            </Link>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {caseStudies.slice(0, 3).map((p, i) => (
              <StaggerItem key={p.id}>
                <ProjectCard
                  slug={p.slug}
                  title={p.title}
                  category={p.category}
                  description={p.description}
                  outcome={p.outcome}
                  imageUrl={p.imageUrl}
                  index={`0${i + 1}`}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* 06 — ABOUT / FACILITY / CERTIFICATIONS (3-Column Layout on Light Background) */}
      <section className="py-20 bg-[#F8FAFC] border-b border-gray-200 text-gray-900">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Col 1: About Story */}
            <div className="space-y-4 font-mono">
              <div className="text-xs font-bold text-gray-500 uppercase">ABOUT AL NAWRAS STEEL</div>
              <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tight leading-tight">
                BUILT ON EXPERIENCE. <br />
                <span className="text-[#C8202F]">DRIVEN BY EXCELLENCE.</span>
              </h3>
              <p className="text-xs text-gray-600 font-sans leading-relaxed">
                Since 1986, Al Nawras Steel Middle East FZC has been a trusted partner delivering high-quality steel fabrication and engineering solutions across the Middle East and international markets.
              </p>
              <div className="space-y-2 pt-2 text-xs font-mono font-bold text-gray-800">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C8202F]" />
                  <span>30+ Years of Engineering Excellence</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C8202F]" />
                  <span>15,000 m² Advanced Fabrication Facility</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C8202F]" />
                  <span>Certified Quality, Safety & Environment</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C8202F]" />
                  <span>Commitment to Innovation & Technology</span>
                </div>
              </div>
              <div className="pt-4">
                <Link href="/about" className="inline-flex items-center gap-2 text-xs font-bold text-[#C8202F] border border-[#C8202F] px-4 py-2 rounded hover:bg-[#C8202F] hover:text-white transition">
                  <span>LEARN MORE ABOUT US</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            {/* Col 2: Our Facility Video Tour */}
            <div className="space-y-4 font-mono">
              <div className="text-xs font-bold text-gray-500 uppercase">OUR FACILITY</div>
              <div className="relative h-64 rounded-xl overflow-hidden group shadow-md">
                <img
                  src="/images/hero-bg.jpg"
                  alt="Al Nawras Facility Yard"
                  className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-[#C8202F] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                    <Play className="w-6 h-6 fill-current ml-1" />
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-600 font-sans">
                Take a virtual tour of our state-of-the-art facility in Hamriyah Free Zone, Sharjah.
              </p>
              <Link href="/about" className="inline-flex items-center gap-2 text-xs font-bold text-[#C8202F] hover:underline">
                <span>WATCH VIDEO TOUR</span>
                <span>→</span>
              </Link>
            </div>

            {/* Col 3: ISO Certifications */}
            <div className="space-y-4 font-mono">
              <div className="text-xs font-bold text-gray-500 uppercase">CERTIFIED FOR EXCELLENCE</div>
              <div className="space-y-3">
                <div className="flex items-center gap-4 p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-red-50 text-[#C8202F] flex items-center justify-center font-bold text-xs shrink-0">
                    ISO
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">ISO 9001:2015</div>
                    <div className="text-[11px] text-gray-500">Quality Management System</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-red-50 text-[#C8202F] flex items-center justify-center font-bold text-xs shrink-0">
                    ISO
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">ISO 14001:2015</div>
                    <div className="text-[11px] text-gray-500">Environmental Management System</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-red-50 text-[#C8202F] flex items-center justify-center font-bold text-xs shrink-0">
                    ISO
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">ISO 45001:2018</div>
                    <div className="text-[11px] text-gray-500">Occupational Health & Safety</div>
                  </div>
                </div>
              </div>
              <div className="pt-2">
                <Link href="/about" className="inline-flex items-center gap-2 text-xs font-bold text-[#C8202F] hover:underline">
                  <span>VIEW ALL CERTIFICATIONS</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 07 — BLOG / LINKEDIN TALENT / LINKEDIN UPDATES (3-Column Layout on White Background) */}
      <section className="py-20 bg-white border-b border-gray-200 text-gray-900">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Col 1: Latest Blog & Technical Articles */}
            <div className="space-y-4 font-mono">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-[#001F5B] uppercase">BLOG & TECHNICAL ARTICLES</div>
                <Link href="/blog" className="text-[11px] font-bold text-gray-500 hover:text-[#C8202F]">VIEW ALL →</Link>
              </div>
              <div className="space-y-3">
                <Link href="/blog" className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded transition group">
                  <div className="w-16 h-12 rounded overflow-hidden bg-gray-100 shrink-0">
                    <img src="/images/hero-bg.jpg" alt="Steel" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400">TECHNICAL ARTICLE</div>
                    <div className="text-xs font-bold text-gray-900 group-hover:text-[#C8202F] line-clamp-1">Structural Steel Fabrication & Erection</div>
                  </div>
                </Link>

                <Link href="/blog" className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded transition group">
                  <div className="w-16 h-12 rounded overflow-hidden bg-gray-100 shrink-0">
                    <img src="/images/hero-bg.jpg" alt="Quality" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400">QUALITY ASSURANCE</div>
                    <div className="text-xs font-bold text-gray-900 group-hover:text-[#C8202F] line-clamp-1">ISO 9001, 14001 & 45001 Welding QA</div>
                  </div>
                </Link>

                <Link href="/blog" className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded transition group">
                  <div className="w-16 h-12 rounded overflow-hidden bg-gray-100 shrink-0">
                    <img src="/images/hero-bg.jpg" alt="CNC Cutting" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400">MANUFACTURING</div>
                    <div className="text-xs font-bold text-gray-900 group-hover:text-[#C8202F] line-clamp-1">High-Definition CNC Plasma Cutting</div>
                  </div>
                </Link>
              </div>
            </div>

            {/* Col 2: LinkedIn Talent & Careers */}
            <div className="space-y-4 font-mono">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-[#001F5B] uppercase">LINKEDIN TALENT & CAREERS</div>
                <Link href="/talent" className="text-[11px] font-bold text-gray-500 hover:text-[#C8202F]">TALENT PAGE →</Link>
              </div>
              <div className="bg-[#1D2330] text-white p-6 rounded-xl space-y-4 border border-[#001F5B]/40 shadow-md">
                <div className="text-xs font-bold text-[#E03A49]">ENGINEERING & FABRICATION TEAM</div>
                <h4 className="text-base font-extrabold uppercase font-display">Build With Al Nawras Steel ME</h4>
                <p className="text-xs text-gray-300 font-sans leading-relaxed">
                  Explore our engineering leadership, certified welding & NDT specialists, and open career opportunities in Hamriyah Free Zone, Sharjah.
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <Link href="/talent" className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-[#001F5B] hover:bg-[#001F5B]/90 px-3 py-2 rounded transition">
                    <span>TALENT</span>
                    <span>→</span>
                  </Link>
                  <Link href="/careers" className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#E03A49] border border-[#C8202F] px-3 py-2 rounded hover:bg-[#C8202F] hover:text-white transition">
                    <span>CAREERS</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Col 3: Latest from LinkedIn */}
            <div className="space-y-4 font-mono">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-gray-900 uppercase">LATEST FROM LINKEDIN</div>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-[11px] font-bold text-gray-500 hover:text-[#C8202F]">VIEW ALL POSTS →</a>
              </div>
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src="/images/brand/ansme-emblem-color.png" alt="Al Nawras Steel ME" className="w-6 h-6 object-contain shrink-0" />
                      <span className="font-bold text-gray-900 text-[11px]">Al Nawras Steel ME</span>
                    </div>
                    <Linkedin className="w-4 h-4 text-[#0077B5]" />
                  </div>
                  <p className="text-gray-600 text-[11px] font-sans line-clamp-2">
                    Another milestone achieved! Proud to deliver exceptional steel solutions that build the future.
                  </p>
                </div>

                <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src="/images/brand/ansme-emblem-color.png" alt="Al Nawras Steel ME" className="w-6 h-6 object-contain shrink-0" />
                      <span className="font-bold text-gray-900 text-[11px]">Al Nawras Steel ME</span>
                    </div>
                    <Linkedin className="w-4 h-4 text-[#0077B5]" />
                  </div>
                  <p className="text-gray-600 text-[11px] font-sans line-clamp-2">
                    Our team in action at the latest project site. Quality. Safety. Excellence.
                  </p>
                </div>

                <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src="/images/brand/ansme-emblem-color.png" alt="Al Nawras Steel ME" className="w-6 h-6 object-contain shrink-0" />
                      <span className="font-bold text-gray-900 text-[11px]">Al Nawras Steel ME</span>
                    </div>
                    <Linkedin className="w-4 h-4 text-[#0077B5]" />
                  </div>
                  <p className="text-gray-600 text-[11px] font-sans line-clamp-2">
                    Investing in technology, building tomorrow's infrastructure today.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 08 — PRE-FOOTER CTA BANNER (Dark Banner) */}
      <section className="bg-[#0B0E14] text-white py-12 border-t border-gray-800 font-mono">
        <Container size="lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-black uppercase tracking-tight">LET'S BUILD SOMETHING STRONGER TOGETHER</h3>
              <p className="text-xs text-gray-400 font-sans mt-1">Ready to start your next project? Get in touch with our team of experts.</p>
            </div>
            <Button href="/contact" variant="primary" size="lg" showArrow className="bg-[#C8202F] hover:bg-[#A61926] text-white shrink-0">
              GET IN TOUCH
            </Button>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
