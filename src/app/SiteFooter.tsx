import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { Github, Linkedin } from './BrandIcons';
import { profile } from './content';

export const socials = [
  { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
  { label: 'GitHub', href: profile.github, icon: Github },
];

/** Footer of the home page and the legal pages. The app pages bring their own in their AppShell. */
export function SiteFooter({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  return (
    <footer className="border-t border-(--au-line) px-5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 py-8 text-sm text-(--au-muted) sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.company} · {dict.footer.location}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <a href={`/${lang}/imprint`} className="transition hover:text-(--au-ink)">
            {dict.footer.imprint}
          </a>
          <a href={`/${lang}/privacy`} className="transition hover:text-(--au-ink)">
            {dict.footer.privacy}
          </a>
          <a href={`/${lang}/apps/meeting-po-brief`} className="transition hover:text-(--au-ink)">
            Meeting PO Brief
          </a>
          <a href={`/${lang}/apps/blocker-indicator`} className="transition hover:text-(--au-ink)">
            Blocker Indicator
          </a>
          <div className="flex gap-5">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="hover:text-(--au-ink)"
              >
                <Icon className="size-4.5" />
                <span className="sr-only">{label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
