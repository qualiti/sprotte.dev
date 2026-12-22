import type { Locale } from './config';

type PrivacyLink = { label: string; href: string };

export type PrivacySection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  /** Paragraphs after the bullets. */
  more?: string[];
  links?: PrivacyLink[];
};

type PrivacyCopy = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  lastUpdated: string;
  tocTitle: string;
  intro: string;
  controller: {
    title: string;
    lead: string;
    contact: string;
    scope: string;
    appLinks: PrivacyLink[];
  };
  sections: PrivacySection[];
};

/** Date of the last change to the text below. Update it together with `lastUpdated`. */
export const PRIVACY_UPDATED_ISO = '2026-12-22';

const urls = {
  cloudflarePrivacy: 'https://www.cloudflare.com/privacypolicy/',
  cloudflareDpa: 'https://www.cloudflare.com/cloudflare-customer-dpa/',
  cloudflareRum: 'https://developers.cloudflare.com/speed/observatory/rum-beacon/',
  cloudflareNel: 'https://developers.cloudflare.com/network-error-logging/',
  googlePrivacy: 'https://policies.google.com/privacy',
  googleDpa: 'https://cloud.google.com/terms/data-processing-addendum',
  authorityComplaint:
    'https://datenschutz-hamburg.de/service-information/beschwerde-oder-hinweis-einreichen',
};

const en: PrivacyCopy = {
  metaTitle: 'Privacy policy | sprotte.dev',
  metaDescription:
    'Which data the website sprotte.dev processes, why, who receives it, and which rights you have.',
  title: 'Privacy policy',
  lastUpdated: 'For the website sprotte.dev. Last updated: December 22, 2026',
  tocTitle: 'On this page',
  intro:
    'This website has no ads, no accounts and no embedded social media content. It sets one cookie, which remembers your language. Cloudflare delivers the pages and measures how fast they load. If you write to me, your email arrives in a Google Workspace mailbox.',
  controller: {
    title: 'Controller',
    lead: 'Responsible for data processing on this website:',
    contact:
      'There is no data protection officer. If you have questions about privacy, just write to me directly.',
    scope:
      'This policy covers the website, including the pages that describe my apps. The apps themselves have their own privacy policies:',
    appLinks: [
      { label: 'Privacy policy of Meeting PO Brief', href: '/en/apps/meeting-po-brief/privacy' },
      {
        label: 'Privacy policy of Blocker Indicator for Jira',
        href: '/en/apps/blocker-indicator/privacy',
      },
    ],
  },
  sections: [
    {
      id: 'visit',
      title: 'Visiting the website',
      paragraphs: [
        'When you open a page, your browser sends technical data. Without it, the page cannot be delivered:',
      ],
      bullets: [
        'your IP address',
        'date and time of the request',
        'the address you requested and whether the request succeeded',
        'browser, operating system and preferred language',
        'the page you came from, if your browser sends it',
      ],
      more: [
        'The request first goes to Cloudflare (Cloudflare, Inc., USA). Cloudflare handles the connection, fends off attacks and passes the request on to the server that runs the website. That server is hosted by Hetzner in Nuremberg, Germany. The website uses your preferred language to send you to the English or German version.',
        'The server logs each request with its time, the requested address, your browser and the page you came from. In place of your IP address, the log contains an address of Cloudflare. There is no fixed deletion period for this log yet. Cloudflare states that it keeps its own log data for a limited time.',
        'I use logs only to operate the website, find errors and keep it secure.',
        'The legal basis is Art. 6(1)(f) GDPR. My legitimate interest is a website that works reliably and securely.',
      ],
    },
    {
      id: 'error-reports',
      title: 'Connection error reports',
      paragraphs: [
        'Cloudflare asks your browser to report failed requests to this website to Cloudflare (Network Error Logging). Browsers that support this remember the instruction for seven days and send a report only when a request fails.',
        'A report contains, for example, the requested address, the type of error and how long the attempt took. Cloudflare states that it derives your network and a rough location from your IP address and does not store the address itself.',
        'The legal basis is Art. 6(1)(f) GDPR. The legitimate interest is to detect and fix outages.',
      ],
      links: [{ label: 'Cloudflare: Network Error Logging', href: urls.cloudflareNel }],
    },
    {
      id: 'web-analytics',
      title: 'Load time measurement',
      paragraphs: [
        'Cloudflare adds a script for Cloudflare Web Analytics to the pages. It is loaded from static.cloudflareinsights.com, measures how fast a page loads and responds in your browser, and sends the results to Cloudflare. The analysis covers:',
      ],
      bullets: [
        'the page you opened and the page you came from',
        'load and response times',
        'browser, operating system, type of device and country',
      ],
      more: [
        'Cloudflare states that the script sets no cookies, stores nothing in your browser and does not create a fingerprint of you. Your IP address is transmitted for technical reasons, but Cloudflare states that it does not store it.',
        'Cloudflare keeps the complete measurements for seven days and only a sample after that. The analysis can be viewed for the past six months.',
        'The legal basis is Art. 6(1)(f) GDPR. My legitimate interest is a fast website. You can object to this or block the script with a content blocker. The website works the same without it.',
      ],
      links: [{ label: 'Cloudflare: data collected by the script', href: urls.cloudflareRum }],
    },
    {
      id: 'browser-storage',
      title: 'Cookie and browser storage',
      paragraphs: ['The website stores two small entries in your browser:'],
      bullets: [
        'NEXT_LOCALE (cookie): contains only "en" or "de" and remembers the language version you opened last. Your browser sends it along with each request. It expires after one year.',
        'chat-teaser-dismissed (session storage): is set when you open the chat on the home page or dismiss the hint for it, so that the hint does not appear again. The entry stays in your browser and is gone once you close the tab.',
      ],
      more: [
        'Both are needed so that language and chat work the way you expect. They do not require consent under Section 25(2) no. 2 TDDDG, the German law on privacy in digital services. Where personal data is involved, the legal basis is Art. 6(1)(f) GDPR. My legitimate interest is a website that is easy to use.',
        'You can delete both entries in your browser at any time.',
      ],
    },
    {
      id: 'contact',
      title: 'Chat and email',
      paragraphs: [
        'The chat on the home page is a scripted conversation without AI. What you type stays in your browser and is not sent to a server. At the end, the chat opens your email program with a prepared draft. I receive it only if you send it yourself.',
        'If you write to me, I process your email address, your name and the content of your message in order to reply. My mailbox is hosted by Google Workspace (Google Cloud EMEA Limited, Ireland).',
        'If your message is about a project or a contract, the legal basis is Art. 6(1)(b) GDPR. For all other messages it is Art. 6(1)(f) GDPR. My legitimate interest is to answer them.',
        'I delete emails once your request is settled and I no longer need them. After that, it can take Google up to 180 days to remove them completely. Longer periods apply where the law requires them: six years for business letters and eight years for accounting records (Section 147 of the German Fiscal Code).',
      ],
    },
    {
      id: 'fonts-links',
      title: 'Fonts and links',
      paragraphs: [
        'The fonts are part of this website. Your browser does not load them from Google.',
        'References to LinkedIn, GitHub, YouTube, spotfinder.work and other websites are plain links. Data goes to those providers only when you click a link. Their own privacy policies apply there.',
      ],
    },
    {
      id: 'recipients',
      title: 'Recipients and countries outside the EU',
      paragraphs: ['These recipients can receive data:'],
      bullets: [
        'Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA: delivery, protection and load time measurement of the website',
        'Google Cloud EMEA Limited, 70 Sir John Rogerson’s Quay, Dublin 2, Ireland: email mailbox',
        'Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen, Germany: server in Nuremberg that runs the website',
      ],
      more: [
        'Cloudflare and Google process the data on my behalf. The basis is their data processing agreements (Art. 28 GDPR).',
        'Data can also be processed in the USA. The European Commission has decided that companies certified under the EU-U.S. Data Privacy Framework provide an adequate level of protection (Art. 45 GDPR). Cloudflare and Google LLC state that they are certified. If this basis does not apply, the standard contractual clauses of the European Commission do (Art. 46(2)(c) GDPR). You can find them through the agreements linked here.',
      ],
      links: [
        { label: 'Cloudflare: data processing agreement', href: urls.cloudflareDpa },
        { label: 'Cloudflare: privacy policy', href: urls.cloudflarePrivacy },
        { label: 'Google: data processing agreement', href: urls.googleDpa },
        { label: 'Google: privacy policy', href: urls.googlePrivacy },
      ],
    },
    {
      id: 'rights',
      title: 'Your rights',
      paragraphs: ['You have the right to:'],
      bullets: [
        'access the data I hold about you (Art. 15 GDPR)',
        'have incorrect data corrected (Art. 16 GDPR)',
        'have your data deleted (Art. 17 GDPR)',
        'have processing restricted (Art. 18 GDPR)',
        'receive your data in a common format (Art. 20 GDPR)',
      ],
      more: [
        'An informal email to me is enough.',
        'You are not obliged to give me any data. Without the technical data, however, the website cannot be delivered, and without an email address I cannot reply to you. There are no automated decisions and no profiling.',
      ],
    },
    {
      id: 'objection',
      title: 'Right to object',
      paragraphs: [
        'Where processing is based on Art. 6(1)(f) GDPR, you can object to it at any time on grounds relating to your particular situation (Art. 21 GDPR). I will then stop processing the data unless there are compelling legitimate grounds for it, or it is needed for legal claims.',
      ],
    },
    {
      id: 'authority',
      title: 'Complaint to a supervisory authority',
      paragraphs: [
        'You can complain to a data protection supervisory authority, for example where you live or work (Art. 77 GDPR). The authority responsible for me is:',
        'Der Hamburgische Beauftragte für Datenschutz und Informationsfreiheit, Ludwig-Erhard-Str. 22, 20459 Hamburg, Germany',
      ],
      links: [{ label: 'Submit a complaint online (German)', href: urls.authorityComplaint }],
    },
  ],
};

const de: PrivacyCopy = {
  metaTitle: 'Datenschutzerklärung | sprotte.dev',
  metaDescription:
    'Welche Daten die Website sprotte.dev verarbeitet, wozu, wer sie erhält und welche Rechte du hast.',
  title: 'Datenschutzerklärung',
  lastUpdated: 'Für die Website sprotte.dev. Stand: 22. Dezember 2026',
  tocTitle: 'Auf dieser Seite',
  intro:
    'Diese Website zeigt keine Werbung, hat keine Nutzerkonten und bindet keine Inhalte sozialer Netzwerke ein. Sie setzt ein Cookie, das sich deine Sprache merkt. Cloudflare liefert die Seiten aus und misst, wie schnell sie laden. Wenn du mir schreibst, landet deine E-Mail in einem Postfach bei Google Workspace.',
  controller: {
    title: 'Verantwortlicher',
    lead: 'Verantwortlich für die Datenverarbeitung auf dieser Website:',
    contact:
      'Einen Datenschutzbeauftragten gibt es nicht. Schreib mir bei Fragen zum Datenschutz einfach direkt.',
    scope:
      'Diese Erklärung gilt für die Website, auch für die Seiten, auf denen ich meine Apps beschreibe. Für die Apps selbst gelten eigene Datenschutzerklärungen:',
    appLinks: [
      {
        label: 'Datenschutzerklärung von Meeting PO Brief',
        href: '/de/apps/meeting-po-brief/privacy',
      },
      {
        label: 'Datenschutzerklärung von Blocker Indicator for Jira',
        href: '/de/apps/blocker-indicator/privacy',
      },
    ],
  },
  sections: [
    {
      id: 'visit',
      title: 'Aufruf der Website',
      paragraphs: [
        'Wenn du eine Seite aufrufst, überträgt dein Browser technische Daten. Ohne sie kann die Seite nicht ausgeliefert werden:',
      ],
      bullets: [
        'deine IP-Adresse',
        'Datum und Uhrzeit des Aufrufs',
        'die aufgerufene Adresse und ob der Aufruf erfolgreich war',
        'Browser, Betriebssystem und bevorzugte Sprache',
        'die Seite, von der du kommst, falls dein Browser sie mitteilt',
      ],
      more: [
        'Die Anfrage geht zuerst an Cloudflare (Cloudflare, Inc., USA). Cloudflare stellt die Verbindung her, wehrt Angriffe ab und leitet die Anfrage an den Server weiter, auf dem die Website läuft. Er steht bei Hetzner in Nürnberg. Anhand deiner bevorzugten Sprache leitet dich die Website zur deutschen oder englischen Fassung.',
        'Der Server protokolliert jeden Aufruf mit Uhrzeit, aufgerufener Adresse, deinem Browser und der Seite, von der du kommst. Statt deiner IP-Adresse steht im Protokoll eine Adresse von Cloudflare. Eine feste Löschfrist gibt es für dieses Protokoll bisher nicht. Cloudflare speichert eigene Protokolldaten nach eigenen Angaben für begrenzte Zeit.',
        'Protokolle nutze ich nur für den Betrieb, die Fehlersuche und die Sicherheit der Website.',
        'Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. f DSGVO. Mein berechtigtes Interesse ist eine Website, die zuverlässig und sicher funktioniert.',
      ],
    },
    {
      id: 'error-reports',
      title: 'Berichte über Verbindungsfehler',
      paragraphs: [
        'Cloudflare bittet deinen Browser, fehlgeschlagene Aufrufe dieser Website an Cloudflare zu melden (Network Error Logging). Browser, die das unterstützen, merken sich diese Anweisung sieben Tage lang und senden nur dann einen Bericht, wenn ein Aufruf scheitert.',
        'Ein Bericht enthält zum Beispiel die aufgerufene Adresse, die Art des Fehlers und die Dauer des Versuchs. Cloudflare leitet nach eigenen Angaben aus deiner IP-Adresse dein Netz und einen ungefähren Standort ab und speichert die Adresse selbst nicht.',
        'Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. f DSGVO. Das berechtigte Interesse ist, Ausfälle zu erkennen und zu beheben.',
      ],
      links: [{ label: 'Cloudflare: Network Error Logging (Englisch)', href: urls.cloudflareNel }],
    },
    {
      id: 'web-analytics',
      title: 'Messung der Ladezeiten',
      paragraphs: [
        'Cloudflare fügt den Seiten ein Skript für Cloudflare Web Analytics hinzu. Es wird von static.cloudflareinsights.com geladen, misst in deinem Browser, wie schnell eine Seite lädt und reagiert, und sendet die Ergebnisse an Cloudflare. Die Auswertung umfasst:',
      ],
      bullets: [
        'die aufgerufene Seite und die Seite, von der du kommst',
        'Lade- und Reaktionszeiten',
        'Browser, Betriebssystem, Art des Geräts und Land',
      ],
      more: [
        'Nach Angaben von Cloudflare setzt das Skript keine Cookies, speichert nichts in deinem Browser und erstellt keinen digitalen Fingerabdruck von dir. Deine IP-Adresse wird aus technischen Gründen übertragen, von Cloudflare nach eigenen Angaben aber nicht gespeichert.',
        'Cloudflare bewahrt die vollständigen Messwerte sieben Tage auf, danach nur noch eine Stichprobe. Die Auswertung ist für die vergangenen sechs Monate abrufbar.',
        'Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. f DSGVO. Mein berechtigtes Interesse ist eine schnelle Website. Du kannst der Messung widersprechen oder das Skript mit einem Inhaltsblocker sperren. Die Website funktioniert auch ohne das Skript.',
      ],
      links: [
        {
          label: 'Cloudflare: Daten, die das Skript erfasst (Englisch)',
          href: urls.cloudflareRum,
        },
      ],
    },
    {
      id: 'browser-storage',
      title: 'Cookie und Speicher im Browser',
      paragraphs: ['Die Website legt zwei kleine Einträge in deinem Browser ab:'],
      bullets: [
        'NEXT_LOCALE (Cookie): enthält nur „de“ oder „en“ und merkt sich, welche Sprachfassung du zuletzt aufgerufen hast. Dein Browser schickt es bei jedem Aufruf mit. Es läuft nach einem Jahr ab.',
        'chat-teaser-dismissed (Session Storage): wird gesetzt, wenn du den Chat auf der Startseite öffnest oder den Hinweis darauf ausblendest, damit der Hinweis nicht erneut erscheint. Der Eintrag bleibt in deinem Browser und verschwindet, sobald du den Tab schließt.',
      ],
      more: [
        'Beide sind nötig, damit Sprache und Chat so funktionieren, wie du es erwartest. Eine Einwilligung ist dafür nach § 25 Abs. 2 Nr. 2 TDDDG nicht erforderlich. Soweit dabei personenbezogene Daten verarbeitet werden, ist Art. 6 Abs. 1 Buchst. f DSGVO die Rechtsgrundlage. Mein berechtigtes Interesse ist eine Website, die sich einfach bedienen lässt.',
        'Du kannst beide Einträge jederzeit in deinem Browser löschen.',
      ],
    },
    {
      id: 'contact',
      title: 'Chat und E-Mail',
      paragraphs: [
        'Der Chat auf der Startseite ist ein vorbereiteter Dialog ohne KI. Was du eingibst, bleibt in deinem Browser und wird nicht an einen Server gesendet. Am Ende öffnet der Chat dein E-Mail-Programm mit einem fertigen Entwurf. Ich erhalte ihn erst, wenn du ihn selbst abschickst.',
        'Wenn du mir schreibst, verarbeite ich deine E-Mail-Adresse, deinen Namen und den Inhalt deiner Nachricht, um dir zu antworten. Mein Postfach liegt bei Google Workspace (Google Cloud EMEA Limited, Irland).',
        'Geht es um ein Projekt oder einen Vertrag, ist Art. 6 Abs. 1 Buchst. b DSGVO die Rechtsgrundlage. Bei allen anderen Nachrichten ist es Art. 6 Abs. 1 Buchst. f DSGVO. Mein berechtigtes Interesse ist, sie zu beantworten.',
        'Ich lösche E-Mails, sobald dein Anliegen erledigt ist und ich sie nicht mehr brauche. Danach kann es bis zu 180 Tage dauern, bis Google sie vollständig entfernt hat. Länger bewahre ich sie auf, wenn das Gesetz es verlangt: Geschäftsbriefe sechs Jahre und Buchungsbelege acht Jahre (§ 147 AO).',
      ],
    },
    {
      id: 'fonts-links',
      title: 'Schriften und Links',
      paragraphs: [
        'Die Schriften sind Teil dieser Website. Dein Browser lädt sie nicht von Google.',
        'Verweise auf LinkedIn, GitHub, YouTube, spotfinder.work und andere Websites sind einfache Links. Erst wenn du einen Link anklickst, gehen Daten an den jeweiligen Anbieter. Dort gilt dessen Datenschutzerklärung.',
      ],
    },
    {
      id: 'recipients',
      title: 'Empfänger und Länder außerhalb der EU',
      paragraphs: ['Diese Empfänger können Daten erhalten:'],
      bullets: [
        'Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA: Auslieferung, Schutz und Messung der Ladezeiten der Website',
        'Google Cloud EMEA Limited, 70 Sir John Rogerson’s Quay, Dublin 2, Irland: E-Mail-Postfach',
        'Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen, Deutschland: Server in Nürnberg, auf dem die Website läuft',
      ],
      more: [
        'Cloudflare und Google verarbeiten die Daten in meinem Auftrag. Grundlage sind ihre Verträge zur Auftragsverarbeitung (Art. 28 DSGVO).',
        'Daten können auch in den USA verarbeitet werden. Die Europäische Kommission hat entschieden, dass Unternehmen mit einer Zertifizierung nach dem EU-U.S. Data Privacy Framework ein angemessenes Schutzniveau bieten (Art. 45 DSGVO). Cloudflare und Google LLC sind nach eigenen Angaben zertifiziert. Greift diese Grundlage nicht, gelten die Standardvertragsklauseln der Europäischen Kommission (Art. 46 Abs. 2 Buchst. c DSGVO). Du findest sie über die hier verlinkten Verträge.',
      ],
      links: [
        {
          label: 'Cloudflare: Vertrag zur Auftragsverarbeitung (Englisch)',
          href: urls.cloudflareDpa,
        },
        { label: 'Cloudflare: Datenschutzerklärung', href: urls.cloudflarePrivacy },
        { label: 'Google: Vertrag zur Auftragsverarbeitung', href: urls.googleDpa },
        { label: 'Google: Datenschutzerklärung', href: urls.googlePrivacy },
      ],
    },
    {
      id: 'rights',
      title: 'Deine Rechte',
      paragraphs: ['Du hast das Recht auf:'],
      bullets: [
        'Auskunft über deine gespeicherten Daten (Art. 15 DSGVO)',
        'Berichtigung falscher Daten (Art. 16 DSGVO)',
        'Löschung deiner Daten (Art. 17 DSGVO)',
        'Einschränkung der Verarbeitung (Art. 18 DSGVO)',
        'Herausgabe deiner Daten in einem gängigen Format (Art. 20 DSGVO)',
      ],
      more: [
        'Eine formlose E-Mail an mich genügt.',
        'Du bist nicht verpflichtet, mir Daten zu geben. Ohne die technischen Daten kann die Website aber nicht ausgeliefert werden, und ohne E-Mail-Adresse kann ich dir nicht antworten. Automatisierte Entscheidungen und Profiling gibt es nicht.',
      ],
    },
    {
      id: 'objection',
      title: 'Widerspruchsrecht',
      paragraphs: [
        'Soweit eine Verarbeitung auf Art. 6 Abs. 1 Buchst. f DSGVO beruht, kannst du ihr jederzeit aus Gründen widersprechen, die sich aus deiner besonderen Situation ergeben (Art. 21 DSGVO). Ich verarbeite die Daten dann nicht mehr, außer es gibt zwingende schutzwürdige Gründe dafür oder sie werden für Rechtsansprüche gebraucht.',
      ],
    },
    {
      id: 'authority',
      title: 'Beschwerde bei der Aufsichtsbehörde',
      paragraphs: [
        'Du kannst dich bei einer Datenschutzaufsichtsbehörde beschweren, zum Beispiel an deinem Wohnort oder Arbeitsplatz (Art. 77 DSGVO). Für mich zuständig ist:',
        'Der Hamburgische Beauftragte für Datenschutz und Informationsfreiheit, Ludwig-Erhard-Str. 22, 20459 Hamburg',
      ],
      links: [{ label: 'Beschwerde online einreichen', href: urls.authorityComplaint }],
    },
  ],
};

const copies: Record<Locale, PrivacyCopy> = { en, de };

export function getPrivacyCopy(locale: Locale) {
  return copies[locale];
}
