import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import {
  POLICIES_UPDATED_ISO,
  SECURITY_EMAIL,
  getMeetingPoBriefCopy,
} from '@/i18n/apps/meeting-po-brief';
import { mailto } from '@/app/content';
import { AppShell, buildMeetingPoBriefMetadata } from '../AppShell';
import { DefinitionRows, Intro, SectionHeading } from '../../DocumentBlocks';
import { LegalHero, LegalLayout, LegalSections } from '../LegalDocument';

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

  const toc = [
    { id: 'controls-summary', label: security.controlsTitle },
    ...security.sections.map((section) => ({
      id: section.id,
      label: section.title,
    })),
  ];

  return (
    <AppShell lang={lang} activePage="security">
      <LegalHero
        title={security.title}
        common={common}
        contactHref={securityHref}
        contactEmail={SECURITY_EMAIL}
        contactLabel={common.securityContactLabel}
        lastUpdatedIso={POLICIES_UPDATED_ISO}
        lastUpdatedDate={common.policiesUpdatedDate}
      />

      <LegalLayout tocTitle={common.onThisPage} toc={toc}>
        <Intro>{security.intro}</Intro>

        {/* Technical security controls summary */}
        <section id="controls-summary" className="mt-12 scroll-mt-32 space-y-5">
          <SectionHeading>{security.controlsTitle}</SectionHeading>
          <p className="leading-[1.75] text-(--au-ink)/80">{security.controlsIntro}</p>

          <DefinitionRows
            rows={security.controls.map((control) => ({
              term: control.area,
              note: control.badge,
              text: control.detail,
            }))}
          />
        </section>

        <div className="mt-12 border-t border-(--au-line) pt-10">
          <LegalSections sections={security.sections} />
        </div>
      </LegalLayout>
    </AppShell>
  );
}
