'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CONSENT_EVENT, CONSENT_KEY, track, type ConsentState } from '@/lib/analytics';

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

/**
 * GA4 with opt-in consent (TKG 2021 § 165 Abs. 3, DSGVO Art. 6 Abs. 1 lit. a).
 *
 * Nothing is loaded from Google before the visitor clicks "Akzeptieren".
 * Consent Mode v2 defaults are set to "denied" and only the analytics signal
 * is granted; ad signals stay denied until an ads setup is added on purpose.
 * Without NEXT_PUBLIC_GA_MEASUREMENT_ID the banner is not shown at all.
 */
export function Analytics() {
  const [consent, setConsent] = useState<ConsentState | null | 'unknown'>('unknown');
  const loaded = useRef(false);
  const pathname = usePathname();

  const loadGa = useCallback(() => {
    if (!GA_ID || loaded.current) return;
    loaded.current = true;
    window.dataLayer = window.dataLayer ?? [];
    window.gtag = function gtag() {
      // GA expects the arguments object, not an array.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted',
    });
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(s);
  }, []);

  // Read the stored decision once on mount.
  useEffect(() => {
    const stored = window.localStorage.getItem(CONSENT_KEY);
    const value = stored === 'granted' || stored === 'denied' ? stored : null;
    setConsent(value);
    if (value === 'granted') loadGa();
  }, [loadGa]);

  // "Cookie-Einstellungen" in the footer reopens the banner.
  useEffect(() => {
    const open = () => setConsent(null);
    window.addEventListener(CONSENT_EVENT, open);
    return () => window.removeEventListener(CONSENT_EVENT, open);
  }, []);

  // SPA page views: GA4 only tracks the first load automatically.
  const firstView = useRef(true);
  useEffect(() => {
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    track('page_view', { page_path: pathname, page_location: window.location.href });
  }, [pathname]);

  // Lead signals: calls, WhatsApp and e-mail clicks anywhere on the site.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a');
      const href = a?.getAttribute('href') ?? '';
      if (href.startsWith('tel:')) track('click_call', { link_url: href });
      else if (href.includes('wa.me/')) track('click_whatsapp', { link_url: href });
      else if (href.startsWith('mailto:')) track('click_email', { link_url: href });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const decide = (value: ConsentState) => {
    window.localStorage.setItem(CONSENT_KEY, value);
    setConsent(value);
    if (value === 'granted') {
      loadGa();
    } else if (loaded.current && window.gtag) {
      // Withdrawal: stop collection now; the page reload removes the script.
      window.gtag('consent', 'update', { analytics_storage: 'denied' });
      window.location.reload();
    }
  };

  if (!GA_ID || consent !== null) return null;

  return (
    <section className="consent-bar" role="dialog" aria-modal="false" aria-labelledby="consent-title">
      <h2 id="consent-title">Dürfen wir messen, wie die Seite genutzt wird?</h2>
      <p>
        Mit Ihrer Zustimmung verwenden wir Google Analytics, um zu sehen, welche Seiten gelesen werden. Ohne Zustimmung setzen wir keine
        Analyse-Cookies. Sie können Ihre Wahl jederzeit in den <Link href="/datenschutz">Datenschutzhinweisen</Link> ändern.
      </p>
      <div className="row2">
        <button type="button" className="btn gh" onClick={() => decide('denied')}>
          Ablehnen
        </button>
        <button type="button" className="btn or" onClick={() => decide('granted')}>
          Akzeptieren
        </button>
      </div>
    </section>
  );
}
