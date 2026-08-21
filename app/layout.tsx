import './globals.css';
import AnalyticsProvider from '@/components/analytics/AnalyticsProvider';
import LinkedInInsightTag from '@/components/analytics/LinkedInInsightTag';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.alnawrassteel.me'),
  title: {
    default: 'Al Nawras Steel ME | Industrial Steel Fabrication Sharjah UAE',
    template: '%s | Al Nawras Steel ME',
  },
  description: 'ISO 9001, ISO 14001, ISO 45001 certified steel fabrication company operating since 1986 in Sharjah, UAE with 15,000 sqm plant serving Oil & Gas, Marine, and Civil Engineering.',
  openGraph: {
    title: 'Al Nawras Steel ME | Industrial Steel Fabrication Sharjah UAE',
    description: '30+ Years of Engineering Excellence in Middle East & Europe. 15,000 sqm facility in Hamriyah Free Zone, Sharjah.',
    url: 'https://www.alnawrassteel.me',
    siteName: 'Al Nawras Steel ME',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-industrial-black text-gray-100 font-sans antialiased selection:bg-industrial-red selection:text-white">
        <AnalyticsProvider />
        <LinkedInInsightTag />
        {children}
      </body>
    </html>
  );
}

