import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { address, mailto, profile } from '@/app/content';
import { SiteFooter } from '@/app/SiteFooter';
import { SiteHeader } from '@/app/SiteHeader';

const PATH = '/imprint';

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
  const { imprint } = getDictionary(lang);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader lang={lang} path={PATH} />

      <main className="flex-1 px-5 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h1 className="au-display text-4xl font-semibold md:text-5xl">{imprint.title}</h1>
          <p className="mt-4 text-lg text-(--au-muted)">{imprint.legalBasis}</p>

          <section className="mt-12">
            <h2 className="au-display text-2xl font-semibold">{imprint.provider}</h2>
            <address className="mt-3 leading-relaxed text-(--au-muted) not-italic">
              {profile.name}
              <br />
              {address.street}
              <br />
              {address.postalCode} {address.city}
              <br />
              {imprint.country}
            </address>
          </section>

          <section className="mt-10">
            <h2 className="au-display text-2xl font-semibold">{imprint.contact}</h2>
            <p className="mt-3 leading-relaxed text-(--au-muted)">
              {imprint.email}:{' '}
              <a
                href={mailto()}
                className="text-(--au-blue-deep) underline-offset-4 hover:underline"
              >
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
