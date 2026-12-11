import { collection, config, fields, singleton } from '@keystatic/core';
import { wrapper } from '@keystatic/core/content-components';

/**
 * Keystatic content model.
 *
 * Storage:
 *  - local  (default): edits are written to the working copy. Only for `next dev`.
 *  - github: set NEXT_PUBLIC_KEYSTATIC_STORAGE=github plus the repo env vars below.
 *            Every save becomes a commit, Vercel redeploys automatically.
 *
 * Keep field names stable: the planned in-house admin will read the same files.
 */
const storage =
  process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === 'github'
    ? ({
        kind: 'github',
        repo: {
          owner: process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_OWNER ?? '',
          name: process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO ?? '',
        },
      } as const)
    : ({ kind: 'local' } as const);

const markdocComponents = {
  callout: wrapper({
    label: 'Hinweis-Box',
    schema: { title: fields.text({ label: 'Titel' }) },
  }),
};

export default config({
  storage,
  locale: 'de-DE',
  ui: {
    brand: { name: 'TreeTech' },
    navigation: {
      Inhalte: ['home', 'pricing', 'faq'],
      Blog: ['posts'],
      Referenzen: ['references'],
      Einstellungen: ['settings'],
    },
  },
  singletons: {
    settings: singleton({
      label: 'Firmendaten & Kontakt',
      path: 'content/settings',
      schema: {
        companyName: fields.text({ label: 'Firmenname' }),
        owner: fields.text({ label: 'Inhaber' }),
        street: fields.text({ label: 'Straße' }),
        city: fields.text({ label: 'PLZ und Ort' }),
        phone: fields.text({ label: 'Telefon (Anzeige)', description: 'z. B. +43 660 955 73 57' }),
        phoneE164: fields.text({ label: 'Telefon (für Links)', description: 'Nur Ziffern mit +, z. B. +436609557357' }),
        whatsapp: fields.text({ label: 'WhatsApp-Nummer', description: 'Nur Ziffern ohne +, z. B. 436609557357' }),
        email: fields.text({ label: 'E-Mail' }),
        gisa: fields.text({ label: 'GISA-Zahl' }),
        uid: fields.text({ label: 'UID-Nummer', description: 'Leer lassen, wenn keine UID vorhanden ist' }),
        chamber: fields.text({ label: 'Kammer / Fachgruppe' }),
      },
    }),
    home: singleton({
      label: 'Startseite',
      path: 'content/home',
      schema: {
        heroTitle: fields.text({ label: 'Überschrift' }),
        heroLead: fields.text({ label: 'Text unter der Überschrift', multiline: true }),
        facts: fields.array(
          fields.object({
            value: fields.text({ label: 'Wert' }),
            label: fields.text({ label: 'Beschriftung' }),
          }),
          { label: 'Kennzahlen im Kopfbereich', itemLabel: (p) => `${p.fields.value.value} ${p.fields.label.value}` },
        ),
      },
    }),
    pricing: singleton({
      label: 'Preise & Pakete',
      path: 'content/pricing',
      schema: {
        packages: fields.array(
          fields.object({
            name: fields.text({ label: 'Name' }),
            price: fields.text({ label: 'Preis', description: 'z. B. € 350 oder „Angebot in 24 Stunden“' }),
            description: fields.text({ label: 'Beschreibung', multiline: true }),
            features: fields.array(fields.text({ label: 'Punkt' }), { label: 'Leistungen', itemLabel: (p) => p.value }),
            cta: fields.text({ label: 'Button-Text' }),
            highlight: fields.checkbox({ label: 'Hervorheben („Meistgewählt“)' }),
          }),
          { label: 'Pakete', itemLabel: (p) => `${p.fields.name.value} · ${p.fields.price.value}` },
        ),
        extras: fields.array(
          fields.object({
            price: fields.text({ label: 'Preis' }),
            label: fields.text({ label: 'Leistung' }),
          }),
          { label: 'Extras', itemLabel: (p) => `${p.fields.price.value} ${p.fields.label.value}` },
        ),
        note: fields.text({ label: 'Hinweis unter den Preisen', multiline: true }),
      },
    }),
    faq: singleton({
      label: 'Häufige Fragen',
      path: 'content/faq',
      schema: {
        items: fields.array(
          fields.object({
            question: fields.text({ label: 'Frage' }),
            answer: fields.text({ label: 'Antwort', multiline: true }),
          }),
          { label: 'Fragen', itemLabel: (p) => p.fields.question.value },
        ),
      },
    }),
  },
  collections: {
    posts: collection({
      label: 'Blog-Artikel',
      slugField: 'title',
      path: 'content/blog/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      columns: ['title', 'publishedAt'],
      schema: {
        title: fields.slug({ name: { label: 'Titel' }, slug: { label: 'URL', description: 'Nach Veröffentlichung nicht mehr ändern' } }),
        excerpt: fields.text({ label: 'Kurzbeschreibung', description: 'Für Blog-Übersicht und Google (max. 160 Zeichen)', multiline: true }),
        seoDescription: fields.text({ label: 'Meta Description (optional)', description: 'Nur für Google, max. 155 Zeichen. Leer = Kurzbeschreibung.', multiline: true }),
        category: fields.text({ label: 'Kategorie' }),
        publishedAt: fields.date({ label: 'Veröffentlicht am', validation: { isRequired: true } }),
        readingMinutes: fields.integer({ label: 'Lesezeit in Minuten', defaultValue: 5 }),
        tags: fields.array(fields.text({ label: 'Thema' }), { label: 'Themen', itemLabel: (p) => p.value }),
        draft: fields.checkbox({ label: 'Entwurf (nicht veröffentlichen)' }),
        content: fields.markdoc({
          label: 'Inhalt',
          options: { image: { directory: 'public/images/blog', publicPath: '/images/blog/' } },
          components: markdocComponents,
        }),
      },
    }),
    references: collection({
      label: 'Referenzen',
      slugField: 'name',
      path: 'content/references/*',
      columns: ['name', 'order'],
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        kind: fields.select({
          label: 'Art',
          options: [
            { label: 'Kundenprojekt', value: 'client' },
            { label: 'Beispiel-Konzept (nicht beauftragt)', value: 'concept' },
          ],
          defaultValue: 'client',
        }),
        tabLabel: fields.text({ label: 'Kurzname für Tabs' }),
        subtitle: fields.text({ label: 'Branche und Ort' }),
        description: fields.text({ label: 'Beschreibung', multiline: true }),
        url: fields.text({ label: 'Link', description: 'Live-URL oder Pfad zum Konzept, z. B. /beispiele/alaverdi.html' }),
        displayUrl: fields.text({ label: 'Angezeigte Adresse im Browserfenster' }),
        image: fields.image({ label: 'Screenshot (16:10)', directory: 'public/images/referenzen', publicPath: '/images/referenzen/' }),
        order: fields.integer({ label: 'Reihenfolge', defaultValue: 1 }),
      },
    }),
  },
});
