import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Mail, Plus } from 'lucide-react';
import { isLocale } from '@/i18n/config';
import {
  SECURITY_EMAIL,
  SUPPORT_EMAIL,
  getBlockerIndicatorCopy,
} from '@/i18n/apps/blocker-indicator';
import { CopyEmail } from '@/app/CopyEmail';
import { mailto } from '@/app/content';
import { AppShell, buildBlockerIndicatorMetadata } from '../AppShell';
import { BulletList, DefinitionRows, Intro, SectionHeading } from '../../DocumentBlocks';
import { DocumentHero, DocumentLayout } from '../DocumentPrimitives';

const sectionClass = 'mt-10 scroll-mt-32 space-y-4 border-t border-(--au-line) pt-10';

const templateButton =
  'mt-2 inline-flex h-10 items-center rounded-full border border-(--au-line) bg-white px-5 text-sm font-semibold transition hover:bg-(--au-soft)';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return buildBlockerIndicatorMetadata(lang, 'support');
}

export default async function BlockerIndicatorSupportPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { support, common } = getBlockerIndicatorCopy(lang);
  const supportHref = mailto(common.emailSupportSubject, '', SUPPORT_EMAIL);
  const bugHref = mailto(common.emailBugSubject, '', SUPPORT_EMAIL);
  const featureHref = mailto(common.emailFeatureSubject, '', SUPPORT_EMAIL);
  const securityHref = mailto(common.emailSecuritySubject, '', SECURITY_EMAIL);

  const toc = [
    { id: 'response-times', label: support.responseTitle },
    { id: 'bug-reports', label: support.bugReport.title },
    { id: 'feature-requests', label: support.featureRequest.title },
    { id: 'billing', label: support.billing.title },
    { id: 'faq', label: support.faqTitle },
  ];

  return (
    <AppShell lang={lang} activePage="support">
      <DocumentHero title={support.title} common={common} contactHref={supportHref} />

      <DocumentLayout tocTitle={common.onThisPage} toc={toc}>
        <Intro>{support.intro}</Intro>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={supportHref}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-(--au-blue-deep) px-5 text-sm font-semibold text-white transition hover:bg-(--au-blue-darkest)"
          >
            <Mail className="size-4" />
            {SUPPORT_EMAIL}
          </a>
          <CopyEmail email={SUPPORT_EMAIL} />
        </div>
        <p className="mt-4 text-sm text-(--au-muted)">
          {support.securityNote}{' '}
          <a
            href={securityHref}
            className="font-semibold text-(--au-blue-deep) underline-offset-4 hover:underline"
          >
            {SECURITY_EMAIL}
          </a>
          .
        </p>

        <section id="response-times" className={sectionClass}>
          <SectionHeading>{support.responseTitle}</SectionHeading>
          <DefinitionRows
            rows={support.responseItems.map((item) => ({
              term: item.label,
              text: `${item.value}. ${item.note}`,
            }))}
          />
        </section>

        <section id="bug-reports" className={sectionClass}>
          <SectionHeading>{support.bugReport.title}</SectionHeading>
          <p className="leading-[1.75] text-(--au-ink)/80">{support.bugReport.intro}</p>
          <BulletList items={support.bugReport.items} />
          <a href={bugHref} className={templateButton}>
            {support.bugReport.cta}
          </a>
        </section>

        <section id="feature-requests" className={sectionClass}>
          <SectionHeading>{support.featureRequest.title}</SectionHeading>
          <p className="leading-[1.75] text-(--au-ink)/80">{support.featureRequest.intro}</p>
          <BulletList items={support.featureRequest.items} />
          <a href={featureHref} className={templateButton}>
            {support.featureRequest.cta}
          </a>
        </section>

        <section id="billing" className={sectionClass}>
          <SectionHeading>{support.billing.title}</SectionHeading>
          <p className="leading-[1.75] text-(--au-ink)/80">{support.billing.text}</p>
        </section>

        <section id="faq" className={sectionClass}>
          <SectionHeading>{support.faqTitle}</SectionHeading>
          <div className="divide-y divide-(--au-line)">
            {support.faq.map((item) => (
              <details key={item.q}>
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-4 font-semibold">
                  {item.q}
                  <Plus className="au-faq-icon size-5 shrink-0 text-(--au-muted) transition-transform duration-300" />
                </summary>
                <p className="pr-11 pb-5 leading-relaxed text-(--au-ink)/80">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </DocumentLayout>
    </AppShell>
  );
}
