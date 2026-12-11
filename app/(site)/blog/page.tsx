import { pageMeta } from '@/lib/seo';
import type { Metadata } from 'next';
import { Contact } from '@/components/Contact';
import { PageHeader } from '@/components/PageHeader';
import { PostCard } from '@/components/Sections';
import { getPosts } from '@/lib/content';

export const metadata: Metadata = pageMeta({
  path: '/blog',
  title: 'Blog: Website, Google und mehr Anfragen',
  description: 'Praxiswissen für Unternehmen: was eine Website kostet, wie Google funktioniert und wie aus Besuchern Anfragen werden.',
});

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <>
      <PageHeader title="Blog" lead="Praxiswissen für Unternehmen: was eine Website kostet, wie Google funktioniert und wie aus Besuchern Anfragen werden." />
      <section className="band">
        <div className="wrap">
          <div className="posts">
            {posts.map((p, i) => (
              <PostCard key={p.slug} post={p} big={i === 0} />
            ))}
          </div>
        </div>
      </section>
      <Contact />
    </>
  );
}
