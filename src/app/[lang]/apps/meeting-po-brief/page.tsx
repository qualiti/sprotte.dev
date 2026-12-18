import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  Database,
  FileText,
  Lock,
  Mail,
  ServerOff,
  ShieldCheck,
  Snowflake,
  Workflow,
} from 'lucide-react';
import { isLocale } from '@/i18n/config';
import {
  APP_SLUG,
  SECURITY_EMAIL,
  SUPPORT_EMAIL,
  getMeetingPoBriefCopy,
  type MeetingPoBriefCopy,
} from '@/i18n/apps/meeting-po-brief';
import { CopyEmail } from '@/app/CopyEmail';
import { mailto } from '@/app/content';
import { AppShell, buildMeetingPoBriefMetadata } from './AppShell';

const highlightIcons = [ShieldCheck, Lock, Database];
const nodeIcons = [Workflow, ShieldCheck, Database];

const primaryButton =
  'inline-flex h-12 items-center gap-2 rounded-full bg-(--au-blue) px-6 text-[0.95rem] font-semibold text-white shadow-[0_8px_24px_-8px_rgb(10_124_255/0.6)] transition hover:-translate-y-0.5 hover:bg-(--au-blue-deep)';
const secondaryButton =
  'inline-flex h-12 items-center gap-2 rounded-full border border-(--au-line) bg-white/80 px-6 text-[0.95rem] font-semibold transition hover:-translate-y-0.5 hover:bg-white';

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
      <div className="relative">
        {/* Stacked sheets behind the card suggest a series of frozen briefs */}
        <div
          className="absolute inset-x-6 -top-3 h-full rounded-3xl border border-(--au-line) bg-white/50"
          aria-hidden
        />
        <div
          className="absolute inset-x-3 -top-1.5 h-full rounded-3xl border border-(--au-line) bg-white/70"
          aria-hidden
        />

        <div className="au-glass relative rounded-3xl p-6 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-(--au-blue)/10 px-2.5 py-1 text-[0.7rem] font-semibold text-(--au-blue-deep)">
              <Snowflake className="size-3" />
              {preview.frozenLabel}
            </span>
            <span className="flex items-center gap-1.5" aria-hidden>
              <span className="size-2 rounded-full bg-[#ef5b4b]/30" />
              <span className="size-2 rounded-full bg-[#f5a623] ring-4 ring-[#f5a623]/20" />
              <span className="size-2 rounded-full bg-[#22b07d]/30" />
            </span>
          </div>

          <p className="au-display mt-4 text-xl font-semibold">{preview.title}</p>

          <dl className="mt-5 space-y-4 text-sm">
            <div className="flex items-center justify-between border-b border-(--au-line) pb-4">
              <dt className="text-(--au-muted)">{preview.statusLabel}</dt>
              <dd className="inline-flex items-center gap-1.5 rounded-full bg-[#fff4e0] px-2.5 py-0.5 text-xs font-semibold text-[#a86400]">
                <span className="size-1.5 rounded-full bg-[#f5a623]" />
                {preview.status}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.08em] text-(--au-muted) uppercase">
                {preview.summaryLabel}
              </dt>
              <dd className="mt-1.5 leading-relaxed text-(--au-ink)/85">{preview.summary}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.08em] text-(--au-muted) uppercase">
                {preview.deltaLabel}
              </dt>
              <dd className="mt-2 grid grid-cols-3 gap-2">
                {preview.deltas.map((delta, i) => (
                  <span
                    key={delta.label}
                    className="rounded-xl border border-(--au-line) bg-white/80 px-3 py-2"
                  >
                    <span
                      className={`au-display block text-lg font-semibold tabular-nums ${
                        i === 2 ? 'text-[#c2412d]' : ''
                      }`}
                    >
                      {delta.value}
                    </span>
                    <span className="text-[0.7rem] text-(--au-muted)">{delta.label}</span>
                  </span>
                ))}
              </dd>
            </div>
            <div className="rounded-2xl border border-(--au-blue)/15 bg-(--au-blue)/[0.05] p-3.5">
              <dt className="text-xs font-semibold text-(--au-blue-deep)">
                {preview.decisionLabel}
              </dt>
              <dd className="mt-1 text-(--au-ink)/85">{preview.decision}</dd>
            </div>
          </dl>
        </div>
      </div>

      <figcaption className="mt-4 text-center text-xs text-(--au-muted)">
        {preview.caption}
      </figcaption>
    </figure>
  );
}

/** The trust boundary: everything happens inside Atlassian Cloud, nothing crosses out. */
function ArchitectureDiagram({
  architecture,
  scopes,
}: {
  architecture: MeetingPoBriefCopy['overview']['architecture'];
  scopes: string[];
}) {
  const connectors = [architecture.readLabel, architecture.storeLabel];

  return (
    <div className="au-card overflow-hidden rounded-3xl">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_15rem]">
        {/* Inside the boundary */}
        <div className="relative p-5 sm:p-8">
          <div className="relative rounded-2xl border border-dashed border-(--au-blue)/35 bg-[radial-gradient(rgb(10_124_255/0.1)_1px,transparent_1px)] [background-size:16px_16px] p-5 pt-9 sm:p-7 sm:pt-10">
            <span className="absolute -top-3 left-5 inline-flex items-center gap-1.5 rounded-full border border-(--au-blue)/20 bg-white px-3 py-1 text-xs font-semibold text-(--au-blue-deep)">
              <Lock className="size-3" />
              {architecture.boundaryLabel}
            </span>

            <ol className="flex flex-col items-stretch gap-0 md:flex-row md:items-center">
              {architecture.nodes.map((node, i) => {
                const Icon = nodeIcons[i];
                return (
                  <li key={node.title} className="contents">
                    <div
                      className={`rounded-2xl border bg-white p-4 md:flex-1 ${
                        i === 1
                          ? 'border-(--au-blue)/30 shadow-[0_10px_30px_-14px_rgb(10_124_255/0.45)]'
                          : 'border-(--au-line)'
                      }`}
                    >
                      <span
                        className={`grid size-8 place-items-center rounded-lg ${
                          i === 1 ? 'bg-(--au-blue) text-white' : 'bg-(--au-soft) text-(--au-ink)'
                        }`}
                      >
                        <Icon className="size-4" />
                      </span>
                      <p className="mt-3 text-sm font-semibold">{node.title}</p>
                      <p className="mt-0.5 text-xs text-(--au-muted)">{node.text}</p>
                    </div>
                    {i < connectors.length && (
                      <div
                        className="flex shrink-0 items-center justify-center py-2 md:w-24 md:flex-col md:py-0"
                        aria-hidden
                      >
                        <span className="order-2 ml-2 rounded-full bg-white px-2 py-0.5 font-mono text-[0.65rem] text-(--au-muted) ring-1 ring-(--au-line) md:order-1 md:mb-1.5 md:ml-0">
                          {connectors[i]}
                        </span>
                        <span className="order-1 h-6 w-px bg-linear-to-b from-(--au-blue)/20 via-(--au-blue) to-(--au-blue)/20 md:order-2 md:h-px md:w-full md:bg-linear-to-r" />
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold text-(--au-muted)">
              {architecture.scopesLabel}
            </span>
            {scopes.map((scope) => (
              <code
                key={scope}
                className="rounded-md border border-(--au-line) bg-(--au-soft) px-2 py-1 font-mono text-xs font-semibold text-(--au-ink)"
              >
                {scope}
              </code>
            ))}
          </div>
        </div>

        {/* Outside the boundary: nothing */}
        <div className="flex flex-col justify-center gap-3 border-t border-(--au-line) bg-(--au-soft) p-6 sm:p-8 lg:border-t-0 lg:border-l">
          <span className="grid size-10 place-items-center rounded-xl border border-dashed border-(--au-ink)/20 text-(--au-muted)">
            <ServerOff className="size-5" />
          </span>
          <p className="text-sm font-semibold text-(--au-ink)/60 line-through decoration-(--au-ink)/30">
            {architecture.outsideTitle}
          </p>
          <p className="au-display text-lg leading-snug font-semibold">
            {architecture.outsideText}
          </p>
        </div>
      </div>
    </div>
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

  const legalCards = [
    {
      href: `/${lang}${APP_SLUG}/privacy`,
      icon: ShieldCheck,
      title: overview.legal.privacyCardTitle,
      text: overview.legal.privacyCardText,
    },
    {
      href: `/${lang}${APP_SLUG}/security`,
      icon: Lock,
      title: overview.legal.securityCardTitle,
      text: overview.legal.securityCardText,
    },
    {
      href: `/${lang}${APP_SLUG}/terms`,
      icon: FileText,
      title: overview.legal.termsCardTitle,
      text: overview.legal.termsCardText,
    },
  ];

  return (
    <AppShell lang={lang} activePage="overview">
      {/* Hero */}
      <section className="relative isolate overflow-hidden px-5 pt-14 pb-20 md:pt-20 md:pb-24">
        <div className="au-mesh" aria-hidden>
          <span className="au-mesh-sky" />
          <span className="au-mesh-mint" />
          <span className="au-mesh-apricot" />
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="au-surface au-rise inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-(--au-ink)/80">
              <span className="relative flex size-2" aria-hidden>
                <span className="absolute inset-0 animate-ping rounded-full bg-[#22b07d]/60 motion-reduce:animate-none" />
                <span className="relative size-2 rounded-full bg-[#22b07d]" />
              </span>
              {copy.appBadge}
            </p>

            <h1
              className="au-display au-rise mt-6 text-5xl leading-[1.02] font-semibold md:text-7xl"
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
              className="au-rise mt-4 max-w-xl leading-relaxed text-(--au-muted)"
              style={{ animationDelay: '180ms' }}
            >
              {overview.intro}
            </p>

            <div className="au-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
              <a href={`/${lang}${APP_SLUG}/privacy`} className={primaryButton}>
                {overview.ctaPrivacy}
                <ArrowRight className="size-4" />
              </a>
              <a href={`/${lang}${APP_SLUG}/security`} className={secondaryButton}>
                {overview.ctaSecurity}
              </a>
              <a href={`/${lang}${APP_SLUG}/terms`} className={secondaryButton}>
                {overview.ctaTerms}
              </a>
            </div>
          </div>

          <div className="au-rise" style={{ animationDelay: '200ms' }}>
            <BriefPreview preview={overview.preview} />
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="border-t border-(--au-line) px-5 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-(--au-blue)">{copy.common.platformValue}</p>
            <h2 className="au-display mt-2 text-4xl font-semibold text-balance md:text-5xl">
              {overview.highlightsTitle}
            </h2>
            <p className="mt-4 text-lg text-(--au-muted)">{overview.highlightsText}</p>
          </div>

          <div className="mt-12">
            <ArchitectureDiagram
              architecture={overview.architecture}
              scopes={copy.privacy.permissions.map((p) => p.scope)}
            />
          </div>

          <div className="mt-6 grid gap-px overflow-hidden rounded-3xl border border-(--au-line) bg-(--au-line) md:grid-cols-3">
            {overview.highlights.map((item, i) => {
              const Icon = highlightIcons[i];
              return (
                <article key={item.title} className="bg-white p-7">
                  <span className="grid size-10 place-items-center rounded-xl bg-(--au-blue)/10 text-(--au-blue)">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="au-display mt-5 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-(--au-muted)">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Support */}
      <section id="support" className="scroll-mt-28 bg-(--au-soft) px-5 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid overflow-hidden rounded-3xl border border-(--au-line) bg-white shadow-[0_1px_2px_rgb(11_18_32/0.04),0_24px_48px_-28px_rgb(11_18_32/0.25)] lg:grid-cols-[1.25fr_1fr]">
            <div className="p-8 md:p-12">
              <p className="text-sm font-semibold text-(--au-blue)">{overview.support.eyebrow}</p>
              <h2 className="au-display mt-2 text-3xl font-semibold text-balance md:text-4xl">
                {overview.support.title}
              </h2>
              <p className="mt-4 max-w-lg leading-relaxed text-(--au-muted)">
                {overview.support.text}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={mailto(copy.common.emailSupportSubject, '', SUPPORT_EMAIL)}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-(--au-ink) px-6 text-[0.95rem] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-black"
                >
                  <Mail className="size-4" />
                  {SUPPORT_EMAIL}
                </a>
                <CopyEmail email={SUPPORT_EMAIL} />
              </div>

              <p className="mt-5 inline-flex items-center gap-2 text-xs text-(--au-muted)">
                <span className="size-1.5 rounded-full bg-[#22b07d]" aria-hidden />
                {overview.support.responseNote}
              </p>
              <p className="mt-2 text-xs text-(--au-muted)">
                {overview.support.securityNote}{' '}
                <a
                  href={mailto(copy.common.emailSecuritySubject, '', SECURITY_EMAIL)}
                  className="font-semibold text-(--au-blue) underline-offset-4 hover:underline"
                >
                  {SECURITY_EMAIL}
                </a>
                .
              </p>
            </div>

            <div className="border-t border-(--au-line) bg-linear-to-br from-[#f2f8ff] to-[#f1fbf7] p-8 md:p-12 lg:border-t-0 lg:border-l">
              <h3 className="text-sm font-semibold">{overview.support.checklistTitle}</h3>
              <ol className="mt-5 space-y-4 text-sm">
                {overview.support.checklist.map((item, i) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white font-mono text-[0.7rem] font-semibold text-(--au-blue) ring-1 ring-(--au-blue)/20">
                      {i + 1}
                    </span>
                    <span className="pt-0.5 leading-relaxed text-(--au-ink)/80">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Legal */}
      <section className="px-5 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold text-(--au-blue)">{overview.legal.eyebrow}</p>
          <h2 className="au-display mt-2 text-3xl font-semibold md:text-4xl">
            {overview.legal.title}
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {legalCards.map(({ href, icon: Icon, title, text }) => (
              <a
                key={href}
                href={href}
                className="au-card group relative flex flex-col overflow-hidden rounded-3xl p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_1px_2px_rgb(11_18_32/0.04),0_24px_48px_-24px_rgb(11_18_32/0.28)] md:p-8"
              >
                {/* Document lines, a quiet nod to the page behind the link */}
                <span
                  className="pointer-events-none absolute top-7 right-7 flex w-16 flex-col gap-1.5 opacity-60 transition group-hover:opacity-100"
                  aria-hidden
                >
                  <span className="h-1 w-full rounded-full bg-(--au-line)" />
                  <span className="h-1 w-4/5 rounded-full bg-(--au-line)" />
                  <span className="h-1 w-full rounded-full bg-(--au-line)" />
                  <span className="h-1 w-3/5 rounded-full bg-(--au-blue)/30" />
                </span>
                <span className="grid size-11 place-items-center rounded-2xl bg-(--au-blue)/10 text-(--au-blue)">
                  <Icon className="size-5" />
                </span>
                <h3 className="au-display mt-6 text-2xl font-semibold">{title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-(--au-muted)">{text}</p>
                <span className="mt-8 inline-flex items-center gap-1.5 border-t border-(--au-line) pt-5 text-sm font-semibold text-(--au-blue)">
                  {overview.legal.readLink}
                  <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
