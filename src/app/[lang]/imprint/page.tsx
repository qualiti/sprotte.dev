import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { mailto, profile } from '@/app/content';
import { LanguageSwitch } from '@/app/LanguageSwitch';
import { SiteFooter } from '@/app/SiteFooter';

const PATH = '/imprint';

/** Kept here, not in the dictionaries, so both languages always show the same address. */
const address = { street: 'Hammer Steindamm 147', city: '20535 Hamburg' };

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/imprint'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { imprint, meta } = getDictionary(lang);
  return {
    title: imprint.metaTitle,
    description: imprint.metaDescription,
    alternates: {
      canonical: `/${lang}${PATH}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}${PATH}`])),
        'x-default': `/en${PATH}`,
      },
    },
    openGraph: {
      title: imprint.metaTitle,
      description: imprint.metaDescription,
      locale: meta.ogLocale,
      url: `/${lang}${PATH}`,
    },
  };
}

export default async function ImprintPage({ params }: PageProps<'/[lang]/imprint'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { imprint } = dict;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-(--au-line) bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href={`/${lang}`} className="au-display flex items-center gap-2 text-lg font-semibold">
            <span className="grid size-7 place-items-center rounded-lg bg-(--au-ink) text-xs text-white">
              TS
            </span>
            sprotte.dev
          </a>
          <LanguageSwitch current={lang} label={dict.languageSwitch} path={PATH} />
        </div>
      </header>

      <main className="flex-1 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h1 className="au-display text-4xl font-semibold md:text-5xl">{imprint.title}</h1>
          <p className="mt-4 text-lg text-(--au-muted)">{imprint.legalBasis}</p>

          <section className="mt-12">
            <h2 className="au-display text-2xl font-semibold">{imprint.provider}</h2>
            <address className="mt-3 leading-relaxed text-(--au-muted) not-italic">
              {profile.name}
              <br />
              {address.street}
              <br />
              {address.city}
              <br />
              {imprint.country}
            </address>
          </section>

          <section className="mt-10">
            <h2 className="au-display text-2xl font-semibold">{imprint.contact}</h2>
            <p className="mt-3 leading-relaxed text-(--au-muted)">
              {imprint.email}:{' '}
              <a href={mailto()} className="text-(--au-blue) underline-offset-4 hover:underline">
                {profile.email}
              </a>
            </p>
          </section>
        </div>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
