import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowUpRight, Mail } from 'lucide-react';
import { isLocale } from '@/i18n/config';
import {
  APP_SLUG,
  SECURITY_EMAIL,
  SUPPORT_EMAIL,
  getMeetingPoBriefCopy,
  type MeetingPoBriefCopy,
} from '@/i18n/apps/meeting-po-brief';
import { CopyEmail } from '@/app/CopyEmail';
import { MEETING_PO_BRIEF_MARKETPLACE_URL, mailto } from '@/app/content';
import { ArchitectureDiagram } from '../ArchitectureDiagram';
import { PageLinkList } from '../PageLinkList';
import { AppShell, buildMeetingPoBriefMetadata } from './AppShell';
import { BulletList } from '../DocumentBlocks';

const primaryButton =
  'inline-flex h-12 items-center gap-2 rounded-full bg-(--au-blue-deep) px-6 text-[0.95rem] font-semibold text-white transition hover:bg-(--au-blue-darkest)';
const secondaryButton =
  'inline-flex h-12 items-center gap-2 rounded-full border border-(--au-line) bg-white/80 px-6 text-[0.95rem] font-semibold transition hover:bg-white';

const sectionTitle = 'au-display text-3xl font-semibold text-balance md:text-4xl';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return buildMeetingPoBriefMetadata(lang, 'overview');
}

/** Illustrative frozen brief, built in HTML so it stays crisp and translatable. */
function BriefPreview({ preview }: { preview: MeetingPoBriefCopy['overview']['preview'] }) {
  return (
    <figure className="mx-auto w-full max-w-md">
      <div className="au-glass rounded-3xl p-6 sm:p-7">
        <p className="text-sm text-(--au-muted)">{preview.frozenLabel}</p>
        <p className="au-display mt-2 text-xl font-semibold">{preview.title}</p>

        <dl className="mt-5 space-y-4 text-sm">
          <div className="flex items-center justify-between border-b border-(--au-line) pb-4">
            <dt className="text-(--au-muted)">{preview.statusLabel}</dt>
            <dd className="rounded-md bg-[#fff4e0] px-2 py-0.5 font-semibold text-[#8f5500]">
              {preview.status}
            </dd>
          </div>
          <div>
            <dt className="text-(--au-muted)">{preview.summaryLabel}</dt>
            <dd className="mt-1.5 leading-relaxed text-(--au-ink)/85">{preview.summary}</dd>
          </div>
          <div>
            <dt className="text-(--au-muted)">{preview.deltaLabel}</dt>
            <dd className="mt-1.5 grid grid-cols-3 gap-2">
              {preview.deltas.map((delta, i) => (
                <span key={delta.label} className={i === 2 ? 'text-[#c2412d]' : undefined}>
                  <span className="au-display text-lg font-semibold tabular-nums">
                    {delta.value}
                  </span>{' '}
                  {delta.label}
                </span>
              ))}
            </dd>
          </div>
          <div className="border-t border-(--au-line) pt-4">
            <dt className="text-(--au-muted)">{preview.decisionLabel}</dt>
            <dd className="mt-1 font-semibold">{preview.decision}</dd>
          </div>
        </dl>
      </div>

      <figcaption className="mt-4 text-center text-xs text-(--au-muted)">
        {preview.caption}
      </figcaption>
    </figure>
  );
}

export default async function MeetingPoBriefOverviewPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = getMeetingPoBriefCopy(lang);
  const { overview } = copy;

  const policies = [
    {
      href: `/${lang}${APP_SLUG}/privacy`,
      title: overview.legal.privacyCardTitle,
      text: overview.legal.privacyCardText,
    },
    {
      href: `/${lang}${APP_SLUG}/security`,
      title: overview.legal.securityCardTitle,
      text: overview.legal.securityCardText,
    },
    {
      href: `/${lang}${APP_SLUG}/terms`,
      title: overview.legal.termsCardTitle,
      text: overview.legal.termsCardText,
    },
  ];

  return (
    <AppShell lang={lang} activePage="overview">
      {/* Hero */}
      <section className="relative isolate overflow-hidden px-5 pt-12 pb-16 md:pt-16 md:pb-20">
        <div className="au-mesh" aria-hidden>
          <span className="au-mesh-sky" />
          <span className="au-mesh-mint" />
          <span className="au-mesh-apricot" />
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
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
                href={MEETING_PO_BRIEF_MARKETPLACE_URL}
                target="_blank"
                rel="noreferrer"
                className={primaryButton}
              >
                {overview.ctaMarketplace}
                <ArrowUpRight className="size-4" />
              </a>
              <a href="#support" className={secondaryButton}>
                {overview.ctaSupport}
              </a>
            </div>
          </div>

          <div className="au-rise" style={{ animationDelay: '200ms' }}>
            <BriefPreview preview={overview.preview} />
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

      {/* Support */}
      <section
        id="support"
        className="scroll-mt-28 border-t border-(--au-line) bg-(--au-soft) px-5 py-16 md:scroll-mt-16 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <h2 className={sectionTitle}>{overview.support.title}</h2>
            <p className="mt-4 text-lg">{overview.support.text}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={mailto(copy.common.emailSupportSubject, '', SUPPORT_EMAIL)}
                className={primaryButton}
              >
                <Mail className="size-4" />
                {SUPPORT_EMAIL}
              </a>
              <CopyEmail email={SUPPORT_EMAIL} />
            </div>
            <p className="mt-6 text-sm text-(--au-muted)">{overview.support.responseNote}</p>
            <p className="mt-1 text-sm text-(--au-muted)">
              {overview.support.securityNote}{' '}
              <a
                href={mailto(copy.common.emailSecuritySubject, '', SECURITY_EMAIL)}
                className="font-semibold text-(--au-blue-deep) underline-offset-4 hover:underline"
              >
                {SECURITY_EMAIL}
              </a>
              .
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-lg font-semibold">{overview.support.checklistTitle}</h3>
            <BulletList items={overview.support.checklist} />
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="border-t border-(--au-line) px-5 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className={sectionTitle}>{overview.legal.title}</h2>
          <PageLinkList items={policies} />
        </div>
      </section>
    </AppShell>
  );
}
