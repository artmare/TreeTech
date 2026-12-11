import { SITE_URL } from '@/lib/content';

/**
 * robots.txt as a route handler (MetadataRoute.Robots cannot emit Content-Signal lines).
 * Content-Signal (contentsignals.org): allow search and AI answers that cite us, no model training.
 */
export const dynamic = 'force-static';

export function GET() {
  const preview = process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production';
  const body = preview
    ? 'User-agent: *\nDisallow: /\n'
    : [
        'User-agent: *',
        'Content-Signal: search=yes, ai-input=yes, ai-train=no',
        'Allow: /',
        'Disallow: /keystatic',
        'Disallow: /api/',
        '',
        `Sitemap: ${SITE_URL}/sitemap.xml`,
        '',
      ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
