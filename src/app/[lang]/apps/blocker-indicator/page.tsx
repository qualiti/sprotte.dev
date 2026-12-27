import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowUpRight, Flag } from 'lucide-react';
import { BLOCKER_INDICATOR_MARKETPLACE_URL } from '@/app/content';
import { isLocale } from '@/i18n/config';
import {
  APP_SLUG,
  getBlockerIndicatorCopy,
  type BlockerIndicatorCopy,
} from '@/i18n/apps/blocker-indicator';
import { ArchitectureDiagram } from '../ArchitectureDiagram';
import { PageLinkList } from '../PageLinkList';
import { AppShell, buildBlockerIndicatorMetadata, pagePaths } from './AppShell';

const primaryButton =
  'inline-flex h-12 items-center justify-center gap-2 rounded-full bg-(--au-blue-deep) px-6 text-[0.95rem] font-semibold text-white transition hover:bg-(--au-blue-darkest)';
const secondaryButton =
  'inline-flex h-12 items-center justify-center gap-2 rounded-full border border-(--au-line) bg-white/80 px-6 text-[0.95rem] font-semibold transition hover:bg-white';

const sectionTitle = 'au-display text-3xl font-semibold text-balance md:text-4xl';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return buildBlockerIndicatorMetadata(lang, 'overview');
}

/** Illustrative Epic Blocker Panel & Blocked Status card preview in crisp HTML. */
function BlockerPreview({ preview }: { preview: BlockerIndicatorCopy['overview']['preview'] }) {
  return (
    <figure className="mx-auto w-full max-w-md">
      <div className="au-glass rounded-3xl p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-(--au-muted)">{preview.panelLabel}</span>
          <span className="text-sm text-(--au-muted)">{preview.epicKey}</span>
        </div>

        <p className="au-display mt-2 text-xl font-semibold">{preview.epicTitle}</p>

        <div className="mt-4 flex gap-1.5 rounded-full border border-(--au-line) bg-white/75 p-1 text-xs font-semibold">
          <span className="flex-1 rounded-full px-3 py-1.5 text-center text-(--au-muted)">
            {preview.tabs[0]}
          </span>
          <span className="flex-1 rounded-full bg-(--au-ink) px-3 py-1.5 text-center text-white">
            {preview.tabs[1]}
          </span>
        </div>

        <dl className="mt-5 space-y-4 text-sm">
          <div>
            <dt className="text-(--au-muted)">{preview.fieldLabel}</dt>
            <dd className="mt-0.5 flex items-center justify-between gap-3 font-semibold">
              {preview.fieldValue}
              <span className="inline-flex items-center gap-1.5 text-[#c2412d]">
                <Flag className="size-3.5 fill-[#ef5b4b]" />
                {preview.flagBadge}
              </span>
            </dd>
          </div>

          <div>
            <dt className="text-(--au-muted)">{preview.bottleneckLabel}</dt>
            <dd className="mt-1 divide-y divide-(--au-line)">
              {preview.bottlenecks.map((item) => (
                <div key={item.key} className="flex items-start justify-between gap-3 py-2.5">
                  <p className="min-w-0">
                    <span className="block font-semibold">{item.key}</span>
                    {item.summary}
                  </p>
                  <span className="shrink-0">{item.count}</span>
                </div>
              ))}
            </dd>
          </div>
        </dl>
        <p className="mt-2 border-t border-(--au-line) pt-4 text-sm text-(--au-muted)">
          {preview.manualNote}
        </p>
      </div>

      <figcaption className="mt-4 text-center text-xs text-(--au-muted)">
        {preview.caption}
      </figcaption>
    </figure>
  );
}

export default async function BlockerIndicatorOverviewPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = getBlockerIndicatorCopy(lang);
  const { overview } = copy;

  return (
    <AppShell lang={lang} activePage="overview">
      {/* Hero */}
      <section className="relative isolate overflow-hidden px-5 pt-12 pb-16 md:pt-16 md:pb-20">
        <div className="au-mesh" aria-hidden>
          <span className="au-mesh-sky" />
          <span className="au-mesh-mint" />
          <span className="au-mesh-apricot" />
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="au-rise font-medium text-(--au-ink)/80">{copy.appBadge}</p>

            <h1
              className="au-display au-rise mt-4 text-5xl leading-[1.02] font-semibold md:text-7xl"
              style={{ animationDelay: '60ms' }}
            >
              {overview.title}
            </h1>

            <p
              className="au-display au-rise mt-5 max-w-xl text-xl leading-snug text-(--au-ink)/85 md:text-2xl"
              style={{ animationDelay: '120ms' }}
            >
              {overview.subtitle}
            </p>

            <p
              className="au-rise mt-4 max-w-xl leading-relaxed text-(--au-ink)/80"
              style={{ animationDelay: '180ms' }}
            >
              {overview.intro}
            </p>

            <div className="au-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
              <a
                href={BLOCKER_INDICATOR_MARKETPLACE_URL}
                target="_blank"
                rel="noreferrer"
                className={primaryButton}
              >
                {overview.ctaMarketplace}
                <ArrowUpRight className="size-4" />
              </a>
              <a href={`/${lang}${APP_SLUG}/docs`} className={secondaryButton}>
                {overview.ctaDocs}
              </a>
            </div>
          </div>

          <div className="au-rise" style={{ animationDelay: '200ms' }}>
            <BlockerPreview preview={overview.preview} />
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="border-t border-(--au-line) px-5 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className={sectionTitle}>{overview.highlightsTitle}</h2>
          <p className="mt-4 max-w-2xl text-lg text-(--au-muted)">{overview.highlightsText}</p>

          <div className="mt-8">
            <ArchitectureDiagram
              architecture={overview.architecture}
              scopes={copy.privacy.permissions.map((p) => p.scope)}
            />
          </div>

          <ul className="mt-10 grid gap-x-12 gap-y-6 border-t border-(--au-line) pt-8 md:grid-cols-2">
            {overview.highlights.map((item) => (
              <li key={item.title}>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-1.5 leading-relaxed text-(--au-muted)">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Documentation, support and policies */}
      <section className="border-t border-(--au-line) px-5 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className={sectionTitle}>{overview.pagesSection.title}</h2>
          <PageLinkList
            items={overview.pagesSection.cards.map(({ key, title, text }) => ({
              href: `/${lang}${pagePaths[key]}`,
              title,
              text,
            }))}
          />
        </div>
      </section>
    </AppShell>
  );
}
