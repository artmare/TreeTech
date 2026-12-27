/**
 * Copy that changes rarely and is tied to layout (icons, structure).
 * Editable copy lives in content/ and is managed through Keystatic.
 */
export const INDUSTRIES = [
  { icon: 'tools', title: 'Handwerk & Werkstätten', text: 'Anruf-Button, Einsatzgebiet und Anfrage mit Foto vom Schaden.' },
  { icon: 'cross', title: 'Praxen & Gesundheit', text: 'Ordinationszeiten, Kassen, Online-Termin und Anfahrt auf einen Blick.' },
  { icon: 'book', title: 'Kanzleien & Beratung', text: 'Seriöser Auftritt, klare Fachgebiete, Rückruf in wenigen Klicks.' },
  { icon: 'cup', title: 'Gastronomie & Hotels', text: 'Speisekarte, Öffnungszeiten, Zimmer anfragen ohne Buchungsportal.' },
  { icon: 'shop', title: 'Handel & Dienstleistung', text: 'Sortiment, Preise und Standort so, dass Kundschaft vorbeikommt.' },
  { icon: 'rocket', title: 'Start-ups & Selbstständige', text: 'Schnell professionell wirken und vom ersten Tag an gefunden werden.' },
] as const;

export const INDUSTRY_NEEDS: ReadonlyArray<readonly [string, readonly string[]]> = [
  ['Handwerk & Werkstätten', ['Telefon und WhatsApp immer sichtbar', 'Einsatzgebiet nach Bezirken und Orten', 'Anfrage mit Foto vom Schaden', 'Notdienst und Reaktionszeit']],
  ['Praxen & Gesundheit', ['Ordinationszeiten und Urlaubsvertretung', 'Kassen oder Wahlarzt klar angegeben', 'Online-Termin oder Rückrufbitte', 'Anfahrt, Öffis und Barrierefreiheit']],
  ['Kanzleien & Beratung', ['Fachgebiete mit eigener Seite', 'Team mit Foto und Werdegang', 'Erstberatung und Kosten transparent', 'Rechtlich saubere Angaben nach RAO bzw. WTBG']],
  ['Gastronomie & Hotels', ['Speisekarte, die am Handy lesbar ist', 'Öffnungszeiten und Ruhetage', 'Tisch reservieren oder Zimmer direkt anfragen', 'Fotos, die Appetit machen']],
  ['Handel & Dienstleistung', ['Sortiment und Preise', 'Standort mit Karte', 'Aktionen ohne Social-Media-Zwang', 'Google-Profil mit Website verknüpft']],
  ['Start-ups & Selbstständige', ['Professioneller Auftritt ab Tag 1', 'Angebot in einem Satz erklärt', 'Kontakt ohne Umwege', 'Später einfach erweiterbar']],
];

export const FEATURES = [
  ['Am Handy gebaut', 'Die meisten Anfragen kommen vom Smartphone. Alles ist mit dem Daumen bedienbar.'],
  ['Anrufen mit einem Tipp', 'Telefon- und WhatsApp-Button immer sichtbar, auch beim Scrollen.'],
  ['Bei Google sichtbar', 'Saubere Technik, lokale Suchbegriffe und Verknüpfung mit Ihrem Google-Profil.'],
  ['Lädt in unter 2 Sekunden', 'Auch im Keller mit schwachem Netz. Kein schwerer Baukasten.'],
  ['Rechtlich sauber', 'Impressum nach ECG, Datenschutzerklärung und Cookie-Hinweis nach DSGVO.'],
  ['Texte inklusive', 'Wir schreiben die Texte nach einem 30-Minuten-Gespräch. Sie lesen nur noch Korrektur.'],
] as const;

export const PROCESS = [
  ['Tag 0', 'Sie melden sich', 'Per Telefon, WhatsApp oder Formular. Firmenname und Ort genügen.', 'Ihr Aufwand: 2 Minuten'],
  ['Tag 3', 'Ihre Gratis-Vorschau', 'Wir bauen einen ersten Entwurf Ihrer Seite und schicken Ihnen den Link.', 'Kostenlos, auch wenn Sie Nein sagen'],
  ['Tag 4', 'Kurzes Gespräch', '30 Minuten zu Leistungen, Fotos und Wünschen. Am Telefon oder bei Ihnen vor Ort.', 'Danach erst Auftrag'],
  ['Tag 7', 'Ihre Website ist online', 'Mit Domain, Google-Profil, Impressum und allem, was dazugehört.', 'Termin garantiert'],
] as const;

export const MORE_SERVICES = [
  ['Relaunch', 'Ihre alte Seite wird neu gebaut, Google-Rankings bleiben durch saubere Weiterleitungen erhalten. Ab € 790.'],
  ['Anfrage-Automation', 'Sofort-Benachrichtigung, automatische Bestätigung an Ihre Kundschaft, Bitte um Bewertung. € 390.'],
  ['KI-Assistent', 'Ein Chat auf Ihrer Website, der Fragen beantwortet und Kontaktdaten aufnimmt. € 690 plus € 29 im Monat.'],
  ['Pflege Plus', 'Pflege plus Google-Profil-Betreuung, 2 Beiträge im Monat und Ranking-Check. € 79 im Monat.'],
  ['Google-Werbung & SEO', 'Gemeinsam mit unserer Partneragentur iWeb: Google Ads, Remarketing und laufende Suchmaschinenoptimierung.'],
  ['Eigene Web-App', 'Buchungssystem, Kundenportal oder internes Tool. Ab € 3.900, nach einem Analyse-Workshop.'],
] as const;

/** Own products. In testing since December 2026; free for clients with an active Pflege plan. */
export const OWN_TOOLS = [
  {
    name: 'UniqueCRM',
    url: 'https://uniquecrm.treetech.at',
    host: 'uniquecrm.treetech.at',
    summary: 'Behalten Sie jede Anfrage im Blick, vom ersten Kontakt bis zum Auftrag.',
    points: [
      'E-Mail, Messenger und Website-Chat in einem Posteingang',
      'Offene Angebote nach Verkaufsphasen geordnet',
      'Formularanfragen werden zu Kontakt und Rückrufaufgabe',
      'Import aus Excel oder CSV',
    ],
    article: { href: '/blog/crm-fuer-kleine-betriebe', label: 'Wann sich ein CRM lohnt' },
  },
  {
    name: 'UniqueCMS',
    url: 'https://uniquecms.treetech.at',
    host: 'uniquecms.treetech.at',
    summary: 'Ändern Sie Texte, Bilder und Preise Ihrer Website selbst, ohne Programmieren.',
    points: [
      'Text anklicken und direkt auf der Seite ändern',
      'Änderungen zuerst auf einer Kopie prüfen',
      'Erst online, wenn Sie veröffentlichen',
      'Frühere Versionen wiederherstellen',
    ],
    article: { href: '/blog/cms-website-selbst-bearbeiten', label: 'Website selbst bearbeiten' },
  },
] as const;

export const NAV = [
  { href: '/', label: 'Startseite' },
  { href: '/leistungen', label: 'Leistungen & Preise' },
  { href: '/referenzen', label: 'Referenzen' },
  { href: '/blog', label: 'Blog' },
  { href: '/ueber-uns', label: 'Über uns' },
  { href: '/kontakt', label: 'Kontakt' },
] as const;
