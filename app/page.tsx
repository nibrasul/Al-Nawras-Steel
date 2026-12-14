import React from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import IndustryCard from '@/components/ui/IndustryCard';
import ProjectCard from '@/components/ui/ProjectCard';
import CertificationCard from '@/components/ui/CertificationCard';
import ClientLogos from '@/components/ui/ClientLogos';
import Button from '@/components/ui/Button';
import JsonLd from '@/components/seo/JsonLd';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/Motion';
import { getIndustries, getServices, getCaseStudies, getBlogPosts, getLinkedInHighlights } from '@/lib/content';
import { ArrowRight, CheckCircle2, Building2, Users, Linkedin, ArrowUpRight } from 'lucide-react';

export const revalidate = 60;

export default async function HomePage() {
  const [industries, services, caseStudies, blogPosts, linkedinPosts] = await Promise.all([
    getIndustries(),
    getServices(),
    getCaseStudies(),
    getBlogPosts(),
    getLinkedInHighlights(),
  ]);

  const coreCapabilities = services.slice(0, 6);
  const coreIndustries = industries.slice(0, 4);
  const featuredProjects = caseStudies.slice(0, 3);
  const recentArticles = blogPosts.slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-[#1D2330] font-sans">
      <JsonLd type="Organization" data={{}} />
      <Header />

      {/* 01 — HERO SECTION */}
      <section className="relative min-h-[78vh] flex items-center bg-[#001F5B] text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/hero-bg.jpg"
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/videos/steel.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#001F5B]/95 via-[#001F5B]/75 to-[#001F5B]/45 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#001F5B]/85 via-transparent to-[#001F5B]/55 z-10" />

        <Container size="lg" className="relative z-20 py-20 sm:py-28">
          <div className="max-w-3xl space-y-6">
            <FadeIn direction="up" delay={0.05}>
              <div className="flex items-center gap-3">
                <span className="w-8 h-0.5 bg-[#C8202F]" />
                <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#E4E6EA]">
                  HAMRIYAH FREE ZONE • SHARJAH, UAE
                </span>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.12}>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-display uppercase tracking-tight leading-[1.03] text-white">
                ENGINEERED FOR <span className="text-[#E4E6EA]">STRENGTH.</span>
                <br />
                BUILT FOR <span className="text-[#C8202F]">INDUSTRY.</span>
              </h1>
            </FadeIn>

            <FadeIn direction="up" delay={0.18}>
              <p className="text-base sm:text-xl text-[#E4E6EA] leading-relaxed max-w-2xl font-sans">
                Advanced steel fabrication and engineering solutions for Oil &amp; Gas, Marine, Civil Engineering, and Heavy Industrial applications—operating out of our 15,000 sqm Sharjah facility since 1986.
              </p>
            </FadeIn>

            <FadeIn direction="up" delay={0.24}>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button href="/request-a-quote" variant="primary" size="lg" showArrow>
                  Request a Quote
                </Button>
                <Button href="/services" variant="secondary" size="lg">
                  Explore Capabilities
                </Button>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* 02 — TRUSTED CLIENT RELATIONSHIPS */}
      <section className="bg-[#F5F7FA] border-b border-[#B9C2D3]/60 py-14 sm:py-16">
        <Container size="lg">
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#B9C2D3]/60 pb-5">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-0.5 bg-[#C8202F]" />
                  <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#C8202F]">
                    PROVEN REGIONAL DELIVERY
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#001F5B] uppercase tracking-tight">
                  Trusted by <span className="text-[#C8202F]">Industry Leaders</span>
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#475569] font-sans max-w-md">
                Serving energy, marine, infrastructure, and industrial leaders across the GCC and internationally.
              </p>
            </div>
            <ClientLogos />
          </div>
        </Container>
      </section>

      {/* 03 — COMPANY CAPABILITIES (ARCHITECTURAL EDITORIAL INDEX) */}
      <section className="py-20 sm:py-24 bg-white border-b border-[#E4E6EA]">
        <Container size="lg">
          <SectionHeader
            eyebrow="ENGINEERING & FABRICATION"
            title="CORE"
            titleAccent="CAPABILITIES"
            description="End-to-end heavy structural steelwork, pressure piping, mud tank systems, CNC plasma cutting, and in-house SA 2.5 blasting and coating."
            actionLink="/services"
            actionText="View All 12 Services"
            theme="light"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {coreCapabilities.map((srv, idx) => (
              <Link
                key={srv.id}
                href={`/services/${srv.slug}`}
                className="group border-b border-[#B9C2D3]/60 pb-6 flex items-start justify-between gap-5 hover:border-[#001F5B] transition-colors"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs font-bold text-[#C8202F] pt-1 shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="text-base sm:text-lg font-extrabold text-[#001F5B] group-hover:text-[#C8202F] font-display uppercase tracking-tight transition-colors">
                      {srv.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-2 font-sans">
                      {srv.description}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#001F5B] group-hover:text-[#C8202F] shrink-0 mt-1 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 04 — INDUSTRIES WE SERVE */}
      <section className="py-20 sm:py-24 bg-[#F5F7FA] border-b border-[#B9C2D3]/50">
        <Container size="lg">
          <SectionHeader
            eyebrow="TARGET SECTORS"
            title="INDUSTRIES"
            titleAccent="WE SERVE"
            description="Specialized steel engineering and heavy fabrication tailored to international codes and demanding operational environments."
            actionLink="/industries"
            actionText="Explore All Sectors"
            theme="light"
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreIndustries.map((ind, i) => (
              <StaggerItem key={ind.id}>
                <IndustryCard
                  slug={ind.slug}
                  title={ind.title}
                  description={ind.metaDesc}
                  index={`0${i + 1}`}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* 05 — FEATURED PROJECTS */}
      <section className="py-20 sm:py-24 bg-white border-b border-[#E4E6EA]">
        <Container size="lg">
          <SectionHeader
            eyebrow="ENGINEERING PORTFOLIO"
            title="FEATURED"
            titleAccent="PROJECTS"
            description="Executed structural assemblies, mud tank skids, rig substructures, and high-pressure piping packages delivered from Sharjah."
            actionLink="/case-studies"
            actionText="View All Case Studies"
            theme="light"
          />

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((cs, i) => (
              <StaggerItem key={cs.id}>
                <ProjectCard
                  slug={cs.slug}
                  title={cs.title}
                  category={cs.category}
                  description={cs.description}
                  outcome={cs.outcome}
                  imageUrl={cs.imageUrl}
                  index={`0${i + 1}`}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* 06 — ABOUT THE COMPANY & FACILITY SHOWCASE */}
      <section className="py-20 sm:py-24 bg-[#001F5B] text-white">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-8 h-0.5 bg-[#C8202F]" />
                <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#B9C2D3]">
                  ESTABLISHED 1986 • SHARJAH, UAE
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-tight leading-tight">
                PRECISION FABRICATION BACKED BY INDUSTRIAL SCALE
              </h2>

              <p className="text-sm sm:text-base text-[#E4E6EA] leading-relaxed font-sans">
                Operating out of a 15,000 sqm manufacturing plant in Hamriyah Free Zone, Al Nawras Steel Middle East FZC integrates engineering detailing, heavy structural fabrication, CNC plasma cutting, and in-house SA 2.5 grit blasting and coating under one roof.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 font-sans text-sm text-[#E4E6EA]">
                {[
                  '30+ Years Regional Track Record',
                  '15,000 sqm Hamriyah Free Zone Plant',
                  '150+ Skilled Engineers & Fabricators',
                  'In-House Blasting, Coating & NDT QA',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C8202F] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <Button href="/about" variant="primary" size="md" showArrow>
                  Company Profile
                </Button>
                <Button href="/contact" variant="secondary" size="md">
                  Visit Sharjah Plant
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="relative h-72 sm:h-96 rounded-sm overflow-hidden border border-white/20 bg-[#1D2330]">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster="/images/hero-bg.jpg"
                  className="w-full h-full object-cover"
                >
                  <source src="/videos/steel.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-[#001F5B]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-white">
                  <span className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#C8202F]" />
                    <span>PLOT 1L-28,29 • HAMRIYAH FREE ZONE</span>
                  </span>
                  <span className="bg-[#001F5B]/90 border border-white/20 px-2.5 py-1 rounded-sm">
                    15,000 SQM PLANT
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 07 — CERTIFICATIONS */}
      <section className="py-20 sm:py-24 bg-[#F5F7FA] border-b border-[#B9C2D3]/50">
        <Container size="lg">
          <SectionHeader
            eyebrow="QUALITY, ENVIRONMENT & SAFETY"
            title="CERTIFIED"
            titleAccent="MANAGEMENT SYSTEMS"
            description="Every fabrication package follows documented inspection routines, material traceability, and international QHSE compliance."
            theme="light"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CertificationCard
              code="ISO 9001:2015"
              title="Quality Management"
              description="Certified quality control across engineering detailing, welding procedures, NDT testing, and final dimensional inspection."
              scope="Design, Fabrication & Erection"
            />
            <CertificationCard
              code="ISO 14001:2015"
              title="Environmental Management"
              description="Controlled blasting, surface coating, and material handling processes minimizing environmental impact across plant operations."
              scope="Plant & Surface Treatment"
            />
            <CertificationCard
              code="ISO 45001:2018"
              title="Occupational Health & Safety"
              description="Strict HSE governance for heavy lifting, crane operations, shop-floor welding, and onsite structural erection."
              scope="Workshop & Site Erection"
            />
          </div>
        </Container>
      </section>

      {/* 08 — BLOG & TECHNICAL INSIGHTS + CAREERS & TALENT */}
      <section className="py-20 sm:py-24 bg-white">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Blog & Technical Insights */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-end justify-between border-b border-[#B9C2D3]/60 pb-4">
                <div>
                  <div className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#C8202F]">
                    TECHNICAL PUBLICATIONS
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#001F5B] font-display uppercase tracking-tight">
                    Blog &amp; Engineering Insights
                  </h2>
                </div>
                <Link
                  href="/blog"
                  className="text-xs font-display font-bold text-[#001F5B] hover:text-[#C8202F] uppercase tracking-wider inline-flex items-center gap-1"
                >
                  <span>All Articles</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="divide-y divide-[#E4E6EA]">
                {recentArticles.map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="py-4 flex items-start justify-between gap-4 group block"
                  >
                    <div className="space-y-1">
                      <div className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[#C8202F]">
                        {post.category}
                      </div>
                      <h3 className="text-base font-bold text-[#001F5B] group-hover:text-[#C8202F] font-display transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-xs text-[#475569] line-clamp-2 font-sans">
                        {post.excerpt}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#001F5B] group-hover:text-[#C8202F] shrink-0 mt-1 transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </div>

            {/* LinkedIn Tags & Highlights + Careers */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-end justify-between border-b border-[#B9C2D3]/60 pb-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 bg-[#001F5B] text-white text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm mb-1.5">
                    <Linkedin className="w-3 h-3 text-[#C8202F]" />
                    <span>LINKEDIN</span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#001F5B] font-display uppercase tracking-tight">
                    From Our Team
                  </h2>
                </div>
                <Link
                  href="/talent"
                  className="text-xs font-display font-bold text-[#001F5B] hover:text-[#C8202F] uppercase tracking-wider inline-flex items-center gap-1"
                >
                  <span>View Updates</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="space-y-3">
                {(linkedinPosts.length > 0
                  ? linkedinPosts.slice(0, 2).map((p) => ({
                      id: p.id,
                      author: p.author,
                      position: p.position,
                      excerpt: p.postExcerpt,
                      url: p.postUrl || '/talent',
                    }))
                  : [
                      {
                        id: 'li-1',
                        author: 'Al Nawras Steel ME',
                        position: 'Engineering & Heavy Fabrication • Sharjah',
                        excerpt: 'ISO 9001, 14001 & 45001 certified structural steelwork, PSL 1 substructure masts, and mud tank systems.',
                        url: '/talent',
                      },
                    ]
                ).map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target={item.url.startsWith('http') ? '_blank' : undefined}
                    rel={item.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="block p-4 bg-[#F5F7FA] border border-[#B9C2D3]/60 hover:border-[#001F5B] rounded-sm transition-colors group"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-display font-bold text-[#001F5B] uppercase">
                        {item.author}
                      </span>
                      <span className="inline-flex items-center gap-1 bg-white border border-[#B9C2D3] text-[#001F5B] text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded-sm">
                        <Linkedin className="w-2.5 h-2.5 text-[#0077B5]" />
                        LINKEDIN
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-[#64748B] mb-1">{item.position}</div>
                    <p className="text-xs text-[#475569] line-clamp-2 font-sans">{item.excerpt}</p>
                  </a>
                ))}
              </div>

              <div className="bg-[#1D2330] text-white p-6 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[10px] font-mono font-semibold uppercase tracking-widest text-[#B9C2D3]">
                    <Users className="w-3.5 h-3.5 text-[#C8202F]" />
                    <span>CAREERS AT SHARJAH PLANT</span>
                  </div>
                  <div className="text-sm font-display font-bold uppercase">
                    Join Our Engineering Workforce
                  </div>
                </div>
                <Button href="/careers" variant="primary" size="sm" showArrow>
                  Careers
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
