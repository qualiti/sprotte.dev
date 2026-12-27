import type { ReactNode } from 'react';
import {
  LAST_UPDATED_ISO,
  SUPPORT_EMAIL,
  type MeetingPoBriefCopy,
} from '@/i18n/apps/meeting-po-brief';
import { BulletList, SectionHeading } from '../DocumentBlocks';
import { LegalToc, type TocItem } from './LegalToc';

type LegalSectionData = MeetingPoBriefCopy['terms']['sections'][number];

export function LegalHero({
  title,
  common,
  contactHref,
  contactEmail = SUPPORT_EMAIL,
  contactLabel,
  lastUpdatedIso = LAST_UPDATED_ISO,
  lastUpdatedDate = common.lastUpdatedDate,
}: {
  title: string;
  common: MeetingPoBriefCopy['common'];
  contactHref: string;
  contactEmail?: string;
  contactLabel?: string;
  lastUpdatedIso?: string;
  lastUpdatedDate?: string;
}) {
  const facts: { label: string; value: ReactNode }[] = [
    { label: common.vendorLabel, value: common.vendorValue },
    {
      label: contactLabel ?? common.contactLabel,
      value: (
        <a href={contactHref} className="text-(--au-blue-deep) underline-offset-4 hover:underline">
          {contactEmail}
        </a>
      ),
    },
    {
      label: common.lastUpdatedLabel,
      value: <time dateTime={lastUpdatedIso}>{lastUpdatedDate}</time>,
    },
  ];

  return (
    <section className="border-b border-(--au-line) px-5 pt-12 pb-10 md:pt-16">
      <div className="mx-auto max-w-6xl">
        <h1 className="au-display text-4xl leading-tight font-semibold text-balance md:text-5xl">
          {title}
        </h1>
        <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-sm">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-(--au-muted)">{fact.label}</dt>
              <dd className="mt-0.5 font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Two-column reading layout: sticky contents rail + editorial measure. */
export function LegalLayout({
  tocTitle,
  toc,
  children,
}: {
  tocTitle: string;
  toc: TocItem[];
  children: ReactNode;
}) {
  return (
    <div className="px-5 py-10 md:py-12">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[14.5rem_minmax(0,1fr)] lg:gap-16">
        <aside>
          <LegalToc title={tocTitle} items={toc} />
        </aside>
        <article className="max-w-[43rem] min-w-0">{children}</article>
      </div>
    </div>
  );
}

export function LegalSections({ sections }: { sections: LegalSectionData[] }) {
  return (
    <div className="divide-y divide-(--au-line)">
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="scroll-mt-32 space-y-4 py-10 first:pt-0 last:pb-0"
        >
          <SectionHeading>{section.title}</SectionHeading>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="leading-[1.75] text-(--au-ink)/80">
              {paragraph}
            </p>
          ))}
          {section.bullets && <BulletList items={section.bullets} />}
        </section>
      ))}
    </div>
  );
}
