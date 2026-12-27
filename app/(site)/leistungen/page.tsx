import { pageMeta } from '@/lib/seo';
import type { Metadata } from 'next';
import { Contact } from '@/components/Contact';
import { PageHeader } from '@/components/PageHeader';
import { Faq, Features, MoreServices, OwnTools, Pricing, Process } from '@/components/Sections';

export const metadata: Metadata = pageMeta({
  path: '/leistungen',
  title: 'Leistungen & Preise: Website ab € 350',
  description: 'Onepager € 350, Business-Website € 650, Fixpreis mit Texten, online in 7 Tagen. Pflege ab € 39 im Monat. Gratis-Vorschau in 3 Werktagen.',
});

export default function LeistungenPage() {
  return (
    <>
      <PageHeader title="Leistungen & Preise" lead="Zwei Pakete zum Fixpreis, der Ablauf in einer Woche und Antworten auf die häufigsten Fragen." />
      <Features />
      <Pricing />
      <Process />
      <MoreServices />
      <OwnTools />
      <Faq />
      <Contact />
    </>
  );
}
