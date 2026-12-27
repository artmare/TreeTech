import type { NextConfig } from 'next';

/**
 * 301 redirects from the old three-language site (/de, /en, /ru) to the new single-language URLs,
 * so Google rankings and existing links keep working after the relaunch.
 */
const LOCALES = ['de', 'en', 'ru'];
const MAP: Array<[string, string]> = [
  ['', '/'],
  ['/about', '/ueber-uns'],
  ['/services', '/leistungen'],
  ['/contact', '/kontakt'],
  ['/portfolio', '/referenzen'],
  ['/portfolio/:path*', '/referenzen'],
  ['/blog', '/blog'],
  ['/blog/:slug', '/blog/:slug'],
  ['/impressum', '/impressum'],
  ['/datenschutz', '/datenschutz'],
  ['/agb', '/agb'],
  ['/websites-fuer-:branche', '/branchen'],
  ['/webentwicklung', '/leistungen'],
  ['/ai-automation', '/leistungen'],
  ['/crm-automatisierung', '/leistungen'],
  ['/ki-chatbot-fuer-unternehmen', '/leistungen'],
  ['/workflow-automatisierung', '/leistungen'],
];

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Styles are small (~20 KB): inline them so the first paint does not wait for a CSS request.
  experimental: { inlineCss: true },
  // Pin the workspace root (a stray package-lock.json in the home folder confuses Turbopack on Windows).
  turbopack: { root: process.cwd() },
  // Allow opening `next dev` via LAN/loopback IPs, not only via localhost.
  allowedDevOrigins: ['127.0.0.1', '192.168.56.1', '192.168.*.*'],
  images: { formats: ['image/avif', 'image/webp'] },
  async redirects() {
    const specific = LOCALES.flatMap((l) => MAP.map(([from, to]) => ({ source: `/${l}${from}`, destination: to, permanent: true })));
    // Catch-all: any other old localized URL falls through to the same path without the prefix.
    const fallback = LOCALES.map((l) => ({ source: `/${l}/:path+`, destination: '/:path+', permanent: true }));
    // One host only: www.treetech.at → treetech.at (avoids duplicate content).
    const www = { source: '/:path*', has: [{ type: 'host' as const, value: 'www.treetech.at' }], destination: 'https://treetech.at/:path*', permanent: true };
    // Article withdrawn in December 2026.
    const retired = { source: '/blog/partnerschaft-treetech-iweb', destination: '/blog', permanent: true };
    return [www, retired, ...specific, ...fallback];
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/beispiele/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
    ];
  },
};

export default nextConfig;
