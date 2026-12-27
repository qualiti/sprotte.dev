import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Clock, CloudOff, KeyRound, Lock, Mail, Shield, ShieldCheck } from 'lucide-react';
import { isLocale } from '@/i18n/config';
import {
  APP_SLUG,
  POLICIES_UPDATED_ISO,
  SECURITY_EMAIL,
  SUPPORT_EMAIL,
  getMeetingPoBriefCopy,
} from '@/i18n/apps/meeting-po-brief';
import { mailto } from '@/app/content';
import { AppShell, buildMeetingPoBriefMetadata } from '../AppShell';
import {
  LegalFooterNav,
  LegalHero,
  LegalLayout,
  LegalSections,
  SectionHeading,
  splitNumberedTitle,
} from '../LegalDocument';

const glanceIcons = [CloudOff, KeyRound, ShieldCheck];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return buildMeetingPoBriefMetadata(lang, 'security');
}

export default async function MeetingPoBriefSecurityPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { security, common } = getMeetingPoBriefCopy(lang);
  const securityHref = mailto(common.emailSecuritySubject, '', SECURITY_EMAIL);
  const supportHref = mailto(common.emailSupportSubject, '', SUPPORT_EMAIL);

  const toc = [
    { id: 'controls-summary', num: 'A', label: security.controlsTitle },
    ...security.sections.map((section) => ({
      id: section.id,
      ...splitNumberedTitle(section.title),
    })),
  ];

  return (
    <AppShell lang={lang} activePage="security">
      <LegalHero
        eyebrow={security.eyebrow}
        title={security.title}
        subtitle={security.subtitle}
        common={common}
        contactHref={securityHref}
        contactEmail={SECURITY_EMAIL}
        contactLabel={common.securityContactLabel}
        lastUpdatedIso={POLICIES_UPDATED_ISO}
        lastUpdatedDate={common.policiesUpdatedDate}
      />

      <LegalLayout tocTitle={common.onThisPage} toc={toc}>
        <p className="au-display border-l-2 border-(--au-blue) pl-5 text-lg leading-relaxed text-(--au-ink)/90 md:text-xl">
          {security.intro}
        </p>

        {/* At a glance */}
        <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-(--au-line) bg-(--au-line) sm:grid-cols-3">
          {security.atAGlance.map((item, i) => {
            const Icon = glanceIcons[i];
            return (
              <li key={item.title} className="bg-white p-5">
                <span className="grid size-9 place-items-center rounded-xl bg-(--au-blue)/10 text-(--au-blue)">
                  <Icon className="size-4.5" />
                </span>
                <h2 className="mt-4 text-sm font-semibold">{item.title}</h2>
                <p className="mt-1.5 text-[0.825rem] leading-relaxed text-(--au-muted)">
                  {item.text}
                </p>
              </li>
            );
          })}
        </ul>

        {/* A: Technical security controls summary */}
        <section id="controls-summary" className="mt-16 scroll-mt-32 space-y-5">
          <SectionHeading num="A">{security.controlsTitle}</SectionHeading>
          <p className="leading-[1.75] text-(--au-ink)/75">{security.controlsIntro}</p>

          <div className="overflow-hidden rounded-2xl border border-(--au-line) bg-white shadow-[0_1px_2px_rgb(11_18_32/0.04),0_18px_40px_-24px_rgb(11_18_32/0.2)]">
            <div className="flex items-center gap-2 border-b border-(--au-line) bg-(--au-soft) px-5 py-2.5 font-mono text-xs text-(--au-muted)">
              <Lock className="size-3.5" />
              {security.controlsHeader}
            </div>
            <ul className="divide-y divide-(--au-line)">
              {security.controls.map((control, i) => (
                <li
                  key={control.area}
                  className="grid gap-x-5 gap-y-2 px-5 py-5 sm:grid-cols-[11.5rem_minmax(0,1fr)]"
                >
                  <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-start">
                    <span className="text-[0.85rem] font-semibold text-(--au-ink)">
                      <span
                        className="mr-2 font-mono text-xs text-(--au-muted)/60 select-none"
                        aria-hidden
                      >
                        {i + 1}
                      </span>
                      {control.area}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f8f0] px-2 py-0.5 text-[0.7rem] font-semibold text-[#11795a]">
                      <ShieldCheck className="size-3" />
                      {control.badge}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-(--au-muted)">{control.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mt-16 border-t border-(--au-line) pt-12">
          <LegalSections sections={security.sections} />
        </div>

        {/* Security & support contact card */}
        <section
          aria-labelledby="security-contacts-heading"
          className="mt-12 overflow-hidden rounded-2xl border border-(--au-line) bg-white shadow-[0_1px_2px_rgb(11_18_32/0.04),0_18px_40px_-24px_rgb(11_18_32/0.2)]"
        >
          <div className="border-b border-(--au-line) bg-linear-to-br from-[#f2f8ff] to-[#f1fbf7] px-6 py-5">
            <h2 id="security-contacts-heading" className="au-display text-lg font-semibold">
              {security.contactBox.title}
            </h2>
            <p className="mt-1 text-sm text-(--au-muted)">{security.contactBox.subtitle}</p>
          </div>
          <dl className="divide-y divide-(--au-line)">
            <div className="grid gap-2 px-6 py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-center">
              <dt className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] text-(--au-muted) uppercase">
                <Shield className="size-3.5 text-(--au-blue)" />
                {security.contactBox.securityLabel}
              </dt>
              <dd>
                <a
                  href={securityHref}
                  className="text-sm font-semibold text-(--au-blue) underline-offset-4 hover:underline"
                >
                  {SECURITY_EMAIL}
                </a>
                <p className="mt-0.5 text-xs text-(--au-muted)">
                  {security.contactBox.securityHint}
                </p>
              </dd>
            </div>
            <div className="grid gap-2 px-6 py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-center">
              <dt className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] text-(--au-muted) uppercase">
                <Mail className="size-3.5 text-(--au-blue)" />
                {security.contactBox.supportLabel}
              </dt>
              <dd>
                <a
                  href={supportHref}
                  className="text-sm font-semibold text-(--au-blue) underline-offset-4 hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                <p className="mt-0.5 text-xs text-(--au-muted)">
                  {security.contactBox.supportHint}
                </p>
              </dd>
            </div>
            <div className="grid gap-2 px-6 py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-center">
              <dt className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] text-(--au-muted) uppercase">
                <Clock className="size-3.5 text-(--au-blue)" />
                {security.contactBox.hoursLabel}
              </dt>
              <dd className="text-sm text-(--au-ink)/85">{security.contactBox.hoursValue}</dd>
            </div>
          </dl>
        </section>

        <LegalFooterNav
          relatedHref={`/${lang}${APP_SLUG}/privacy`}
          relatedLabel={security.relatedLinkLabel}
          contactHref={securityHref}
          contactEmail={SECURITY_EMAIL}
        />
      </LegalLayout>
    </AppShell>
  );
}
