/**
 * Whether the Keystatic admin (UI + API) should be served.
 * - Dev: always (local mode, or GitHub mode incl. Keystatic's own GitHub-App setup wizard).
 * - Production: only in GitHub mode AND with the GitHub-App secrets present. Without the secrets
 *   Keystatic throws during `next build`, so we serve 404 instead of breaking the deployment.
 */
export function keystaticEnabled(): boolean {
  if (process.env.NODE_ENV !== 'production') return true;
  return (
    process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === 'github' &&
    !!process.env.KEYSTATIC_GITHUB_CLIENT_ID &&
    !!process.env.KEYSTATIC_GITHUB_CLIENT_SECRET &&
    !!process.env.KEYSTATIC_SECRET
  );
}
