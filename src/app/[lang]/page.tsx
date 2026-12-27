import Image from 'next/image';
import { ArrowUpRight, Mail, Plus } from 'lucide-react';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { mailto, profile, projects, type Project } from '../content';
import { Avatar } from '../Avatar';
import { ChatProvider, InlineChat, OpenChatButton } from '../ChatWidget';
import { CopyEmail } from '../CopyEmail';
import { LanguageSwitch } from '../LanguageSwitch';
import { SiteFooter, socials } from '../SiteFooter';

/** The project shown large in the hero: the first one with a real screenshot and a live link. */
const featured = projects.find((p): p is Project & { link: string; screenshot: string } =>
  Boolean(p.screenshot && p.link),
);

const primaryButton =
  'inline-flex h-12 items-center gap-2 rounded-full bg-(--au-blue-deep) px-6 text-[0.95rem] font-semibold text-white transition hover:bg-(--au-blue-darkest)';
const secondaryButton =
  'inline-flex h-12 items-center gap-2 rounded-full border border-(--au-line) bg-white/80 px-6 text-[0.95rem] font-semibold transition hover:bg-white';

const sectionTitle = 'au-display text-4xl font-semibold md:text-5xl';

function hostOf(url: string) {
  return new URL(url).host.replace(/^www\./, '');
}

/** Screenshot of a live site in a browser frame. */
function BrowserFrame({ src, url }: { src: string; url: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-(--au-line) bg-white p-1.5 shadow-[0_1px_2px_rgb(11_18_32/0.04),0_24px_48px_-24px_rgb(11_18_32/0.25)]">
      <div className="flex items-center gap-3 px-2.5 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto max-w-[60%] truncate rounded-md bg-(--au-soft) px-6 py-1 text-center text-xs text-(--au-muted)">
          {url}
        </span>
        <span className="w-[42px]" aria-hidden />
      </div>
      <div className="relative aspect-16/9 overflow-hidden rounded-[10px] bg-(--au-soft)">
        <Image
          src={src}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const nav = [
    { href: '#work', label: dict.nav.work },
    { href: '#process', label: dict.nav.process },
    { href: '#experience', label: dict.nav.experience },
    { href: '#faq', label: dict.nav.faq },
  ];

  return (
    <ChatProvider>
      <header className="sticky top-0 z-40 border-b border-(--au-line) bg-white/70 px-5 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between">
          <a href="#top" className="au-display flex items-center gap-2 text-lg font-semibold">
            <span className="grid size-7 place-items-center rounded-lg bg-(--au-ink) text-xs text-white">
              TS
            </span>
            sprotte.dev
          </a>
          <nav aria-label={dict.nav.label} className="hidden md:block">
            <ul className="flex gap-8 text-sm font-medium text-(--au-ink)/80">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition hover:text-(--au-ink)">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            <LanguageSwitch current={lang} label={dict.languageSwitch} />
            {/* Hidden on phones, where the floating chat button is always in reach. */}
            <OpenChatButton className="hidden h-10 items-center rounded-full bg-(--au-ink) px-4 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-black sm:inline-flex">
              {dict.startProject}
            </OpenChatButton>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative isolate overflow-hidden px-5 pt-16 pb-16 md:pt-24 md:pb-20">
          <div className="au-mesh" aria-hidden>
            <span className="au-mesh-sky" />
            <span className="au-mesh-mint" />
            <span className="au-mesh-apricot" />
          </div>

          <div className="mx-auto max-w-4xl text-center">
            <p className="au-rise flex items-center justify-center gap-3 font-semibold">
              <Avatar size={40} priority />
              {profile.displayName}
            </p>

            <h1
              className="au-rise au-display mt-6 text-[clamp(2.4rem,5.2vw,4.25rem)] leading-[1.05] font-semibold text-balance"
              style={{ animationDelay: '80ms' }}
            >
              {dict.hero.title}
            </h1>

            <p
              className="au-rise mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-(--au-ink)/80 md:text-xl"
              style={{ animationDelay: '160ms' }}
            >
              {dict.hero.intro}
            </p>

            <div
              className="au-rise mt-10 flex flex-wrap justify-center gap-3"
              style={{ animationDelay: '240ms' }}
            >
              <OpenChatButton className={primaryButton}>{dict.startProject}</OpenChatButton>
              <a href="#work" className={secondaryButton}>
                {dict.hero.seeWork}
              </a>
            </div>

            <p
              className="au-rise mt-5 text-sm text-(--au-muted)"
              style={{ animationDelay: '320ms' }}
            >
              {dict.hero.availability}
            </p>
          </div>

          {/* Product-style showcase of a live project, opens the live site. No fade-in: this
              screenshot is the largest contentful paint. */}
          {featured && (
            <a
              href={featured.link}
              target="_blank"
              rel="noreferrer"
              aria-label={dict.hero.visitNewTab(featured.name)}
              className="group mx-auto mt-14 block max-w-5xl rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--au-blue)"
            >
              <BrowserFrame src={featured.screenshot} url={hostOf(featured.link)} />
              <p className="mt-4 flex items-start justify-between gap-4">
                <span className="text-(--au-muted)">
                  <span className="font-semibold text-(--au-ink) decoration-(--au-blue) decoration-2 underline-offset-4 group-hover:underline">
                    {featured.name}
                  </span>{' '}
                  {dict.work.projects[featured.id].tagline}
                </span>
                <ArrowUpRight className="mt-0.5 size-5 shrink-0 transition group-hover:text-(--au-blue)" />
              </p>
            </a>
          )}
        </section>

        {/* Work */}
        <section id="work" className="scroll-mt-16 border-t border-(--au-line) px-5 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className={sectionTitle}>{dict.work.title}</h2>
            <p className="mt-4 max-w-2xl text-lg text-(--au-muted)">{dict.work.text}</p>
            <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
              {projects.map((project) => (
                <article key={project.name} className="group relative">
                  <div className="relative aspect-16/9 overflow-hidden rounded-2xl bg-(--au-soft)">
                    <Image
                      src={project.image}
                      alt={dict.work.imageAlt(project.name)}
                      fill
                      sizes="(min-width: 1200px) 560px, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-5">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="au-display text-2xl font-semibold">
                        {project.link ? (
                          // The link's ::after covers the whole card, so the card is one click target.
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="decoration-(--au-blue) decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0 after:content-['']"
                          >
                            {project.name}
                          </a>
                        ) : (
                          project.name
                        )}
                      </h3>
                      {project.link && (
                        <ArrowUpRight
                          aria-hidden
                          className="mt-1.5 size-5 shrink-0 transition group-hover:text-(--au-blue)"
                        />
                      )}
                    </div>
                    <p className="mt-1 font-medium">{dict.work.projects[project.id].tagline}</p>
                    <p className="mt-3 leading-relaxed text-(--au-muted)">
                      {dict.work.projects[project.id].description}
                    </p>
                    <p className="mt-3 text-sm text-(--au-muted)">{project.stack.join(', ')}</p>
                    <p className="mt-1 text-sm text-(--au-muted)">
                      {project.link
                        ? hostOf(project.link)
                        : project.own
                          ? dict.work.privateOwnProject
                          : dict.work.privateProject}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="scroll-mt-16 bg-(--au-soft) px-5 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className={sectionTitle}>{dict.process.title}</h2>
            <ol className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-3">
              {dict.process.steps.map((step, i) => (
                <li key={step.title}>
                  <h3 className="au-display text-2xl font-semibold">
                    <span className="text-(--au-blue)">{i + 1}.</span> {step.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-(--au-muted)">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* About */}
        <section id="experience" className="scroll-mt-16 px-5 py-20 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-12 lg:grid-cols-[2fr_3fr]">
            <div>
              <h2 className={sectionTitle}>{dict.about.title}</h2>
              <p className="mt-5 leading-relaxed">{dict.about.bio}</p>
              <p className="mt-4 leading-relaxed">{dict.about.intro}</p>
              <p className="mt-4 leading-relaxed">
                {dict.about.stack}: {profile.stack.join(', ')}
              </p>
              <ul className="mt-6 flex gap-6">
                {socials.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 py-1 font-semibold transition hover:text-(--au-blue-deep)"
                    >
                      <Icon className="size-4.5" /> {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <ul className="divide-y divide-(--au-line)">
              {dict.about.experiences.map((exp) => (
                <li
                  key={exp.title + exp.company}
                  className="grid gap-x-6 gap-y-1 py-7 first:pt-0 last:pb-0 sm:grid-cols-[8rem_1fr] lg:first:pt-2"
                >
                  <p className="text-sm leading-7 text-(--au-muted) tabular-nums">{exp.period}</p>
                  <div>
                    <h3 className="text-lg leading-7 font-semibold">{exp.title}</h3>
                    <p>{exp.company}</p>
                    <p className="mt-2 leading-relaxed text-(--au-muted)">{exp.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-16 border-t border-(--au-line) px-5 py-20 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 lg:grid-cols-[2fr_3fr]">
            <h2 className={`${sectionTitle} text-balance`}>{dict.faq.title}</h2>
            <div className="divide-y divide-(--au-line)">
              {dict.faq.items.map((faq) => (
                <details key={faq.q}>
                  <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-lg font-semibold">
                    {faq.q}
                    <Plus className="au-faq-icon size-5 shrink-0 text-(--au-muted) transition-transform duration-300" />
                  </summary>
                  <p className="-mt-1 pr-11 pb-6 leading-relaxed text-(--au-muted)">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA with the inline chat */}
        <section id="contact" className="scroll-mt-20 px-5 pb-24">
          <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#e6f3ff_0%,#e9f9f2_55%,#fff1e4_100%)] px-6 py-14 md:px-14 md:py-16">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <h2 className={`${sectionTitle} leading-tight text-balance`}>
                  {dict.contact.title}
                </h2>
                <p className="mt-5 max-w-md text-lg text-(--au-ink)/80">{dict.contact.text}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={mailto()}
                    className="inline-flex items-center gap-2 font-semibold hover:text-(--au-blue-deep)"
                  >
                    <Mail className="size-4.5" />
                    {profile.email}
                  </a>
                  <CopyEmail />
                </div>
              </div>
              <InlineChat />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
      {/* Lets the footer links scroll clear of the floating chat button. */}
      <div className="h-16" aria-hidden />
    </ChatProvider>
  );
}
