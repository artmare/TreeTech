# treetech.at

Website von TreeTech (Next.js 16, App Router, statisch generiert) mit Keystatic als CMS.

## Entwicklung

```bash
npm install
npm run dev            # http://localhost:3000, Admin unter /keystatic (lokaler Modus)
npm run build
```

## Inhalte

Alles Redaktionelle liegt in `content/` und wird über Keystatic (`/keystatic`) gepflegt:

| Datei / Ordner          | Inhalt                         |
|-------------------------|--------------------------------|
| `content/settings.yaml` | Firmendaten, Telefon, E-Mail   |
| `content/home.yaml`     | Startseite (Hero, Kennzahlen)  |
| `content/pricing.yaml`  | Pakete, Extras, Preis-Hinweis  |
| `content/faq.yaml`      | Häufige Fragen                 |
| `content/blog/*.mdoc`   | Blog-Artikel (Markdoc)         |
| `content/references/`   | Referenzen + Bilder in `public/images/referenzen` |

Struktur und Feldnamen stabil halten: das künftige eigene Admin-Panel liest dieselben Dateien.

## Keystatic in Produktion (GitHub-Modus)

1. In Vercel `NEXT_PUBLIC_KEYSTATIC_STORAGE=github`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_OWNER`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO` setzen und neu deployen.
2. Lokal `npm run dev` mit denselben Variablen starten, `/keystatic` öffnen und dem Assistenten folgen: er legt eine GitHub-App an und schreibt `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` in `.env`.
3. Diese vier Werte in Vercel eintragen, Callback-URL der GitHub-App um `https://<domain>/api/keystatic/github/oauth/callback` ergänzen.

Jede Änderung im Admin wird ein Commit, Vercel baut die Seite automatisch neu.

## Umgebungsvariablen

Siehe `.env.example`. Ohne `NEXT_PUBLIC_GA_MEASUREMENT_ID` gibt es weder Banner noch Tracking; ohne `RESEND_API_KEY` bietet das Formular eine vorausgefüllte WhatsApp-Nachricht an.

## Weiterleitungen

`next.config.ts` leitet alle alten URLs (`/de/…`, `/en/…`, `/ru/…`) per 301 auf die neuen Pfade um.
