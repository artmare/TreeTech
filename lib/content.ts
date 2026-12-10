import 'server-only';
import { cache } from 'react';
import { reader } from './reader';

// Canonical domain. Deliberately not read from env: the old NEXT_PUBLIC_SITE_URL in Vercel points to treetech.vercel.app.
export const SITE_URL = 'https://treetech.at';

function required<T>(value: T | null, name: string): T {
  if (value === null) throw new Error(`Content "${name}" is missing. Check the content/ folder.`);
  return value;
}

export const getSettings = cache(async () => required(await reader.singletons.settings.read(), 'settings'));
export const getHome = cache(async () => required(await reader.singletons.home.read(), 'home'));
export const getPricing = cache(async () => required(await reader.singletons.pricing.read(), 'pricing'));
export const getFaq = cache(async () => required(await reader.singletons.faq.read(), 'faq'));

export type Reference = {
  slug: string;
  name: string;
  kind: 'client' | 'concept';
  tabLabel: string;
  subtitle: string;
  description: string;
  url: string;
  displayUrl: string;
  image: string | null;
  order: number;
};

export const getReferences = cache(async (): Promise<Reference[]> => {
  const all = await reader.collections.references.all();
  return all
    .map(({ slug, entry }) => ({ slug, ...entry, order: entry.order ?? 99 }))
    .sort((a, b) => a.order - b.order);
});

export type PostMeta = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readingMinutes: number;
  tags: readonly string[];
};

export const getPosts = cache(async (): Promise<PostMeta[]> => {
  const all = await reader.collections.posts.all();
  return all
    .filter(({ entry }) => !entry.draft)
    .map(({ slug, entry }) => ({
      slug,
      title: entry.title,
      excerpt: entry.excerpt,
      category: entry.category,
      publishedAt: entry.publishedAt ?? '1970-01-01',
      readingMinutes: entry.readingMinutes ?? 5,
      tags: entry.tags,
    }))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
});

export const getPost = cache(async (slug: string) => {
  const entry = await reader.collections.posts.read(slug);
  if (!entry || entry.draft) return null;
  const { node } = await entry.content();
  return { slug, ...entry, node };
});

const dateFmt = new Intl.DateTimeFormat('de-AT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Vienna' });
export const formatDate = (iso: string) => dateFmt.format(new Date(`${iso}T12:00:00Z`));
