import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { getPrivacyCopy, PRIVACY_UPDATED_ISO, type PrivacySection } from '@/i18n/privacy';
import { address, mailto, profile } from '@/app/content';
import { SiteFooter } from '@/app/SiteFooter';
import { SiteHeader } from '@/app/SiteHeader';
import { BulletList, SectionHeading } from '../apps/DocumentBlocks';
import { LegalLayout } from '../apps/meeting-po-brief/LegalDocument';

const PATH = '/privacy';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/privacy'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { metaTitle, metaDescription } = getPrivacyCopy(lang);
  return {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: `/${lang}${PATH}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}${PATH}`])),
        'x-default': `/en${PATH}`,
      },
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      locale: getDictionary(lang).meta.ogLocale,
      url: `/${lang}${PATH}`,
    },
  };
}

const sectionClass = 'scroll-mt-28 space-y-4 py-10 first:pt-0 last:pb-0';
const linkClass = 'text-(--au-blue-deep) underline-offset-4 hover:underline';

function Paragraphs({ texts }: { texts: string[] }) {
  return texts.map((text) => (
    <p key={text} className="leading-[1.75] text-(--au-ink)/80">
      {text}
    </p>
  ));
}

function LinkList({ links }: { links: NonNullable<PrivacySection['links']> }) {
  return (
    <ul className="space-y-2">
      {links.map(({ label, href }) => (
        <li key={href}>
          <a href={href} className={linkClass}>
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default async function PrivacyPage({ params }: PageProps<'/[lang]/privacy'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { imprint } = getDictionary(lang);
  const copy = getPrivacyCopy(lang);
  const { controller } = copy;

  const toc = [{ id: 'controller', title: controller.title }, ...copy.sections].map(
    ({ id, title }, i) => ({ id, label: `${i + 1}. ${title}` }),
  );

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader lang={lang} path={PATH} />

      <main className="flex-1">
        <div className="px-5 pt-16 md:pt-24">
          <div className="mx-auto max-w-6xl">
            <h1 className="au-display text-[2rem] font-semibold sm:text-4xl md:text-5xl">
              {copy.title}
            </h1>
            <p className="mt-4 text-lg text-(--au-muted)">
              <time dateTime={PRIVACY_UPDATED_ISO}>{copy.lastUpdated}</time>
            </p>
          </div>
        </div>

        <LegalLayout tocTitle={copy.tocTitle} toc={toc}>
          <p className="mb-12 text-lg leading-relaxed">{copy.intro}</p>

          <div className="divide-y divide-(--au-line)">
            <section id="controller" className={sectionClass}>
              <SectionHeading>{toc[0].label}</SectionHeading>
              <Paragraphs texts={[controller.lead]} />
              <address className="leading-relaxed not-italic">
                {profile.name}
                <br />
                {address.street}
                <br />
                {address.postalCode} {address.city}
                <br />
                {imprint.country}
                <br />
                {imprint.email}:{' '}
                <a href={mailto()} className={linkClass}>
                  {profile.email}
                </a>
              </address>
              <Paragraphs texts={[controller.contact, controller.scope]} />
              <LinkList links={controller.appLinks} />
            </section>

            {copy.sections.map((section, i) => (
              <section key={section.id} id={section.id} className={sectionClass}>
                <SectionHeading>{toc[i + 1].label}</SectionHeading>
                <Paragraphs texts={section.paragraphs} />
                {section.bullets && <BulletList items={section.bullets} />}
                {section.more && <Paragraphs texts={section.more} />}
                {section.links && <LinkList links={section.links} />}
              </section>
            ))}
          </div>
        </LegalLayout>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
