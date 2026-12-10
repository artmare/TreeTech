import { NextResponse } from 'next/server';

/**
 * Lead form endpoint.
 * Sends the request by e-mail through Resend when RESEND_API_KEY is set.
 * Without it the endpoint answers 503 and the form offers a pre-filled WhatsApp message instead.
 *
 * Env: RESEND_API_KEY, ANFRAGE_EMPFAENGER (to), ANFRAGE_ABSENDER (from, verified Resend domain).
 */
const FIELDS = ['firma', 'ort', 'branche', 'paket', 'kontakt', 'web'] as const;
type Lead = Record<(typeof FIELDS)[number], string>;
const MAX = 300;

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  // Honeypot filled: pretend success so bots do not retry.
  if (typeof body.website_url === 'string' && body.website_url.trim()) return NextResponse.json({ ok: true });

  const lead = Object.fromEntries(FIELDS.map((k) => [k, typeof body[k] === 'string' ? (body[k] as string).trim().slice(0, MAX) : ''])) as Lead;
  if (!lead.firma || !lead.ort || !lead.kontakt) return NextResponse.json({ error: 'missing_fields' }, { status: 422 });

  const { RESEND_API_KEY, ANFRAGE_EMPFAENGER, ANFRAGE_ABSENDER } = process.env;
  if (!RESEND_API_KEY || !ANFRAGE_EMPFAENGER || !ANFRAGE_ABSENDER) {
    return NextResponse.json({ error: 'mail_not_configured' }, { status: 503 });
  }

  const rows = FIELDS.map((k) => `<tr><td style="padding:4px 12px 4px 0"><b>${k}</b></td><td>${escapeHtml(lead[k] || '–')}</td></tr>`).join('');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: ANFRAGE_ABSENDER,
      to: ANFRAGE_EMPFAENGER.split(',').map((s) => s.trim()),
      subject: `Gratis-Vorschau: ${lead.firma}, ${lead.ort}`,
      html: `<h2>Neue Anfrage über treetech.at</h2><table>${rows}</table>`,
      reply_to: lead.kontakt.includes('@') ? lead.kontakt : undefined,
    }),
  });

  if (!res.ok) {
    console.error('anfrage: resend failed', res.status, await res.text().catch(() => ''));
    return NextResponse.json({ error: 'mail_failed' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
