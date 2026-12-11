import { pageMeta } from '@/lib/seo';
import type { Metadata } from 'next';
import { Contact } from '@/components/Contact';
import { PageHeader } from '@/components/PageHeader';

export const metadata: Metadata = pageMeta({
  path: '/kontakt',
  title: 'Kontakt & Gratis-Vorschau',
  description: 'Rufen Sie an, schreiben Sie auf WhatsApp oder fordern Sie Ihre kostenlose Website-Vorschau an. Antwort innerhalb eines Werktags.',
});

export default function KontaktPage() {
  return (
    <>
      <PageHeader title="Kontakt" lead="Schreiben Sie uns, rufen Sie an oder fordern Sie gleich Ihre Gratis-Vorschau an." />
      <Contact />
    </>
  );
}
