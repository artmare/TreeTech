import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import KeystaticApp from './keystatic';
import { keystaticEnabled } from '../../../lib/keystatic-mode';

export const metadata: Metadata = { title: 'TreeTech Admin', robots: { index: false, follow: false } };

/** Admin UI. In production it only exists when GitHub storage and its secrets are configured. */
export default function KeystaticLayout() {
  if (!keystaticEnabled()) notFound();
  return (
    <html lang="de">
      <body>
        <KeystaticApp />
      </body>
    </html>
  );
}
