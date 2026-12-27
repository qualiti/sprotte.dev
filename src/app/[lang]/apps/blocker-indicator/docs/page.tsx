import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AlertTriangle } from 'lucide-react';
import { isLocale } from '@/i18n/config';
import { SUPPORT_EMAIL, getBlockerIndicatorCopy } from '@/i18n/apps/blocker-indicator';
import { mailto } from '@/app/content';
import { AppShell, buildBlockerIndicatorMetadata } from '../AppShell';
import { BulletList, Intro, SectionHeading } from '../../DocumentBlocks';
import { DocumentHero, DocumentLayout } from '../DocumentPrimitives';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return buildBlockerIndicatorMetadata(lang, 'docs');
}

export default async function BlockerIndicatorDocsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { docs, common } = getBlockerIndicatorCopy(lang);
  const contactHref = mailto(common.emailSupportSubject, '', SUPPORT_EMAIL);

  const toc = [
    { id: docs.quickStartId, label: docs.quickStartTitle },
    ...docs.features.map((feature) => ({
      id: feature.id,
      label: feature.title,
    })),
  ];

  return (
    <AppShell lang={lang} activePage="docs">
      <DocumentHero title={docs.title} common={common} contactHref={contactHref} />

      <DocumentLayout tocTitle={common.onThisPage} toc={toc}>
        <Intro>{docs.intro}</Intro>

        {/* Quick start */}
        <section id={docs.quickStartId} className="mt-10 scroll-mt-32 space-y-5">
          <SectionHeading>{docs.quickStartTitle}</SectionHeading>
          <p className="leading-[1.75] text-(--au-ink)/80">{docs.quickStartIntro}</p>
          <ol className="space-y-5">
            {docs.quickStartSteps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[1.75rem_minmax(0,1fr)]">
                <span className="font-semibold text-(--au-blue-deep) tabular-nums">{i + 1}.</span>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 leading-relaxed text-(--au-ink)/80">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Features */}
        <div className="mt-10 divide-y divide-(--au-line) border-t border-(--au-line)">
          {docs.features.map((feature) => (
            <section
              key={feature.id}
              id={feature.id}
              className="scroll-mt-32 space-y-4 py-10 last:pb-0"
            >
              <SectionHeading>{feature.title}</SectionHeading>

              {feature.paragraphs.map((paragraph) => (
                <p key={paragraph} className="leading-[1.75] text-(--au-ink)/80">
                  {paragraph}
                </p>
              ))}

              {feature.bullets && <BulletList items={feature.bullets} />}

              {feature.codeBlock && (
                <figure className="pt-2">
                  <figcaption className="font-semibold">{feature.codeBlock.label}</figcaption>
                  <pre
                    tabIndex={0}
                    className="mt-2 overflow-x-auto rounded-lg bg-(--au-soft) p-4 font-mono text-sm leading-relaxed"
                  >
                    <code>{feature.codeBlock.lines.join('\n')}</code>
                  </pre>
                </figure>
              )}

              {feature.callout && (
                <div
                  className={`rounded-lg p-5 ${
                    feature.callout.tone === 'warning' ? 'bg-[#fff6e3]' : 'bg-(--au-soft)'
                  }`}
                >
                  <h3 className="flex items-center gap-2 font-semibold">
                    {feature.callout.tone === 'warning' && (
                      <AlertTriangle className="size-4.5 shrink-0 text-[#b56600]" />
                    )}
                    {feature.callout.title}
                  </h3>
                  <p className="mt-1.5 leading-relaxed text-(--au-ink)/80">
                    {feature.callout.text}
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>
      </DocumentLayout>
    </AppShell>
  );
}
