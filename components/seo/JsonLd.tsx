import React from 'react';

interface JsonLdProps {
  type: 'Organization' | 'Service' | 'Product' | 'CaseStudy' | 'FAQPage' | 'Breadcrumb';
  data: any;
}

export default function JsonLd({ type, data }: JsonLdProps) {
  let schema: any = null;

  if (type === 'Organization') {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Al Nawras Steel Middle East FZC',
      url: 'https://www.alnawrassteel.me',
      logo: 'https://www.alnawrassteel.me/logo.png',
      description: 'ISO 9001, ISO 14001, ISO 45001 certified steel fabrication company operating in Sharjah, UAE with 30+ years experience, 15,000 sqm facility, and 150+ professionals.',
      foundingDate: '1986',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Hamriyah Free Zone, Plot no. 1L-28,29',
        addressLocality: 'Sharjah',
        addressRegion: 'Sharjah',
        postalCode: '41702',
        addressCountry: 'AE',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+971-6-527-7885',
        contactType: 'customer service',
        email: 'admin@alnawrassteel.com',
      },
    };
  } else if (type === 'FAQPage') {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: data.map((faq: { question: string; answer: string }) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    };
  } else if (type === 'Service') {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: data.title,
      description: data.description,
      provider: {
        '@type': 'Organization',
        name: 'Al Nawras Steel Middle East FZC',
      },
      areaServed: ['UAE', 'Middle East', 'Europe'],
    };
  }

  if (!schema) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
