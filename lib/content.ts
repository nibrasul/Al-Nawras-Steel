import { prisma } from '@/lib/db';

export interface IndustryRecord {
  id: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDesc: string;
  heroText: string;
  challenges: string;
  capabilities: string;
  published: boolean;
}

export interface ServiceRecord {
  id: string;
  slug: string;
  title: string;
  description: string;
  process: string | null;
  materials: string | null;
  published: boolean;
}

export interface CaseStudyRecord {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  challenge: string | null;
  solution: string | null;
  outcome: string | null;
  imageUrl: string | null;
  published: boolean;
}

export interface NewsletterRecord {
  id: string;
  quarter: string;
  year: number;
  title: string;
  pdfUrl: string;
  highlights: string | null;
  published: boolean;
}

export interface LinkedInRecord {
  id: string;
  author: string;
  position: string;
  postExcerpt: string;
  publishedDate: Date;
  imageUrl: string | null;
  postUrl: string | null;
  category: string | null;
  featured: boolean;
}

/**
 * Core agreed sectors from the Proposal & Annexure A:
 * 1. Steel Structures (civil-engineering)
 * 2. Marine Engineering (marine)
 * 3. Oil & Gas (oil-gas)
 * 4. Heavy Industrial Machine Manufacturing (industrial)
 */
const FALLBACK_CORE_INDUSTRIES: IndustryRecord[] = [
  {
    id: 'ind-oil-gas',
    slug: 'oil-gas',
    title: 'Oil & Gas',
    metaTitle: 'Steel Fabrication Solutions for Oil & Gas | Al Nawras Steel ME',
    metaDesc:
      'ISO-certified steel fabrication for oil & gas infrastructure, mud tank systems, PSL 1 substructure masts, skids, and piping solutions in Sharjah, UAE.',
    heroText: 'Heavy-duty steel solutions engineered for onshore and offshore rig operations.',
    challenges: JSON.stringify([
      'Extreme operating pressures and corrosive offshore environments',
      'Strict international compliance requirements including API PSL 1 and ISO standards',
      'Tight project schedules requiring synchronized fabrication and trial assembly',
    ]),
    capabilities: JSON.stringify([
      'Manufacturing of PSL 1 Substructure Masts',
      'Fabrication & Assembly of Mud Tank Systems',
      'High-Pressure Piping Solutions (Carbon, Stainless & Alloy Steels)',
      'In-house SA 2.5 Grit Blasting and Protective Coating',
    ]),
    published: true,
  },
  {
    id: 'ind-marine',
    slug: 'marine',
    title: 'Marine Engineering',
    metaTitle: 'Marine & Offshore Steel Fabrication Services | Al Nawras Steel ME',
    metaDesc:
      'High-durability structural steel fabrication, spool fabrication, and surface treatment for marine and offshore operations.',
    heroText: 'Precision marine structural steelwork with in-house blasting and protective coating.',
    challenges: JSON.stringify([
      'Severe saltwater corrosion requiring specialized surface preparation',
      'Heavy dynamic load requirements for vessel and deck structures',
    ]),
    capabilities: JSON.stringify([
      'Structural Frame & Skid Fabrication',
      'In-House Surface Preparation (SA 2.5 Blasting & Painting)',
      'Stainless & Alloy Material Fabrication',
    ]),
    published: true,
  },
  {
    id: 'ind-steel-structures',
    slug: 'civil-engineering',
    title: 'Steel Structures',
    metaTitle: 'Structural Steel Fabrication & Erection | Al Nawras Steel ME',
    metaDesc:
      'Structural steel detailing, fabrication, and erection for industrial plants, commercial frames, and civil infrastructure across the Middle East.',
    heroText: 'Structural steel engineering built on ISO-certified quality and fabrication precision.',
    challenges: JSON.stringify([
      'Complex architectural and structural drawings requiring exact shop detailing',
      'Onsite assembly logistics and erection safety protocols',
    ]),
    capabilities: JSON.stringify([
      'Preparation of Detailed Fabrication Drawings',
      'Steel Structure Fabrication & Onsite Erection',
      'CNC Plasma Cutting & General Machining',
    ]),
    published: true,
  },
  {
    id: 'ind-heavy-industrial',
    slug: 'industrial',
    title: 'Heavy Industrial Machine Manufacturing',
    metaTitle: 'Heavy Industrial Machine & Steel Fabrication | Al Nawras Steel ME',
    metaDesc:
      'Plant machinery frames, skid units, CNC plasma cutting, and custom industrial fabrication in Hamriyah Free Zone, Sharjah.',
    heroText: 'Turnkey heavy industrial fabrication, precision machining, and skid assembly.',
    challenges: JSON.stringify([
      'Custom mechanical components requiring tight dimensional tolerances',
      'Heavy-duty structural frames for plant machinery and process skids',
    ]),
    capabilities: JSON.stringify([
      'CNC Plasma Cutting & General Machining',
      'Custom Skid Units & General Fabrication',
      'Technical Manpower Support',
    ]),
    published: true,
  },
];

const FALLBACK_SERVICES: ServiceRecord[] = [
  {
    id: 'srv-01',
    slug: 'preparation-of-fabrication-drawings',
    title: 'Preparation of Fabrication Drawings',
    description:
      'Detailed engineering and shop fabrication drawings prepared to ensure accurate manufacturing compliance and seamless assembly.',
    process: 'Client Drawing Review -> 3D Modeling -> Detailing & Connection Specs -> Client Approval -> Shop Floor Release',
    materials: 'Structural Steel Specs, Shop Detailing Specs',
    published: true,
  },
  {
    id: 'srv-02',
    slug: 'substructure-mast-manufacturing',
    title: 'Manufacturing of Substructure Masts',
    description:
      'Manufacturing of PSL 1 substructure masts engineered to meet oilfield and drilling rig structural standards.',
    process: 'Engineering Detailing -> Material Selection -> Precision Welding -> Load Testing Support -> Coating & Delivery',
    materials: 'High-Yield Structural Alloy Steels',
    published: true,
  },
  {
    id: 'srv-03',
    slug: 'steel-structure-fabrication-erection',
    title: 'Fabrication & Erection of Steel Structures',
    description:
      'Structural steelwork fabrication and onsite erection for industrial, chemical, and commercial facilities across the Middle East.',
    process: 'Material Cutting & Fitting -> Certified Welding -> Inspection -> Onsite Crane Erection & Bolting',
    materials: 'Beams, Columns, Trusses, Mild Steel, High-Strength Steels',
    published: true,
  },
  {
    id: 'srv-04',
    slug: 'mud-tank-systems',
    title: 'Mud Tank Systems',
    description:
      'Complete fabrication, fitting, and assembly services for mud tank systems utilized in drilling and oilfield operations.',
    process: 'Plate Cutting -> Tank Shell Welding -> Compartment Internal Piping -> Surface Coating -> Hydro Testing',
    materials: 'Heavy Steel Plate, Carbon Steel Pipe',
    published: true,
  },
  {
    id: 'srv-05',
    slug: 'piping-solutions',
    title: 'Piping Solutions',
    description:
      'Piping fabrication solutions covering carbon steel, stainless steel, and alloy steel specifications for oil, marine, and power clients.',
    process: 'Pipe Spool Fabrication -> Welder Qualification -> NDT/X-Ray Testing -> Hydro Testing -> Protective Coating',
    materials: 'Carbon Steel, Stainless Steel (304/316), Alloy Steels',
    published: true,
  },
  {
    id: 'srv-06',
    slug: 'general-fabrication',
    title: 'General Fabrication',
    description:
      'Custom fabrication capabilities for mild steel, stainless steel, and alloy metal components tailored to client drawings.',
    process: 'Raw Material Prep -> Cutting & Bending -> Assembly Welding -> Finishing',
    materials: 'Mild Steel, Stainless Steel, Aluminum, Special Alloys',
    published: true,
  },
  {
    id: 'srv-07',
    slug: 'cnc-plasma-cutting',
    title: 'CNC Plasma Cutting & General Machining',
    description:
      'CNC plasma cutting systems and machine tooling delivering accurate plate profiles and machined industrial components.',
    process: 'CAD Profile Import -> CNC Nesting -> Automated Plasma Cutting -> Edge Cleaning & Machining',
    materials: 'Heavy Structural Steel Plates',
    published: true,
  },
  {
    id: 'srv-08',
    slug: 'steel-material-supply',
    title: 'Steel Materials Supply',
    description:
      'Supply of certified steel materials to support client fabrication schedules and industrial project requirements.',
    process: 'Material Sourcing -> Quality Certification Check -> Storage -> Dispatch',
    materials: 'Structural Sections, Plates, Pipes, Flanges, Fittings',
    published: true,
  },
  {
    id: 'srv-09',
    slug: 'blasting-and-painting',
    title: 'Blasting and Painting',
    description:
      'In-house grit blasting and industrial painting facility inside our Sharjah plant for durable surface preparation and protective coatings.',
    process: 'Surface Degreasing -> Grit Blasting to SA 2.5 -> Primer Coat -> Intermediate & Topcoat Application -> DFT Inspection',
    materials: 'Epoxy Coatings, Polyurethane, Zinc-Rich Primers',
    published: true,
  },
  {
    id: 'srv-10',
    slug: 'installation-and-repair',
    title: 'Installation and Repair',
    description:
      'Onsite installation, structural retrofit, repair, and maintenance services executed by experienced field personnel.',
    process: 'Site Inspection -> Mobilization -> Safety Briefing -> Field Welding/Repair -> Commissioning',
    materials: 'Structural Sections, Replacement Spools, Fasteners',
    published: true,
  },
  {
    id: 'srv-11',
    slug: 'manpower-support',
    title: 'Technical Manpower Support',
    description:
      'Qualified technical manpower including foremen, inspectors, and engineers to support client industrial operations.',
    process: 'Client Requirement Review -> Qualified Candidate Selection -> Site Mobilization -> Supervision',
    materials: 'Certified Technical Staff',
    published: true,
  },
  {
    id: 'srv-12',
    slug: 'labour-supply',
    title: 'Labour Supply',
    description:
      'Skilled workforce supply featuring certified welders, fitters, riggers, painters, and fabricators for industrial projects.',
    process: 'Skills Assessment -> Safety Induction -> Deployment -> Onsite Team Management',
    materials: 'Certified Fabricators, Welders, Fitters',
    published: true,
  },
];

const FALLBACK_CASE_STUDIES: CaseStudyRecord[] = [
  {
    id: 'cs-01',
    slug: 'tva-hopper',
    title: 'TVA Hopper',
    category: 'General Fabrication',
    description: 'Heavy industrial hopper structure fabricated for material handling.',
    challenge: 'Strict dimensional tolerances required for discharge mechanism integration.',
    solution: 'Custom fabrication using heavy steel plates and reinforced structural stiffeners.',
    outcome: 'Delivered on schedule with full inspection pass.',
    imageUrl: null,
    published: true,
  },
  {
    id: 'cs-02',
    slug: 'mock-assembly-substructure',
    title: 'Mock Assembly Substructure',
    category: 'Oil & Gas',
    description: 'Full shop-floor mock assembly of drilling rig substructure to verify fitment before field dispatch.',
    challenge: 'Ensuring bolt alignment across heavy structural mast members.',
    solution: 'Pre-assembly and trial erection inside our Hamriyah Free Zone facility.',
    outcome: 'Verified alignment prior to field dispatch.',
    imageUrl: null,
    published: true,
  },
  {
    id: 'cs-03',
    slug: 'mud-tank-assembly',
    title: 'Mud Tank System & Skids',
    category: 'Oil & Gas',
    description: 'Multi-compartment mud tank system with internal agitator supports and skid frames.',
    challenge: 'Leak-proof sealing requirements for drilling mud compartments.',
    solution: 'Full penetration welding and hydro-testing of internal compartments.',
    outcome: 'Tested and delivered for regional rig operations.',
    imageUrl: null,
    published: true,
  },
  {
    id: 'cs-04',
    slug: 'xdr-4f-mast',
    title: 'XDR 4F Mast Fabrication',
    category: 'Oil & Gas',
    description: 'Manufacturing of PSL 1 substructure mast section for rig elevation.',
    challenge: 'High-yield strength welding compliance under oilfield specifications.',
    solution: 'Welding executed by certified specialists under NDT inspection.',
    outcome: 'Delivered in compliance with client oilfield engineering specs.',
    imageUrl: null,
    published: true,
  },
  {
    id: 'cs-05',
    slug: 'piping-spools-assembly',
    title: 'High-Pressure Pipe Spools',
    category: 'Piping Solutions',
    description: 'Carbon steel and alloy pipe spool fabrication with custom flanges.',
    challenge: 'Radiographic NDT requirements for high-pressure piping lines.',
    solution: 'Precision beveling, GTAW root pass, and in-house surface blast and coating.',
    outcome: 'Completed with full radiographic inspection clearance.',
    imageUrl: null,
    published: true,
  },
];

const CORE_SECTOR_SLUGS = ['oil-gas', 'marine', 'civil-engineering', 'industrial'];

export async function getIndustries(coreOnly = true): Promise<IndustryRecord[]> {
  try {
    const rows = await prisma.industry.findMany({
      where: { published: true },
    });
    if (rows.length > 0) {
      if (!coreOnly) return rows;
      const filtered = rows.filter((r) => CORE_SECTOR_SLUGS.includes(r.slug));
      return filtered.length > 0 ? filtered : rows;
    }
  } catch {
    // Database offline or unreachable — return verified baseline records
  }
  return FALLBACK_CORE_INDUSTRIES;
}

export async function getIndustryBySlug(slug: string): Promise<IndustryRecord | null> {
  try {
    const row = await prisma.industry.findUnique({ where: { slug } });
    if (row) return row;
  } catch {
    // Fallback below
  }
  return FALLBACK_CORE_INDUSTRIES.find((i) => i.slug === slug) ?? null;
}

export async function getServices(limit?: number): Promise<ServiceRecord[]> {
  try {
    const rows = await prisma.service.findMany({
      where: { published: true },
      ...(limit ? { take: limit } : {}),
    });
    if (rows.length > 0) return rows;
  } catch {
    // Fallback below
  }
  return limit ? FALLBACK_SERVICES.slice(0, limit) : FALLBACK_SERVICES;
}

export async function getServiceBySlug(slug: string): Promise<ServiceRecord | null> {
  try {
    const row = await prisma.service.findUnique({ where: { slug } });
    if (row) return row;
  } catch {
    // Fallback below
  }
  return FALLBACK_SERVICES.find((s) => s.slug === slug) ?? null;
}

export async function getCaseStudies(limit?: number): Promise<CaseStudyRecord[]> {
  try {
    const rows = await prisma.caseStudy.findMany({
      where: { published: true },
      ...(limit ? { take: limit } : {}),
    });
    if (rows.length > 0) return rows;
  } catch {
    // Fallback below
  }
  return limit ? FALLBACK_CASE_STUDIES.slice(0, limit) : FALLBACK_CASE_STUDIES;
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudyRecord | null> {
  try {
    const row = await prisma.caseStudy.findUnique({ where: { slug } });
    if (row) return row;
  } catch {
    // Fallback below
  }
  return FALLBACK_CASE_STUDIES.find((c) => c.slug === slug) ?? null;
}

export async function getNewsletters(): Promise<NewsletterRecord[]> {
  try {
    const rows = await prisma.newsletter.findMany({
      where: { published: true },
      orderBy: [{ year: 'desc' }, { quarter: 'desc' }],
    });
    return rows;
  } catch {
    return [];
  }
}

export async function getLinkedInHighlights(): Promise<LinkedInRecord[]> {
  try {
    const rows = await prisma.linkedInHighlight.findMany({
      orderBy: [{ featured: 'desc' }, { displayOrder: 'asc' }, { publishedDate: 'desc' }],
    });
    return rows;
  } catch {
    return [];
  }
}

export interface BlogPostRecord {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  authorName: string;
  coverImage: string | null;
  published: boolean;
  publishedAt: Date;
}

export async function getBlogPosts(): Promise<BlogPostRecord[]> {
  try {
    return await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
    });
  } catch {
    return [];
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPostRecord | null> {
  try {
    return await prisma.blogPost.findUnique({ where: { slug } });
  } catch {
    return null;
  }
}
