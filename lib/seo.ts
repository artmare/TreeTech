import type { Metadata } from 'next';

type PageMetaInput = { path: string; title?: string; description?: string; type?: 'website' | 'article'; publishedTime?: string };

/**
 * Per-page metadata with canonical, hreflang (single-language site: de-AT + x-default) and full Open Graph.
 * Next.js replaces (not merges) a parent's `openGraph`, so siteName/locale are repeated here.
 * og:image: static /og.png (1200×630), set explicitly because child pages replace the parent's openGraph.
 */
export function pageMeta({ path, title, description, type = 'website', publishedTime }: PageMetaInput): Metadata {
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: { canonical: path, languages: { 'de-AT': path, 'x-default': path } },
    openGraph: {
      type,
      url: path,
      locale: 'de_AT',
      siteName: 'TreeTech',
      images: [{ url: '/og.png', width: 1200, height: 630, alt: 'TreeTech: Websites für Unternehmen in Wien, ab € 350' }],
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: 'summary_large_image', images: ['/og.png'] },
  };
}
