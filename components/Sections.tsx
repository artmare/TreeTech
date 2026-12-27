import Image from 'next/image';
import Link from 'next/link';
import { formatDate, getFaq, getPricing, type PostMeta, type Reference } from '@/lib/content';
import { FEATURES, INDUSTRIES, INDUSTRY_NEEDS, MORE_SERVICES, OWN_TOOLS, PROCESS } from '@/lib/static-content';
import { IndustryIcon } from './Icons';

export function Industries() {
  return (
    <section className="band">
      <div className="wrap">
        <div className="sec-head">
          <h2>Für Betriebe, die mehr Anfragen wollen. Egal aus welcher Branche.</h2>
          <p>
            Ob Installateur in Favoriten, Praxis in Graz oder Kanzlei in der Inneren Stadt: Ihre Kundschaft sucht zuerst am Handy. Wir sorgen
            dafür, dass sie dort eine Seite findet, die Vertrauen schafft und den Anruf leicht macht.
          </p>
        </div>
        <div className="ind">
          {INDUSTRIES.map((x) => (
            <div key={x.title}>
              <IndustryIcon name={x.icon} />
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IndustryNeeds() {
  return (
    <section className="band">
      <div className="wrap">
        <div className="sec-head">
          <h2>Was Ihre Branche online braucht</h2>
          <p>Jede Branche hat andere Fragen, bevor jemand anruft. Darauf bauen wir die Seiten auf.</p>
        </div>
        <div className="bx">
          {INDUSTRY_NEEDS.map(([title, items]) => (
            <div key={title}>
              <h3>{title}</h3>
              <ul>
                {items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Features() {
  return (
    <section className="band soft">
      <div className="wrap feat">
        <div>
          <h2>Was jede TreeTech-Website mitbringt</h2>
          <p className="muted mt16">
            Keine Baukasten-Seite, kein Abo-Zwang. Eine schnelle, saubere Website, die Ihnen gehört und die bei Google gefunden wird.
          </p>
          <div className="cta">
            <Link className="btn or" href="/kontakt">
              Gratis-Vorschau anfordern
            </Link>
          </div>
        </div>
        <ul className="list">
          {FEATURES.map(([t, d]) => (
            <li key={t}>
              <b>{t}</b>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function Pricing() {
  const pricing = await getPricing();
  return (
    <section className="band" id="preise">
      <div className="wrap">
        <div className="sec-head">
          <h2>Zwei Pakete. Fixpreis. Keine Überraschungen.</h2>
          <p>Sie wissen vor dem Start, was es kostet. Texte, Fotos-Auswahl, Impressum und Datenschutz sind immer dabei.</p>
        </div>
        <div className="plan">
          {pricing.packages.map((p) => {
            const isQuote = !p.price.includes('€');
            return (
              <div key={p.name} className={`card${p.highlight ? ' hot' : ''}`}>
                {p.highlight ? <span className="badge">Meistgewählt</span> : null}
                <h3>{p.name}</h3>
                <div className="price">{isQuote ? <small>{p.price}</small> : p.price}</div>
                <p className="muted">{p.description}</p>
                <ul>
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <Link className={`btn ${p.highlight ? 'or' : 'gh'}`} href={`/kontakt?paket=${encodeURIComponent(p.name)}`}>
                  {p.cta}
                </Link>
              </div>
            );
          })}
        </div>
        <div className="extras">
          {pricing.extras.map((e) => (
            <div key={e.label}>
              <b>{e.price}</b>
              {e.label}
            </div>
          ))}
        </div>
        {pricing.note ? <p className="note">{pricing.note}</p> : null}
      </div>
    </section>
  );
}

export function OwnTools() {
  return (
    <section className="band soft" id="software">
      <div className="wrap">
        <div className="sec-head">
          <h2>Unser eigenes CRM und CMS. Mit Pflege kostenlos.</h2>
          <p>
            Beide Programme entwickeln wir selbst, beide sind gerade in der Testphase. Solange Ihre Pflege läuft, zahlen Sie dafür nichts
            extra. <Link href="/blog/uniquecrm-uniquecms-testphase">Was Testphase heißt</Link>
          </p>
        </div>
        <div className="bx tools">
          {OWN_TOOLS.map((t) => (
            <div key={t.name}>
              <span className="pill">Testphase</span>
              <h3>{t.name}</h3>
              <p>{t.summary}</p>
              <ul>
                {t.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <p className="go">
                <a className="btn gh" href={t.url} target="_blank" rel="noopener">
                  {t.host}
                </a>
                <Link href={t.article.href}>{t.article.label}</Link>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="band soft" id="ablauf">
      <div className="wrap">
        <div className="sec-head">
          <h2>Von der ersten Nachricht bis online: eine Woche.</h2>
          <p>Sie brauchen keine Texte, keinen Fragebogen und keine Zeit für fünf Termine. Ein Gespräch von 30 Minuten reicht.</p>
        </div>
        <ol className="fahr">
          {PROCESS.map(([t, h, p, c]) => (
            <li className="row" key={t}>
              <div className="t">{t}</div>
              <div>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
              <div className="c">{c}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Guarantee() {
  return (
    <section className="band promise">
      <div className="wrap">
        <h2 className="mb36 mw16">Unser Versprechen, schwarz auf weiß</h2>
        <div className="pr">
          <div>
            <h3>Vorschau gratis</h3>
            <p>Gefällt Ihnen die Vorschau nicht, zahlen Sie nichts. Kein Kleingedrucktes.</p>
          </div>
          <div>
            <h3>Termin hält</h3>
            <p>Sind wir zu spät, bekommen Sie drei Monate Pflege geschenkt.</p>
          </div>
          <div>
            <h3>Alles gehört Ihnen</h3>
            <p>Domain, Texte, Fotos und Code. Kein Vertrag, der Sie festhält.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MoreServices() {
  return (
    <section className="band">
      <div className="wrap">
        <h2 className="mb24">Mehr als eine Website?</h2>
        <div className="ind">
          {MORE_SERVICES.map(([t, d]) => (
            <div key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Work({ items, heading = true }: { items: Reference[]; heading?: boolean }) {
  return (
    <section className="band">
      <div className="wrap">
        {heading ? (
          <div className="sec-head">
            <h2>Unsere Arbeiten</h2>
            <p>
              Ein umgesetztes Kundenprojekt und zwei Beispiel-Konzepte für bestehende Wiener Restaurants. Die Konzepte sind nicht beauftragt,
              Kontaktdaten darin sind geändert.
            </p>
          </div>
        ) : null}
        <div className="work">
          {items.map((d) => (
            <a key={d.slug} className="wk" href={d.url} target="_blank" rel={d.url.startsWith('http') ? 'noopener' : undefined}>
              <div className="th">
                {d.image ? <Image src={d.image} alt={`Startseite ${d.name}`} title={d.name} width={1280} height={800} sizes="(max-width: 900px) 100vw, 600px" /> : null}
              </div>
              <div className="tx">
                <span className={`pill${d.kind === 'client' ? ' real' : ''}`}>{d.kind === 'client' ? 'Kundenprojekt' : 'Beispiel-Konzept'}</span>
                <h3>{d.name}</h3>
                <p>{d.subtitle}</p>
                <p>{d.description}</p>
              </div>
            </a>
          ))}
          <Link className="wk" href="/kontakt">
            <div
              className="th"
              data-ph=""
            >
              Ihr Betrieb?
            </div>
            <div className="tx">
              <span className="pill real">Gratis-Vorschau</span>
              <h3>Ihre Website als Nächstes</h3>
              <p>In 3 Werktagen sehen Sie einen ersten Entwurf. Kostenlos und unverbindlich.</p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

export async function Faq() {
  const { items } = await getFaq();
  return (
    <section className="band soft" id="fragen">
      <div className="wrap faq">
        <div>
          <h2>Häufige Fragen</h2>
          <p className="muted mt16">
            Ihre Frage ist nicht dabei? Rufen Sie an oder schreiben Sie auf WhatsApp. Wir antworten am selben Werktag.
          </p>
        </div>
        <div>
          {items.map((q, i) => (
            <details key={q.question} open={i === 0}>
              <summary>{q.question}</summary>
              <p>{q.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PostCard({ post, big = false }: { post: PostMeta; big?: boolean }) {
  return (
    <Link className={`post${big ? ' big' : ''}`} href={`/blog/${post.slug}`}>
      <article>
        <span className="pill real">{post.category}</span>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <div className="mt">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span>{post.readingMinutes} Min. Lesezeit</span>
        </div>
      </article>
    </Link>
  );
}

export function BlogTeaser({ posts }: { posts: PostMeta[] }) {
  if (!posts.length) return null;
  return (
    <section className="band soft">
      <div className="wrap">
        <div className="bhead">
          <div>
            <h2>Aus dem Blog</h2>
            <p className="muted mt10">
              Praxiswissen zu Website, Google und mehr Anfragen.
            </p>
          </div>
          <Link className="btn gh" href="/blog">
            Alle Artikel
          </Link>
        </div>
        <div className="posts">
          {posts.slice(0, 3).map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
