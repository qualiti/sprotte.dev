import { profile, type CaseId, type ProjectId } from '@/app/content';

type ProjectCopy = { tagline: string; description: string };
type CaseCopy = {
  title: string;
  client: string;
  problem: string;
  solution: string;
  result: string;
};
type Experience = { title: string; company: string; period: string; description: string };

export const en = {
  meta: {
    title: 'Integrations & automation | Software developer, Hamburg',
    description: `Freelance software developer in Hamburg. ${profile.displayName} connects your systems, automates workflows and builds internal tools for small teams and online shops.`,
    ogLocale: 'en_US',
  },
  languageSwitch: 'Choose language',
  nav: {
    label: 'Main',
    products: 'Products',
    work: 'Client work',
    process: 'How I work',
    experience: 'About',
    faq: 'FAQ',
  },
  describeWorkflow: 'Describe your workflow',
  hero: {
    role: 'Software developer from Hamburg',
    title: 'Still typing data from one tool into another? Software can do that.',
    intro:
      'I connect the systems you already use, automate repetitive steps and build software for internal workflows. For small teams, agencies and online shops.',
    orEmail: 'Or email me directly:',
  },
  work: {
    title: 'Client work',
    problem: 'Problem',
    solution: 'Solution',
    result: 'Result',
    imageAlt: (name: string) => `${name} illustration`,
    cases: {
      'billbee-sendcloud-adapter': {
        title: 'Shipping labels that create themselves',
        client: 'For Bettergy',
        problem:
          'Bettergy wanted to simplify shipping for its business customers. That meant getting Billbee and Sendcloud to work together.',
        solution: 'An adapter connects the Sendcloud API to Billbee.',
        result: 'Shipping labels for orders are created automatically.',
      },
      'seo-content-generator': {
        title: 'From briefing to checked draft in the CMS',
        client: 'For a client, not public',
        problem:
          'Planning many web pages on one topic means writing every text, checking it and getting it into the CMS.',
        solution:
          'A platform uses AI to write each page from a brief with sources and style rules. It then checks structure and length and compares factual claims with the sources.',
        result:
          'Up to 100 pages per run. Approved pages land as drafts in WordPress, Shopify, Jimdo or Google Docs.',
      },
    } satisfies Record<CaseId, CaseCopy>,
  },
  projects: {
    productsTitle: 'My own products',
    moreTitle: 'More projects',
    notPublic: 'Not public',
    items: {
      'blocker-indicator': {
        tagline: 'Spot blocked work in Jira at a glance',
        description:
          'Shows on boards, in filters and on dashboards which issues are stuck and what is holding them up. On the Atlassian Marketplace.',
      },
      'meeting-po-brief': {
        tagline: 'Meeting briefs and Product Owner decisions in Jira',
        description:
          'Turns boards, filters and releases into concise briefs for the next meeting and records what was decided. On the Atlassian Marketplace.',
      },
      fettle: {
        tagline: 'A fast, keyboard-driven Mac app for Jira Cloud',
        description:
          'Keeps issues on your Mac, so you can read, search and edit them without waiting, even offline. Free and open source. Still at an early stage, but ready to download. Needs macOS 26 or later.',
      },
      docgardener: {
        tagline: 'Keeps product docs in sync with the code',
        description:
          'A GitHub App that notices when a code change makes a help page or screenshot outdated. An AI agent suggests corrections, the team reviews them, and approved changes arrive as a pull request.',
      },
      ohalso: {
        tagline: 'Turns extra client requests into change orders',
        description:
          'Compares new client requests on fixed-price projects with the agreed scope and turns extra work into a change order the client accepts through a link. Still in development, with an open waitlist.',
      },
      'event-scheduler': {
        tagline: 'Find a date that works for the whole group',
        description:
          'An availability poll shared by link, with no account needed to take part. The app shows the times that work for the most people.',
      },
      spotfinder: {
        tagline: 'Find work-friendly cafés in your city',
        description:
          'Search, review and share cafés and coworking spaces, with a map and reviews from the community.',
      },
      lumiverse: {
        tagline: 'Multiplayer gaming community, thousands of players',
        description:
          'Custom game modes for Multi Theft Auto. I developed as part of a team and later took over as Head of Development. At its peak, several hundred players were online at the same time.',
      },
    } satisfies Record<ProjectId, ProjectCopy>,
  },
  process: {
    title: 'How I work',
    steps: [
      {
        title: 'Understand the workflow',
        text: 'In a short call or a few messages, you show me how things work today. I ask questions and suggest a realistic scope.',
      },
      {
        title: 'Build in small steps',
        text: 'I share progress regularly, so you can try working software early and steer along the way.',
      },
      {
        title: 'Launch and look after it',
        text: 'I take care of deployment and stay around afterwards for fixes, improvements and questions.',
      },
    ],
  },
  about: {
    title: 'About me',
    bio: "I'm Tony. I started creating software when I was young and never stopped. What I like building most is web applications, across the full stack.",
    intro:
      'I work full-time at Geno Digital Solutions GmbH. On the side, I take on projects under my own company, Sprotte Development. You always deal with me directly.',
    stack: 'Everyday stack',
    experiences: [
      {
        title: 'Full Stack Software Engineer',
        company: 'Geno Digital Solutions GmbH',
        period: 'Since 2026',
        description:
          'Automation for cooperative banks with AI and robotic process automation, for example for mortgages and loan disbursement. Delivered as a service to more than 100 banks.',
      },
      {
        title: 'Owner & Developer',
        company: 'Sprotte Development',
        period: 'Since 2024',
        description: 'My own products and client projects, from idea to deployment.',
      },
      {
        title: 'Full Stack Software Engineer',
        company: 'data experts gmbh',
        period: '2020 to 2026',
        description:
          'Web applications for funding management in agriculture, for government agencies and agricultural stakeholders.',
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
        q: 'Do you work with agencies?',
        a: 'Yes. I can take on a clearly defined technical part of your project, such as an integration or an internal tool. We agree upfront who coordinates what with your client.',
      },
      {
        q: 'Do we have to switch tools?',
        a: "Usually not. I first check which interfaces your systems offer and what can be connected with them. If something doesn't make sense, I'll tell you.",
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
        a: 'That depends on the scope. We can start small, for example with a single integration or a prototype. After a first conversation you get a clear estimate before any work starts, with no obligation.',
      },
    ],
  },
  contact: {
    title: 'Which workflow is costing you time?',
    text: 'Tell me briefly what you do by hand today and which tools are involved. The chat turns it into an email for you to send. Or write to me directly:',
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
