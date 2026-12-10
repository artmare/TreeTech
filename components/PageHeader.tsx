import Link from 'next/link';

type Crumb = { href: string; label: string };

export function PageHeader({ title, lead, crumbs = [] }: { title: string; lead?: string; crumbs?: Crumb[] }) {
  return (
    <header className="band phead">
      <div className="wrap">
        <p className="crumb">
          <Link href="/">Startseite</Link>
          {crumbs.map((c) => (
            <span key={c.href}>
              {' / '}
              <Link href={c.href}>{c.label}</Link>
            </span>
          ))}
          {' / '}
          <span aria-current="page">{crumbs.length ? shorten(title) : title}</span>
        </p>
        <h1>{title}</h1>
        {lead ? <p className="lead">{lead}</p> : null}
      </div>
    </header>
  );
}

const shorten = (s: string) => (s.length > 48 ? `${s.slice(0, 46).trimEnd()}…` : s);
