import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Al Nawras Steel ME database...');

  // Create default admin user
  const passwordHash = await bcrypt.hash('AlNawras@2026Admin', 10);
  await prisma.user.upsert({
    where: { email: 'admin@alnawrassteel.com' },
    update: {},
    create: {
      email: 'admin@alnawrassteel.com',
      name: 'Al Nawras Admin',
      passwordHash,
      role: 'SUPER_ADMIN',
    },
  });

  // Seed Verified Industries
  const industries = [
    {
      slug: 'oil-gas',
      title: 'Oil & Gas',
      metaTitle: 'Steel Fabrication Solutions for Oil & Gas | Al Nawras Steel ME',
      metaDesc: 'ISO-certified steel fabrication for oil & gas infrastructure, mud tank systems, PSL 1 substructure masts, skids, and piping solutions in Sharjah & UAE.',
      heroText: 'Heavy-Duty Steel Solutions Engineered for Onshore and Offshore Rig Operations',
      challenges: JSON.stringify([
        'Extreme operating pressures and corrosive offshore environments',
        'Strict international compliance requirements including API and ISO standards',
        'Tight project timelines requiring synchronized fabrication and erection',
      ]),
      capabilities: JSON.stringify([
        'Manufacturing of PSL 1 Substructure Masts',
        'Fabrication & Assembly of Mud Tank Systems',
        'High-Pressure Piping Solutions (Carbon, Stainless, Alloy Steels)',
        'In-house Blasting and Coating for Marine & Offshore Durability',
      ]),
    },
    {
      slug: 'marine',
      title: 'Marine & Offshore',
      metaTitle: 'Marine & Offshore Steel Fabrication Services | Al Nawras Steel ME',
      metaDesc: 'High-durability structural steel fabrication, spool fabrication, and surface treatment for marine and maritime operations in the UAE and Europe.',
      heroText: 'Precision Marine Structural Steelwork with In-House Blasting & Painting Superior Protection',
      challenges: JSON.stringify([
        'Severe saltwater corrosion requiring specialized surface preparation',
        'Heavy dynamic load requirements for vessel and deck structures',
      ]),
      capabilities: JSON.stringify([
        'Structural Frame & Skid Fabrication',
        'In-House Surface Preparation (Blasting & Painting)',
        'Stainless & Alloy Material Fabrication',
      ]),
    },
    {
      slug: 'civil-engineering',
      title: 'Civil Engineering & Infrastructure',
      metaTitle: 'Civil Structural Steel Fabrication & Erection | Al Nawras Steel ME',
      metaDesc: 'Expert structural steel fabrication and erection for industrial plants, commercial civil engineering projects, and infrastructure across the Middle East.',
      heroText: 'Structural Steel Engineering Built on 30+ Years of Reliability and Quality',
      challenges: JSON.stringify([
        'Complex architectural drawings requiring exact fabrication detailing',
        'Onsite assembly logistics and erection safety protocols',
      ]),
      capabilities: JSON.stringify([
        'Preparation of Detailed Fabrication Drawings',
        'Steel Structure Fabrication & Onsite Erection',
        'CNC Plasma Cutting & General Machining',
      ]),
    },
    {
      slug: 'construction',
      title: 'Construction & Commercial',
      metaTitle: 'Construction Structural Steel Fabrication | Al Nawras Steel ME',
      metaDesc: 'Heavy structural steel components, platform frames, and building supports fabricated in a 15,000 sqm Sharjah facility.',
      heroText: 'Robust Steel Structures for Industrial, Chemical, and Commercial Buildings',
      challenges: JSON.stringify(['Scalable manufacturing capacity for large tonnage requirements']),
      capabilities: JSON.stringify(['Industrial Plant Steel Structures', 'Steel Material Supply', 'Onsite Installation']),
    },
    {
      slug: 'industrial',
      title: 'Industrial Manufacturing',
      metaTitle: 'Industrial Steel Fabrication & Machining | Al Nawras Steel ME',
      metaDesc: 'Comprehensive general fabrication, CNC cutting, and technical manpower support for cement and chemical plants.',
      heroText: 'Turnkey Industrial Steel Solutions with Precision Machining and Manpower Support',
      challenges: JSON.stringify(['Custom mechanical components requiring accurate CNC plasma cutting']),
      capabilities: JSON.stringify(['CNC Plasma Cutting', 'General Fabrication', 'Technical Manpower Support']),
    },
    {
      slug: 'energy',
      title: 'Energy & Power Plants',
      metaTitle: 'Energy & Power Infrastructure Steel Fabrication | Al Nawras Steel ME',
      metaDesc: 'Heavy steel structures, piping spools, and skid assemblies for power generation and energy projects.',
      heroText: 'Dependable Structural & Piping Solutions for Power Generation Infrastructure',
      challenges: JSON.stringify(['High thermal and pressure tolerances for piping and skid frameworks']),
      capabilities: JSON.stringify(['Piping Solutions', 'Spool Fabrication', 'Quality Inspection (ISO 9001)']),
    },
  ];

  for (const ind of industries) {
    await prisma.industry.upsert({
      where: { slug: ind.slug },
      update: ind,
      create: ind,
    });
  }

  // Seed 12 Verified Services
  const services = [
    {
      slug: 'preparation-of-fabrication-drawings',
      title: 'Preparation of Fabrication Drawings',
      description: 'Our skilled engineering team prepares detailed and accurate fabrication drawings to ensure seamless project execution and precise manufacturing compliance.',
      process: 'Client Drawing Review -> 3D Modeling -> Detailing & Connection Specs -> Client Approval -> Shop Floor Release',
      materials: 'Structural Steel Specs, Shop Detailing Specs',
    },
    {
      slug: 'substructure-mast-manufacturing',
      title: 'Manufacturing of Substructure Masts',
      description: 'Specializing in the manufacturing of PSL 1 substructure masts engineered to strictly meet top oilfield and rig standards.',
      process: 'Engineering Detailing -> Material Selection -> Precision Welding -> Load Testing Support -> Coating & Delivery',
      materials: 'High-Yield Structural Alloy Steels',
    },
    {
      slug: 'steel-structure-fabrication-erection',
      title: 'Fabrication & Erection of Steel Structures',
      description: 'Proven capabilities in fabricating and erecting structural steelwork for industrial, chemical, and cement plants across the Middle East.',
      process: 'Material Cutting & Fitting -> Certified Welding -> Inspection -> Onsite Crane Erection & Bolting',
      materials: 'Beams, Columns, Trusses, Mild Steel, High-Strength Steels',
    },
    {
      slug: 'mud-tank-systems',
      title: 'Mud Tank Systems',
      description: 'Complete fabrication, fitting, and assembly services for mud tank systems utilized in drilling and oilfield operations.',
      process: 'Plate Cutting -> Tank Shell Welding -> Compartment Internal Piping -> Surface Coating -> Hydro Testing',
      materials: 'Heavy Steel Plate, Carbon Steel Pipe',
    },
    {
      slug: 'piping-solutions',
      title: 'Piping Solutions',
      description: 'Comprehensive piping fabrication solutions covering carbon steel, stainless steel, and alloy steel specifications for oil, marine, and power clients.',
      process: 'Pipe Spool Fabrication -> Welder Qualification -> NDT/X-Ray Testing -> Hydro Testing -> Protective Coating',
      materials: 'Carbon Steel, Stainless Steel (304/316), Alloy Steels',
    },
    {
      slug: 'general-fabrication',
      title: 'General Fabrication',
      description: 'Versatile custom fabrication capabilities for mild steel, stainless steel, and alloy metal components tailored to customer project drawings.',
      process: 'Raw Material Prep -> Cutting & Bending -> Assembly Welding -> Finishing',
      materials: 'Mild Steel, Stainless Steel, Aluminum, Special Alloys',
    },
    {
      slug: 'cnc-plasma-cutting',
      title: 'CNC Plasma Cutting & General Machining',
      description: 'Utilizing advanced CNC plasma cutting systems and versatile machine tooling to deliver accurate plate profiles and machined components.',
      process: 'CAD Profile Import -> CNC Nesting -> Automated Plasma Cutting -> Edge Cleaning & Machining',
      materials: 'Steel Plates up to heavy thickness ranges',
    },
    {
      slug: 'steel-material-supply',
      title: 'Steel Materials Supply',
      description: 'Reliable stock supply of high-grade steel materials to support client fabrication timelines and project needs.',
      process: 'Material Sourcing -> Quality Certification Check -> Storage -> Dispatch',
      materials: 'Structural Sections, Plates, Pipes, Flanges, Fittings',
    },
    {
      slug: 'blasting-and-painting',
      title: 'Blasting and Painting',
      description: 'In-house grit blasting and industrial painting facility inside our 15,000 sqm plant, ensuring proper surface preparation and long-lasting protective coatings.',
      process: 'Surface Degreasing -> Grit Blasting to SA 2.5 -> Primer Coat -> Intermediate & Topcoat Application -> DFT Inspection',
      materials: 'Epoxy Coatings, Polyurethane, Zinc-Rich Primers',
    },
    {
      slug: 'installation-and-repair',
      title: 'Installation and Repair',
      description: 'Professional onsite installation, structural retrofit, repair, and maintenance services performed by experienced field personnel.',
      process: 'Site Inspection -> Mobilization -> Safety Briefing -> Field Welding/Repair -> Commissioning',
      materials: 'Structural Sections, Replacement Spools, Fasteners',
    },
    {
      slug: 'manpower-support',
      title: 'Technical Manpower Support',
      description: 'Providing qualified technical manpower including foremen, inspectors, and engineers to assist client operations.',
      process: 'Client Requirement Review -> Qualified Candidate Selection -> Site Mobilization -> Supervision',
      materials: 'Certified Technical Staff',
    },
    {
      slug: 'labour-supply',
      title: 'Labour Supply',
      description: 'Skilled workforce supply featuring certified welders, fitters, riggers, painters, and fabricators to support industrial projects.',
      process: 'Skills Assessment -> Safety Induction -> Deployment -> Onsite Team Management',
      materials: 'Certified Fabricators, Welders, Fitters',
    },
  ];

  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    });
  }

  // Seed Verified Projects (Case Studies)
  const projects = [
    {
      slug: 'tva-hopper',
      title: 'TVA Hopper',
      category: 'General Fabrication',
      description: 'Heavy industrial hopper structure fabricated for material handling.',
      challenge: 'Requires strict dimensional tolerances for discharge mechanism integration.',
      solution: 'Custom fabrication using high-grade steel plates and reinforced structural stiffeners.',
      outcome: 'Delivered on schedule with 100% inspection pass rate.',
      imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    },
    {
      slug: 'mock-assembly-substructure',
      title: 'Mock Assembly Substructure',
      category: 'Oil & Gas',
      description: 'Full shop-floor mock assembly of drilling rig substructure to verify fitment before field dispatch.',
      challenge: 'Ensuring absolute bolt alignment across heavy structural mast members.',
      solution: 'Pre-assembly and trial erection inside our 15,000 sqm Sharjah facility.',
      outcome: 'Zero alignment issues during field installation.',
      imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    },
    {
      slug: 'mud-tank-assembly',
      title: 'Mud Tank System & Skids',
      category: 'Oil & Gas',
      description: 'Multi-compartment mud tank system complete with internal agitator supports and skid frames.',
      challenge: 'Tight leak-proof sealing requirements for chemical mud solutions.',
      solution: '100% full penetration welding and hydro-testing of internal compartments.',
      outcome: 'Successfully deployed for regional rig operations.',
      imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    },
    {
      slug: 'xdr-4f-mast',
      title: 'XDR 4F Mast Fabrication',
      category: 'Oil & Gas',
      description: 'Manufacturing of PSL 1 substructure mast section for rig elevation.',
      challenge: 'High yield strength welding compliance.',
      solution: 'Welding executed by certified welding specialists under strict NDT inspection.',
      outcome: 'Achieved full compliance with client oilfield engineering specs.',
      imageUrl: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    },
    {
      slug: 'piping-spools-assembly',
      title: 'High-Pressure Pipe Spools',
      category: 'Piping Solutions',
      description: 'Carbon steel and alloy pipe spool fabrication with custom flanges.',
      challenge: 'Stringent X-ray NDT requirements for high pressure lines.',
      solution: 'Precision beveling, GTAW root pass, and automated surface blast/coating.',
      outcome: 'Passed 100% radiographic inspection.',
      imageUrl: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80',
    },
  ];

  for (const p of projects) {
    await prisma.caseStudy.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }

  // Seed B2B Product Schemas (Placeholders ready for client product details)
  const products = [
    {
      slug: 'mud-tank-skid-unit',
      title: 'Mud Tank System Skid Unit',
      category: 'Oilfield Equipment',
      description: 'Custom engineered mud tank skid unit designed for onshore rig fluid management.',
      specifications: JSON.stringify({
        FacilityArea: '15,000 sqm Plant',
        Coating: 'SA 2.5 Blast + Epoxy Primer',
        Certification: 'ISO 9001 / ISO 14001',
      }),
    },
    {
      slug: 'psl-1-substructure-mast',
      title: 'PSL 1 Substructure Mast Frame',
      category: 'Rig Equipment',
      description: 'Heavy structural mast section fabricated in compliance with PSL 1 standards.',
      specifications: JSON.stringify({
        Standard: 'PSL 1 Specification',
        Inspection: '100% NDT / Magnetic Particle',
        Quality: 'ISO 45001 / 9001 Compliant',
      }),
    },
  ];

  for (const prod of products) {
    await prisma.product.upsert({
      where: { slug: prod.slug },
      update: prod,
      create: prod,
    });
  }

  // Seed LinkedIn Staff Highlights
  await prisma.linkedInHighlight.create({
    data: {
      author: 'Shalvin Mendez',
      position: 'CEO, Al Nawras Steel',
      postExcerpt: 'Quality has been our main driving force over 30+ years. Proud of our team in Sharjah executing high-spec steel projects for the region.',
      publishedDate: new Date('2026-06-15'),
      postUrl: 'https://www.linkedin.com/company/al-nawras-steel',
      featured: true,
    },
  });

  // Seed Quarterly Newsletters
  await prisma.newsletter.create({
    data: {
      quarter: 'Q3',
      year: 2026,
      title: 'Al Nawras Quarterly Industrial Steel Insights — Q3 2026',
      pdfUrl: '/downloads/Al_Nawras_Steel_Q3_2026_Newsletter.pdf',
      highlights: 'Highlights include 15,000 sqm facility expansion, ISO recertifications, and major oil & gas project deliveries.',
    },
  });

  console.log('Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
