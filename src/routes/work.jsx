import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Icon } from "@/components/site/Icon";
import { PROFILE, WORK_FILTERS, WORK_PROJECTS } from "@/data/portfolio";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Projects — Umair Ahmed, Web Developer" },
      {
        name: "description",
        content:
          "WordPress websites, custom themes, React JS and JavaScript apps, and responsive builds by Umair Ahmed — with live demos, screenshots, and source code.",
      },
      { property: "og:title", content: "Projects — Umair Ahmed" },
      {
        property: "og:description",
        content:
          "Waiwant Restaurant WordPress site, B-Writes custom theme, UrbanWear Hub, Notepad React App, and responsive web projects.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Work,
});

function Work() {
  const [filter, setFilter] = useState("all");
  const projects =
    filter === "all" ? WORK_PROJECTS : WORK_PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-16 px-6 py-12 md:px-12 md:py-16">
      {/* Hero */}
      <section className="max-w-4xl space-y-6">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-outline-variant/30 bg-surface-container-low px-3.5 py-1.5 font-label-sm text-label-sm text-primary">
          <Icon name="terminal" className="text-[14px]" />
          <span>PROJECTS // 2025 – 2026</span>
        </div>
        <h1 className="font-headline-lg text-headline-lg-mobile tracking-tight text-on-surface sm:text-headline-lg md:text-[56px] md:leading-[62px]">
          Projects &amp; Builds
        </h1>
        <p className="max-w-3xl font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
          WordPress websites and custom themes, React and JavaScript apps, and responsive web
          builds from my internships at Innova Corex Institute and Ezitech Institute — complete
          with live demos, UI screenshots, and GitHub source code.
        </p>
      </section>

      {/* Filters */}
      <section
        aria-label="Filter projects"
        className="flex flex-wrap items-center gap-2.5 border-b border-outline-variant/20 pt-2 pb-6"
      >
        {WORK_FILTERS.map((f) => {
          const active = filter === f.id;
          const count =
            f.id === "all"
              ? WORK_PROJECTS.length
              : WORK_PROJECTS.filter((p) => p.category === f.id).length;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={
                active
                  ? "glow-cyan flex items-center gap-2 rounded-full border border-secondary-fixed/40 bg-secondary-fixed/15 px-4 py-2 font-label-md text-label-md text-secondary-fixed transition-all duration-200"
                  : "rounded-full border border-outline-variant/30 bg-surface-container-low px-4 py-2 font-label-md text-label-md text-on-surface-variant transition-all duration-200 hover:border-primary/40 hover:text-primary"
              }
            >
              {active && <span className="h-1.5 w-1.5 rounded-full bg-secondary-fixed" />}
              {f.label} ({count})
            </button>
          );
        })}
      </section>

      {/* Grid */}
      <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.title}
            className="glass-card lift-hover group flex flex-col justify-between rounded-xl p-6 md:p-8"
          >
            <div className="space-y-6">
              <div className="relative h-64 w-full overflow-hidden rounded-lg border border-outline-variant/30 bg-surface-container-lowest transition-colors group-hover:border-primary/30 sm:h-72">
                <img
                  src={p.image}
                  alt={`${p.title} screenshot`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full border border-outline-variant/40 bg-surface-container-lowest/80 px-3 py-1 font-label-sm text-label-sm text-secondary-fixed backdrop-blur-md">
                  <Icon name={p.badgeIcon} className="text-[13px]" />
                  {p.badge}
                </div>
                <div className="absolute bottom-3 left-3 rounded border border-veil/10 bg-surface/90 px-2.5 py-1 font-label-sm text-label-sm text-on-surface-variant">
                  {p.categoryLabel}
                </div>
              </div>
              {p.screenshots && (
                <div className="grid grid-cols-4 gap-2">
                  {p.screenshots.map((shot) => (
                    <a
                      key={shot.label}
                      href={shot.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Open ${shot.label} screenshot`}
                      className="group/shot overflow-hidden rounded border border-outline-variant/30 bg-surface-container-lowest transition-colors hover:border-primary/50"
                    >
                      <img
                        src={shot.src}
                        alt={`${p.title} — ${shot.label}`}
                        loading="lazy"
                        className="h-14 w-full object-cover object-top transition-transform duration-300 group-hover/shot:scale-105"
                      />
                    </a>
                  ))}
                </div>
              )}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4 font-label-sm text-label-sm uppercase text-on-surface-variant">
                  <span>{p.context}</span>
                  {p.year && <span className="shrink-0">{p.year}</span>}
                </div>
                <h2 className="flex items-center justify-between gap-4 font-headline-sm text-headline-sm text-on-surface transition-colors group-hover:text-primary">
                  {p.title}
                  <Icon
                    name="north_east"
                    className="text-[20px] text-on-surface-variant transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                  />
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">{p.summary}</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-1 font-label-sm text-label-sm">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded border border-outline-variant/20 bg-surface-container px-2.5 py-1 text-on-surface-variant"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between gap-4 border-t border-outline-variant/20 pt-6">
              {p.repo ? (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 font-body-sm text-body-sm text-outline hover:text-on-surface"
                >
                  <Icon name="code" className="text-[16px]" />
                  View Code
                </a>
              ) : (
                <span className="flex items-center gap-1 font-body-sm text-body-sm text-outline">
                  <Icon name="photo_library" className="text-[16px]" />
                  4 Page Screenshots
                </span>
              )}
              {p.live ? (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 font-label-md text-label-md text-primary hover:text-secondary-fixed"
                >
                  Live Demo
                  <Icon name="arrow_forward" className="text-[16px]" />
                </a>
              ) : p.driveUrl ? (
                <a
                  href={p.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 font-label-md text-label-md text-primary hover:text-secondary-fixed"
                >
                  View Screenshots
                  <Icon name="arrow_forward" className="text-[16px]" />
                </a>
              ) : (
                <span className="font-label-sm text-label-sm text-outline">Code only</span>
              )}
            </div>
          </article>
        ))}
      </section>

      {/* What I learned */}
      <section className="relative overflow-hidden rounded-xl border border-outline-variant/30 bg-surface-container-low/60 p-8 md:p-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-label-sm text-label-sm uppercase text-secondary-fixed">
              <Icon name="insights" className="text-[16px]" />
              Behind the Builds
            </div>
            <h3 className="font-headline-md text-headline-md text-on-surface">
              Built from design to deployment across CMS &amp; frontend stacks.
            </h3>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-lg border border-outline-variant/30 bg-surface-container p-4">
                <div className="font-headline-md text-headline-md text-primary">
                  {WORK_PROJECTS.filter((p) => p.live).length}
                </div>
                <div className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                  Projects deployed live on Vercel
                </div>
              </div>
              <div className="rounded-lg border border-outline-variant/30 bg-surface-container p-4">
                <div className="font-headline-md text-headline-md text-secondary-fixed">
                  {WORK_PROJECTS.length}
                </div>
                <div className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                  Featured web &amp; CMS builds
                </div>
              </div>
            </div>
          </div>
          <div className="mx-auto hidden h-full w-px bg-outline-variant/30 lg:col-span-1 lg:block" />
          <div className="space-y-4 lg:col-span-6">
            {[
              [
                "WordPress & Figma-to-Site builds",
                "Designing complete restaurant and e-commerce UIs in Figma and building multi-page WordPress sites and custom themes.",
              ],
              [
                "React state & interactive JS apps",
                "Managing dynamic UI updates with React hooks in the Notepad app and fetching live REST APIs in the Weather app.",
              ],
              [
                "Responsive layouts across devices",
                "Crafting mobile-friendly storefronts and website clones with Elementor, Tailwind CSS, Flexbox, and Grid.",
              ],
            ].map(([t, d]) => (
              <div key={t} className="flex items-start gap-3">
                <Icon name="check_circle" className="mt-0.5 text-[20px] text-primary" />
                <div>
                  <div className="font-label-lg text-label-lg text-on-surface">{t}</div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative flex flex-col items-center justify-between gap-8 rounded-xl border border-primary/30 bg-gradient-to-b from-surface-container to-surface-container-lowest p-8 md:flex-row md:p-12">
        <div className="max-w-xl space-y-3 text-center md:text-left">
          <div className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">
            Work With Me
          </div>
          <h3 className="font-headline-md text-headline-md text-on-surface">Like what you see?</h3>
          <p className="font-body-md text-body-md text-on-surface-variant">
            I'm open to web developer roles, internships, and freelance WordPress, Shopify, or React
            projects.
          </p>
        </div>
        <div className="flex w-full flex-col items-center gap-4 sm:flex-row md:w-auto">
          <Link
            to="/contact"
            className="btn-brand w-full rounded-lg px-6 py-3.5 text-center font-label-md text-label-md sm:w-auto"
          >
            Get in Touch
          </Link>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost w-full rounded-lg px-6 py-3.5 text-center font-label-md text-label-md sm:w-auto"
          >
            View GitHub
          </a>
        </div>
      </section>
    </div>
  );
}