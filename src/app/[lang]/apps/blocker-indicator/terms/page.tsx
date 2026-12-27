import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import { SUPPORT_EMAIL, getBlockerIndicatorCopy } from '@/i18n/apps/blocker-indicator';
import { mailto } from '@/app/content';
import { AppShell, buildBlockerIndicatorMetadata } from '../AppShell';
import { Intro } from '../../DocumentBlocks';
import { DocumentHero, DocumentLayout, LegalSections } from '../DocumentPrimitives';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return buildBlockerIndicatorMetadata(lang, 'terms');
}

export default async function BlockerIndicatorTermsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { terms, common } = getBlockerIndicatorCopy(lang);
  const contactHref = mailto(common.emailSupportSubject, '', SUPPORT_EMAIL);

  const toc = terms.sections.map((section) => ({
    id: section.id,
    label: section.title,
  }));

  return (
    <AppShell lang={lang} activePage="terms">
      <DocumentHero title={terms.title} common={common} contactHref={contactHref} />

      <DocumentLayout tocTitle={common.onThisPage} toc={toc}>
        <div className="mb-10">
          <Intro>{terms.intro}</Intro>
        </div>

        <LegalSections sections={terms.sections} />
      </DocumentLayout>
    </AppShell>
  );
}
