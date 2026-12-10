import { getSettings } from '@/lib/content';
import { ContactForm } from './ContactForm';

export async function Contact() {
  const s = await getSettings();
  return (
    <section className="band contact" id="kontakt">
      <div className="wrap cgrid">
        <div>
          <h2>Holen Sie sich Ihre Gratis-Vorschau</h2>
          <p className="lead" style={{ marginTop: 16 }}>
            Firmenname und Ort genügen. In 3 Werktagen sehen Sie Ihre neue Website. Danach entscheiden Sie.
          </p>
          <div className="ways">
            <a href={`tel:${s.phoneE164}`}>
              <b>Anrufen</b>
              <span>{s.phone}</span>
            </a>
            <a href={`https://wa.me/${s.whatsapp}`}>
              <b>WhatsApp</b>
              <span>{s.phone}</span>
            </a>
            <a href={`mailto:${s.email}`}>
              <b>E-Mail</b>
              <span>{s.email}</span>
            </a>
          </div>
        </div>
        <ContactForm whatsapp={s.whatsapp} />
      </div>
    </section>
  );
}
