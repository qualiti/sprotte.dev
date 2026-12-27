import { profile } from '@/app/content';
import type { Dictionary } from './en';

export const de: Dictionary = {
  meta: {
    title: 'sprotte.dev | Softwareentwickler',
    description: `${profile.name} – Full Stack Software Engineer aus Hamburg. Webanwendungen, Automatisierungen und Integrationen.`,
    ogLocale: 'de_DE',
  },
  languageSwitch: 'Sprache wählen',
  nav: {
    label: 'Hauptnavigation',
    work: 'Projekte',
    process: 'Ablauf',
    experience: 'Erfahrung',
    faq: 'FAQ',
  },
  startProject: 'Projekt starten',
  hero: {
    role: 'Full Stack Engineer',
    title: 'Web-Apps, die einfach funktionieren.',
    subtitle: 'Von einem Full Stack Engineer aus Hamburg.',
    intro: `Ich entwickle Web-Apps, Automatisierungen und Integrationen für kleine Teams und Gründer, von der ersten Idee bis zum Launch. Seit ${profile.since} arbeite ich mit TypeScript und React.`,
    seeWork: 'Projekte ansehen',
    availability: 'Offen für neue Projekte · Antwort in 24 h',
    featured: 'Live-Projekt',
    visit: (host) => `${host} besuchen`,
    visitNewTab: (name) => `${name} besuchen (öffnet in neuem Tab)`,
  },
  stack: {
    label: 'Tech-Stack',
    title: 'Mein Stack im Alltag',
  },
  work: {
    eyebrow: 'Ausgewählte Projekte',
    title: 'Was ich gebaut habe',
    text: 'Plattformen für Kunden, eigene Produkte und das Community-Projekt, mit dem alles angefangen hat.',
    privateProject: 'nicht öffentliches Kundenprojekt',
    privateOwnProject: 'eigenes Projekt, nicht öffentlich',
    imageAlt: (name) => `Illustration zu ${name}`,
    projects: {
      'seo-content-generator': {
        tagline: 'KI-Schreib- und Prüfschleifen für einen Kunden',
        description:
          'Eine Plattform für einen Kunden, die ganze Topical Maps mit bis zu 100 Seiten pro Lauf erstellt. Worker bündeln Keyword-Daten, Webquellen und Stilregeln der jeweiligen Website in einem festen Briefing. Ein KI-Agent mit eigenen Tools (OpenAI, Anthropic oder Google) schreibt Text, FAQ, Links sowie Metadaten und prüft seinen Entwurf dabei selbst. Danach kontrolliert Code Struktur, Länge und Regeln, während ein unabhängiges Modell ohne den Verlauf des Schreibers jede Tatsachenbehauptung mit den Quellen abgleicht. Rückmeldungen lösen begrenzte Korrekturrunden aus, und redaktionelle Fragen gehen mit Antwortvorschlag ans Team. Freigegebene Seiten landen als Entwurf in WordPress, Shopify, Jimdo oder Google Docs.',
      },
      spotfinder: {
        tagline: 'Cafés zum Arbeiten in deiner Stadt finden',
        description:
          'Eine Plattform, mit der man das passende Café oder den passenden Arbeitsplatz in der eigenen Stadt findet. Nutzer können Cafés, Coworking-Spaces und weitere Orte zum Arbeiten suchen, bewerten und teilen, mit standortbasierter Suche, Bewertungen aus der Community und interaktiven Karten.',
      },
      'blocker-indicator': {
        tagline: 'Blockierte Aufgaben in Jira sofort erkennen',
        description:
          'Eine Jira-Cloud-App im Atlassian Marketplace, die zeigt, welche Vorgänge feststecken und woran es liegt. Sie hält ein Blocked-Status-Feld für Boards, Filter und Dashboards aktuell, setzt auf Wunsch automatisch Jira-Flags, ohne manuell gesetzte anzutasten, und listet die größten Blocker eines Epics in einem Panel auf. Die App läuft vollständig auf Atlassian Forge, ohne externe Server.',
      },
      'event-scheduler': {
        tagline: 'Einen Termin finden, der für alle passt',
        description:
          'Eine Terminumfrage per Link, mit der sich eine Gruppe über einen Zeitraum abstimmt. Wer organisiert, legt eine Umfrage für ganze Tage oder Zeitfenster in der eigenen Zeitzone an und teilt einen privaten Link. Teilnehmende markieren jeden Termin als passt, vielleicht oder passt nicht, ganz ohne Konto, und die App zeigt die Termine, an denen die meisten können.',
      },
      'meeting-po-brief': {
        tagline: 'Meeting-Briefs und Product-Owner-Entscheidungen in Jira',
        description:
          'Eine Jira-Cloud-App im Atlassian Marketplace, die aus Boards, JQL-Filtern, Komponenten und Releases kompakte Meeting-Briefs macht. Jeder Brief wird als Snapshot eingefroren, mit Ampelstatus, Zusammenfassung und den Änderungen seit dem letzten Brief, und hält fest, was der Product Owner entschieden hat. Die App liest nur Jira-Daten, die der angemeldete Nutzer sehen darf, und läuft vollständig auf Atlassian Forge, ohne externe Server.',
      },
      'billbee-sendcloud-adapter': {
        tagline: 'Automatisierte Versandetiketten für Bettergy',
        description:
          'Anbindung der Sendcloud-API an Billbee, damit Versandetiketten für Bestellungen automatisch erstellt werden. Das vereinfacht das Fulfillment und steigert Effizienz und Kundenzufriedenheit. Entwickelt im Auftrag von Bettergy, um den Versand für deren Geschäftskunden zu vereinfachen.',
      },
      lumiverse: {
        tagline: 'Multiplayer-Gaming-Community mit Tausenden Spielern',
        description:
          'Eine Community rund um Multi Theft Auto, die Multiplayer-Erweiterung von GTA: San Andreas. Mit einem Team von Entwicklern habe ich eigene Spielmodi in einer Sandbox gebaut und später die Leitung der Entwicklung übernommen. Zu Spitzenzeiten waren mehrere hundert Spieler gleichzeitig online.',
      },
    },
  },
  process: {
    eyebrow: 'So arbeite ich',
    title: 'Unkompliziert, von der ersten Nachricht bis zum Launch',
    step: (n) => `Schritt ${n}`,
    steps: [
      {
        title: 'Kennenlernen',
        text: 'Wir starten mit einem kurzen Call oder ein paar Nachrichten. Du schilderst das Problem, ich stelle Fragen und schlage einen realistischen Umfang vor.',
      },
      {
        title: 'Entwickeln',
        text: 'Ich entwickle in kleinen Schritten und zeige regelmäßig den Fortschritt. So siehst du früh funktionierende Software und kannst unterwegs die Richtung mitbestimmen.',
      },
      {
        title: 'Launch & Support',
        text: 'Ich kümmere mich um das Deployment und bleibe auch nach dem Launch für Fixes, Verbesserungen und Fragen ansprechbar.',
      },
    ],
  },
  about: {
    eyebrow: 'Erfahrung',
    title: 'Ein bisschen über mich',
    bio: 'Hi! Ich bin Tony. Meine Leidenschaft für Software begann schon in meiner Jugend, und seitdem entwickle ich meine Fähigkeiten stetig weiter. Am liebsten baue ich Webanwendungen, mit einem klaren Fokus auf Full-Stack-Architektur.',
    intro:
      'Hauptberuflich arbeite ich in Vollzeit bei der Geno Digital Solutions GmbH. In meiner Freizeit setze ich eigene Projekte mit meiner Firma Sprotte Development um.',
    experiences: [
      {
        title: 'Full Stack Software Engineer',
        company: 'Geno Digital Solutions GmbH',
        period: 'seit 2026',
        description:
          'Entwicklung von Automatisierungslösungen für Genossenschaftsbanken, die KI und Robotic Process Automation kombinieren, um zentrale Bankprozesse wie Baufinanzierung, Kreditauszahlung und Pfändungsbearbeitung zu optimieren. Bereitgestellt als Service für mehr als 100 Banken.',
      },
      {
        title: 'Inhaber & Entwickler',
        company: 'Sprotte Development',
        period: 'seit 2024',
        description:
          'Gründung und Führung von Sprotte Development. Ich entwickle eigene Produkte wie spotfinder und Kundenprojekte von A bis Z, von der Idee über Design und Umsetzung bis zum Deployment.',
      },
      {
        title: 'Full Stack Software Engineer',
        company: 'data experts gmbh',
        period: '2020 – 2026',
        description:
          'Entwicklung von Webanwendungen für das Fördermittelmanagement in der Landwirtschaft, mit skalierbaren Backend-Services und intuitiven Frontends für Behörden und landwirtschaftliche Akteure.',
      },
      {
        title: 'B.Sc. Angewandte Informatik',
        company: 'NORDAKADEMIE Hochschule der Wirtschaft',
        period: '2020 – 2024',
        description:
          'Duales Studium mit Schwerpunkt Software Engineering, parallel als Entwickler bei der data experts gmbh.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Gute Fragen',
    items: [
      {
        q: 'Arbeitest du auch mit kleinen Unternehmen?',
        a: 'Ja. Die meisten meiner eigenen Projekte sind für kleine Teams und Gründer entstanden. Wir können klein anfangen, mit einem einzelnen Feature oder einem Prototyp, und von dort aus wachsen.',
      },
      {
        q: 'Wie schnell antwortest du?',
        a: 'An Werktagen meist innerhalb eines Tages. Da ich auch in Vollzeit angestellt bin, plane ich Projektarbeit fest ein und sage dir vorab, welcher Zeitrahmen realistisch ist.',
      },
      {
        q: 'Kannst du ein bestehendes Projekt übernehmen?',
        a: 'Oft ja. Ich schaue mir zuerst die Codebasis an und gebe dir eine ehrliche Einschätzung, wie es um sie steht und was nötig ist, um weiterzukommen.',
      },
      {
        q: 'Was kostet ein Projekt?',
        a: 'Das hängt vom Umfang ab. Nach einem ersten Gespräch bekommst du eine klare Schätzung, bevor die Arbeit beginnt, ganz unverbindlich.',
      },
    ],
  },
  contact: {
    title: 'Du hast ein Projekt im Kopf? Lass uns darüber sprechen.',
    text: 'Beantworte im Chat ein paar kurze Fragen, und deine E-Mail ist fertig zum Absenden. Keine Formulare, kein Druck.',
    location: 'Aus Hamburg · Antwort meist innerhalb eines Tages',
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
