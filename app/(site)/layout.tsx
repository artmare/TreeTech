import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import { Analytics } from '@/components/Analytics';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { getSettings, SITE_URL } from '@/lib/content';
import { pageMeta } from '@/lib/seo';
import './globals.css';

// Self-hosted at build time: no request to Google Fonts from the visitor's browser.
const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });

const HOME_META = pageMeta({
  path: '/',
  description: 'Websites für Unternehmen in Wien und ganz Österreich: Fixpreis ab € 350, Texte inklusive, in 7 Tagen online. Gratis-Vorschau in 3 Werktagen.',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Website erstellen lassen in Wien ab € 350 | TreeTech', template: '%s | TreeTech' },
  ...HOME_META,
  openGraph: { ...HOME_META.openGraph, title: 'Website erstellen lassen in Wien ab € 350 | TreeTech' },
  robots: process.env.VERCEL_ENV === 'preview' ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  themeColor: '#08301f',
};

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: s.companyName,
    url: SITE_URL,
    telephone: s.phoneE164,
    email: s.email,
    priceRange: '€€',
    address: { '@type': 'PostalAddress', streetAddress: s.street, postalCode: s.city.split(' ')[0], addressLocality: s.city.split(' ').slice(1).join(' '), addressCountry: 'AT' },
    areaServed: ['Wien', 'Niederösterreich', 'Österreich'],
  };
  return (
    <html lang="de-AT" className={archivo.variable}>
      <body>
        <a className="skip" href="#inhalt">
          Zum Inhalt springen
        </a>
        <Nav />
        <main id="inhalt">{children}</main>
        <Footer />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  );
}
