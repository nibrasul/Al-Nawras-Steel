import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import QuoteForm from '@/components/forms/QuoteForm';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import StatCard from '@/components/ui/StatCard';
import IndustryCard from '@/components/ui/IndustryCard';
import CapabilityCard from '@/components/ui/CapabilityCard';
import ProjectCard from '@/components/ui/ProjectCard';
import CertificationCard from '@/components/ui/CertificationCard';
import ArticleCard from '@/components/ui/ArticleCard';
import LinkedInCard from '@/components/ui/LinkedInCard';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import JsonLd from '@/components/seo/JsonLd';
import { ScrollProgress, FadeIn, StaggerContainer, StaggerItem, ParallaxBox } from '@/components/ui/Motion';
import { prisma } from '@/lib/db';
import { ShieldCheck, ArrowRight, CheckCircle2, MapPin, Phone, Mail, Play } from 'lucide-react';

export const metadata = {
  title: 'Al Nawras Steel ME | Industrial Steel Fabrication & Engineering Sharjah UAE',
  description: 'ISO 9001, ISO 14001, ISO 45001 certified steel fabrication company operating since 1986 in Sharjah, UAE with 15,000 sqm plant serving Oil & Gas, Marine, and Civil Engineering.',
};

export default async function HomePage() {
  const industries = await prisma.industry.findMany({ take: 6 });
  const services = await prisma.service.findMany({ take: 12 });
  const caseStudies = await prisma.caseStudy.findMany({ take: 6 });
  const newsletters = await prisma.newsletter.findMany({ take: 2 });
  const linkedInHighlights = await prisma.linkedInHighlight.findMany({ take: 2 });

  const clientLogos = [
    { name: 'ENOC', sector: 'Oil & Gas' },
    { name: 'EMARAT', sector: 'Energy & Petroleum' },
    { name: 'ADNOC', sector: 'Oil & Gas' },
    { name: 'DP WORLD', sector: 'Marine & Ports' },
    { name: 'EMAAR', sector: 'Infrastructure' },
    { name: 'HALLIBURTON', sector: 'Oilfield Services' },
    { name: 'M-I SWACO', sector: 'Schlumberger Company' },
    { name: 'METITO', sector: 'Industrial Utilities' },
  ];

  const faqs = [
    {
      question: 'What steel fabrication services does Al Nawras Steel ME provide?',
      answer: 'Al Nawras Steel ME provides 12 core verified solutions including Preparation of Fabrication Drawings, Substructure Mast Manufacturing (PSL 1), Steel Structure Fabrication & Erection, Mud Tank Systems, Piping Solutions, General Fabrication, CNC Plasma Cutting, Steel Material Supply, In-House Blasting & Painting, Onsite Installation & Repair, Technical Manpower Support, and Labour Supply.',
    },
    {
      question: 'Where is Al Nawras Steel ME located and what is its facility scale?',
      answer: 'Al Nawras Steel ME is located in Hamriyah Free Zone, Plot 1L-28,29, Sharjah, UAE across a 15,000 sqm plant complete with in-house blasting and painting bays.',
    },
    {
      question: 'What ISO certifications does Al Nawras Steel ME hold?',
      answer: 'Al Nawras Steel ME holds ISO 9001 (Quality), ISO 14001 (Environmental), and ISO 45001 (Occupational Health & Safety) certifications.',
    },
  ];

  return (
    <div className="min-h-screen bg-industrial-black font-sans text-gray-100 selection:bg-industrial-red selection:text-white relative">
      <ScrollProgress />
      <JsonLd type="Organization" data={{}} />
      <JsonLd type="FAQPage" data={faqs} />

      <Header />

      {/* 01 — HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center bg-industrial-black text-white overflow-hidden border-b border-industrial-border">
        {/* Background Industrial Image & Parallax Video */}
        <ParallaxBox offset={30} className="absolute inset-0 z-0">
          <img
            src="/images/hero-bg.jpg"
            alt="Al Nawras Steel Industrial Fabrication Facility & UAE Skyline"
            className="absolute inset-0 w-full h-full object-cover filter brightness-[0.82] contrast-[1.08] saturate-[1.1] scale-105 transition-all duration-700"
          />
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/hero-bg.jpg"
            className="absolute inset-0 w-full h-full object-cover filter brightness-[0.7] opacity-25 mix-blend-screen scale-105"
          >
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-welder-working-with-sparks-42861-large.mp4"
              type="video/mp4"
            />
          </video>
        </ParallaxBox>

        {/* Gradient Vignette Overlays (Softened for High Image Visibility) */}
        <div className="absolute inset-0 bg-gradient-to-r from-industrial-black/95 via-industrial-black/70 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-industrial-black via-transparent to-industrial-black/40 z-10" />

        {/* Floating ISO Badges (Desktop) */}
        <div className="hidden xl:flex flex-col gap-3 absolute left-8 top-1/2 -translate-y-1/2 z-20 font-mono">
          <FadeIn direction="left" delay={0.2}>
            <div className="bg-industrial-dark/90 backdrop-blur-md border border-industrial-border hover:border-industrial-red p-3 rounded-lg flex items-center gap-3 shadow-2xl transition-all">
              <ShieldCheck className="w-5 h-5 text-industrial-red-bright shrink-0" />
              <div className="text-[10px] font-bold uppercase">
                <div>ISO 9001:2015</div>
                <div className="text-industrial-muted text-[8px]">QUALITY MANAGEMENT</div>
              </div>
            </div>
          </FadeIn>
          <FadeIn direction="left" delay={0.4}>
            <div className="bg-industrial-dark/90 backdrop-blur-md border border-industrial-border hover:border-industrial-red p-3 rounded-lg flex items-center gap-3 shadow-2xl transition-all">
              <ShieldCheck className="w-5 h-5 text-industrial-red-bright shrink-0" />
              <div className="text-[10px] font-bold uppercase">
                <div>ISO 14001:2015</div>
                <div className="text-industrial-muted text-[8px]">ENVIRONMENTAL</div>
              </div>
            </div>
          </FadeIn>
          <FadeIn direction="left" delay={0.6}>
            <div className="bg-industrial-dark/90 backdrop-blur-md border border-industrial-border hover:border-industrial-red p-3 rounded-lg flex items-center gap-3 shadow-2xl transition-all">
              <ShieldCheck className="w-5 h-5 text-industrial-red-bright shrink-0" />
              <div className="text-[10px] font-bold uppercase">
                <div>ISO 45001:2018</div>
                <div className="text-industrial-muted text-[8px]">HEALTH & SAFETY</div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Hero Content */}
        <Container size="lg" className="relative z-20 py-12 sm:py-24 lg:py-32">
          <div className="max-w-3xl space-y-4 sm:space-y-6 lg:pl-10">
            <FadeIn direction="up" delay={0.1}>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="mono">[EST. 1986]</Badge>
                <span className="text-[11px] sm:text-xs font-mono font-bold text-industrial-red-bright uppercase tracking-widest">
                  30+ YEARS OF ENGINEERING EXCELLENCE IN UAE
                </span>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.2}>
              <h1 className="text-3xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight font-mono leading-tight sm:leading-[1.05] text-white">
                ENGINEERED FOR <span className="text-industrial-red drop-shadow-[0_0_20px_rgba(230,46,46,0.6)]">STRENGTH.</span> <br />
                BUILT FOR INDUSTRY.
              </h1>
            </FadeIn>

            <FadeIn direction="up" delay={0.3}>
              <p className="text-xs sm:text-base lg:text-lg text-gray-300 leading-relaxed font-sans max-w-2xl">
                Advanced steel fabrication and engineering solutions for Oil & Gas, Marine, Industrial, and Infrastructure projects operating out of our 15,000 m² Sharjah facility in Hamriyah Free Zone.
              </p>
            </FadeIn>

            {/* Action Buttons */}
            <FadeIn direction="up" delay={0.4}>
              <div className="pt-2 sm:pt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
                <Button href="/request-a-quote" variant="primary" size="lg" showArrow className="w-full sm:w-auto text-center justify-center">
                  REQUEST A QUOTE
                </Button>
                <Button href="/services" variant="secondary" size="lg" className="w-full sm:w-auto text-center justify-center">
                  EXPLORE CAPABILITIES
                </Button>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* 02 — TRUST / STATS COUNTER BAR */}
      <section className="bg-industrial-dark border-b border-industrial-border py-12">
        <Container size="lg">
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <StaggerItem>
              <StatCard
                index="01"
                value="38+"
                label="YEARS OF EXPERIENCE"
                sublabel="Established 1986 in Sharjah, UAE"
              />
            </StaggerItem>
            <StaggerItem>
              <StatCard
                index="02"
                value="15,000+ m²"
                label="FABRICATION FACILITY"
                sublabel="Hamriyah Free Zone Plant & Blasting Bay"
              />
            </StaggerItem>
            <StaggerItem>
              <StatCard
                index="03"
                value="150+"
                label="SKILLED PROFESSIONALS"
                sublabel="Certified Welders & Technical Engineers"
              />
            </StaggerItem>
            <StaggerItem>
              <StatCard
                index="04"
                value="3 ISO"
                label="ISO CERTIFICATIONS"
                sublabel="ISO 9001 • ISO 14001 • ISO 45001"
              />
            </StaggerItem>
          </StaggerContainer>
        </Container>
      </section>

      {/* 03 — ABOUT SECTION */}
      <section className="py-24 sm:py-32 bg-industrial-black border-b border-industrial-border relative overflow-hidden">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Story Column */}
            <div className="lg:col-span-7 space-y-6">
              <FadeIn direction="right">
                <div className="flex items-center gap-2">
                  <Badge variant="mono">[ABOUT US]</Badge>
                  <span className="text-xs font-mono font-bold text-industrial-red-bright uppercase tracking-widest">
                    BUILT ON EXPERIENCE. DRIVEN BY EXCELLENCE.
                  </span>
                </div>
              </FadeIn>

              <FadeIn direction="right" delay={0.1}>
                <h2 className="text-3xl sm:text-5xl font-black text-white font-mono uppercase tracking-tight leading-tight">
                  BUILT ON EXPERIENCE. <br />
                  <span className="text-industrial-red">DRIVEN BY EXCELLENCE.</span>
                </h2>
              </FadeIn>

              <FadeIn direction="right" delay={0.2}>
                <p className="text-sm sm:text-base text-industrial-muted leading-relaxed font-sans">
                  Since 1986, Al Nawras Steel Middle East FZC has been a trusted partner delivering high-quality steel fabrication and engineering solutions across the Middle East and international markets.
                </p>
              </FadeIn>

              <StaggerContainer delay={0.3} className="space-y-3 font-mono">
                <StaggerItem className="flex items-center gap-3 text-xs sm:text-sm text-gray-200">
                  <CheckCircle2 className="w-5 h-5 text-industrial-red-bright shrink-0" />
                  <span>30+ Years of Engineering Excellence</span>
                </StaggerItem>
                <StaggerItem className="flex items-center gap-3 text-xs sm:text-sm text-gray-200">
                  <CheckCircle2 className="w-5 h-5 text-industrial-red-bright shrink-0" />
                  <span>15,000 m² Advanced Fabrication Facility</span>
                </StaggerItem>
                <StaggerItem className="flex items-center gap-3 text-xs sm:text-sm text-gray-200">
                  <CheckCircle2 className="w-5 h-5 text-industrial-red-bright shrink-0" />
                  <span>Certified Quality, Safety & Environment</span>
                </StaggerItem>
                <StaggerItem className="flex items-center gap-3 text-xs sm:text-sm text-gray-200">
                  <CheckCircle2 className="w-5 h-5 text-industrial-red-bright shrink-0" />
                  <span>Commitment to Innovation & Technology</span>
                </StaggerItem>
              </StaggerContainer>

              <FadeIn direction="right" delay={0.4} className="pt-2">
                <Button href="/about" variant="primary" size="md" showArrow>
                  MORE ABOUT US
                </Button>
              </FadeIn>
            </div>

            {/* Right Curved Photo Column */}
            <div className="lg:col-span-5">
              <FadeIn direction="scale" delay={0.2}>
                <div className="relative h-[420px] sm:h-[500px] w-full rounded-2xl overflow-hidden border border-industrial-border shadow-industrial group">
                  <img
                    src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80"
                    alt="Al Nawras Steel Industrial Structure"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-industrial-black via-industrial-black/30 to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6 p-5 bg-industrial-dark/95 backdrop-blur-md border border-industrial-border rounded-xl font-mono">
                    <div className="text-xs font-bold text-white uppercase">SHARJAH PLANT & BLASTING BAY</div>
                    <div className="text-[11px] text-industrial-muted mt-0.5">Plot 1L-28,29, Hamriyah Free Zone</div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </Container>
      </section>

      {/* 04 — INDUSTRIES WE SERVE */}
      <section className="py-24 sm:py-32 bg-industrial-dark border-b border-industrial-border relative">
        <Container size="lg">
          <SectionHeader
            index="04"
            eyebrow="TARGET SECTORS"
            title="INDUSTRIES WE"
            titleAccent="SERVE"
            description="Delivering heavy structural steel, mud tanks, and high-pressure piping tailored to the stringent demands of key industrial sectors."
            actionLink="/industries"
            actionText="EXPLORE ALL SECTORS"
          />

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {industries.map((ind, i) => (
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

      {/* 05 — CORE CAPABILITIES */}
      <section className="py-24 sm:py-32 bg-industrial-black border-b border-industrial-border">
        <Container size="lg">
          <SectionHeader
            index="05"
            eyebrow="ENGINEERING SOLUTIONS"
            title="OUR CORE"
            titleAccent="CAPABILITIES"
            description="End-to-end solutions from engineering to installation with uncompromised quality and safety."
            actionLink="/services"
            actionText="VIEW ALL SERVICES"
          />

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((s, i) => (
              <StaggerItem key={s.id}>
                <CapabilityCard
                  slug={s.slug}
                  title={s.title}
                  description={s.description}
                  process={s.process}
                  materials={s.materials}
                  index={i < 9 ? `0${i + 1}` : `${i + 1}`}
                  variant={i < 3 ? 'featured' : 'compact'}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* 06 — FEATURED PROJECTS */}
      <section className="py-24 sm:py-32 bg-industrial-dark border-b border-industrial-border">
        <Container size="lg">
          <SectionHeader
            index="06"
            eyebrow="PROVEN TRACK RECORD"
            title="FEATURED"
            titleAccent="PROJECTS"
            description="Showcasing executed structural mast fabrications, shop-floor mock assemblies, mud tank units, and high-pressure pipe spools."
            actionLink="/case-studies"
            actionText="VIEW ALL PROJECTS"
          />

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {caseStudies.map((p, i) => (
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

      {/* 07 — FACILITY & ISO CERTIFICATIONS */}
      <section className="py-24 sm:py-32 bg-industrial-black border-b border-industrial-border">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-6 space-y-4 font-mono">
              <Badge variant="mono">[OUR FACILITY]</Badge>
              <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
                BUILT FOR <span className="text-industrial-red">BIGGER PROJECTS</span>
              </h2>
              <p className="text-sm text-industrial-muted leading-relaxed font-sans">
                Our fully equipped fabrication facility in Hamriyah Free Zone, Sharjah is built to handle complex and large-scale projects with safety and efficiency.
              </p>
            </div>
            <div className="lg:col-span-6 flex justify-start lg:justify-end">
              <Button href="/about" variant="secondary" size="md" showArrow>
                VIEW FACILITY TOUR
              </Button>
            </div>
          </div>

          <SectionHeader
            index="CERTIFICATIONS"
            eyebrow="QUALITY & SAFETY STANDARDS"
            title="CERTIFIED FOR"
            titleAccent="EXCELLENCE"
            description="Our management systems are certified to international ISO standards."
            actionLink="/about"
            actionText="VIEW CERTIFICATIONS"
          />

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <StaggerItem>
              <CertificationCard
                code="ISO 9001"
                title="Quality Management System"
                description="Ensuring absolute precision, material traceability, and NDT compliance across all steel fabrication workflows."
                scope="Certified Quality Management System"
              />
            </StaggerItem>
            <StaggerItem>
              <CertificationCard
                code="ISO 14001"
                title="Environmental Management"
                description="Responsible raw material utilization, waste management, and controlled grit blasting operations."
                scope="Environmental Management System"
              />
            </StaggerItem>
            <StaggerItem>
              <CertificationCard
                code="ISO 45001"
                title="Occupational Health & Safety"
                description="Strict site safety protocols, zero-harm shopfloor policies, and certified crane rigging procedures."
                scope="Health & Safety Management"
              />
            </StaggerItem>
          </StaggerContainer>
        </Container>
      </section>

      {/* 08 — CLIENT TRACK RECORD */}
      <section className="py-16 bg-industrial-dark border-b border-industrial-border">
        <Container size="lg">
          <div className="text-center space-y-2 mb-10">
            <Badge variant="mono">[CLIENT TRACK RECORD]</Badge>
            <h3 className="text-xl sm:text-2xl font-bold font-mono text-white uppercase">
              TRUSTED BY LEADING COMPANIES ACROSS THE MIDDLE EAST
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {clientLogos.map((c, i) => (
              <div
                key={i}
                className="bg-industrial-surface border border-industrial-border p-4 rounded text-center space-y-1 hover:border-industrial-red/50 transition duration-300"
              >
                <div className="font-mono font-black text-sm text-gray-200">{c.name}</div>
                <div className="text-[9px] font-mono text-industrial-muted uppercase">{c.sector}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 09 — INSIGHTS / FROM LINKEDIN */}
      <section className="py-24 sm:py-32 bg-industrial-black border-b border-industrial-border">
        <Container size="lg">
          <SectionHeader
            index="INSIGHTS"
            eyebrow="FROM LINKEDIN & PUBLICATIONS"
            title="OFFICIAL COMPANY"
            titleAccent="INSIGHTS"
            description="Download quarterly engineering newsletters and follow updates from Al Nawras Steel leadership."
            actionLink="/insights"
            actionText="VIEW ALL INSIGHTS"
          />

          <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {newsletters.map((n) => (
              <StaggerItem key={n.id}>
                <ArticleCard
                  quarter={n.quarter}
                  year={n.year}
                  title={n.title}
                  pdfUrl={n.pdfUrl}
                  highlights={n.highlights}
                />
              </StaggerItem>
            ))}

            {linkedInHighlights.map((l) => (
              <StaggerItem key={l.id}>
                <LinkedInCard
                  author={l.author}
                  position={l.position}
                  postExcerpt={l.postExcerpt}
                  publishedDate={l.publishedDate}
                  postUrl={l.postUrl}
                  imageUrl={l.imageUrl}
                  category={l.category}
                  featured={l.featured}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* 10 — HAVE A PROJECT IN MIND? LEAD FORM */}
      <section className="py-24 sm:py-32 bg-industrial-dark border-b border-industrial-border relative">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Contact Details Column */}
            <div className="lg:col-span-5 space-y-8 font-mono">
              <FadeIn direction="left">
                <div className="space-y-3">
                  <Badge variant="mono">[CONVERSION LAYER]</Badge>
                  <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
                    HAVE A PROJECT <span className="text-industrial-red">IN MIND?</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-industrial-muted leading-relaxed font-sans">
                    Let&apos;s build something stronger together. Submit your specifications to our Sharjah technical department.
                  </p>
                </div>
              </FadeIn>

              <div className="space-y-6 pt-4 border-t border-industrial-border text-xs">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-industrial-surface border border-industrial-border text-industrial-red-bright flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase">GET IN TOUCH</h4>
                    <p className="text-industrial-muted leading-relaxed font-sans pt-1">
                      Al Nawras Steel Middle East FZC<br />
                      P.O. Box 41702, Hamriyah Free Zone<br />
                      Plot no. 1L-28,29 — Sharjah, UAE
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-industrial-surface border border-industrial-border text-industrial-red-bright flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase">TELEPHONE</h4>
                    <p className="text-industrial-muted font-sans pt-1">
                      +971 6 527 7885
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-industrial-surface border border-industrial-border text-industrial-red-bright flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase">EMAIL</h4>
                    <p className="text-industrial-muted font-sans pt-1">
                      admin@alnawrassteel.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Lead Form Column */}
            <div className="lg:col-span-7">
              <FadeIn direction="up">
                <QuoteForm sourcePage="homepage_footer" title="REQUEST A QUOTE" subtitle="Fill out your project specifications below." />
              </FadeIn>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}

