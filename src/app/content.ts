// Language-neutral site data: profile, links and project facts.
// Everything visitors read as prose lives in the dictionaries under src/i18n.

export const profile = {
  name: 'Tony David Sprotte',
  displayName: 'Tony Sprotte',
  firstName: 'Tony',
  since: 2020,
  email: 'tony@sprotte.dev',
  linkedin: 'https://www.linkedin.com/in/tony-david-sprotte-6555a11a5/',
  github: 'https://github.com/qualiti',
  company: 'Sprotte Development',
  /** Square face crop of the portrait, used for every avatar. */
  avatar: '/avatar.jpg',
  stack: ['TypeScript', 'React', 'Next.js', 'PostgreSQL', 'Tailwind', 'Remix'],
};

/** Postal address on the imprint and the privacy policy, the same in both languages. */
export const address = { street: 'Hammer Steindamm 147', city: '20535 Hamburg' };

/** Marketplace listing of the Jira app, linked from its landing page and its project card. */
export const BLOCKER_INDICATOR_MARKETPLACE_URL =
  'https://marketplace.atlassian.com/apps/2540445215/blocker-indicator-blocked-issues-board-flags-for-jira';

/** Marketplace listing of Meeting PO Brief, linked from its landing page and its project card. */
export const MEETING_PO_BRIEF_MARKETPLACE_URL =
  'https://marketplace.atlassian.com/apps/111949317/meeting-po-brief';

export type ProjectId =
  | 'seo-content-generator'
  | 'spotfinder'
  | 'blocker-indicator'
  | 'event-scheduler'
  | 'meeting-po-brief'
  | 'docgardener'
  | 'ohalso'
  | 'billbee-sendcloud-adapter'
  | 'lumiverse';

export type Project = {
  /** Key of the project's tagline and description in the dictionaries. */
  id: ProjectId;
  name: string;
  image: string;
  /** Real product screenshot, for places that show the project inside a browser frame. */
  screenshot?: string;
  stack: string[];
  link?: string;
  /** My own product rather than client work; picks the label shown when there is no public link. */
  own?: boolean;
};

export const projects: Project[] = [
  {
    id: 'seo-content-generator',
    name: 'SEO Content Generator',
    image: '/projects/seo-content-generator.jpg',
    stack: ['React 19', 'Elysia', 'AI SDK', 'BullMQ', 'PostgreSQL', 'Drizzle'],
  },
  {
    id: 'spotfinder',
    name: 'spotfinder.work',
    image: '/projects/spotfinder.jpg',
    screenshot: '/projects/spotfinder-screenshot.jpg',
    stack: ['React', 'TypeScript', 'Remix', 'Tailwind', 'Redis', 'PostgreSQL'],
    link: 'https://spotfinder.work',
  },
  {
    id: 'blocker-indicator',
    name: 'Blocker Indicator for Jira',
    image: '/projects/blocker-indicator.jpg',
    stack: ['Atlassian Forge', 'UI Kit', 'Node.js', 'Jira API'],
    link: BLOCKER_INDICATOR_MARKETPLACE_URL,
  },
  {
    id: 'event-scheduler',
    name: 'Event Scheduler',
    image: '/projects/event-scheduler.jpg',
    stack: ['Next.js', 'React 19', 'TypeScript', 'Tailwind', 'Drizzle', 'PostgreSQL'],
    own: true,
  },
  {
    id: 'meeting-po-brief',
    name: 'Meeting PO Brief',
    image: '/projects/meeting-po-brief.jpg',
    stack: ['Atlassian Forge', 'Forge SQL', 'React', 'Jira API'],
    link: MEETING_PO_BRIEF_MARKETPLACE_URL,
  },
  {
    id: 'docgardener',
    name: 'DocGardener',
    image: '/projects/docgardener.jpg',
    stack: ['React', 'TypeScript', 'Hono', 'AI SDK', 'Playwright', 'PostgreSQL'],
    own: true,
  },
  {
    id: 'ohalso',
    name: 'OhAlso',
    image: '/projects/ohalso.jpg',
    stack: ['Next.js', 'React 19', 'TypeScript', 'Tailwind', 'Drizzle', 'PostgreSQL'],
    link: 'https://www.ohalso.app',
  },
  {
    id: 'billbee-sendcloud-adapter',
    name: 'Billbee-Sendcloud-Adapter',
    image: '/projects/billbee-sendcloud-adapter.jpg',
    stack: ['Deno', 'TypeScript'],
  },
  {
    id: 'lumiverse',
    name: 'Lumiverse',
    image: '/projects/lumiverse.jpg',
    stack: ['Lua', 'PHP', 'React', 'MySQL'],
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
