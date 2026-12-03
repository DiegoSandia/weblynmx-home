import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: 'https://www.weblynmx.com/sitemap.xml',
    host: 'https://www.weblynmx.com',
  };
}
