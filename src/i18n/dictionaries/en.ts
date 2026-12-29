import { profile, type ProjectId } from '@/app/content';

type ProjectCopy = { tagline: string; description: string };
type Experience = { title: string; company: string; period: string; description: string };

export const en = {
  meta: {
    title: 'sprotte.dev | Software Engineer',
    description: `${profile.name} - Full Stack Software Engineer from Hamburg, Germany. Web applications, automations and integrations.`,
    ogLocale: 'en_US',
  },
  languageSwitch: 'Choose language',
  nav: {
    label: 'Main',
    work: 'Work',
    process: 'Process',
    experience: 'About',
    faq: 'FAQ',
  },
  startProject: 'Start a project',
  hero: {
    title: 'Web software that just works.',
    intro: `I'm a full stack engineer in Hamburg. I build web apps, automations and integrations for small teams and founders, and have worked with TypeScript and React since ${profile.since}.`,
    seeWork: 'See my work',
    availability: 'Open to new projects. I usually reply within a day.',
    visitNewTab: (name: string) => `Visit ${name} (opens in a new tab)`,
  },
  work: {
    title: "Things I've built",
    text: 'Client platforms, my own products and the community project where it all started.',
    privateProject: 'Private client project',
    privateOwnProject: 'Personal project, not public',
    imageAlt: (name: string) => `${name} illustration`,
    projects: {
      'seo-content-generator': {
        tagline: 'AI writing and review loops for a client',
        description:
          "A platform for a client that produces topical maps of up to 100 pages per run. An AI agent drafts each page from a brief with keyword data, web sources and the website's style rules. Code then checks structure and length, and an independent model verifies every claim against the sources. Approved pages land as drafts in WordPress, Shopify, Jimdo or Google Docs.",
      },
      spotfinder: {
        tagline: 'Find work-friendly cafés in your city',
        description:
          'Search, review and share cafés, coworking spaces and other places to work, with location-based search, user reviews and interactive maps.',
      },
      'blocker-indicator': {
        tagline: 'Spot blocked work in Jira at a glance',
        description:
          'A Jira Cloud app on the Atlassian Marketplace that shows which issues are stuck and what is holding them up. It keeps a Blocked Status field up to date for boards, filters and dashboards, can set Jira flags automatically without touching manual ones, and lists the biggest blockers of an Epic in one panel. It runs entirely on Atlassian Forge, without external servers.',
      },
      'event-scheduler': {
        tagline: 'Find a date that works for the whole group',
        description:
          'A link-based availability poll for coordinating a group across a date range. Organizers create a poll for whole days or time slots in their timezone and share a private link. Participants mark each slot as available, maybe or busy without creating an account, and the app ranks the times that work for the most people.',
      },
      'meeting-po-brief': {
        tagline: 'Meeting briefs and Product Owner decisions in Jira',
        description:
          'A Jira Cloud app on the Atlassian Marketplace that turns boards, JQL filters, components and releases into concise meeting briefs. Each brief is frozen as a snapshot with a red, amber or green status, a summary and the changes since the last one, and records what the Product Owner decided. It only reads Jira data the signed-in user is allowed to see and runs entirely on Atlassian Forge, without external servers.',
      },
      docgardener: {
        tagline: 'Keeps product docs in sync with the code',
        description:
          'A GitHub App that notices when a code change makes a help page or screenshot outdated. An AI agent with read-only access checks the actual source code and rewrites only the sentences that are wrong, while a browser retakes the affected screenshots. The team reviews every proposal, and approved changes arrive as a pull request.',
      },
      ohalso: {
        tagline: 'Turns extra client requests into change orders',
        description:
          'A web app for freelancers and small agencies on fixed-price projects. It compares new client requests with the agreed scope and turns extra work into a change order with a price and a deadline, which the client accepts through a link, without an account. AI suggests what is out of scope, the user decides. Still in development, with an open waitlist.',
      },
      'billbee-sendcloud-adapter': {
        tagline: 'Automated shipping labels for Bettergy',
        description:
          'Connects the Sendcloud API to Billbee, so shipping labels for orders are created automatically. Built for Bettergy to simplify shipping for their business customers.',
      },
      lumiverse: {
        tagline: 'Multiplayer gaming community, thousands of players',
        description:
          'A community built around Multi Theft Auto, the multiplayer extension of GTA: San Andreas. Together with a team of developers I created custom game modes in one sandbox, and later took over as Head of Development. At its peak, several hundred players were online at the same time.',
      },
    } satisfies Record<ProjectId, ProjectCopy>,
  },
  process: {
    title: 'How I work',
    steps: [
      {
        title: 'Talk',
        text: 'We start with a short call or a few messages. You explain the problem, I ask questions and suggest a realistic scope.',
      },
      {
        title: 'Build',
        text: 'I build in small steps and share progress regularly, so you see working software early and can steer along the way.',
      },
      {
        title: 'Launch & support',
        text: 'I take care of deployment and stay around after launch for fixes, improvements and questions.',
      },
    ],
  },
  about: {
    title: 'About me',
    bio: "I'm Tony. I started creating software when I was young and never stopped. What I like building most is web applications, across the full stack.",
    intro:
      'I work full-time at Geno Digital Solutions GmbH. In my free time I take on projects under my own company, Sprotte Development.',
    stack: 'Everyday stack',
    experiences: [
      {
        title: 'Full Stack Software Engineer',
        company: 'Geno Digital Solutions GmbH',
        period: 'Since 2026',
        description:
          'Building automation solutions for cooperative banks that combine AI and robotic process automation to streamline core banking processes such as mortgage production, loan disbursement and garnishment processing, delivered as a service to more than 100 banks.',
      },
      {
        title: 'Owner & Developer',
        company: 'Sprotte Development',
        period: 'Since 2024',
        description:
          'Founded and run Sprotte Development, building products like spotfinder and client projects end-to-end, from ideation and design to implementation and deployment.',
      },
      {
        title: 'Full Stack Software Engineer',
        company: 'data experts gmbh',
        period: '2020 to 2026',
        description:
          'Developed web applications for funding management in agriculture, designing scalable back-end services and intuitive front-ends for government agencies and agricultural stakeholders.',
      },
      {
        title: 'B.Sc. Applied Computer Science',
        company: 'Nordakademie University of Applied Sciences',
        period: '2020 to 2024',
        description:
          'Dual study program focused on Software Engineering, working as a developer at data experts gmbh alongside my studies.',
      },
    ] satisfies Experience[],
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        q: 'Do you work with small businesses?',
        a: 'Yes. Most of my own projects are for small teams and founders. We can start small, with a single feature or a prototype, and grow from there.',
      },
      {
        q: 'How quickly do you reply?',
        a: "Usually within a day on weekdays. Since I also work full-time, project work happens on a planned schedule, and I'll tell you upfront which timeline is realistic.",
      },
      {
        q: 'Can you take over an existing project?',
        a: "Often, yes. I'll first go through the codebase and give you an honest picture of its state and what it would take to move forward.",
      },
      {
        q: 'What does a project cost?',
        a: 'That depends on the scope. After a first conversation you get a clear estimate before any work starts, with no obligation.',
      },
    ],
  },
  contact: {
    title: 'Tell me about your project',
    text: 'Answer a few questions in the chat and your email is ready to send. Or write to me directly:',
  },
  footer: {
    location: 'Hamburg, Germany',
    imprint: 'Imprint',
    privacy: 'Privacy',
    /** On the app pages, next to the app's own privacy policy. */
    websitePrivacy: 'Website privacy',
  },
  imprint: {
    metaTitle: 'Imprint | sprotte.dev',
    metaDescription: 'Imprint of sprotte.dev: provider and contact details.',
    title: 'Imprint',
    legalBasis: 'Information according to § 5 DDG (German Digital Services Act)',
    provider: 'Provider',
    country: 'Germany',
    contact: 'Contact',
    email: 'Email',
  },
};

export type Dictionary = typeof en;
