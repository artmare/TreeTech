import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import KeystaticApp from './keystatic';

export const metadata: Metadata = { title: 'TreeTech Admin', robots: { index: false, follow: false } };

/** Admin UI. In production it only exists when GitHub storage is configured. */
export default function KeystaticLayout() {
  if (process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE !== 'github') notFound();
  return (
    <html lang="de">
      <body>
        <KeystaticApp />
      </body>
    </html>
  );
}
