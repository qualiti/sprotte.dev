import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import { SECURITY_EMAIL, getBlockerIndicatorCopy } from '@/i18n/apps/blocker-indicator';
import { mailto } from '@/app/content';
import { AppShell, buildBlockerIndicatorMetadata } from '../AppShell';
import { DefinitionRows, Intro, SectionHeading } from '../../DocumentBlocks';
import { DocumentHero, DocumentLayout, LegalSections } from '../DocumentPrimitives';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return buildBlockerIndicatorMetadata(lang, 'security');
}

export default async function BlockerIndicatorSecurityPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { security, common } = getBlockerIndicatorCopy(lang);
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
      <DocumentHero
        title={security.title}
        common={common}
        contactHref={securityHref}
        contactEmail={SECURITY_EMAIL}
        contactLabel={common.securityContactLabel}
      />

      <DocumentLayout tocTitle={common.onThisPage} toc={toc}>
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
      </DocumentLayout>
    </AppShell>
  );
}
