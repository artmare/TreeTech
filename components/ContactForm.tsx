'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { track } from '@/lib/analytics';

const BRANCHEN = ['Handwerk', 'Praxis / Gesundheit', 'Kanzlei / Beratung', 'Gastronomie / Hotel', 'Handel / Dienstleistung', 'Anderes'];
const PAKETE = ['Noch unsicher', 'Onepager', 'Business-Website', 'Größeres Projekt'];

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'ok'; name: string } | { kind: 'error'; message: string; fallback?: string };

export function ContactForm({ whatsapp }: { whatsapp: string }) {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const paketRef = useRef<HTMLSelectElement>(null);

  // Pre-select the package when coming from a pricing card (?paket=…).
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get('paket');
    if (p && PAKETE.includes(p) && paketRef.current) paketRef.current.value = p;
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const missing = [
      ['firma', 'Firmenname'],
      ['ort', 'Ort'],
      ['kontakt', 'Telefon oder E-Mail'],
    ].filter(([k]) => !data[k]?.trim());
    if (missing.length) {
      setStatus({ kind: 'error', message: `Bitte noch ausfüllen: ${missing.map(([, l]) => l).join(', ')}.` });
      (form.elements.namedItem(missing[0][0]) as HTMLInputElement | null)?.focus();
      return;
    }

    setStatus({ kind: 'sending' });
    const waText = `Gratis-Vorschau: ${data.firma}, ${data.ort}. Branche: ${data.branche}. Paket: ${data.paket}. Kontakt: ${data.kontakt}${data.web ? `. Website: ${data.web}` : ''}`;
    const fallback = `https://wa.me/${whatsapp}?text=${encodeURIComponent(waText)}`;
    try {
      const res = await fetch('/api/anfrage', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      track('generate_lead', { form: 'gratis_vorschau', paket: data.paket });
      form.reset();
      setStatus({ kind: 'ok', name: data.firma.trim() });
    } catch {
      setStatus({
        kind: 'error',
        message: 'Das Formular konnte gerade nicht gesendet werden. Schicken Sie uns Ihre Angaben bitte per WhatsApp, sie sind schon vorausgefüllt.',
        fallback,
      });
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby="form-status">
      <label>
        Firmenname
        <input name="firma" required autoComplete="organization" placeholder="z. B. Malerei Steiner" />
      </label>
      <label>
        Ort
        <input name="ort" required autoComplete="address-level2" placeholder="z. B. 1100 Wien" />
      </label>
      <label>
        Branche
        <select name="branche" defaultValue={BRANCHEN[0]}>
          {BRANCHEN.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </label>
      <label>
        Paket
        <select name="paket" ref={paketRef} defaultValue={PAKETE[0]}>
          {PAKETE.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </label>
      <label className="full">
        Telefon oder E-Mail
        <input name="kontakt" required autoComplete="tel" placeholder="Damit wir Ihnen die Vorschau schicken können" />
      </label>
      <label className="full">
        Bestehende Website oder Google-Profil (optional)
        <input name="web" inputMode="url" placeholder="www.…" />
      </label>
      {/* Honeypot: invisible for people, filled in by simple bots. */}
      <label className="hp" aria-hidden="true">
        Nicht ausfüllen
        <input name="website_url" tabIndex={-1} autoComplete="off" />
      </label>
      <button className="btn or full" type="submit" disabled={status.kind === 'sending'}>
        {status.kind === 'sending' ? 'Wird gesendet…' : 'Gratis-Vorschau anfordern'}
      </button>
      <p className="muted full" style={{ fontSize: 13 }}>
        Kostenlos und unverbindlich. Wir melden uns innerhalb eines Werktags. Mehr dazu in den <a href="/datenschutz">Datenschutzhinweisen</a>.
      </p>
      <div id="form-status" role="status" aria-live="polite" className="full" style={{ display: status.kind === 'ok' || status.kind === 'error' ? 'block' : 'none' }}>
        {status.kind === 'ok' ? (
          <div className="form-status">Danke! Ihre Anfrage für {status.name} ist bei uns. Wir melden uns innerhalb eines Werktags.</div>
        ) : null}
        {status.kind === 'error' ? (
          <div className="form-status err">
            {status.message}{' '}
            {status.fallback ? (
              <a href={status.fallback} target="_blank" rel="noopener">
                Per WhatsApp senden
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </form>
  );
}
