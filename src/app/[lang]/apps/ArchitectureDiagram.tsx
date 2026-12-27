type Architecture = {
  boundaryLabel: string;
  nodes: { title: string; text: string }[];
  readLabel: string;
  storeLabel: string;
  outsideTitle: string;
  outsideText: string;
  scopesLabel: string;
};

/** What runs where: everything inside Atlassian Cloud, nothing outside. */
export function ArchitectureDiagram({
  architecture,
  scopes,
}: {
  architecture: Architecture;
  scopes: string[];
}) {
  const connectors = [architecture.readLabel, architecture.storeLabel];

  return (
    <>
      <div className="rounded-2xl bg-(--au-soft) p-5 sm:p-7">
        <p className="font-semibold">{architecture.boundaryLabel}</p>
        <ol className="mt-4 flex flex-col md:flex-row md:items-stretch">
          {architecture.nodes.map((node, i) => (
            <li key={node.title} className="contents">
              <div className="rounded-lg border border-(--au-line) bg-white p-4 md:flex-1">
                <p className="font-semibold">{node.title}</p>
                <p className="mt-1 text-sm text-(--au-muted)">{node.text}</p>
              </div>
              {i < connectors.length && (
                <div
                  className="flex shrink-0 items-center gap-3 pl-6 text-sm text-(--au-muted) md:w-28 md:flex-col md:justify-center md:gap-1 md:pl-0"
                  aria-hidden
                >
                  <span className="order-2 md:order-1">{connectors[i]}</span>
                  <span className="order-1 h-8 w-px bg-(--au-ink)/25 md:order-2 md:h-px md:w-full" />
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>

      <dl className="mt-6 grid gap-x-10 gap-y-4 px-5 sm:grid-cols-[auto_1fr] sm:px-7">
        <div>
          <dt className="text-sm text-(--au-muted)">{architecture.outsideTitle}</dt>
          <dd className="mt-1 font-semibold">{architecture.outsideText}</dd>
        </div>
        <div>
          <dt className="text-sm text-(--au-muted)">{architecture.scopesLabel}</dt>
          <dd className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
            {scopes.map((scope) => (
              <code key={scope} className="font-mono text-sm leading-6">
                {scope}
              </code>
            ))}
          </dd>
        </div>
      </dl>
    </>
  );
}
