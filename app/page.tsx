import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Linkedin,
  FileText,
  MapPin,
} from 'lucide-react';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import IndustryCard from '@/components/ui/IndustryCard';
import ProjectCard from '@/components/ui/ProjectCard';
import JsonLd from '@/components/seo/JsonLd';
import {
  getIndustries,
  getServices,
  getCaseStudies,
  getNewsletters,
  getLinkedInHighlights,
} from '@/lib/content';

export const revalidate = 60;

export default async function HomePage() {
  const [industries, services, caseStudies, newsletters, linkedinPosts] = await Promise.all([
    getIndustries(true),
    getServices(6),
    getCaseStudies(3),
    getNewsletters(),
    getLinkedInHighlights(),
  ]);

  const leadCaseStudy = caseStudies[0] ?? null;
  const secondaryCaseStudies = caseStudies.slice(1, 3);
  const latestNewsletter = newsletters[0] ?? null;

  return (
    <div className="min-h-screen bg-white text-graphite-900 font-sans">
      <JsonLd type="Organization" data={{}} />
      <Header />

      {/* 01 — ASYMMETRIC CINEMATIC HERO */}
      <section className="relative bg-graphite-900 text-white border-b border-canvas-border-dark overflow-hidden">
        <div className="absolute inset-0 bg-architectural-grid-dark opacity-70 pointer-events-none" />

        <Container size="lg" className="relative z-10 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.16em]">
                <span className="px-2.5 py-1 bg-accent-red text-white font-semibold">
                  Est. 1986
                </span>
                <span className="text-graphite-300">
                  Hamriyah Free Zone • Sharjah, UAE
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[56px] xl:text-[62px] font-semibold tracking-[-0.03em] leading-[1.06] text-white">
                Heavy steel fabrication engineered for global industry.
              </h1>

              <p className="text-base sm:text-lg text-graphite-300 leading-relaxed max-w-xl">
                Al Nawras Steel Middle East FZC delivers certified structural steelwork, rig substructures, mud tank systems, and industrial piping across Oil &amp; Gas, Marine Engineering, Steel Structures, and Heavy Industrial Manufacturing.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  href="/request-a-quote"
                  className="inline-flex items-center justify-center gap-2 bg-accent-red hover:bg-accent-red-hover text-white px-6 py-3.5 text-sm font-semibold tracking-tight transition-colors"
                >
                  <span>Request a Quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white border border-graphite-600 hover:border-white transition-colors"
                >
                  Explore Capabilities
                </Link>
              </div>

              {/* Verified Standards Strip */}
              <div className="pt-8 mt-4 border-t border-canvas-border-dark grid grid-cols-2 sm:grid-cols-4 gap-4 text-[11px] font-mono text-graphite-300">
                <div>
                  <div className="text-white font-semibold">ISO 9001:2015</div>
                  <div className="text-graphite-400 mt-0.5">Quality Mgmt</div>
                </div>
                <div>
                  <div className="text-white font-semibold">ISO 14001:2015</div>
                  <div className="text-graphite-400 mt-0.5">Environmental</div>
                </div>
                <div>
                  <div className="text-white font-semibold">ISO 45001:2018</div>
                  <div className="text-graphite-400 mt-0.5">Health &amp; Safety</div>
                </div>
                <div>
                  <div className="text-white font-semibold">API PSL 1</div>
                  <div className="text-graphite-400 mt-0.5">Mast Compliance</div>
                </div>
              </div>
            </div>

            {/* Right Framed Industrial Media Viewport */}
            <div className="lg:col-span-5">
              <div className="border border-canvas-border-dark bg-graphite-950 p-2">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-graphite-800">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster="/images/hero-bg.jpg"
                    className="w-full h-full object-cover filter brightness-90"
                  >
                    <source src="/videos/steel.mp4" type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-graphite-950/70 via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="px-3 py-2.5 flex items-center justify-between text-[11px] font-mono text-graphite-400 border-t border-canvas-border-dark">
                  <span className="inline-flex items-center gap-1.5 text-graphite-300">
                    <MapPin className="w-3.5 h-3.5 text-accent-red-light" />
                    Plot 1L-28,29 • Sharjah
                  </span>
                  <span>SA 2.5 &amp; NDT</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 02 — EDITORIAL COMPANY INTRODUCTION */}
      <section className="py-20 sm:py-24 bg-canvas-warm border-b border-canvas-border">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-graphite-500">
                <span className="text-accent-red font-semibold">01</span> / Company Heritage
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-graphite-900">
                Built on engineering discipline since 1986.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-base sm:text-lg text-graphite-600 leading-relaxed">
                Operating from Hamriyah Free Zone in Sharjah, UAE, Al Nawras Steel Middle East FZC executes structural fabrication, oilfield equipment manufacturing, piping spools, CNC plasma cutting, and in-house surface treatment under unified ISO management systems.
              </p>

              <blockquote className="border-l-2 border-accent-red pl-5 py-1 space-y-2">
                <p className="text-sm sm:text-base text-graphite-800 italic leading-relaxed">
                  &ldquo;We have built steadily, with quality being our main driving force, and are proud of our reputation as one of the most reliable fabrication contractors in the UAE and Middle East.&rdquo;
                </p>
                <footer className="text-xs font-mono text-graphite-500">
                  — Shalvin Mendez, CEO, Al Nawras Steel
                </footer>
              </blockquote>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold text-graphite-900 hover:text-accent-red transition-colors"
                >
                  <span>Read Company Profile</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 03 — INDUSTRIES WE SERVE (4 AGREED CORE SECTORS) */}
      <section className="py-20 sm:py-24 bg-white border-b border-canvas-border">
        <Container size="lg">
          <SectionHeader
            index="02"
            eyebrow="Industries We Serve"
            title="Specialized fabrication for core industrial sectors"
            description="Dedicated engineering workflows, material traceability, and protective coating systems tailored to sector-specific operating demands."
            actionText="All Industries"
            actionHref="/industries"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {industries.slice(0, 4).map((ind, i) => (
              <IndustryCard
                key={ind.id}
                slug={ind.slug}
                title={ind.title}
                description={ind.metaDesc}
                index={`0${i + 1}`}
                capabilities={JSON.parse(ind.capabilities || '[]')}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* 04 — ENGINEERING & MANUFACTURING CAPABILITIES */}
      <section className="py-20 sm:py-24 bg-graphite-900 text-white border-b border-canvas-border-dark">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-graphite-400">
                <span className="text-accent-red-light font-semibold">03</span> / Capabilities
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-white">
                End-to-end fabrication under one roof.
              </h2>
              <p className="text-sm sm:text-base text-graphite-300 leading-relaxed">
                From detailed shop drawings and CNC profile cutting to certified welding, NDT inspection, SA 2.5 grit blasting, and onsite erection.
              </p>
              <div className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 bg-white text-graphite-900 hover:bg-accent-red hover:text-white px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <span>View All 12 Services</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-canvas-border-dark border-t border-b border-canvas-border-dark">
              {services.map((srv, idx) => (
                <Link
                  key={srv.id}
                  href={`/services/${srv.slug}`}
                  className="group py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-graphite-800/60 px-3 -mx-3 transition-colors"
                >
                  <div className="flex items-start gap-4 max-w-xl">
                    <span className="text-xs font-mono text-accent-red-light pt-1 shrink-0">
                      0{idx + 1}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-white group-hover:text-accent-red-light transition-colors">
                        {srv.title}
                      </h3>
                      <p className="text-sm text-graphite-400 leading-relaxed line-clamp-2">
                        {srv.description}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-graphite-500 group-hover:text-white shrink-0 transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 05 — SELECTED CASE STUDIES (ASYMMETRIC SHOWCASE) */}
      <section className="py-20 sm:py-24 bg-canvas-warm border-b border-canvas-border">
        <Container size="lg">
          <SectionHeader
            index="04"
            eyebrow="Case Studies"
            title="Selected fabrication executions"
            description="Documented engineering challenges, fabrication methodologies, and verified inspection outcomes."
            actionText="All Case Studies"
            actionHref="/case-studies"
          />

          {leadCaseStudy && (
            <Link
              href={`/case-studies/${leadCaseStudy.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 bg-white border border-canvas-border hover:border-graphite-900 transition-all mb-6 overflow-hidden"
            >
              <div className="lg:col-span-6 bg-graphite-900 bg-architectural-grid-dark p-8 sm:p-10 flex flex-col justify-between min-h-[260px]">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-accent-red-light">
                    Featured Case Study • {leadCaseStudy.category}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-graphite-400 group-hover:text-white transition-colors" />
                </div>
                <div className="text-xs font-mono text-graphite-400 pt-10">
                  Project Photography — Pending Client Asset
                </div>
              </div>

              <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <h3 className="text-2xl font-semibold tracking-tight text-graphite-900 group-hover:text-accent-red transition-colors">
                    {leadCaseStudy.title}
                  </h3>
                  <p className="text-sm sm:text-base text-graphite-500 leading-relaxed">
                    {leadCaseStudy.description}
                  </p>
                </div>
                {leadCaseStudy.outcome && (
                  <div className="pt-4 border-t border-canvas-border flex items-start gap-2.5 text-sm text-graphite-700">
                    <CheckCircle2 className="w-4 h-4 text-accent-red shrink-0 mt-0.5" />
                    <span>{leadCaseStudy.outcome}</span>
                  </div>
                )}
              </div>
            </Link>
          )}

          {secondaryCaseStudies.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {secondaryCaseStudies.map((cs, i) => (
                <ProjectCard
                  key={cs.id}
                  slug={cs.slug}
                  title={cs.title}
                  category={cs.category}
                  description={cs.description}
                  outcome={cs.outcome}
                  imageUrl={cs.imageUrl}
                  index={`0${i + 2}`}
                />
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* 06 — INFRASTRUCTURE & CERTIFICATIONS */}
      <section className="py-20 sm:py-24 bg-white border-b border-canvas-border">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-graphite-500">
                <span className="text-accent-red font-semibold">05</span> / Infrastructure &amp; QA
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-graphite-900">
                Sharjah plant operations &amp; certified standards
              </h2>
              <p className="text-sm sm:text-base text-graphite-500 leading-relaxed">
                Located at Plot 1L-28,29 in Hamriyah Free Zone, Sharjah, our facility integrates heavy structural fabrication, CNC plasma cutting, and enclosed surface preparation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-graphite-700">
                <div className="flex items-center gap-2.5 p-3.5 bg-canvas-warm border border-canvas-border">
                  <CheckCircle2 className="w-4 h-4 text-accent-red shrink-0" />
                  <span>In-House SA 2.5 Grit Blasting</span>
                </div>
                <div className="flex items-center gap-2.5 p-3.5 bg-canvas-warm border border-canvas-border">
                  <CheckCircle2 className="w-4 h-4 text-accent-red shrink-0" />
                  <span>CNC Plasma Cutting Lines</span>
                </div>
                <div className="flex items-center gap-2.5 p-3.5 bg-canvas-warm border border-canvas-border">
                  <CheckCircle2 className="w-4 h-4 text-accent-red shrink-0" />
                  <span>PSL 1 Substructure Assembly</span>
                </div>
                <div className="flex items-center gap-2.5 p-3.5 bg-canvas-warm border border-canvas-border">
                  <CheckCircle2 className="w-4 h-4 text-accent-red shrink-0" />
                  <span>NDT &amp; Hydro-Test Inspection</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 divide-y divide-canvas-border border-t border-b border-canvas-border">
              {[
                {
                  code: 'ISO 9001:2015',
                  name: 'Quality Management System',
                  detail: 'Material traceability, welding procedure qualification, and NDT inspection.',
                },
                {
                  code: 'ISO 14001:2015',
                  name: 'Environmental Management System',
                  detail: 'Controlled grit blasting, coating containment, and responsible waste handling.',
                },
                {
                  code: 'ISO 45001:2018',
                  name: 'Occupational Health & Safety',
                  detail: 'Shop-floor safety governance, certified rigging, and onsite erection protocols.',
                },
              ].map((cert) => (
                <div key={cert.code} className="py-5 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-mono font-semibold text-accent-red">{cert.code}</div>
                    <h3 className="text-base font-semibold text-graphite-900">{cert.name}</h3>
                    <p className="text-sm text-graphite-500">{cert.detail}</p>
                  </div>
                  <ShieldCheck className="w-5 h-5 text-graphite-400 shrink-0 mt-1" />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 07 — INSIGHTS & LINKEDIN HIGHLIGHTS */}
      <section className="py-20 sm:py-24 bg-canvas-warm">
        <Container size="lg">
          <SectionHeader
            index="06"
            eyebrow="Insights & Publications"
            title="Corporate bulletins & leadership updates"
            actionText="Visit Insights Hub"
            actionHref="/insights"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Quarterly Newsletter */}
            <div className="bg-white border border-canvas-border p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.15em] text-graphite-400">
                  <span>Quarterly Newsletter</span>
                  <FileText className="w-4 h-4 text-accent-red" />
                </div>
                {latestNewsletter ? (
                  <>
                    <h3 className="text-xl font-semibold text-graphite-900">
                      {latestNewsletter.title}
                    </h3>
                    <p className="text-sm text-graphite-500 leading-relaxed">
                      {latestNewsletter.highlights}
                    </p>
                  </>
                ) : (
                  <>
                    <h3 className="text-xl font-semibold text-graphite-900">
                      Al Nawras Quarterly Engineering Bulletins
                    </h3>
                    <p className="text-sm text-graphite-500 leading-relaxed">
                      Approved quarterly newsletters and facility updates are published in the Insights Hub once uploaded via the CMS.
                    </p>
                  </>
                )}
              </div>
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold text-graphite-900 hover:text-accent-red transition-colors"
              >
                <span>Open Newsletter Archive</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Manual LinkedIn Highlights */}
            <div className="bg-white border border-canvas-border p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.15em] text-graphite-400">
                  <span>From Our Team on LinkedIn</span>
                  <Linkedin className="w-4 h-4 text-[#0077B5]" />
                </div>
                {linkedinPosts.length > 0 ? (
                  <div className="space-y-4">
                    {linkedinPosts.slice(0, 2).map((post) => (
                      <div key={post.id} className="pb-4 border-b border-canvas-border last:border-0 last:pb-0">
                        <div className="text-sm font-semibold text-graphite-900">{post.author}</div>
                        <div className="text-xs text-graphite-400 mb-1.5">{post.position}</div>
                        <p className="text-sm text-graphite-600 line-clamp-2">{post.postExcerpt}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <>
                    <h3 className="text-xl font-semibold text-graphite-900">
                      Curated Corporate &amp; Leadership Updates
                    </h3>
                    <p className="text-sm text-graphite-500 leading-relaxed">
                      Selected leadership announcements from Al Nawras Steel Middle East FZC are managed and published manually through the LinkedIn Highlights CMS.
                    </p>
                  </>
                )}
              </div>
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold text-graphite-900 hover:text-accent-red transition-colors"
              >
                <span>View LinkedIn Highlights</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
