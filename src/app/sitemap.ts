import { MetadataRoute } from 'next';
import { BUSINESS_INFO } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BUSINESS_INFO.url;

  const routes = [
    '',
    '/services',
    '/roadside-assistance',
    '/service-areas',
    '/fleet-services',
    '/about',
    '/gallery',
    '/faqs',
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions',
    '/service-disclaimer',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
  }));
}
