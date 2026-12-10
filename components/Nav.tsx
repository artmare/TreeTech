'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV } from '@/lib/static-content';
import { Logo } from './Icons';

const isActive = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu after every navigation.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <nav aria-label="Hauptnavigation">
      <div className="wrap">
        <Link className="logo" href="/" aria-label="TreeTech Startseite">
          <Logo />
          TreeTech
        </Link>
        <div className={`links${open ? ' open' : ''}`} id="links">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(pathname, item.href) ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </div>
        <Link className="btn or" href="/kontakt">
          Gratis-Vorschau
        </Link>
        <button
          type="button"
          className="burger"
          aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
          aria-expanded={open}
          aria-controls="links"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
}
