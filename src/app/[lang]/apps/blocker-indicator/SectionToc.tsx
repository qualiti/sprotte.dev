'use client';
import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export type TocItem = { id: string; label: string };

/** Highlights the section currently in view. Without JS it is still a plain list of anchors. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | undefined>(undefined);

  useEffect(() => {
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
          else visible.delete(entry.target.id);
        }
        // The first section (in document order) that is inside the reading band wins.
        const first = ids.find((id) => visible.has(id));
        if (first) setActive(first);
      },
      { rootMargin: '-120px 0px -55% 0px' },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function TocList({ items, active }: { items: TocItem[]; active?: string }) {
  return (
    <ol>
      {items.map((item) => (
        <li key={item.id}>
          {/* The active entry changes color only, so the list never rewraps while scrolling. */}
          <a
            href={`#${item.id}`}
            aria-current={item.id === active ? 'location' : undefined}
            className="block py-1.5 text-sm leading-snug text-(--au-muted) transition hover:text-(--au-ink) aria-[current=location]:text-(--au-blue-deep)"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );
}

export function SectionToc({ items, title }: { items: TocItem[]; title: string }) {
  const active = useActiveSection(items.map((i) => i.id));

  return (
    <>
      {/* Phones and tablets: a compact disclosure above the text */}
      <details className="au-card group rounded-2xl lg:hidden">
        <summary className="flex cursor-pointer items-center justify-between px-5 py-4 text-sm font-semibold">
          {title}
          <ChevronDown className="size-4 text-(--au-muted) transition group-open:rotate-180" />
        </summary>
        <nav aria-label={title} className="border-t border-(--au-line) px-5 pt-3 pb-4">
          <TocList items={items} />
        </nav>
      </details>

      {/* Desktop: sticky rail */}
      <nav aria-label={title} className="sticky top-28 hidden lg:block">
        <p className="mb-2 text-sm font-semibold">{title}</p>
        <TocList items={items} active={active} />
      </nav>
    </>
  );
}
