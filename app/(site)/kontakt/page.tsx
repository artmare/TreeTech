import type { Metadata } from 'next';
import { Contact } from '@/components/Contact';
import { PageHeader } from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Kontakt & Gratis-Vorschau',
  description: 'Rufen Sie an, schreiben Sie auf WhatsApp oder fordern Sie Ihre kostenlose Website-Vorschau an. Antwort innerhalb eines Werktags.',
  alternates: { canonical: '/kontakt' },
};

export default function KontaktPage() {
  return (
    <>
      <PageHeader title="Kontakt" lead="Schreiben Sie uns, rufen Sie an oder fordern Sie gleich Ihre Gratis-Vorschau an." />
      <Contact />
    </>
  );
}
