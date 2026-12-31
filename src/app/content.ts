// Language-neutral site data: profile, links and project facts.
// Everything visitors read as prose lives in the dictionaries under src/i18n.

export const SITE_URL = 'https://sprotte.dev';

export const profile = {
  name: 'Tony David Sprotte',
  displayName: 'Tony Sprotte',
  firstName: 'Tony',
  email: 'tony@sprotte.dev',
  linkedin: 'https://www.linkedin.com/in/tony-david-sprotte-6555a11a5/',
  github: 'https://github.com/qualiti',
  company: 'Sprotte Development',
  /** Square face crop of the portrait, used for every avatar. */
  avatar: '/avatar.jpg',
  stack: ['TypeScript', 'React', 'Next.js', 'PostgreSQL', 'Tailwind', 'Remix'],
};

/** Postal address on the imprint and the privacy policy, the same in both languages. */
export const address = {
  street: 'Hammer Steindamm 147',
  postalCode: '20535',
  city: 'Hamburg',
};

/** Marketplace listing of the Jira app, linked from its landing page and its project card. */
export const BLOCKER_INDICATOR_MARKETPLACE_URL =
  'https://marketplace.atlassian.com/apps/2540445215/blocker-indicator-blocked-issues-board-flags-for-jira';

/** Marketplace listing of Meeting PO Brief, linked from its landing page and its project card. */
export const MEETING_PO_BRIEF_MARKETPLACE_URL =
  'https://marketplace.atlassian.com/apps/111949317/meeting-po-brief';

/** Client work, shown large, with problem, solution and result. */
export type CaseId = 'seo-content-generator' | 'billbee-sendcloud-adapter';

/** Own products, smaller projects and community work. */
export type ProjectId =
  | 'blocker-indicator'
  | 'meeting-po-brief'
  | 'fettle'
  | 'docgardener'
  | 'ohalso'
  | 'event-scheduler'
  | 'spotfinder'
  | 'lumiverse';

export type Project<Id extends string = ProjectId> = {
  /** Key of the project's copy in the dictionaries. */
  id: Id;
  name: string;
  image: string;
  link?: string;
};

export const cases: (Project<CaseId> & { stack: string[] })[] = [
  {
    id: 'seo-content-generator',
    name: 'SEO Content Generator',
    image: '/projects/seo-content-generator.jpg',
    stack: ['React 19', 'Elysia', 'AI SDK', 'BullMQ', 'PostgreSQL', 'Drizzle'],
  },
  {
    id: 'billbee-sendcloud-adapter',
    name: 'Billbee-Sendcloud-Adapter',
    image: '/projects/billbee-sendcloud-adapter.jpg',
    stack: ['Deno', 'TypeScript'],
  },
];

/** Own products, shown first and large. */
export const products: Project[] = [
  {
    id: 'docgardener',
    name: 'DocGardener',
    image: '/projects/docgardener.jpg',
  },
  {
    id: 'ohalso',
    name: 'OhAlso',
    image: '/projects/ohalso.jpg',
    link: 'https://www.ohalso.app',
  },
  {
    id: 'fettle',
    name: 'Fettle',
    image: '/projects/fettle.jpg',
    link: 'https://fettle.sprotte.dev',
  },
  {
    id: 'spotfinder',
    name: 'spotfinder.work',
    image: '/projects/spotfinder.jpg',
    link: 'https://spotfinder.work',
  },
];

/** The rest of the own work, listed in compact rows. */
export const projects: Project[] = [
  {
    id: 'blocker-indicator',
    name: 'Blocker Indicator for Jira',
    image: '/projects/blocker-indicator.jpg',
    link: BLOCKER_INDICATOR_MARKETPLACE_URL,
  },
  {
    id: 'meeting-po-brief',
    name: 'Meeting PO Brief',
    image: '/projects/meeting-po-brief.jpg',
    link: MEETING_PO_BRIEF_MARKETPLACE_URL,
  },
  {
    id: 'event-scheduler',
    name: 'Event Scheduler',
    image: '/projects/event-scheduler.jpg',
  },
  {
    id: 'lumiverse',
    name: 'Lumiverse',
    image: '/projects/lumiverse.jpg',
    link: 'https://www.youtube.com/@lumiverse4597',
  },
];

/** Builds a mailto: link, optionally with a prefilled subject, body, and recipient address. */
export function mailto(subject?: string, body = '', address = profile.email) {
  if (!subject) return `mailto:${address}`;
  const params = new URLSearchParams({ subject, body });
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  return `mailto:${address}?${params.toString().replace(/\+/g, '%20')}`;
}
