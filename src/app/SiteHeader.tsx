import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { LanguageSwitch } from './LanguageSwitch';

/** Header of the imprint and the privacy policy. `path` is the page without its language prefix. */
export function SiteHeader({ lang, path }: { lang: Locale; path: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-(--au-line) bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href={`/${lang}`} className="au-display flex items-center gap-2 text-lg font-semibold">
          <span className="grid size-7 place-items-center rounded-lg bg-(--au-ink) text-xs text-white">
            TS
          </span>
          sprotte.dev
        </a>
        <LanguageSwitch current={lang} label={getDictionary(lang).languageSwitch} path={path} />
      </div>
    </header>
  );
}
