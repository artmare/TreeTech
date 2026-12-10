import type { MetadataRoute } from 'next';
import { getPosts, SITE_URL } from '@/lib/content';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ['', '/leistungen', '/referenzen', '/branchen', '/blog', '/ueber-uns', '/kontakt', '/impressum', '/datenschutz', '/agb'];
  const posts = await getPosts();
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: 'monthly' as const, priority: p === '' ? 1 : 0.7 })),
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.publishedAt, priority: 0.6 })),
  ];
}
