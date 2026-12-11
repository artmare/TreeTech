import { pageMeta } from '@/lib/seo';
import type { Metadata } from 'next';
import { ConsentSettingsButton } from '@/components/ConsentSettingsButton';
import { PageHeader } from '@/components/PageHeader';
import { getSettings } from '@/lib/content';

export const metadata: Metadata = pageMeta({ path: '/datenschutz', title: 'Datenschutzerklärung', description: 'Datenschutzerklärung von TreeTech: welche Daten die Website verarbeitet, Google Analytics nur mit Einwilligung und Ihre Rechte nach DSGVO.' });

export default async function DatenschutzPage() {
  const s = await getSettings();
  return (
    <>
      <PageHeader title="Datenschutzerklärung" />
      <section className="band">
        <div className="wrap legal">
          <h2>1. Verantwortlicher</h2>
          <p>
            {s.owner} ({s.companyName}), {s.street}, {s.city}, Österreich
            <br />
            Telefon: {s.phone}, E-Mail: <a href={`mailto:${s.email}`}>{s.email}</a>
          </p>
          <p>
            Wir verarbeiten personenbezogene Daten nur im Rahmen der Datenschutz-Grundverordnung (DSGVO) und des österreichischen Datenschutzgesetzes
            (DSG). Ein Datenschutzbeauftragter ist nicht bestellt, weil keine gesetzliche Pflicht dazu besteht.
          </p>

          <h2>2. Hosting und Server-Protokolle</h2>
          <p>
            Die Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, betrieben. Beim Aufruf werden technisch notwendige
            Daten verarbeitet: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browser und Betriebssystem. Das dient dem sicheren und stabilen
            Betrieb (Art. 6 Abs. 1 lit. f DSGVO).
          </p>
          <p>Eine Übermittlung in die USA erfolgt auf Grundlage des EU-US Data Privacy Framework bzw. von Standardvertragsklauseln der EU-Kommission.</p>

          <h2>3. Kontaktformular, E-Mail, Telefon und WhatsApp</h2>
          <p>
            Wenn Sie uns kontaktieren, verarbeiten wir die Angaben, die Sie uns geben: Betrieb und Ort, Branche, gewünschtes Paket, Telefonnummer oder
            E-Mail-Adresse, Website und Ihre Nachricht. Wir nutzen sie, um Ihre Anfrage zu beantworten, Ihre kostenlose Vorschau zu erstellen und ein
            Angebot vorzubereiten (Art. 6 Abs. 1 lit. b und f DSGVO).
          </p>
          <p>
            Anfragen über das Formular erreichen uns per E-Mail, versendet über Resend (Resend, Inc., USA). Für Übermittlungen in die USA gelten das
            EU-US Data Privacy Framework bzw. Standardvertragsklauseln.
          </p>
          <p>
            Wir löschen Anfragen, wenn sie nicht mehr gebraucht werden, spätestens drei Jahre nach dem letzten Kontakt. Wird ein Auftrag erteilt,
            bewahren wir die dafür nötigen Unterlagen sieben Jahre auf, wie es die Bundesabgabenordnung vorschreibt.
          </p>
          <p>
            Wenn Sie uns über WhatsApp schreiben, gelten zusätzlich die Datenschutzbestimmungen von WhatsApp (WhatsApp Ireland Limited). Die Links zu
            WhatsApp öffnen die App erst, wenn Sie darauf tippen.
          </p>

          <h2>4. Analyse nur mit Ihrer Einwilligung</h2>
          <p>
            Nur wenn Sie im Hinweis auf der Website zustimmen, nutzen wir Google Analytics 4 (Google Ireland Limited, Gordon House, Barrow Street,
            Dublin 4, Irland). Damit sehen wir, wie die Website genutzt wird, etwa welche Seiten aufgerufen und welche Knöpfe angetippt werden. Vorher
            wird keine Verbindung zu Google aufgebaut. Werbe-Signale (ad_storage, ad_user_data, ad_personalization) bleiben abgeschaltet.
          </p>
          <p>
            Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 165 Abs. 3 TKG 2021). Sie können sie jederzeit mit Wirkung für die
            Zukunft widerrufen: <ConsentSettingsButton>Analyse-Einstellung ändern</ConsentSettingsButton>
          </p>

          <h2>5. Speicherung im Browser</h2>
          <p>
            Wir speichern im Local Storage Ihres Browsers nur Ihre Entscheidung zur Analyse. Diese Angabe verlässt Ihr Gerät nicht. Ohne Ihre
            Einwilligung setzen wir keine Analyse-Cookies.
          </p>

          <h2>6. Schriftarten</h2>
          <p>Die Schriftarten liegen auf unserem eigenen Server. Beim Laden der Website wird keine Verbindung zu Google Fonts oder anderen Schriftanbietern aufgebaut.</p>

          <h2>7. Ihre Rechte</h2>
          <p>
            Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das
            Recht, eine Einwilligung jederzeit zu widerrufen. Schreiben Sie dazu einfach an <a href={`mailto:${s.email}`}>{s.email}</a>.
          </p>
          <p>
            Wenn Sie meinen, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt, können Sie sich bei der Österreichischen
            Datenschutzbehörde beschweren: Barichgasse 40–42, 1030 Wien, <a href="https://www.dsb.gv.at">www.dsb.gv.at</a>.
          </p>
          <p className="muted">Stand: 10.12.2026</p>
        </div>
      </section>
    </>
  );
}
