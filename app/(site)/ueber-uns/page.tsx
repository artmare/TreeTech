import type { Metadata } from 'next';
import { Contact } from '@/components/Contact';
import { PageHeader } from '@/components/PageHeader';
import { Guarantee } from '@/components/Sections';

export const metadata: Metadata = {
  title: 'Über uns',
  description: 'TreeTech ist ein kleines Webstudio aus Wien-Favoriten. Fixpreis, Gratis-Vorschau und ein persönlicher Ansprechpartner.',
  alternates: { canonical: '/ueber-uns' },
};

const VALUES = [
  ['Fixpreis statt Stundenzettel', 'Sie wissen vor dem Start, was es kostet.'],
  ['Keine Bindung', 'Kein Vertrag, der Sie festhält. Pflege monatlich kündbar.'],
  ['Persönlich', 'Am Telefon, per WhatsApp oder bei Ihnen vor Ort in Wien und Niederösterreich.'],
  ['Ehrlich', 'Wir versprechen keinen Platz 1 bei Google. Wir bauen eine Seite, die gefunden wird und anrufen lässt.'],
] as const;

export default function UeberUnsPage() {
  return (
    <>
      <PageHeader title="Über uns" lead="Ein kleines Webstudio aus Wien, das Websites zum Fixpreis baut und Ihnen zuerst zeigt, was Sie bekommen." />
      <section className="band">
        <div className="wrap feat">
          <div>
            <h2>Zwei Leute, ein Ansprechpartner, kein Callcenter</h2>
            <p className="muted" style={{ marginTop: 16 }}>
              TreeTech ist ein kleines Webstudio aus Wien-Favoriten. Sie reden immer direkt mit den Leuten, die Ihre Seite bauen.
            </p>
          </div>
          <div className="story">
            <p>
              Viele Betriebe haben gute Google-Bewertungen, aber keine eigene Website. Oder eine, die am Handy kaum lesbar ist. Der übliche Weg
              zur neuen Seite schreckt ab: lange Fragebögen, Texte selbst schreiben, und den Preis erfährt man erst nach dem dritten Termin.
            </p>
            <p>
              Wir drehen das um. Sie sehen Ihre Website zuerst, gratis. Der Preis steht vorher fest. Und alles, was wir bauen, gehört Ihnen:
              Domain, Texte, Fotos und Code.
            </p>
            <ul className="list" style={{ marginTop: 28 }}>
              {VALUES.map(([t, d]) => (
                <li key={t}>
                  <b>{t}</b>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <Guarantee />
      <Contact />
    </>
  );
}
