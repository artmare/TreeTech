import { getPosts, getPricing, getSettings, SITE_URL } from '@/lib/content';
import { OWN_TOOLS } from '@/lib/static-content';

/** llms.txt (llmstxt.org): short, machine-readable summary of the site for AI assistants. Built from the CMS content. */
export const dynamic = 'force-static';

export async function GET() {
  const [s, pricing, posts] = await Promise.all([getSettings(), getPricing(), getPosts()]);
  const lines = [
    `# ${s.companyName}`,
    '',
    `> Webstudio aus Wien (${s.street}, ${s.city}). Websites für Unternehmen in Wien, Niederösterreich und ganz Österreich: Fixpreis, Texte inklusive, online in 7 Tagen, kostenlose Vorschau vor der Beauftragung.`,
    '',
    `Inhaber: ${s.owner}. Telefon/WhatsApp: ${s.phone}. E-Mail: ${s.email}. Sprache der Website: Deutsch (Österreich).`,
    '',
    '## Pakete',
    ...pricing.packages.map((p) => `- ${p.name}: ${p.price}. ${p.description}`),
    '',
    '## Eigene Software (Testphase, mit laufender Pflege kostenlos)',
    ...OWN_TOOLS.map((t) => `- [${t.name}](${t.url}): ${t.summary}`),
    '',
    '## Seiten',
    `- [Leistungen & Preise](${SITE_URL}/leistungen): Pakete, Ablauf, häufige Fragen`,
    `- [Referenzen](${SITE_URL}/referenzen): Kundenprojekt und Beispiel-Konzepte`,
    `- [Branchen](${SITE_URL}/branchen): Websites nach Branche`,
    `- [Über uns](${SITE_URL}/ueber-uns)`,
    `- [Kontakt](${SITE_URL}/kontakt): Gratis-Vorschau anfordern`,
    '',
    '## Blog',
    ...posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.excerpt}`),
    '',
    '## Rechtliches',
    `- [Impressum](${SITE_URL}/impressum)`,
    `- [Datenschutz](${SITE_URL}/datenschutz)`,
    `- [AGB](${SITE_URL}/agb)`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
