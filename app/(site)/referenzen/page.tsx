import type { Metadata } from 'next';
import { Contact } from '@/components/Contact';
import { PageHeader } from '@/components/PageHeader';
import { Work } from '@/components/Sections';
import { getReferences } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Referenzen',
  description: 'Websites von TreeTech: ein umgesetztes Kundenprojekt und Beispiel-Konzepte für Wiener Betriebe.',
  alternates: { canonical: '/referenzen' },
};

export default async function ReferenzenPage() {
  const refs = await getReferences();
  return (
    <>
      <PageHeader title="Referenzen" lead="Was wir gebaut haben: ein Kundenprojekt und zwei Beispiel-Konzepte." />
      <Work items={refs} />
      <Contact />
    </>
  );
}
