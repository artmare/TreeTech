const PATHS = {
  tools: 'M14 26 26 14m-4-6a6 6 0 0 0 8 8l4 4-6 6-4-4a6 6 0 0 0-8-8zM8 32l6-6',
  cross: 'M16 6h8v10h10v8H24v10h-8V24H6v-8h10z',
  book: 'M6 8h11a3 3 0 0 1 3 3v22a3 3 0 0 0-3-3H6zm28 0H23a3 3 0 0 0-3 3v22a3 3 0 0 1 3-3h11z',
  cup: 'M8 14h20v8a10 10 0 0 1-20 0zm20 2h3a4 4 0 0 1 0 8h-4M14 4v5m6-5v5',
  shop: 'M6 16 9 6h22l3 10M6 16h28v18H6zm10 18v-9h8v9',
  rocket: 'M20 4c7 5 9 14 6 22h-12C11 18 13 9 20 4zm-6 22-5 6 7-1m10-5 5 6-7-1M20 14v1',
} as const;

export type IconName = keyof typeof PATHS;

export function IndustryIcon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d={PATHS[name]} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
      <path d="M15 2 26 17H19l5 7H6l5-7H4z" fill="#b9f0cf" />
      <rect x="13.2" y="23" width="3.6" height="6" rx="1" fill="#ff6a2b" />
    </svg>
  );
}
