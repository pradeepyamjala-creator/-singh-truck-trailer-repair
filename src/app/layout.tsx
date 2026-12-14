import type { Metadata, Viewport } from 'next';
import { Inter, Oswald } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileBottomBar from '@/components/MobileBottomBar';
import { BUSINESS_INFO } from '@/lib/constants';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-oswald',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0B0F14',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_INFO.url),
  title: {
    default: 'Singh Truck & Trailer Repair | 24/7 Mobile Roadside Assistance Dallas-Fort Worth',
    template: '%s | Singh Truck & Trailer Repair',
  },
  description:
    '24/7 mobile commercial heavy-duty truck and trailer repair in Dallas–Fort Worth and North Texas. Roadside tire replacement, brake repairs, air leaks, airbags, and diesel jump-starts.',
  keywords: [
    'truck roadside assistance near me',
    'mobile truck repair near me',
    'semi-truck repair near me',
    'heavy-duty truck repair',
    'emergency truck repair',
    'mobile trailer repair',
    'commercial truck tire repair',
    'roadside truck tire replacement',
    'truck air leak repair',
    'heavy-duty truck jump-start',
    'truck brake repair',
    'mobile truck mechanic',
    'truck roadside assistance Dallas',
    'truck repair Denton TX',
    'mobile truck repair Fort Worth',
    'semi-truck roadside assistance DFW'
  ],
  authors: [{ name: BUSINESS_INFO.name }],
  creator: BUSINESS_INFO.name,
  publisher: BUSINESS_INFO.name,
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/logo-badge.png',
  },
  openGraph: {
    title: 'Singh Truck & Trailer Repair | 24/7 Mobile Roadside Assistance DFW',
    description:
      'Heavy-Duty Repairs. Wherever You Need Us. Emergency mobile roadside assistance for commercial semi-trucks and trailers in Dallas-Fort Worth.',
    url: BUSINESS_INFO.url,
    siteName: BUSINESS_INFO.name,
    images: [
      {
        url: '/logo-badge.png',
        width: 1200,
        height: 1200,
        alt: 'Singh Truck & Trailer Repair Badge',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Singh Truck & Trailer Repair | 24/7 Mobile Roadside Assistance DFW',
    description:
      'Commercial heavy-duty truck and trailer mobile roadside assistance in Dallas-Fort Worth and North Texas.',
    images: ['/logo-badge.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: BUSINESS_INFO.url,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Structured Data (JSON-LD) for LocalBusiness / AutomotiveBusiness
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AutomotiveBusiness',
    name: BUSINESS_INFO.name,
    image: `${BUSINESS_INFO.url}/logo-badge.png`,
    telephone: BUSINESS_INFO.phoneRaw,
    url: BUSINESS_INFO.url,
    priceRange: '$$',
    description: BUSINESS_INFO.introText,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: 'Dallas-Fort Worth Metroplex',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'North Texas',
      },
    ],
    serviceArea: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: 32.7767,
        longitude: -96.7970,
      },
      geoRadius: '80000',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Commercial Truck & Trailer Roadside Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Commercial Truck Tire Roadside Replacement',
            description: 'New and used commercial truck tire replacement roadside.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Heavy-Duty Truck Brake Repairs',
            description: 'Mobile truck and trailer brake system and brake chamber repairs.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Air System & Air Suspension Repairs',
            description: 'Air leak diagnosis, airbag and air spring replacement, air dryer repair.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Heavy-Duty Jump-Starts & Electrical Service',
            description: 'Class 8 commercial truck jump-starts, battery and alternator replacement.',
          },
        },
      ],
    },
  };

  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-brand-black text-white pb-20 lg:pb-0">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <MobileBottomBar />
      </body>
    </html>
  );
}
