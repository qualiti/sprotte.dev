import type { MetadataRoute } from 'next';
import { locales } from '@/i18n/config';
import { pagePaths as blockerIndicatorPaths } from './[lang]/apps/blocker-indicator/AppShell';
import { pagePaths as meetingPoBriefPaths } from './[lang]/apps/meeting-po-brief/AppShell';
import { SITE_URL } from './content';

/** Every page without its language prefix. New pages have to be added here. */
const paths = [
  '',
  '/imprint',
  '/privacy',
  ...Object.values(blockerIndicatorPaths),
  ...Object.values(meetingPoBriefPaths),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) => {
    // The same alternates as in the metadata of the pages, search engines drop pairs that disagree.
    const languages = {
      ...Object.fromEntries(locales.map((lang) => [lang, `${SITE_URL}/${lang}${path}`])),
      'x-default': path ? `${SITE_URL}/en${path}` : SITE_URL,
    };
    return locales.map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      alternates: { languages },
    }));
  });
}
