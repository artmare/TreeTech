import { pageMeta } from '@/lib/seo';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';

export const metadata: Metadata = pageMeta({ path: '/agb', title: 'Allgemeine Geschäftsbedingungen', description: 'AGB von TreeTech für Websites, Pflege und IT-Dienstleistungen: Vorschau, Fixpreis, Zahlung, Rechte und Haftung nach österreichischem Recht.' });

const SECTIONS: ReadonlyArray<readonly [string, readonly string[]]> = [
  ['1. Geltungsbereich', [
    'Diese Bedingungen gelten für alle Verträge zwischen Maksym Prostakov, handelnd unter der Bezeichnung TreeTech, Moselgasse 27/1/10, 1100 Wien, Österreich („TreeTech“), und seinen Kundinnen und Kunden über Websites, Pflege und IT-Dienstleistungen.',
    'Ist die Kundin oder der Kunde Verbraucher im Sinne des Konsumentenschutzgesetzes (KSchG), gehen dessen zwingende Bestimmungen diesen Bedingungen vor.',
  ]],
  ['2. Kostenlose Vorschau', [
    'Auf Anfrage erstellt TreeTech eine kostenlose und unverbindliche Vorschau der Website. Gefällt die Vorschau nicht, entstehen keine Kosten. Bis zum Abschluss eines Auftrags bleiben alle Rechte an der Vorschau bei TreeTech.',
  ]],
  ['3. Vertragsschluss und Leistungsumfang', [
    'Ein Vertrag kommt zustande, wenn die Kundin oder der Kunde ein schriftliches Angebot von TreeTech annimmt, auch per E-Mail. Der Leistungsumfang ergibt sich aus dem Angebot und der Paketbeschreibung auf treetech.at/leistungen zum Zeitpunkt des Auftrags.',
  ]],
  ['4. Mitwirkung', [
    'Die Kundin oder der Kunde stellt die für die Website nötigen Angaben rechtzeitig zur Verfügung, insbesondere Leistungen, Einsatzgebiet, Fotos und die Daten für Impressum und Datenschutzerklärung, und steht für ein Gespräch von etwa 30 Minuten zur Verfügung. Für die Richtigkeit dieser Angaben und für die Rechte an gelieferten Fotos und Texten ist die Kundin oder der Kunde verantwortlich. Verzögert sich die Mitwirkung, verschieben sich die Termine entsprechend.',
  ]],
  ['5. Fertigstellung in 7 Tagen', [
    'Bei den Paketen Onepager und Business-Website geht die Website innerhalb von 7 Tagen online. Die Frist beginnt mit dem Gespräch, sobald alle nötigen Angaben vorliegen. Bei den anderen Paketen gilt die Frist laut Angebot.',
    'Liegt eine Verzögerung allein bei TreeTech, erhält die Kundin oder der Kunde drei Monate Pflege kostenlos. Weitergehende Ansprüche wegen der Verzögerung bestehen nicht, soweit gesetzlich zulässig.',
  ]],
  ['6. Preise und Zahlung', [
    'Es gelten die Preise laut Angebot. Sie sind Endpreise. Leistungen außerhalb des vereinbarten Umfangs werden nur nach vorheriger Absprache erbracht und mit 65 € pro Stunde abgerechnet.',
    'Einmalige Leistungen sind zu 50 % bei Auftrag und zu 50 % beim Online-Gang fällig, auf Wunsch auch in zwei vereinbarten Raten. Rechnungen sind innerhalb von 14 Tagen ohne Abzug zu bezahlen. Monatliche Leistungen (Pflege) werden monatlich im Voraus verrechnet.',
  ]],
  ['7. Korrekturen und Abnahme', [
    'Die Anzahl der Korrekturrunden richtet sich nach dem Paket. Die Website gilt als abgenommen, wenn sie auf Wunsch der Kundin oder des Kunden online geht oder wenn innerhalb von 7 Tagen nach Fertigmeldung keine wesentlichen Mängel gemeldet werden.',
  ]],
  ['8. Rechte an der Website', [
    'Mit vollständiger Bezahlung erhält die Kundin oder der Kunde das zeitlich und räumlich unbeschränkte Recht, die für sie oder ihn erstellten Texte, Gestaltung und den Programmcode zu nutzen und zu ändern. Die Domain wird auf den Namen der Kundin oder des Kunden registriert.',
    'TreeTech darf die Website als Referenz nennen und zeigen, sofern die Kundin oder der Kunde nicht widerspricht.',
  ]],
  ['9. Pflege und Kündigung', ['Pflege-Pakete können monatlich zum Monatsende gekündigt werden. Kündigungen sind schriftlich möglich, auch per E-Mail.']],
  ['10. Gewährleistung und Haftung', [
    'Es gilt die gesetzliche Gewährleistung. Mängel behebt TreeTech in angemessener Frist.',
    'TreeTech haftet nicht für leichte Fahrlässigkeit, ausgenommen bei Personenschäden und gegenüber Verbrauchern, soweit das KSchG dies vorsieht. TreeTech schuldet eine fachgerecht erstellte Website, aber keinen bestimmten Erfolg, insbesondere keine Platzierung bei Google und keine bestimmte Anzahl an Anfragen. Für Ausfälle von Diensten Dritter (etwa Hosting-Anbieter, Google) haftet TreeTech nicht.',
  ]],
  ['11. Datenschutz', [
    'Wie TreeTech personenbezogene Daten verarbeitet, steht in der Datenschutzerklärung. Soweit TreeTech im Auftrag der Kundin oder des Kunden personenbezogene Daten verarbeitet, etwa Anfragen über deren Website, schließen die Parteien eine Vereinbarung zur Auftragsverarbeitung nach Art. 28 DSGVO.',
  ]],
  ['12. Schlussbestimmungen', [
    'Es gilt österreichisches Recht unter Ausschluss des UN-Kaufrechts. Gerichtsstand für Unternehmer ist Wien. Für Verbraucher gelten die gesetzlichen Gerichtsstände. Sollte eine Bestimmung unwirksam sein, bleiben die übrigen Bestimmungen gültig.',
  ]],
];

export default function AgbPage() {
  return (
    <>
      <PageHeader title="Allgemeine Geschäftsbedingungen" />
      <section className="band">
        <div className="wrap legal">
          {SECTIONS.map(([h, ps]) => (
            <div key={h}>
              <h2>{h}</h2>
              {ps.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          ))}
          <p className="muted">Stand: 10.12.2026</p>
        </div>
      </section>
    </>
  );
}
