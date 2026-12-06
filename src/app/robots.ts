import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

/** Robots: todo se puede indexar menos la API. La dirección sale de SITE_URL (dominio propio por variable de entorno). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
