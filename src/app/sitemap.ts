import { MetadataRoute } from 'next';
import { BUSINESS_INFO } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BUSINESS_INFO.url;
  const currentDate = new Date();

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
    lastModified: currentDate,
    changeFrequency: route === '' || route === '/roadside-assistance' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : route === '/roadside-assistance' || route === '/services' ? 0.9 : 0.8,
  }));
}
