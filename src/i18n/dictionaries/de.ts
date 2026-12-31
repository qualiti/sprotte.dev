import { profile } from '@/app/content';
import type { Dictionary } from './en';

export const de: Dictionary = {
  meta: {
    title: 'Schnittstellen & Automatisierung | Entwickler Hamburg',
    description: `Freelancer aus Hamburg: ${profile.displayName} verbindet eure Systeme, automatisiert Abläufe und baut interne Software für kleine Teams, Agenturen und Onlinehändler.`,
    ogLocale: 'de_DE',
  },
  languageSwitch: 'Sprache wählen',
  nav: {
    label: 'Hauptnavigation',
    products: 'Produkte',
    work: 'Kundenprojekte',
    process: 'Arbeitsweise',
    experience: 'Über mich',
    faq: 'FAQ',
  },
  describeWorkflow: 'Ablauf schildern',
  hero: {
    role: 'Softwareentwickler aus Hamburg',
    title: 'Ihr tippt Daten von einem Tool ins andere? Das kann Software übernehmen.',
    intro:
      'Ich verbinde Systeme, die ihr schon nutzt, automatisiere wiederkehrende Schritte und entwickle Software für interne Abläufe. Für kleine Teams, Agenturen und Onlinehändler.',
    orEmail: 'Oder direkt per E-Mail:',
  },
  work: {
    title: 'Kundenprojekte',
    problem: 'Problem',
    solution: 'Lösung',
    result: 'Ergebnis',
    imageAlt: (name) => `Illustration zu ${name}`,
    cases: {
      'billbee-sendcloud-adapter': {
        title: 'Versandetiketten, die automatisch entstehen',
        client: 'Für Bettergy',
        problem:
          'Bettergy wollte den Versand für seine Geschäftskunden vereinfachen. Dafür mussten Billbee und Sendcloud zusammenarbeiten.',
        solution: 'Ein Adapter bindet die Schnittstelle von Sendcloud an Billbee an.',
        result: 'Versandetiketten für Bestellungen werden automatisch erstellt.',
      },
      'seo-content-generator': {
        title: 'Vom Briefing zum geprüften Entwurf im CMS',
        client: 'Für einen Kunden, nicht öffentlich',
        problem:
          'Wer viele Webseiten zu einem Thema plant, muss jeden Text schreiben, prüfen und ins CMS bringen.',
        solution:
          'Eine Plattform schreibt jede Seite per KI nach einem Briefing mit Quellen und Stilregeln. Danach prüft sie Struktur und Länge und vergleicht Tatsachenbehauptungen mit den Quellen.',
        result:
          'Bis zu 100 Seiten pro Lauf. Freigegebene Seiten landen als Entwurf in WordPress, Shopify, Jimdo oder Google Docs.',
      },
    },
  },
  projects: {
    productsTitle: 'Eigene Produkte',
    moreTitle: 'Weitere Projekte',
    notPublic: 'Nicht öffentlich',
    items: {
      'blocker-indicator': {
        tagline: 'Blockierte Aufgaben in Jira sofort erkennen',
        description:
          'Zeigt auf Boards, in Filtern und in Dashboards, welche Vorgänge feststecken und woran es liegt. Im Atlassian Marketplace.',
      },
      'meeting-po-brief': {
        tagline: 'Meeting-Briefs und Product-Owner-Entscheidungen in Jira',
        description:
          'Macht aus Boards, Filtern und Releases kompakte Briefs für das nächste Meeting und hält fest, was entschieden wurde. Im Atlassian Marketplace.',
      },
      fettle: {
        tagline: 'Schnelle Mac-App für Jira Cloud, gesteuert per Tastatur',
        description:
          'Speichert Vorgänge auf dem Mac. So lassen sie sich ohne Wartezeit und auch offline lesen, durchsuchen und bearbeiten. Kostenlos und Open Source. Noch in einer frühen Phase, aber schon als Download verfügbar. Benötigt macOS 26 oder neuer.',
      },
      docgardener: {
        tagline: 'Hält Produktdokumentation und Code auf einem Stand',
        description:
          'Eine GitHub-App, die erkennt, wenn eine Codeänderung Hilfeseiten oder Screenshots veralten lässt. Ein KI-Agent schlägt Korrekturen vor, das Team prüft sie, und freigegebene Änderungen kommen als Pull Request.',
      },
      ohalso: {
        tagline: 'Macht aus Extrawünschen klare Nachträge',
        description:
          'Vergleicht bei Festpreisprojekten neue Kundenwünsche mit dem vereinbarten Umfang und macht aus Mehrarbeit einen Nachtrag, den der Kunde per Link annimmt. Noch in Entwicklung, die Warteliste ist offen.',
      },
      'event-scheduler': {
        tagline: 'Einen Termin finden, der für alle passt',
        description:
          'Eine Terminumfrage per Link, ganz ohne Konto für die Teilnehmenden. Die App zeigt die Termine, an denen die meisten können.',
      },
      spotfinder: {
        tagline: 'Cafés zum Arbeiten in deiner Stadt finden',
        description:
          'Cafés und Coworking-Spaces suchen, bewerten und teilen, mit Karte und Bewertungen aus der Community.',
      },
      lumiverse: {
        tagline: 'Multiplayer-Gaming-Community mit Tausenden Spielern',
        description:
          'Eigene Spielmodi für Multi Theft Auto. Ich habe im Team mitentwickelt und später die Leitung der Entwicklung übernommen. Zu Spitzenzeiten waren mehrere hundert Spieler gleichzeitig online.',
      },
    },
  },
  process: {
    title: 'So arbeite ich',
    steps: [
      {
        title: 'Ablauf verstehen',
        text: 'Ihr zeigt mir in einem kurzen Call oder ein paar Nachrichten, wie es heute läuft. Ich stelle Fragen und schlage einen realistischen Umfang vor.',
      },
      {
        title: 'Schrittweise entwickeln',
        text: 'Ich zeige regelmäßig den Fortschritt. So probiert ihr früh funktionierende Software aus und könnt unterwegs die Richtung mitbestimmen.',
      },
      {
        title: 'Starten und betreuen',
        text: 'Ich kümmere mich um das Deployment und bleibe auch danach für Fixes, Verbesserungen und Fragen ansprechbar.',
      },
    ],
  },
  about: {
    title: 'Über mich',
    bio: 'Ich bin Tony. Software entwickle ich seit meiner Jugend, am liebsten Webanwendungen über den ganzen Stack.',
    intro:
      'Hauptberuflich arbeite ich in Vollzeit bei der Geno Digital Solutions GmbH. Nebenberuflich setze ich Projekte mit meiner Firma Sprotte Development um. Ihr habt dabei immer direkt mit mir zu tun.',
    stack: 'Stack im Alltag',
    experiences: [
      {
        title: 'Full Stack Software Engineer',
        company: 'Geno Digital Solutions GmbH',
        period: 'seit 2026',
        description:
          'Automatisierung für Genossenschaftsbanken mit KI und Robotic Process Automation, zum Beispiel für Baufinanzierung und Kreditauszahlung. Als Service für mehr als 100 Banken.',
      },
      {
        title: 'Inhaber & Entwickler',
        company: 'Sprotte Development',
        period: 'seit 2024',
        description: 'Eigene Produkte und Kundenprojekte, von der Idee bis zum Deployment.',
      },
      {
        title: 'Full Stack Software Engineer',
        company: 'data experts gmbh',
        period: '2020 bis 2026',
        description:
          'Webanwendungen für das Fördermittelmanagement in der Landwirtschaft, für Behörden und landwirtschaftliche Akteure.',
      },
      {
        title: 'B.Sc. Angewandte Informatik',
        company: 'NORDAKADEMIE Hochschule der Wirtschaft',
        period: '2020 bis 2024',
        description:
          'Duales Studium mit Schwerpunkt Software Engineering, parallel als Entwickler bei der data experts gmbh.',
      },
    ],
  },
  faq: {
    title: 'Häufige Fragen',
    items: [
      {
        q: 'Arbeitest du auch mit Agenturen zusammen?',
        a: 'Ja. Ich kann einen abgegrenzten technischen Teil eures Projekts übernehmen, zum Beispiel eine Schnittstelle oder ein internes Tool. Wer was mit eurem Kunden abstimmt, klären wir vorher.',
      },
      {
        q: 'Müssen wir dafür unsere Tools wechseln?',
        a: 'Meist nicht. Ich prüfe zuerst, welche Schnittstellen eure Systeme anbieten und was sich damit verbinden lässt. Geht etwas nicht sinnvoll, sage ich euch das.',
      },
      {
        q: 'Wie schnell antwortest du?',
        a: 'An Werktagen meist innerhalb eines Tages. Da ich auch in Vollzeit angestellt bin, plane ich Projektarbeit fest ein und sage euch vorab, welcher Zeitrahmen realistisch ist.',
      },
      {
        q: 'Kannst du ein bestehendes Projekt übernehmen?',
        a: 'Oft ja. Ich schaue mir zuerst die Codebasis an und gebe euch eine ehrliche Einschätzung, wie es um sie steht und was nötig ist, um weiterzukommen.',
      },
      {
        q: 'Was kostet ein Projekt?',
        a: 'Das hängt vom Umfang ab. Wir können klein anfangen, zum Beispiel mit einer einzelnen Schnittstelle oder einem Prototyp. Nach einem ersten Gespräch bekommt ihr eine klare Schätzung, bevor die Arbeit beginnt, ganz unverbindlich.',
      },
    ],
  },
  contact: {
    title: 'Welcher Ablauf kostet euch Zeit?',
    text: 'Beschreib mir kurz, was ihr heute von Hand macht und welche Tools beteiligt sind. Der Chat bereitet daraus eine E-Mail vor. Oder schreib mir direkt:',
  },
  footer: {
    location: 'Hamburg',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    websitePrivacy: 'Datenschutz der Website',
  },
  imprint: {
    metaTitle: 'Impressum | sprotte.dev',
    metaDescription: 'Impressum von sprotte.dev: Anbieter und Kontakt.',
    title: 'Impressum',
    legalBasis: 'Angaben gemäß § 5 DDG',
    provider: 'Anbieter',
    country: 'Deutschland',
    contact: 'Kontakt',
    email: 'E-Mail',
  },
};
