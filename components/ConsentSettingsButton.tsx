'use client';

import { openConsentSettings } from '@/lib/analytics';

export function ConsentSettingsButton({ children = 'Cookie-Einstellungen' }: { children?: React.ReactNode }) {
  if (!process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) return null;
  return (
    <button type="button" className="linkbtn" onClick={openConsentSettings}>
      {children}
    </button>
  );
}
