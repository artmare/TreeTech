import { pageMeta } from '@/lib/seo';
import type { Metadata } from 'next';
import { Contact } from '@/components/Contact';
import { PageHeader } from '@/components/PageHeader';
import { Industries, IndustryNeeds } from '@/components/Sections';

export const metadata: Metadata = pageMeta({
  path: '/branchen',
  title: 'Websites für jede Branche',
  description: 'Websites für Handwerk, Praxen, Kanzleien, Gastronomie, Handel und Start-ups in Wien und Österreich.',
});

export default function BranchenPage() {
  return (
    <>
      <PageHeader title="Websites für jede Branche" lead="Vom Installateur bis zur Kanzlei: Wir wissen, wonach Ihre Kundschaft sucht, bevor sie anruft." />
      <Industries />
      <IndustryNeeds />
      <Contact />
    </>
  );
}
