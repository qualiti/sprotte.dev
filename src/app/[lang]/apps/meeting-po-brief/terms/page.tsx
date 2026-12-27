import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import { SUPPORT_EMAIL, getMeetingPoBriefCopy } from '@/i18n/apps/meeting-po-brief';
import { mailto } from '@/app/content';
import { AppShell, buildMeetingPoBriefMetadata } from '../AppShell';
import { Intro } from '../../DocumentBlocks';
import { LegalHero, LegalLayout, LegalSections } from '../LegalDocument';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return buildMeetingPoBriefMetadata(lang, 'terms');
}

export default async function MeetingPoBriefTermsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { terms, common } = getMeetingPoBriefCopy(lang);
  const contactHref = mailto(common.emailSupportSubject, '', SUPPORT_EMAIL);

  const toc = terms.sections.map((section) => ({
    id: section.id,
    label: section.title,
  }));

  return (
    <AppShell lang={lang} activePage="terms">
      <LegalHero title={terms.title} common={common} contactHref={contactHref} />

      <LegalLayout tocTitle={common.onThisPage} toc={toc}>
        <div className="mb-10">
          <Intro>{terms.intro}</Intro>
        </div>

        <LegalSections sections={terms.sections} />
      </LegalLayout>
    </AppShell>
  );
}
