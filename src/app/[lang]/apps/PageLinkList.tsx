import { ChevronRight } from 'lucide-react';

/** Subpages of an app as a list of fully clickable rows. */
export function PageLinkList({
  items,
}: {
  items: { href: string; title: string; text: string }[];
}) {
  return (
    <ul className="mt-6 divide-y divide-(--au-line)">
      {items.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            className="group -mx-4 flex items-center gap-6 rounded-lg px-4 py-5 transition hover:bg-(--au-soft)"
          >
            <span className="grid flex-1 gap-x-8 gap-y-1 md:grid-cols-[18rem_1fr]">
              <span className="text-lg leading-7 font-semibold">{item.title}</span>
              <span className="leading-7 text-(--au-muted)">{item.text}</span>
            </span>
            <ChevronRight className="size-5 shrink-0 text-(--au-muted) transition group-hover:text-(--au-ink)" />
          </a>
        </li>
      ))}
    </ul>
  );
}
