import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Contact } from '@/components/Contact';
import { extractHeadings, MarkdocContent } from '@/components/MarkdocContent';
import { PageHeader } from '@/components/PageHeader';
import { PostCard } from '@/components/Sections';
import { formatDate, getPost, getPosts, SITE_URL } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: 'article', title: post.title, description: post.excerpt, publishedTime: post.publishedAt ?? undefined },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const headings = extractHeadings(post.node);
  const more = (await getPosts()).filter((p) => p.slug !== slug).slice(0, 3);
  const published = post.publishedAt ?? '';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: published,
    author: { '@type': 'Organization', name: 'TreeTech', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'TreeTech' },
    mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
    inLanguage: 'de-AT',
  };

  return (
    <>
      <PageHeader title={post.title} lead={post.excerpt} crumbs={[{ href: '/blog', label: 'Blog' }]} />
      <section className="band">
        <div className="wrap artg">
          <article className="art">
            <div className="amt" style={{ marginBottom: 28 }}>
              <span className="pill real" style={{ margin: 0 }}>
                {post.category}
              </span>
              <span>Von TreeTech</span>
              <span>
                Veröffentlicht: <time dateTime={published}>{formatDate(published)}</time>
              </span>
              <span>{post.readingMinutes} Min. Lesezeit</span>
            </div>
            <MarkdocContent node={post.node} />
            {post.tags.length ? (
              <div className="tags" aria-label="Themen">
                {post.tags.map((t) => (
                  <span key={t}>#{t}</span>
                ))}
              </div>
            ) : null}
          </article>
          <aside className="toc">
            {headings.length > 1 ? (
              <nav aria-label="Inhalt">
                <b>Inhalt</b>
                {headings.map((h, i) => (
                  <a key={h.id} href={`#${h.id}`}>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {h.title}
                  </a>
                ))}
              </nav>
            ) : null}
            <div className="cta2">
              <b style={{ fontSize: 18 }}>Sehen Sie Ihre Website, bevor Sie sich entscheiden.</b>
              <p>Name Ihres Betriebs und Ort genügen. Die Vorschau haben Sie in 3 Werktagen, kostenlos.</p>
              <Link className="btn or" href="/kontakt">
                Gratis-Vorschau anfordern
              </Link>
            </div>
          </aside>
        </div>
        {more.length ? (
          <div className="wrap more2">
            <h2 style={{ fontSize: 'clamp(24px,3vw,34px)', marginBottom: 20 }}>Weiterlesen</h2>
            <div className="posts">
              {more.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        ) : null}
      </section>
      <Contact />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    </>
  );
}
