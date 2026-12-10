import Link from 'next/link';
import { getSettings } from '@/lib/content';
import { ConsentSettingsButton } from './ConsentSettingsButton';

export async function Footer() {
  const s = await getSettings();
  return (
    <>
      <footer className="band">
        <div className="wrap fgrid">
          <div>
            <b>{s.companyName}</b>
            Websites für Unternehmen in Wien, Niederösterreich und ganz Österreich.
            <br />
            <br />
            {s.owner}
            <br />
            {s.street}, {s.city}
            <br />
            GISA {s.gisa} · Mitglied der WKO Wien, UBIT
          </div>
          <div>
            <b>Leistungen</b>
            <Link href="/leistungen#preise">Onepager</Link>
            <Link href="/leistungen#preise">Business-Website</Link>
            <Link href="/leistungen">Relaunch &amp; Extras</Link>
            <Link href="/leistungen#preise">Website-Pflege</Link>
          </div>
          <div>
            <b>TreeTech</b>
            <Link href="/branchen">Branchen</Link>
            <Link href="/leistungen#ablauf">Ablauf</Link>
            <Link href="/referenzen">Referenzen</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/ueber-uns">Über uns</Link>
            <Link href="/leistungen#fragen">Fragen</Link>
            <Link href="/kontakt">Kontakt</Link>
          </div>
          <div>
            <b>Rechtliches</b>
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
            <Link href="/agb">AGB</Link>
            <ConsentSettingsButton />
          </div>
        </div>
      </footer>
      <div className="callbar">
        <a className="btn or" href={`tel:${s.phoneE164}`}>
          Anrufen
        </a>
        <a className="btn gh" style={{ color: '#fff' }} href={`https://wa.me/${s.whatsapp}`}>
          WhatsApp
        </a>
      </div>
    </>
  );
}
