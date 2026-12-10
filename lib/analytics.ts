/** Consent + GA4 helpers shared by client components. */
export const CONSENT_KEY = 'tt-consent-v1';
export type ConsentState = 'granted' | 'denied';
export const CONSENT_EVENT = 'tt:consent-open';

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

/** Sends a GA4 event only when GA has been loaded (i.e. after consent). */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', event, params);
  }
}

export const openConsentSettings = () => window.dispatchEvent(new Event(CONSENT_EVENT));
