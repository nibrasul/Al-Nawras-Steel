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
import { prisma } from '@/lib/db';

export const revalidate = 60; // Revalidate dynamic content every minute

export default async function HomePage() {
  const industries = await prisma.industry.findMany({
    where: { published: true },
    take: 5,
  });

  const caseStudies = await prisma.caseStudy.findMany({
    where: { published: true },
    take: 3,
  });

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-[#DC2626] selection:text-white relative">
      <JsonLd type="Organization" data={{}} />
      <Header />

      {/* 01 — HERO SECTION (High-Res Industrial Welder Photo Hero + High Contrast Dark Vignette Overlay) */}
      <section className="relative min-h-[85vh] flex items-center bg-[#07090D] text-white overflow-hidden border-b border-gray-800">
        <ParallaxBox offset={25} className="absolute inset-0 z-0">
          <img
            src="/images/hero-bg.jpg"
            alt="Al Nawras Steel Industrial Fabrication Facility & UAE Skyline"
            className="absolute inset-0 w-full h-full object-cover filter brightness-[0.72] contrast-[1.1] scale-105"
          />
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/hero-bg.jpg"
            className="absolute inset-0 w-full h-full object-cover filter brightness-[0.75] opacity-60 scale-105"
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
                <span className="bg-[#DC2626] text-white font-mono font-bold text-[10px] uppercase px-2.5 py-1 rounded">
                  [EST. 1986]
                </span>
                <span className="text-xs font-mono font-bold text-[#EF4444] uppercase tracking-widest">
                  30+ YEARS OF ENGINEERING EXCELLENCE IN UAE
                </span>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.2}>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight font-mono leading-none text-white">
                ENGINEERED FOR <span className="text-[#DC2626]">STRENGTH.</span> <br />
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
                <Button href="/request-a-quote" variant="primary" size="lg" showArrow className="bg-[#DC2626] hover:bg-[#B91C1C] text-white">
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
              <div className="w-12 h-12 rounded-lg bg-red-50 text-[#DC2626] flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-black text-gray-900">15,000+ m²</div>
                <div className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">TOTAL FACILITY AREA</div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 lg:pt-0 lg:px-4">
              <div className="w-12 h-12 rounded-lg bg-red-50 text-[#DC2626] flex items-center justify-center shrink-0">
                <Cog className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-black text-gray-900">100+</div>
                <div className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">MACHINES & EQUIPMENT</div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 lg:pt-0 lg:px-4">
              <div className="w-12 h-12 rounded-lg bg-red-50 text-[#DC2626] flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-black text-gray-900">150+</div>
                <div className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">SKILLED PROFESSIONALS</div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 lg:pt-0 lg:px-4">
              <div className="w-12 h-12 rounded-lg bg-red-50 text-[#DC2626] flex items-center justify-center shrink-0">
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
              <div className="flex items-center gap-2 text-[#DC2626] font-bold text-sm uppercase">
                <span>INDUSTRIES WE SERVE</span>
                <span className="w-8 h-0.5 bg-[#DC2626]" />
              </div>
            </div>
            <Link href="/industries" className="text-xs font-bold text-gray-700 hover:text-[#DC2626] uppercase flex items-center gap-1">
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
            <Link href="/services/engineering-design" className="bg-[#12151E] border border-gray-800 hover:border-[#DC2626] p-6 rounded-xl text-center space-y-3 group transition-all">
              <div className="w-12 h-12 rounded-lg bg-red-950/60 border border-red-800 text-[#EF4444] flex items-center justify-center mx-auto group-hover:bg-[#DC2626] group-hover:text-white transition">
                <Wrench className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-white group-hover:text-[#EF4444] uppercase tracking-tight">ENGINEERING & DESIGN</div>
            </Link>

            <Link href="/services/steel-structure-fabrication-erection" className="bg-[#12151E] border border-gray-800 hover:border-[#DC2626] p-6 rounded-xl text-center space-y-3 group transition-all">
              <div className="w-12 h-12 rounded-lg bg-red-950/60 border border-red-800 text-[#EF4444] flex items-center justify-center mx-auto group-hover:bg-[#DC2626] group-hover:text-white transition">
                <Factory className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-white group-hover:text-[#EF4444] uppercase tracking-tight">STEEL FABRICATION</div>
            </Link>

            <Link href="/services/cnc-plasma-cutting" className="bg-[#12151E] border border-gray-800 hover:border-[#DC2626] p-6 rounded-xl text-center space-y-3 group transition-all">
              <div className="w-12 h-12 rounded-lg bg-red-950/60 border border-red-800 text-[#EF4444] flex items-center justify-center mx-auto group-hover:bg-[#DC2626] group-hover:text-white transition">
                <Cog className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-white group-hover:text-[#EF4444] uppercase tracking-tight">CNC PLASMA CUTTING</div>
            </Link>

            <Link href="/services/blasting-and-painting" className="bg-[#12151E] border border-gray-800 hover:border-[#DC2626] p-6 rounded-xl text-center space-y-3 group transition-all">
              <div className="w-12 h-12 rounded-lg bg-red-950/60 border border-red-800 text-[#EF4444] flex items-center justify-center mx-auto group-hover:bg-[#DC2626] group-hover:text-white transition">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-white group-hover:text-[#EF4444] uppercase tracking-tight">BLASTING & PAINTING</div>
            </Link>

            <Link href="/services/piping-solutions" className="bg-[#12151E] border border-gray-800 hover:border-[#DC2626] p-6 rounded-xl text-center space-y-3 group transition-all">
              <div className="w-12 h-12 rounded-lg bg-red-950/60 border border-red-800 text-[#EF4444] flex items-center justify-center mx-auto group-hover:bg-[#DC2626] group-hover:text-white transition">
                <Layers className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-white group-hover:text-[#EF4444] uppercase tracking-tight">PIPING FABRICATION</div>
            </Link>

            <Link href="/services/steel-structure-fabrication-erection" className="bg-[#12151E] border border-gray-800 hover:border-[#DC2626] p-6 rounded-xl text-center space-y-3 group transition-all">
              <div className="w-12 h-12 rounded-lg bg-red-950/60 border border-red-800 text-[#EF4444] flex items-center justify-center mx-auto group-hover:bg-[#DC2626] group-hover:text-white transition">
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
                <span className="text-[#DC2626]">DRIVEN BY EXCELLENCE.</span>
              </h3>
              <p className="text-xs text-gray-600 font-sans leading-relaxed">
                Since 1986, Al Nawras Steel Middle East FZC has been a trusted partner delivering high-quality steel fabrication and engineering solutions across the Middle East and international markets.
              </p>
              <div className="space-y-2 pt-2 text-xs font-mono font-bold text-gray-800">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#DC2626]" />
                  <span>30+ Years of Engineering Excellence</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#DC2626]" />
                  <span>15,000 m² Advanced Fabrication Facility</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#DC2626]" />
                  <span>Certified Quality, Safety & Environment</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#DC2626]" />
                  <span>Commitment to Innovation & Technology</span>
                </div>
              </div>
              <div className="pt-4">
                <Link href="/about" className="inline-flex items-center gap-2 text-xs font-bold text-[#DC2626] border border-[#DC2626] px-4 py-2 rounded hover:bg-[#DC2626] hover:text-white transition">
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
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
                  alt="Al Nawras Facility Yard"
                  className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-[#DC2626] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                    <Play className="w-6 h-6 fill-current ml-1" />
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-600 font-sans">
                Take a virtual tour of our state-of-the-art facility in Hamriyah Free Zone, Sharjah.
              </p>
              <Link href="/about" className="inline-flex items-center gap-2 text-xs font-bold text-[#DC2626] hover:underline">
                <span>WATCH VIDEO TOUR</span>
                <span>→</span>
              </Link>
            </div>

            {/* Col 3: ISO Certifications */}
            <div className="space-y-4 font-mono">
              <div className="text-xs font-bold text-gray-500 uppercase">CERTIFIED FOR EXCELLENCE</div>
              <div className="space-y-3">
                <div className="flex items-center gap-4 p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-red-50 text-[#DC2626] flex items-center justify-center font-bold text-xs shrink-0">
                    ISO
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">ISO 9001:2015</div>
                    <div className="text-[11px] text-gray-500">Quality Management System</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-red-50 text-[#DC2626] flex items-center justify-center font-bold text-xs shrink-0">
                    ISO
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">ISO 14001:2015</div>
                    <div className="text-[11px] text-gray-500">Environmental Management System</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-red-50 text-[#DC2626] flex items-center justify-center font-bold text-xs shrink-0">
                    ISO
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">ISO 45001:2018</div>
                    <div className="text-[11px] text-gray-500">Occupational Health & Safety</div>
                  </div>
                </div>
              </div>
              <div className="pt-2">
                <Link href="/about" className="inline-flex items-center gap-2 text-xs font-bold text-[#DC2626] hover:underline">
                  <span>VIEW ALL CERTIFICATIONS</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 07 — INSIGHTS / NEWSLETTER / LINKEDIN (3-Column Layout on White Background) */}
      <section className="py-20 bg-white border-b border-gray-200 text-gray-900">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Col 1: Latest Insights */}
            <div className="space-y-4 font-mono">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-gray-900 uppercase">LATEST INSIGHTS</div>
                <Link href="/insights" className="text-[11px] font-bold text-gray-500 hover:text-[#DC2626]">VIEW ALL →</Link>
              </div>
              <div className="space-y-3">
                <Link href="/insights" className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded transition group">
                  <div className="w-16 h-12 rounded overflow-hidden bg-gray-100 shrink-0">
                    <img src="https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=200&q=80" alt="Steel" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400">MAY 15, 2024</div>
                    <div className="text-xs font-bold text-gray-900 group-hover:text-[#DC2626] line-clamp-1">The Future of Steel Fabrication</div>
                  </div>
                </Link>

                <Link href="/insights" className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded transition group">
                  <div className="w-16 h-12 rounded overflow-hidden bg-gray-100 shrink-0">
                    <img src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=200&q=80" alt="Quality" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400">APR 28, 2024</div>
                    <div className="text-xs font-bold text-gray-900 group-hover:text-[#DC2626] line-clamp-1">Quality Assurance in Steel Fabrication</div>
                  </div>
                </Link>

                <Link href="/insights" className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded transition group">
                  <div className="w-16 h-12 rounded overflow-hidden bg-gray-100 shrink-0">
                    <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=200&q=80" alt="Sustainable" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400">APR 10, 2024</div>
                    <div className="text-xs font-bold text-gray-900 group-hover:text-[#DC2626] line-clamp-1">Sustainable Steel Solutions</div>
                  </div>
                </Link>
              </div>
            </div>

            {/* Col 2: Quarterly Newsletter */}
            <div className="space-y-4 font-mono">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-gray-900 uppercase">QUARTERLY NEWSLETTER</div>
                <Link href="/insights" className="text-[11px] font-bold text-gray-500 hover:text-[#DC2626]">VIEW ALL NEWSLETTERS →</Link>
              </div>
              <div className="bg-[#0A0D12] text-white p-6 rounded-xl space-y-4 border border-gray-800 shadow-md">
                <div className="text-xs font-bold text-[#EF4444]">Q1 2024 NEWSLETTER</div>
                <h4 className="text-base font-extrabold uppercase">Engineering Excellence in Every Structure</h4>
                <p className="text-xs text-gray-400 font-sans leading-relaxed">
                  Stay updated with our latest projects, achievements, and industry insights.
                </p>
                <Link href="/insights" className="inline-flex items-center gap-2 text-xs font-bold text-[#DC2626] border border-[#DC2626] px-4 py-2 rounded hover:bg-[#DC2626] hover:text-white transition w-full justify-center">
                  <span>READ LATEST NEWSLETTER</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            {/* Col 3: Latest from LinkedIn */}
            <div className="space-y-4 font-mono">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-gray-900 uppercase">LATEST FROM LINKEDIN</div>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-[11px] font-bold text-gray-500 hover:text-[#DC2626]">VIEW ALL POSTS →</a>
              </div>
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#DC2626] text-white flex items-center justify-center font-bold text-[9px]">AN</div>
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
                      <div className="w-6 h-6 rounded-full bg-[#DC2626] text-white flex items-center justify-center font-bold text-[9px]">AN</div>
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
                      <div className="w-6 h-6 rounded-full bg-[#DC2626] text-white flex items-center justify-center font-bold text-[9px]">AN</div>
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
            <Button href="/contact" variant="primary" size="lg" showArrow className="bg-[#DC2626] hover:bg-[#B91C1C] text-white shrink-0">
              GET IN TOUCH
            </Button>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
