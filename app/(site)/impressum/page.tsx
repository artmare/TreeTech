import { pageMeta } from '@/lib/seo';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { getSettings } from '@/lib/content';

export const metadata: Metadata = pageMeta({ path: '/impressum', title: 'Impressum', description: 'Impressum von TreeTech, Maksym Prostakov, Webdesign in 1100 Wien: Kontakt, GISA-Zahl, Gewerbe und Offenlegung nach Mediengesetz.' });

export default async function ImpressumPage() {
  const s = await getSettings();
  return (
    <>
      <PageHeader title="Impressum" lead="Angaben nach § 5 ECG, § 14 UGB und § 25 Mediengesetz." />
      <section className="band">
        <div className="wrap legal">
          <dl>
            <dt>Unternehmen</dt>
            <dd>
              {s.owner}
              <br />
              {s.companyName}
            </dd>
            <dt>Anschrift</dt>
            <dd>
              {s.street}
              <br />
              {s.city}, Österreich
            </dd>
            <dt>Kontakt</dt>
            <dd>
              Telefon: <a href={`tel:${s.phoneE164}`}>{s.phone}</a>
              <br />
              E-Mail: <a href={`mailto:${s.email}`}>{s.email}</a>
            </dd>
            <dt>Unternehmensgegenstand</dt>
            <dd>Gestaltung, Programmierung und Betreuung von Websites sowie IT-Dienstleistungen.</dd>
            <dt>Gewerbe</dt>
            <dd>
              Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik (freies Gewerbe)
              <br />
              GISA-Zahl: {s.gisa}
            </dd>
            {s.uid ? (
              <>
                <dt>UID-Nummer</dt>
                <dd>{s.uid}</dd>
              </>
            ) : null}
            <dt>Gewerbebehörde</dt>
            <dd>Magistrat der Stadt Wien</dd>
            <dt>Kammer</dt>
            <dd>Mitglied der {s.chamber}</dd>
            <dt>Anwendbare Rechtsvorschriften</dt>
            <dd>
              Gewerbeordnung (GewO): <a href="https://www.ris.bka.gv.at">www.ris.bka.gv.at</a>
            </dd>
          </dl>
          <h2>Offenlegung nach § 25 Mediengesetz</h2>
          <p>Medieninhaber und Herausgeber dieser Website ist der oben genannte Unternehmer. Die Website informiert über die Leistungen von TreeTech.</p>
          <p className="muted">Stand: 10.12.2026</p>
        </div>
      </section>
    </>
  );
}
