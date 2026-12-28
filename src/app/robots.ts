import { MetadataRoute } from 'next';
import { BUSINESS_INFO } from '@/lib/constants';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: `${BUSINESS_INFO.url}/sitemap.xml`,
  };
}
