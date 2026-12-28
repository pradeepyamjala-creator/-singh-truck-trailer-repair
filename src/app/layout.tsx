import type { Metadata, Viewport } from 'next';
import { Inter, Oswald } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileBottomBar from '@/components/MobileBottomBar';
import AnalyticsEvents from '@/components/AnalyticsEvents';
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
  verification: {
    google: 'Bt2_hejTKBYg6wGMoBo1LsvN1Eq0l7FbamTXbbNITnQ',
  },
  title: {
    default: 'Singh Truck & Trailer Repair | Mobile Roadside Assistance | Parker, TX',
    template: '%s | Singh Truck & Trailer Repair',
  },
  description:
    'Mobile commercial heavy-duty truck and trailer repair in the 30-mile Parker, TX service area. Roadside tire replacement, brake repairs, air leaks, airbags, and diesel jump-starts.',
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
    'truck repair Allen TX',
    'mobile truck repair Parker TX',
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
    title: 'Singh Truck & Trailer Repair | Mobile Roadside Assistance | Parker, TX',
    description:
      'Heavy-Duty Repairs. Wherever You Need Us. Emergency mobile roadside assistance for commercial semi-trucks and trailers in the 30-mile Parker, TX service area.',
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
    title: 'Singh Truck & Trailer Repair | Mobile Roadside Assistance | Parker, TX',
    description:
      'Commercial heavy-duty truck and trailer mobile roadside assistance in the 30-mile Parker, TX service area.',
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
    '@id': `${BUSINESS_INFO.url}/#business`,
    name: BUSINESS_INFO.name,
    image: `${BUSINESS_INFO.url}/logo-badge.png`,
    telephone: BUSINESS_INFO.phoneRaw,
    url: BUSINESS_INFO.url,
    description: BUSINESS_INFO.introText,
    email: BUSINESS_INFO.email,
    openingHours: 'Mo-Su 08:00-22:00',
    areaServed: { 
      '@type': 'Place',
      name: '30-mile mobile service radius around Parker, Texas 75002',
      address: { '@type': 'PostalAddress', addressLocality: 'Parker', addressRegion: 'TX', postalCode: '75002', addressCountry: 'US' }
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
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Mobile Roadside Assistance',
            description: 'On-location commercial truck and trailer repairs within 30 miles of Parker, Texas, subject to dispatch availability.',
          },
        },
      ],
    },
  };

  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable} scroll-smooth`}>
      <head>
        <script id="google-tag-manager" dangerouslySetInnerHTML={{ __html: `
          (function(w,d,s,l,i){
            if (!['www.singhtruckrepairs.com','singhtruckrepairs.com'].includes(w.location.hostname)) return;
            if (/^\\/admin(?:\\/|$)/.test(w.location.pathname)) return;
            w[l]=w[l]||[];
            function gtag(){w[l].push(arguments);}
            gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
            w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js',page_location:w.location.origin+w.location.pathname,page_path:w.location.pathname});
            var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
            j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
            f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-PMPDV525');
        ` }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-brand-black text-white pb-20 lg:pb-0">
        <AnalyticsEvents />
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <MobileBottomBar />
      </body>
    </html>
  );
}
