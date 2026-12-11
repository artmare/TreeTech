import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="band nf">
      <h1>Diese Seite gibt es nicht (mehr).</h1>
      <p className="muted">Vielleicht hilft einer dieser Links weiter.</p>
      <div className="cta jc">
        <Link className="btn or" href="/">
          Zur Startseite
        </Link>
        <Link className="btn gh" href="/blog">
          Zum Blog
        </Link>
      </div>
    </section>
  );
}
