import Link from 'next/link';
import { HeroShowcase } from '@/components/HeroShowcase';
import { Contact } from '@/components/Contact';
import { BlogTeaser, Industries, OwnTools, Pricing, Guarantee, Work } from '@/components/Sections';
import { getHome, getPosts, getReferences, getSettings } from '@/lib/content';

export default async function HomePage() {
  const [home, refs, posts, s] = await Promise.all([getHome(), getReferences(), getPosts(), getSettings()]);
  const showcase = refs.map((r) => ({
    slug: r.slug,
    tabLabel: r.tabLabel,
    name: r.name,
    subtitle: r.subtitle,
    url: r.url,
    displayUrl: r.displayUrl,
    image: r.image,
    isClient: r.kind === 'client',
  }));
  return (
    <>
      <header className="band hero">
        <div className="wrap">
          <div className="htop">
            <div>
              <h1>{home.heroTitle}</h1>
              <p className="lead mt20">
                {home.heroLead}
              </p>
              <div className="cta">
                <Link className="btn or" href="/kontakt">
                  Gratis-Vorschau anfordern
                </Link>
                <a className="btn gh" href={`https://wa.me/${s.whatsapp}`}>
                  WhatsApp schreiben
                </a>
              </div>
              <div className="facts">
                {home.facts.map((f) => (
                  <div key={f.label}>
                    <b>{f.value}</b>
                    <span>{f.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <HeroShowcase items={showcase} />
          </div>
        </div>
      </header>
      <Industries />
      <Pricing />
      <OwnTools />
      <Guarantee />
      <Work items={refs} />
      <BlogTeaser posts={posts} />
      <Contact />
    </>
  );
}
