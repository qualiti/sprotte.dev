import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import {
  POLICIES_UPDATED_ISO,
  SUPPORT_EMAIL,
  getMeetingPoBriefCopy,
} from '@/i18n/apps/meeting-po-brief';
import { mailto } from '@/app/content';
import { AppShell, buildMeetingPoBriefMetadata } from '../AppShell';
import { AtAGlance, DefinitionRows, Intro, SectionHeading, StoredData } from '../../DocumentBlocks';
import { LegalHero, LegalLayout, LegalSections } from '../LegalDocument';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return buildMeetingPoBriefMetadata(lang, 'privacy');
}

export default async function MeetingPoBriefPrivacyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { privacy, common } = getMeetingPoBriefCopy(lang);
  const contactHref = mailto(common.emailPrivacySubject, '', SUPPORT_EMAIL);

  const toc = [
    { id: 'permissions', label: privacy.permissionsTitle },
    { id: 'stored-data', label: privacy.storedDataTitle },
    ...privacy.sections.map((section) => ({
      id: section.id,
      label: section.title,
    })),
  ];

  return (
    <AppShell lang={lang} activePage="privacy">
      <LegalHero
        title={privacy.title}
        common={common}
        contactHref={contactHref}
        lastUpdatedIso={POLICIES_UPDATED_ISO}
        lastUpdatedDate={common.policiesUpdatedDate}
      />

      <LegalLayout tocTitle={common.onThisPage} toc={toc}>
        <Intro>{privacy.intro}</Intro>

        <AtAGlance items={privacy.atAGlance} />

        {/* Forge permissions (scopes) */}
        <section id="permissions" className="mt-12 scroll-mt-32 space-y-5">
          <SectionHeading>{privacy.permissionsTitle}</SectionHeading>
          <p className="leading-[1.75] text-(--au-ink)/80">{privacy.permissionsIntro}</p>

          <DefinitionRows
            rows={privacy.permissions.map((perm) => ({
              term: <code className="font-mono text-sm">{perm.scope}</code>,
              note: perm.access,
              text: perm.purpose,
            }))}
          />
        </section>

        {/* Stored data */}
        <section id="stored-data" className="mt-12 scroll-mt-32 space-y-5">
          <SectionHeading>{privacy.storedDataTitle}</SectionHeading>
          <p className="leading-[1.75] text-(--au-ink)/80">{privacy.storedDataIntro}</p>

          <StoredData categories={privacy.storedData} />

          <div className="space-y-3 pt-3">
            <h3 className="text-lg font-semibold">{privacy.notStoredTitle}</h3>
            <p className="leading-[1.75] text-(--au-ink)/80">{privacy.notStoredText}</p>
          </div>
        </section>

        <div className="mt-12 border-t border-(--au-line) pt-10">
          <LegalSections sections={privacy.sections} />
        </div>
      </LegalLayout>
    </AppShell>
  );
}
