/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import { COMPANY_DETAILS } from '@/lib/constants';

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_DETAILS.domain),
  title: {
    default: 'AfriFitters | Precision Carpentry, Custom Cabinetry & Commercial Interior Fitting',
    template: '%s | AfriFitters — AfriSMME Hub',
  },
  description:
    'AfriFitters delivers bespoke carpentry, custom cabinetry, commercial shopfitting, reception counters, hospitality bars, and interior-fitting solutions across Johannesburg, Pretoria, and South Africa.',
  keywords: [
    'AfriFitters',
    'Afri Fitters Johannesburg',
    'custom carpentry Gauteng',
    'custom cabinetry South Africa',
    'commercial shopfitting Johannesburg',
    'reception desk fabrication',
    'hospitality interior fitting',
    'kitchen cabinetry Lyndhurst',
    'AfriSMME Hub carpentry',
  ],
  authors: [{ name: 'AfriFitters — AfriSMME Hub Ecosystem' }],
  creator: 'AfriFitters',
  publisher: 'AfriSMME Hub',
  robots: 'index, follow',
  openGraph: {
    title: 'AfriFitters | Precision Carpentry, Custom Cabinetry & Interior Fitting',
    description:
      'Custom carpentry, cabinetry, commercial shopfitting, and turnkey interior-fitting solutions for residential, hospitality, and commercial environments.',
    url: COMPANY_DETAILS.domain,
    siteName: 'AfriFitters',
    images: [
      {
        url: '/images/hero/hero-curved-reception.webp',
        width: 1740,
        height: 1299,
        alt: 'AfriFitters Sculpted Curved Quartz and Fluted Oak Reception Counter',
      },
    ],
    locale: 'en_ZA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AfriFitters | Precision Carpentry, Custom Cabinetry & Interior Fitting',
    description:
      'Bespoke carpentry, custom cabinetry, commercial shopfitting, and reception counters across Gauteng and South Africa.',
    images: ['/images/hero/hero-curved-reception.webp'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#FAF7F2',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: 'AfriFitters',
  slogan: 'Crafting Spaces. Creating Experiences.',
  description: COMPANY_DETAILS.coreProposition,
  url: COMPANY_DETAILS.domain,
  telephone: [COMPANY_DETAILS.contact.officeTel, COMPANY_DETAILS.contact.mobileTel],
  email: COMPANY_DETAILS.contact.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '77 Wilmington Crescent, Lyndhurst',
    addressLocality: 'Johannesburg',
    addressRegion: 'Gauteng',
    postalCode: '2192',
    addressCountry: 'ZA',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: COMPANY_DETAILS.address.coordinates.lat,
    longitude: COMPANY_DETAILS.address.coordinates.lng,
  },
  openingHours: 'Mo-Fr 07:30-17:00',
  areaServed: ['Johannesburg', 'Pretoria', 'Ekurhuleni', 'Midrand', 'Gauteng', 'South Africa'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="bg-ivory-100 text-charcoal-900 min-h-screen selection:bg-bronze-400 selection:text-charcoal-950 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
