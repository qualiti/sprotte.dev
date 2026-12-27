import type { ReactNode } from 'react';

/** Opening paragraph of a document. */
export function Intro({ children }: { children: ReactNode }) {
  return <p className="text-lg leading-relaxed">{children}</p>;
}

/** Three short facts above the full text. */
export function AtAGlance({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-3">
      {items.map((item) => (
        <li key={item.title}>
          <h2 className="font-semibold">{item.title}</h2>
          <p className="mt-1 text-sm leading-relaxed text-(--au-muted)">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Term on the left, explanation on the right, e.g. for scopes and security controls. */
export function DefinitionRows({
  rows,
}: {
  rows: { term: ReactNode; note?: string; text: string }[];
}) {
  return (
    <dl className="divide-y divide-(--au-line)">
      {rows.map((row) => (
        <div
          key={row.text}
          className="grid gap-x-6 gap-y-1.5 py-4 sm:grid-cols-[12rem_minmax(0,1fr)]"
        >
          <dt className="font-semibold">
            {row.term}
            {row.note && (
              <span className="block text-sm font-normal text-(--au-muted)">{row.note}</span>
            )}
          </dt>
          <dd className="leading-relaxed text-(--au-ink)/80">{row.text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** One block per category of stored data. */
export function StoredData({
  categories,
}: {
  categories: { title: string; description: string; details: string[] }[];
}) {
  return categories.map((category) => (
    <div key={category.title} className="space-y-3 pt-3">
      <h3 className="text-lg font-semibold">{category.title}</h3>
      <p className="leading-[1.75] text-(--au-ink)/80">{category.description}</p>
      <BulletList items={category.details} />
    </div>
  ));
}

export function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="au-display text-2xl leading-tight font-semibold text-balance md:text-[1.75rem]">
      {children}
    </h2>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-[1.75] text-(--au-ink)/80">
          <span className="mt-[0.75em] size-1 shrink-0 rounded-full bg-(--au-muted)" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
