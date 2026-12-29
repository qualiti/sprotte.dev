import { useParams } from 'next/navigation';
import { profile } from '@/app/content';
import { defaultLocale, isLocale, type Locale } from './config';

// Copy for the Client Components (contact chat, launcher, copy button). Both languages are
// small enough to ship together, which lets the copy keep functions for interpolation.

const en = {
  replies: 'Usually replies within a day',
  launcher: {
    open: `Chat with ${profile.firstName}`,
    close: `Close chat with ${profile.firstName}`,
    closePanel: 'Close chat',
  },
  copyEmail: { idle: 'Copy', copied: 'Copied', failed: 'Copy failed' },
  thread: {
    greeting: [
      `Hi, I'm ${profile.firstName}. Thanks for stopping by!`,
      'Which workflow is costing you time? Pick whatever fits best.',
    ],
    topics: [
      { label: 'We transfer data by hand', help: 'I connect your systems through their APIs.' },
      { label: 'The same steps every time', help: 'I automate recurring work.' },
      {
        label: 'Our spreadsheet has hit its limits',
        help: 'I build software for your workflow.',
      },
      {
        label: 'Our software needs ongoing care',
        help: 'I take over development and operation.',
      },
    ],
    somethingElse: 'Something else',
    topicsTitle: 'Does this sound familiar?',
    topicsHint: 'Pick a topic and describe your case in the chat.',
    askMessage:
      'Thanks. How does it work today, and which tools are involved? A sentence or two is plenty.',
    askName: 'Got it. What should I call you?',
    nameError: 'Just a first name is fine.',
    greetName: (name: string) => `Nice to meet you, ${name}.`,
    askEmail: 'Which email address should I reply to?',
    emailError: 'That email address looks incomplete.',
    noMessage: "I'd rather explain later.",
    review: "Perfect. Here's what I'll receive:",
    summary: { what: 'Topic', from: 'From', note: 'Workflow' },
    send: `Send to ${profile.firstName}`,
    sent: [
      'Your email app should open with everything filled in. Just hit send.',
      'I usually reply within a day. Talk soon!',
    ],
    restart: "Let's start over. Which workflow is costing you time?",
    topicLabel: 'Your topic',
    nameLabel: 'Your name',
    emailLabel: 'Your email address',
    messageLabel: 'Your workflow (optional)',
    namePlaceholder: 'Your name',
    emailPlaceholder: 'you@company.com',
    messagePlaceholder: 'For example: we copy orders from the shop into a spreadsheet …',
    submit: 'Send answer',
    skip: 'Skip',
    startOver: 'Start over',
    nothingOpened: 'Nothing opened?',
    newMessage: 'New message',
    speakerTony: `${profile.firstName}: `,
    speakerYou: 'You: ',
    typing: `${profile.firstName} is typing`,
  },
  mail: {
    subject: (topic: string) => `Inquiry: ${topic}`,
    greeting: `Hi ${profile.firstName},`,
    topic: (topic: string) => `Topic: ${topic}`,
    noDetails: '(No extra details yet.)',
    signOff: 'Best,',
  },
};

export type ChatDictionary = typeof en;

const de: ChatDictionary = {
  replies: 'Antwortet meist innerhalb eines Tages',
  launcher: {
    open: `Mit ${profile.firstName} chatten`,
    close: `Chat mit ${profile.firstName} schließen`,
    closePanel: 'Chat schließen',
  },
  copyEmail: { idle: 'Kopieren', copied: 'Kopiert', failed: 'Kopieren fehlgeschlagen' },
  thread: {
    greeting: [
      `Hi, ich bin ${profile.firstName}. Schön, dass du vorbeischaust!`,
      'Welcher Ablauf kostet euch Zeit? Wähl einfach aus, was am besten passt.',
    ],
    topics: [
      {
        label: 'Wir übertragen Daten von Hand',
        help: 'Ich verbinde eure Systeme über Schnittstellen.',
      },
      {
        label: 'Immer dieselben Handgriffe',
        help: 'Ich automatisiere wiederkehrende Schritte.',
      },
      {
        label: 'Unsere Tabelle reicht nicht mehr',
        help: 'Ich entwickle Software für euren Ablauf.',
      },
      {
        label: 'Unsere Software braucht Betreuung',
        help: 'Ich übernehme Weiterentwicklung und Betrieb.',
      },
    ],
    somethingElse: 'Etwas anderes',
    topicsTitle: 'Kommt euch das bekannt vor?',
    topicsHint: 'Thema auswählen und im Chat kurz beschreiben.',
    askMessage:
      'Danke. Wie läuft das heute ab, und welche Tools sind beteiligt? Ein, zwei Sätze reichen.',
    askName: 'Alles klar. Wie darf ich dich nennen?',
    nameError: 'Ein Vorname reicht völlig.',
    greetName: (name) => `Freut mich, ${name}.`,
    askEmail: 'An welche E-Mail-Adresse soll ich antworten?',
    emailError: 'Die E-Mail-Adresse sieht unvollständig aus.',
    noMessage: 'Das erkläre ich lieber später.',
    review: 'Perfekt. Das kommt bei mir an:',
    summary: { what: 'Thema', from: 'Von', note: 'Ablauf' },
    send: `An ${profile.firstName} senden`,
    sent: [
      'Dein E-Mail-Programm sollte sich jetzt mit allen Angaben öffnen. Einfach absenden.',
      'Ich antworte meist innerhalb eines Tages. Bis bald!',
    ],
    restart: 'Fangen wir noch mal von vorn an. Welcher Ablauf kostet euch Zeit?',
    topicLabel: 'Dein Thema',
    nameLabel: 'Dein Name',
    emailLabel: 'Deine E-Mail-Adresse',
    messageLabel: 'Euer Ablauf (optional)',
    namePlaceholder: 'Dein Name',
    emailPlaceholder: 'du@firma.de',
    messagePlaceholder: 'Zum Beispiel: Wir kopieren Bestellungen aus dem Shop in eine Tabelle …',
    submit: 'Antwort senden',
    skip: 'Überspringen',
    startOver: 'Neu starten',
    nothingOpened: 'Nichts geöffnet?',
    newMessage: 'Neue Nachricht',
    speakerTony: `${profile.firstName}: `,
    speakerYou: 'Du: ',
    typing: `${profile.firstName} schreibt`,
  },
  mail: {
    subject: (topic) => `Anfrage: ${topic}`,
    greeting: `Hallo ${profile.firstName},`,
    topic: (topic) => `Thema: ${topic}`,
    noDetails: '(Noch keine weiteren Details.)',
    signOff: 'Viele Grüße',
  },
};

const chatDictionaries: Record<Locale, ChatDictionary> = { en, de };

/** The chat copy for the locale in the current URL (`/en/…`, `/de/…`). */
export function useChatDictionary(): ChatDictionary {
  const { lang } = useParams<{ lang: string }>();
  return chatDictionaries[isLocale(lang) ? lang : defaultLocale];
}
