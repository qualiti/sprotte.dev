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
export const PRIVACY_UPDATED_ISO = '2026-12-23';

const urls = {
  cloudflarePrivacy: 'https://www.cloudflare.com/privacypolicy/',
  cloudflareDpa: 'https://www.cloudflare.com/cloudflare-customer-dpa/',
  cloudflareNel: 'https://developers.cloudflare.com/network-error-logging/',
  googlePrivacy: 'https://policies.google.com/privacy',
  googleDpa: 'https://cloud.google.com/terms/data-processing-addendum',
  authorityComplaint:
    'https://datenschutz-hamburg.de/service-information/beschwerde-oder-hinweis-einreichen',
};

const en: PrivacyCopy = {
  metaTitle: 'Privacy policy | sprotte.dev',
  metaDescription:
    'Information on the processing of personal data on the website sprotte.dev: purposes, legal bases, recipients, retention and your rights.',
  title: 'Privacy policy',
  lastUpdated: 'For the website sprotte.dev. Last updated: December 23, 2026',
  tocTitle: 'On this page',
  intro:
    'This privacy policy explains which personal data is processed when you use the website sprotte.dev, for which purposes and on which legal basis. The website contains no advertising, no user accounts and no analytics scripts.',
  controller: {
    title: 'Controller',
    lead: 'The controller within the meaning of the General Data Protection Regulation (GDPR) is:',
    contact:
      'No data protection officer has been appointed. Please send any questions about data protection to the email address above.',
    scope:
      'This privacy policy applies to the website, including the product pages of the apps. The apps themselves are covered by separate privacy policies:',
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
      title: 'Provision of the website and server logs',
      paragraphs: [
        'Each time the website is accessed, your browser transmits technical data that is required to deliver the pages:',
      ],
      bullets: [
        'IP address',
        'date and time of access',
        'requested address and status of the request',
        'browser type, operating system and preferred language',
        'previously visited page (referrer), if transmitted by the browser',
      ],
      more: [
        'The website is delivered through the network of Cloudflare, Inc. (USA). Cloudflare receives the requests, protects the website against attacks and forwards the requests to the web server, which is operated in a data center of Hetzner Online GmbH in Nuremberg, Germany. The preferred language is used to select the German or English version.',
        'The web server logs the time of access, the requested address, the browser type and the referrer. Instead of the visitor’s IP address, it logs an IP address of Cloudflare. The server logs are deleted after 30 days. According to Cloudflare, its own log data is stored for a limited period.',
        'The data is processed to operate the website, to analyze errors and to ensure the security of the systems. Cloudflare also provides aggregated access statistics, such as the number of visitors. These statistics do not allow individual persons to be identified by the controller.',
        'The legal basis is Art. 6(1)(f) GDPR. The legitimate interest lies in the secure and reliable operation of the website and in the statistical evaluation of its use.',
      ],
    },
    {
      id: 'error-reports',
      title: 'Network Error Logging',
      paragraphs: [
        'The website uses Network Error Logging, a Cloudflare feature for detecting connection problems. Supported browsers store the corresponding instruction for seven days and send a report to Cloudflare if a request to the website fails.',
        'The report includes the requested address, the type of error and the duration of the request. According to Cloudflare, the IP address is used to determine the network and the approximate location, and is not stored.',
        'The legal basis is Art. 6(1)(f) GDPR. The legitimate interest lies in detecting and resolving outages.',
      ],
      links: [{ label: 'Cloudflare: Network Error Logging', href: urls.cloudflareNel }],
    },
    {
      id: 'browser-storage',
      title: 'Cookies and local storage',
      paragraphs: ['The website uses only the following functional entries in your browser:'],
      bullets: [
        'NEXT_LOCALE (cookie): stores the language version last used ("en" or "de") and is transmitted with each request. Storage period: one year.',
        'chat-teaser-dismissed (session storage): stores that the chat has been opened or the chat hint has been dismissed, so that the hint is not shown again. The entry is not transmitted. Storage period: until the browser tab is closed.',
      ],
      more: [
        'These entries are strictly necessary to provide the language selection and the chat. Under Section 25(2) no. 2 of the German Telecommunications Digital Services Data Protection Act (TDDDG), they do not require consent. Where personal data is processed in this context, the legal basis is Art. 6(1)(f) GDPR. The legitimate interest lies in the user-friendly design of the website.',
        'You can delete these entries at any time in your browser settings.',
      ],
    },
    {
      id: 'contact',
      title: 'Contact by chat and email',
      paragraphs: [
        'The chat on the home page follows a predefined script and does not use artificial intelligence. Your entries are processed only in your browser and are not transmitted to a server. At the end of the dialog, your email program opens with a prepared message. Data is transmitted only when you send this message.',
        'If you make contact by email, your email address, your name and the content of your message are processed in order to handle your request. The mailbox is provided through Google Workspace (Google Cloud EMEA Limited, Ireland).',
        'The legal basis is Art. 6(1)(b) GDPR where the request relates to the performance of a contract or to steps prior to entering into a contract. In all other cases, it is Art. 6(1)(f) GDPR. The legitimate interest lies in responding to requests.',
        'Emails are not deleted automatically after a fixed period. The retention period depends on whether the messages are still required to handle the request, to answer follow-up questions or to comply with statutory retention obligations. Business letters are subject to a retention period of six years and accounting records to one of eight years (Section 147 of the German Fiscal Code, AO). After deletion, it can take up to 180 days until the data has been completely removed from Google’s systems. Your right to erasure under Art. 17 GDPR remains unaffected.',
      ],
    },
    {
      id: 'fonts-links',
      title: 'Fonts and external links',
      paragraphs: [
        'The fonts are hosted locally. No connection to Google servers is established when they are loaded.',
        'The website contains links to external services, including LinkedIn, GitHub, YouTube and spotfinder.work. Data is transmitted to the respective provider only when you follow a link. The provider’s own privacy policy applies to any further processing.',
      ],
    },
    {
      id: 'recipients',
      title: 'Recipients and transfers to third countries',
      paragraphs: ['The following service providers are used to operate the website and email:'],
      bullets: [
        'Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA: delivery and protection of the website, access statistics',
        'Google Cloud EMEA Limited, 70 Sir John Rogerson’s Quay, Dublin 2, Ireland: email mailbox',
        'Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen, Germany: hosting of the web server',
      ],
      more: [
        'These service providers process personal data on behalf of the controller on the basis of data processing agreements pursuant to Art. 28 GDPR.',
        'When Cloudflare and Google are used, personal data may be transferred to the USA. For companies certified under the EU-U.S. Data Privacy Framework, an adequacy decision of the European Commission applies (Art. 45 GDPR). Cloudflare and Google LLC state that they are certified. Where the adequacy decision does not apply, the transfer is based on the standard contractual clauses of the European Commission (Art. 46(2)(c) GDPR). These are available through the agreements linked below.',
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
      title: 'Your rights as a data subject',
      paragraphs: ['Subject to the statutory requirements, you have the following rights:'],
      bullets: [
        'access to your personal data (Art. 15 GDPR)',
        'rectification of inaccurate data (Art. 16 GDPR)',
        'erasure of your data (Art. 17 GDPR)',
        'restriction of processing (Art. 18 GDPR)',
        'data portability (Art. 20 GDPR)',
      ],
      more: [
        'To exercise your rights, an informal message to the email address given above is sufficient.',
        'The provision of personal data is neither required by law nor by contract. Without the technically required data, however, the website cannot be delivered, and without a valid email address, requests cannot be answered. No automated decision-making, including profiling, takes place (Art. 22 GDPR).',
      ],
    },
    {
      id: 'objection',
      title: 'Right to object',
      paragraphs: [
        'You have the right to object at any time, on grounds relating to your particular situation, to the processing of your personal data based on Art. 6(1)(f) GDPR (Art. 21 GDPR). The data will then no longer be processed unless there are compelling legitimate grounds for the processing which override your interests, rights and freedoms, or the processing serves the establishment, exercise or defense of legal claims.',
      ],
    },
    {
      id: 'authority',
      title: 'Right to lodge a complaint',
      paragraphs: [
        'You have the right to lodge a complaint with a data protection supervisory authority, in particular in the member state of your habitual residence, your place of work or the place of the alleged infringement (Art. 77 GDPR). The supervisory authority responsible for the controller is:',
        'Der Hamburgische Beauftragte für Datenschutz und Informationsfreiheit, Ludwig-Erhard-Str. 22, 20459 Hamburg, Germany',
      ],
      links: [{ label: 'Submit a complaint online (German)', href: urls.authorityComplaint }],
    },
  ],
};

const de: PrivacyCopy = {
  metaTitle: 'Datenschutzerklärung | sprotte.dev',
  metaDescription:
    'Informationen zur Verarbeitung personenbezogener Daten auf der Website sprotte.dev: Zwecke, Rechtsgrundlagen, Empfänger, Speicherdauer und Ihre Rechte.',
  title: 'Datenschutzerklärung',
  lastUpdated: 'Für die Website sprotte.dev. Stand: 23. Dezember 2026',
  tocTitle: 'Auf dieser Seite',
  intro:
    'Diese Datenschutzerklärung informiert darüber, welche personenbezogenen Daten bei der Nutzung der Website sprotte.dev verarbeitet werden, zu welchen Zwecken und auf welcher Rechtsgrundlage dies geschieht. Die Website enthält keine Werbung, keine Nutzerkonten und keine Analyse-Skripte.',
  controller: {
    title: 'Verantwortlicher',
    lead: 'Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:',
    contact:
      'Ein Datenschutzbeauftragter ist nicht bestellt. Fragen zum Datenschutz richten Sie bitte an die oben genannte E-Mail-Adresse.',
    scope:
      'Diese Datenschutzerklärung gilt für die Website einschließlich der Produktseiten der Apps. Für die Apps selbst gelten gesonderte Datenschutzerklärungen:',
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
      title: 'Bereitstellung der Website und Server-Protokolle',
      paragraphs: [
        'Bei jedem Aufruf der Website übermittelt Ihr Browser technische Daten, die für die Auslieferung der Seiten erforderlich sind:',
      ],
      bullets: [
        'IP-Adresse',
        'Datum und Uhrzeit des Zugriffs',
        'aufgerufene Adresse und Status der Anfrage',
        'Browsertyp, Betriebssystem und bevorzugte Sprache',
        'zuvor besuchte Seite (Referrer), sofern vom Browser übermittelt',
      ],
      more: [
        'Die Website wird über das Netzwerk der Cloudflare, Inc. (USA) ausgeliefert. Cloudflare nimmt die Anfragen entgegen, schützt die Website vor Angriffen und leitet die Anfragen an den Webserver weiter, der in einem Rechenzentrum der Hetzner Online GmbH in Nürnberg betrieben wird. Anhand der bevorzugten Sprache wird die deutsche oder englische Fassung ausgewählt.',
        'Der Webserver protokolliert den Zeitpunkt des Zugriffs, die aufgerufene Adresse, den Browsertyp und den Referrer. Anstelle der IP-Adresse der Besucher wird eine IP-Adresse von Cloudflare protokolliert. Die Server-Protokolle werden nach 30 Tagen gelöscht. Cloudflare speichert eigene Protokolldaten nach eigenen Angaben für einen begrenzten Zeitraum.',
        'Die Verarbeitung dient dem Betrieb der Website, der Fehleranalyse und der Gewährleistung der Systemsicherheit. Cloudflare stellt darüber hinaus zusammengefasste Zugriffsstatistiken bereit, etwa zur Anzahl der Besucher. Ein Rückschluss auf einzelne Personen ist dem Verantwortlichen anhand dieser Statistiken nicht möglich.',
        'Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse liegt im sicheren und zuverlässigen Betrieb der Website sowie in der statistischen Auswertung ihrer Nutzung.',
      ],
    },
    {
      id: 'error-reports',
      title: 'Network Error Logging',
      paragraphs: [
        'Die Website nutzt Network Error Logging, eine Funktion von Cloudflare zur Erkennung von Verbindungsproblemen. Unterstützte Browser speichern die entsprechende Anweisung für sieben Tage und übermitteln einen Bericht an Cloudflare, wenn ein Aufruf der Website fehlschlägt.',
        'Der Bericht umfasst unter anderem die aufgerufene Adresse, die Art des Fehlers und die Dauer der Anfrage. Die IP-Adresse wird nach Angaben von Cloudflare zur Bestimmung des Netzwerks und des ungefähren Standorts verwendet und nicht gespeichert.',
        'Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse liegt in der Erkennung und Behebung von Ausfällen.',
      ],
      links: [{ label: 'Cloudflare: Network Error Logging (Englisch)', href: urls.cloudflareNel }],
    },
    {
      id: 'browser-storage',
      title: 'Cookies und lokale Speicherung',
      paragraphs: [
        'Die Website verwendet ausschließlich die folgenden funktionalen Einträge in Ihrem Browser:',
      ],
      bullets: [
        'NEXT_LOCALE (Cookie): speichert die zuletzt verwendete Sprachfassung („de“ oder „en“) und wird bei jeder Anfrage übermittelt. Speicherdauer: ein Jahr.',
        'chat-teaser-dismissed (Session Storage): speichert, dass der Chat geöffnet oder der Hinweis darauf ausgeblendet wurde, damit der Hinweis nicht erneut erscheint. Der Eintrag wird nicht übermittelt. Speicherdauer: bis zum Schließen des Browser-Tabs.',
      ],
      more: [
        'Die Einträge sind für die Bereitstellung der Sprachauswahl und des Chats unbedingt erforderlich. Eine Einwilligung ist nach § 25 Abs. 2 Nr. 2 TDDDG nicht notwendig. Soweit dabei personenbezogene Daten verarbeitet werden, ist Rechtsgrundlage Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse liegt in der nutzerfreundlichen Gestaltung der Website.',
        'Sie können die Einträge jederzeit über die Einstellungen Ihres Browsers löschen.',
      ],
    },
    {
      id: 'contact',
      title: 'Kontaktaufnahme per Chat und E-Mail',
      paragraphs: [
        'Der Chat auf der Startseite folgt einem vorgegebenen Ablauf und verwendet keine künstliche Intelligenz. Ihre Eingaben werden ausschließlich in Ihrem Browser verarbeitet und nicht an einen Server übermittelt. Am Ende des Dialogs öffnet sich Ihr E-Mail-Programm mit einer vorbereiteten Nachricht. Eine Übermittlung findet erst statt, wenn Sie diese Nachricht absenden.',
        'Bei einer Kontaktaufnahme per E-Mail werden Ihre E-Mail-Adresse, Ihr Name und der Inhalt Ihrer Nachricht zur Bearbeitung Ihres Anliegens verarbeitet. Das Postfach wird über Google Workspace (Google Cloud EMEA Limited, Irland) bereitgestellt.',
        'Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, sofern die Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen Fällen ist Rechtsgrundlage Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse liegt in der Beantwortung der Anfragen.',
        'Eine automatische Löschung von E-Mails nach einer festen Frist erfolgt nicht. Die Speicherdauer richtet sich danach, ob die Nachrichten für die Bearbeitung des Anliegens, für Rückfragen oder zur Erfüllung gesetzlicher Aufbewahrungspflichten noch erforderlich sind. Für Geschäftsbriefe gilt eine Aufbewahrungsfrist von sechs Jahren, für Buchungsbelege eine Frist von acht Jahren (§ 147 AO). Nach einer Löschung kann es bis zu 180 Tage dauern, bis die Daten vollständig aus den Systemen von Google entfernt sind. Ihr Recht auf Löschung nach Art. 17 DSGVO bleibt unberührt.',
      ],
    },
    {
      id: 'fonts-links',
      title: 'Schriftarten und externe Links',
      paragraphs: [
        'Die Schriftarten sind lokal eingebunden. Beim Laden wird keine Verbindung zu Servern von Google hergestellt.',
        'Die Website enthält Links zu externen Angeboten, unter anderem zu LinkedIn, GitHub, YouTube und spotfinder.work. Daten werden erst dann an den jeweiligen Anbieter übermittelt, wenn Sie einen Link aufrufen. Für die weitere Verarbeitung gilt die Datenschutzerklärung des jeweiligen Anbieters.',
      ],
    },
    {
      id: 'recipients',
      title: 'Empfänger und Übermittlung in Drittländer',
      paragraphs: [
        'Für den Betrieb der Website und der E-Mail-Kommunikation werden folgende Dienstleister eingesetzt:',
      ],
      bullets: [
        'Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA: Auslieferung und Schutz der Website, Zugriffsstatistiken',
        'Google Cloud EMEA Limited, 70 Sir John Rogerson’s Quay, Dublin 2, Irland: E-Mail-Postfach',
        'Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen, Deutschland: Hosting des Webservers',
      ],
      more: [
        'Die Dienstleister verarbeiten personenbezogene Daten im Auftrag des Verantwortlichen auf Grundlage von Verträgen zur Auftragsverarbeitung gemäß Art. 28 DSGVO.',
        'Beim Einsatz von Cloudflare und Google können personenbezogene Daten in die USA übermittelt werden. Für Unternehmen, die nach dem EU-U.S. Data Privacy Framework zertifiziert sind, besteht ein Angemessenheitsbeschluss der Europäischen Kommission (Art. 45 DSGVO). Cloudflare und Google LLC sind nach eigenen Angaben zertifiziert. Soweit der Angemessenheitsbeschluss nicht greift, erfolgt die Übermittlung auf Grundlage der Standardvertragsklauseln der Europäischen Kommission (Art. 46 Abs. 2 lit. c DSGVO). Diese sind über die nachfolgend verlinkten Verträge abrufbar.',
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
      title: 'Ihre Rechte als betroffene Person',
      paragraphs: [
        'Nach Maßgabe der gesetzlichen Voraussetzungen stehen Ihnen folgende Rechte zu:',
      ],
      bullets: [
        'Auskunft über Ihre personenbezogenen Daten (Art. 15 DSGVO)',
        'Berichtigung unrichtiger Daten (Art. 16 DSGVO)',
        'Löschung Ihrer Daten (Art. 17 DSGVO)',
        'Einschränkung der Verarbeitung (Art. 18 DSGVO)',
        'Datenübertragbarkeit (Art. 20 DSGVO)',
      ],
      more: [
        'Zur Ausübung Ihrer Rechte genügt eine formlose Nachricht an die oben genannte E-Mail-Adresse.',
        'Die Bereitstellung personenbezogener Daten ist weder gesetzlich noch vertraglich vorgeschrieben. Ohne die technisch erforderlichen Daten kann die Website jedoch nicht ausgeliefert und ohne gültige E-Mail-Adresse eine Anfrage nicht beantwortet werden. Eine automatisierte Entscheidungsfindung einschließlich Profiling findet nicht statt (Art. 22 DSGVO).',
      ],
    },
    {
      id: 'objection',
      title: 'Widerspruchsrecht',
      paragraphs: [
        'Sie haben das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit gegen die Verarbeitung Ihrer personenbezogenen Daten Widerspruch einzulegen, soweit diese auf Art. 6 Abs. 1 lit. f DSGVO beruht (Art. 21 DSGVO). Die Daten werden dann nicht mehr verarbeitet, es sei denn, es liegen zwingende schutzwürdige Gründe für die Verarbeitung vor, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.',
      ],
    },
    {
      id: 'authority',
      title: 'Beschwerderecht bei der Aufsichtsbehörde',
      paragraphs: [
        'Sie haben das Recht, sich bei einer Datenschutzaufsichtsbehörde zu beschweren, insbesondere in dem Mitgliedstaat Ihres gewöhnlichen Aufenthaltsorts, Ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes (Art. 77 DSGVO). Die für den Verantwortlichen zuständige Aufsichtsbehörde ist:',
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
