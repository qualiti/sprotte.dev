import Image from 'next/image';
import { ArrowUpRight, Mail, Plus } from 'lucide-react';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import { getDictionary, type Dictionary } from '@/i18n/dictionaries';
import { cases, mailto, products, profile, projects, type Project } from '../content';
import { Avatar } from '../Avatar';
import { ChatProvider, InlineChat, OpenChatButton, TopicPicker } from '../ChatWidget';
import { CopyEmail } from '../CopyEmail';
import { JsonLd } from '../JsonLd';
import { LanguageSwitch } from '../LanguageSwitch';
import { SiteFooter, socials } from '../SiteFooter';

const primaryButton =
  'inline-flex h-12 items-center gap-2 rounded-full bg-(--au-blue-deep) px-6 text-[0.95rem] font-semibold text-white transition hover:bg-(--au-blue-darkest)';

const sectionTitle = 'au-display text-4xl font-semibold md:text-5xl';

/** The project's name. A link's ::after covers the whole card or row, so it is one click target. */
function ProjectName({ project }: { project: Project }) {
  if (!project.link) return project.name;
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noreferrer"
      className="after:absolute after:inset-0 after:rounded-2xl after:content-['']"
    >
      {project.name}
    </a>
  );
}

/** Large card for the products that lead the page. */
function ProductCard({ project, dict }: { project: Project; dict: Dictionary }) {
  const copy = dict.projects.items[project.id];
  return (
    <li className={`relative ${project.link ? 'group' : ''}`}>
      <div className="relative aspect-3/2 overflow-hidden rounded-3xl bg-(--au-soft)">
        <Image
          src={project.image}
          alt=""
          fill
          sizes="(min-width: 1200px) 548px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <h3 className="au-display mt-6 flex items-center gap-2 text-3xl leading-tight font-semibold">
        <ProjectName project={project} />
        {project.link && (
          <ArrowUpRight
            aria-hidden
            className="size-6 text-(--au-muted) transition group-hover:text-(--au-blue-deep)"
          />
        )}
      </h3>
      <p className="mt-2 text-lg leading-snug text-pretty">{copy.tagline}</p>
      <p className="mt-3 leading-relaxed text-pretty text-(--au-muted)">
        {copy.description}
        {!project.link && ` ${dict.projects.notPublic}.`}
      </p>
    </li>
  );
}

/** One row per project, so the list stays quieter than the products and the client work above it. */
function ProjectRow({ project, dict }: { project: Project; dict: Dictionary }) {
  const copy = dict.projects.items[project.id];
  return (
    <li className="py-2">
      <div
        className={`relative -mx-4 grid grid-cols-[5.5rem_1fr_1.25rem] gap-x-4 gap-y-3 rounded-2xl p-4 sm:grid-cols-[10rem_1fr_1.25rem] sm:grid-rows-[auto_1fr] sm:gap-x-8 sm:gap-y-2 lg:grid-cols-[10rem_2fr_3fr_1.25rem] lg:grid-rows-1 ${
          project.link ? 'group transition hover:bg-(--au-soft)' : ''
        }`}
      >
        <div className="relative aspect-4/3 self-start overflow-hidden rounded-xl bg-(--au-soft) sm:row-span-2 lg:row-span-1">
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(min-width: 640px) 160px, 88px"
            className="object-cover"
          />
        </div>
        <div>
          <h3 className="au-display text-xl leading-tight font-semibold">
            <ProjectName project={project} />
          </h3>
          <p className="mt-1 leading-snug text-pretty">{copy.tagline}</p>
        </div>
        <p className="col-span-full row-start-2 leading-relaxed text-pretty text-(--au-muted) sm:col-span-1 sm:col-start-2 lg:col-start-3 lg:row-start-1">
          {copy.description}
          {!project.link && ` ${dict.projects.notPublic}.`}
        </p>
        {project.link && (
          <ArrowUpRight
            aria-hidden
            className="col-start-3 row-start-1 size-5 text-(--au-muted) transition group-hover:text-(--au-blue-deep) lg:col-start-4"
          />
        )}
      </div>
    </li>
  );
}

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const nav = [
    { href: '#products', label: dict.nav.products },
    { href: '#work', label: dict.nav.work },
    { href: '#process', label: dict.nav.process },
    { href: '#experience', label: dict.nav.experience },
    { href: '#faq', label: dict.nav.faq },
  ];

  return (
    <ChatProvider>
      <JsonLd lang={lang} />
      <header className="sticky top-0 z-40 border-b border-(--au-line) bg-white/70 px-5 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between">
          <a href="#top" className="au-display flex items-center gap-2 text-lg font-semibold">
            <span className="grid size-7 place-items-center rounded-lg bg-(--au-ink) text-xs text-white">
              TS
            </span>
            sprotte.dev
          </a>
          <nav aria-label={dict.nav.label} className="hidden md:block">
            <ul className="flex gap-6 text-sm font-medium whitespace-nowrap text-(--au-ink)/80 lg:gap-8">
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
            {/* Hidden on phones and next to the menu on tablets, where space is short. The floating
                chat button is always in reach. */}
            <OpenChatButton className="hidden h-10 items-center rounded-full bg-(--au-ink) px-4 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-black sm:inline-flex md:hidden lg:inline-flex">
              {dict.describeWorkflow}
            </OpenChatButton>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative isolate overflow-hidden px-5 pt-12 pb-16 md:pt-24 md:pb-20">
          <div className="au-mesh" aria-hidden>
            <span className="au-mesh-sky" />
            <span className="au-mesh-mint" />
            <span className="au-mesh-apricot" />
          </div>

          <div className="mx-auto grid max-w-6xl items-center gap-x-14 gap-y-14 lg:grid-cols-[7fr_5fr]">
            <div>
              <p className="flex items-center gap-3">
                <Avatar size={48} priority />
                <span className="leading-snug">
                  <span className="block font-semibold">{profile.displayName}</span>
                  <span className="block text-(--au-ink)/80">{dict.hero.role}</span>
                </span>
              </p>

              {/* No fade-in: this headline is the largest contentful paint. */}
              <h1 className="au-display mt-7 text-[clamp(2.2rem,4.6vw,3.75rem)] leading-[1.06] font-semibold text-balance">
                {dict.hero.title}
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-(--au-ink)/80 md:text-xl">
                {dict.hero.intro}
              </p>

              <div className="mt-9">
                <OpenChatButton className={primaryButton}>{dict.describeWorkflow}</OpenChatButton>
              </div>

              <p className="mt-5 text-(--au-ink)/80">
                {dict.hero.orEmail}{' '}
                <a
                  href={mailto()}
                  className="font-semibold text-(--au-ink) underline decoration-(--au-blue) underline-offset-4 hover:text-(--au-blue-deep)"
                >
                  {profile.email}
                </a>
              </p>
            </div>

            <TopicPicker />
          </div>
        </section>

        {/* Own products */}
        <section
          id="products"
          className="scroll-mt-16 border-t border-(--au-line) px-5 py-16 md:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <h2 className={sectionTitle}>{dict.projects.productsTitle}</h2>
            <ul className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2 md:gap-y-16 lg:gap-x-14">
              {products.map((project) => (
                <ProductCard key={project.id} project={project} dict={dict} />
              ))}
            </ul>
          </div>
        </section>

        {/* Client work */}
        <section id="work" className="scroll-mt-16 border-t border-(--au-line) px-5 py-16 md:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className={sectionTitle}>{dict.work.title}</h2>
            <div className="mt-12 space-y-16 md:space-y-20">
              {cases.map((project) => {
                const copy = dict.work.cases[project.id];
                return (
                  <article
                    key={project.id}
                    className="grid items-start gap-x-10 gap-y-7 md:grid-cols-[2fr_3fr] lg:items-center lg:grid-cols-2 lg:gap-x-14"
                  >
                    <div className="relative aspect-3/2 overflow-hidden rounded-3xl bg-(--au-soft)">
                      <Image
                        src={project.image}
                        alt={dict.work.imageAlt(project.name)}
                        fill
                        sizes="(min-width: 1200px) 548px, (min-width: 1024px) 50vw, (min-width: 768px) 40vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="au-display text-3xl leading-tight font-semibold text-balance">
                        {copy.title}
                      </h3>
                      <p className="mt-2 text-(--au-muted)">{copy.client}</p>
                      <dl className="mt-6 space-y-4 leading-relaxed">
                        {(['problem', 'solution', 'result'] as const).map((part) => (
                          <div key={part} className="grid gap-x-4 sm:grid-cols-[6rem_1fr]">
                            <dt className="font-semibold">{dict.work[part]}</dt>
                            <dd
                              className={`text-pretty ${part === 'result' ? 'font-medium' : 'text-(--au-muted)'}`}
                            >
                              {copy[part]}
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <p className="mt-6 text-sm text-(--au-muted)">
                        {project.name}: {project.stack.join(', ')}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="scroll-mt-16 bg-(--au-soft) px-5 py-16 md:py-24">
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

        {/* More projects */}
        <section id="projects" className="scroll-mt-16 px-5 py-16 md:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className={sectionTitle}>{dict.projects.moreTitle}</h2>
            <ul className="mt-6 divide-y divide-(--au-line)">
              {projects.map((project) => (
                <ProjectRow key={project.id} project={project} dict={dict} />
              ))}
            </ul>
          </div>
        </section>

        {/* About */}
        <section
          id="experience"
          className="scroll-mt-16 border-t border-(--au-line) px-5 py-16 md:py-24"
        >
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
        <section id="faq" className="scroll-mt-16 border-t border-(--au-line) px-5 py-16 md:py-24">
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
