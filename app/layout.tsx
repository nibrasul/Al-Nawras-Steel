import './globals.css';
import AnalyticsProvider from '@/components/analytics/AnalyticsProvider';
import LinkedInInsightTag from '@/components/analytics/LinkedInInsightTag';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.alnawrassteel.me'),
  title: {
    default: 'Al Nawras Steel ME | Industrial Steel Fabrication Sharjah UAE',
    template: '%s | Al Nawras Steel ME',
  },
  description:
    'ISO 9001, ISO 14001, and ISO 45001 certified steel fabrication company operating since 1986 in Hamriyah Free Zone, Sharjah, UAE, serving Oil & Gas, Marine, Steel Structures, and Heavy Industrial Manufacturing.',
  openGraph: {
    title: 'Al Nawras Steel ME | Industrial Steel Fabrication Sharjah UAE',
    description:
      'Established in 1986 in Hamriyah Free Zone, Sharjah, UAE. Certified heavy steel fabrication for Oil & Gas, Marine, Steel Structures, and Industrial Manufacturing.',
    url: 'https://www.alnawrassteel.me',
    siteName: 'Al Nawras Steel ME',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-canvas-white text-graphite-900 font-sans antialiased selection:bg-accent-red selection:text-white">
        <AnalyticsProvider />
        <LinkedInInsightTag />
        {children}
      </body>
    </html>
  );
}
