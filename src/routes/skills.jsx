import { createFileRoute, Link } from "@tanstack/react-router";
import { Icon } from "@/components/site/Icon";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills & Process — Umair Ahmed, Frontend Developer" },
      {
        name: "description",
        content:
          "Umair Ahmed's frontend skills, tools and step-by-step process from Figma design to a live Vercel site.",
      },
      { property: "og:title", content: "Skills & Process — Umair Ahmed" },
      {
        property: "og:description",
        content: "HTML, CSS, JavaScript, React JS, Tailwind CSS, Figma, Git, GitHub and Vercel.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Skills,
});

const STATS = [
  { v: "React JS", l: "Main Framework", tone: "text-secondary-fixed" },
  { v: "Tailwind", l: "Styling of Choice", tone: "text-primary" },
  { v: "Figma", l: "Design & Prototyping", tone: "text-secondary-fixed" },
  { v: "Vercel", l: "Deployment", tone: "text-primary" },
];

const PILLARS = [
  {
    n: "01",
    icon: "code",
    cyan: true,
    glow: "bg-primary/5",
    title: "Frontend Development",
    text: "Building interactive, component-based interfaces with modern JavaScript and React.",
    items: [
      ["HTML5 & CSS3", "Semantic markup and modern, maintainable styles"],
      ["JavaScript (ES6+)", "DOM manipulation, events and API requests"],
      ["React JS", "Components, props, state and hooks"],
      ["Tailwind CSS", "Fast, consistent utility-first styling"],
    ],
    footL: "Focus",
    footR: "Interactive UIs",
  },
  {
    n: "02",
    icon: "palette",
    cyan: false,
    glow: "bg-secondary-fixed/5",
    title: "UI/UX & Responsive Design",
    text: "Clean, intuitive interfaces that adapt to every screen size and follow modern UI/UX principles.",
    items: [
      ["Figma", "Wireframes, layouts and design hand-off"],
      ["Responsive Web Design", "Flexbox, Grid and media queries"],
      ["Visual Hierarchy", "Readable type, spacing and clear calls to action"],
      ["Attention to Detail", "Matching designs closely, pixel by pixel"],
    ],
    footL: "Standard",
    footR: "Mobile to Desktop",
  },
  {
    n: "03",
    icon: "terminal",
    cyan: true,
    glow: "bg-primary/10",
    title: "Tools & Workflow",
    text: "A professional workflow for tracking changes, collaborating and shipping projects live.",
    items: [
      ["Git & GitHub", "Version control and public code repositories"],
      ["Vercel", "Deploying projects to live URLs"],
      ["WordPress", "Currently learning custom theme development"],
      ["Soft Skills", "Problem-solving, quick learning, time management"],
    ],
    footL: "Workflow",
    footR: "Code to Live Site",
  },
];

const PHASES = [
  {
    n: "01",
    word: "One",
    title: "Understand",
    text: "Learn what the website or app needs to do, who will use it and what pages and features it needs.",
    tags: ["Goals", "Pages & Features", "References"],
    out: "A clear list of pages and features",
  },
  {
    n: "02",
    word: "Two",
    title: "Design in Figma",
    text: "Plan the layout and look in Figma — or work from your existing design — before writing code.",
    tags: ["Wireframes", "Layout", "Responsive Plan"],
    out: "Approved design to build from",
  },
  {
    n: "03",
    word: "Three",
    title: "Build",
    text: "Turn the design into clean HTML, CSS, JavaScript or React components styled with Tailwind CSS.",
    tags: ["React JS", "Tailwind CSS", "JavaScript"],
    out: "Working site with reusable components",
  },
  {
    n: "04",
    word: "Four",
    title: "Test & Refine",
    text: "Check every page on phones, tablets and desktops, fix layout issues and polish the interactions.",
    tags: ["Responsive Testing", "Bug Fixes", "Polish"],
    out: "A site that works on every screen",
  },
  {
    n: "05",
    word: "Five",
    title: "Deploy",
    text: "Push the code to GitHub and deploy it on Vercel so it's live and easy to update.",
    tags: ["Git & GitHub", "Vercel", "Live URL"],
    out: "Live website + GitHub repository",
  },
];

const TOOLS = [
  {
    ab: "Re",
    name: "React JS",
    badge: "Main Framework",
    text: "Components, props, state and hooks for interactive apps like the Notepad app.",
    k: "Used in",
    v: "Notepad App",
  },
  {
    ab: "Tw",
    name: "Tailwind CSS",
    badge: "Styling",
    text: "Utility-first styling for fast, consistent and responsive interfaces.",
    k: "Used in",
    v: "React projects",
  },
  {
    ab: "Js",
    name: "JavaScript",
    badge: "ES6+",
    text: "DOM manipulation, events, API requests and dynamic rendering.",
    k: "Used in",
    v: "Quiz & Weather",
  },
  {
    ab: "Ht",
    name: "HTML5 & CSS3",
    badge: "Foundations",
    text: "Semantic markup, Flexbox, Grid and media queries for responsive layouts.",
    k: "Used in",
    v: "Website clones",
  },
  {
    ab: "Fg",
    name: "Figma",
    badge: "Design",
    text: "Layouts, wireframes and turning designs into accurate code.",
    k: "Role",
    v: "UI/UX planning",
  },
  {
    ab: "Gt",
    name: "Git & GitHub",
    badge: "Version Control",
    text: "Tracking every change and sharing code in public repositories.",
    k: "Profile",
    v: "7umair-ahmed7",
  },
  {
    ab: "Vc",
    name: "Vercel",
    badge: "Deployment",
    text: "Deploying projects to live URLs, as practiced during the internship.",
    k: "Live projects",
    v: "5",
  },
  {
    ab: "Wp",
    name: "WordPress",
    badge: "Learning",
    text: "Currently learning to build custom WordPress themes for content-driven sites.",
    k: "Status",
    v: "In progress",
  },
];

const ARTIFACTS = [
  {
    icon: "devices",
    tone: "text-primary",
    title: "Responsive Website",
    text: "A site that looks and works great on phones, tablets and desktops.",
    foot: "Tested on every screen",
    footTone: "text-secondary-fixed",
  },
  {
    icon: "code",
    tone: "text-secondary-fixed",
    title: "Clean Source Code",
    text: "Readable, organized code with reusable components that's easy to update later.",
    foot: "Hosted on GitHub",
    footTone: "text-primary",
  },
  {
    icon: "rocket_launch",
    tone: "text-primary",
    title: "Live Deployment",
    text: "Your project deployed online with a live link you can share right away.",
    foot: "Deployed on Vercel",
    footTone: "text-secondary-fixed",
  },
  {
    icon: "forum",
    tone: "text-secondary-fixed",
    title: "Clear Communication",
    text: "Regular updates on progress and quick responses to feedback and changes.",
    foot: "You're always in the loop",
    footTone: "text-primary",
  },
];

function SectionHead({ eyebrow, title, text, cyan }) {
  return (
    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <span
          className={`font-label-sm text-label-sm uppercase tracking-widest ${cyan ? "text-secondary-fixed" : "text-primary"}`}
        >
          {eyebrow}
        </span>
        <h2 className="mt-1 font-headline-md text-headline-md text-on-surface">{title}</h2>
      </div>
      <p className="max-w-md font-body-sm text-body-sm text-on-surface-variant">{text}</p>
    </div>
  );
}

function Skills() {
  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-24 px-6 py-12 md:px-12 md:py-20">
      {/* Hero */}
      <section className="flex max-w-4xl flex-col gap-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-outline-variant/40 bg-surface-container-high px-3 py-1 font-label-sm text-label-sm uppercase tracking-wider text-primary">
            Skills &amp; Process
          </span>
          <span className="font-label-sm text-label-sm text-outline-variant">/</span>
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            Toolkit &amp; Workflow
          </span>
        </div>
        <h1 className="font-headline-lg text-headline-lg-mobile leading-tight tracking-tight text-on-surface md:text-headline-lg">
          The skills, tools and process behind every website I build.
        </h1>
        <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
          From a Figma layout to a live, responsive site on Vercel — here's what I work with and how
          I take a project from idea to launch.
        </p>
        <div className="grid grid-cols-2 gap-4 border-t border-outline-variant/20 pt-6 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.l} className="flex flex-col">
              <span className={`font-headline-sm text-headline-sm ${s.tone}`}>{s.v}</span>
              <span className="font-label-sm text-label-sm text-outline">{s.l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Pillars */}
      <section className="flex flex-col gap-8">
        <SectionHead
          eyebrow="Core Skills"
          title="What I Bring"
          text="Three areas I focus on to build fast, good-looking and responsive websites."
        />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PILLARS.map((p) => (
            <div
              key={p.n}
              className="glass-panel lift-hover relative flex flex-col justify-between overflow-hidden rounded-xl p-8"
            >
              <div
                className={`pointer-events-none absolute top-0 right-0 h-32 w-32 rounded-full blur-2xl ${p.glow}`}
              />
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span
                    className={
                      p.cyan
                        ? "rounded border border-secondary-fixed/30 bg-secondary-fixed/5 px-2.5 py-1 font-label-sm text-label-sm text-secondary-fixed"
                        : "rounded border border-primary/30 bg-primary/5 px-2.5 py-1 font-label-sm text-label-sm text-primary"
                    }
                  >
                    Pillar {p.n}
                  </span>
                  <Icon name={p.icon} className="text-outline" />
                </div>
                <h3 className="mb-3 font-headline-sm text-headline-sm text-on-surface">
                  {p.title}
                </h3>
                <p className="mb-6 font-body-sm text-body-sm text-on-surface-variant">{p.text}</p>
                <ul className="space-y-3 border-t border-outline-variant/20 pt-6">
                  {p.items.map(([t, d]) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <Icon
                        name="check_circle"
                        className={`mt-0.5 text-base ${p.cyan ? "text-primary" : "text-secondary-fixed"}`}
                      />
                      <div className="flex flex-col">
                        <span className="font-label-md text-label-md text-on-surface">{t}</span>
                        <span className="font-body-sm text-body-sm text-outline">{d}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-outline-variant/15 pt-4 font-label-sm text-label-sm text-outline">
                <span>{p.footL}</span>
                <span className={p.cyan ? "text-secondary-fixed" : "text-primary"}>{p.footR}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Phases */}
      <section className="flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">
              How I Work
            </span>
            <h2 className="mt-1 font-headline-md text-headline-md text-on-surface">
              My 5-Step Process
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-secondary-fixed" />
            <span className="font-label-sm text-label-sm text-outline">
              Simple, Clear, Repeatable
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          {PHASES.map((ph, i) => (
            <div
              key={ph.n}
              className="glass-panel rounded-xl p-6 transition-all duration-300 hover:border-primary/50 md:p-8"
            >
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="flex items-center gap-4 lg:col-span-3">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-outline-variant/40 bg-surface-container-high font-label-lg text-label-lg font-bold ${i % 2 ? "text-secondary-fixed" : "text-primary"}`}
                  >
                    {ph.n}
                  </div>
                  <div>
                    <span className="block font-label-sm text-label-sm uppercase tracking-wider text-outline">
                      Phase {ph.word}
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      {ph.title}
                    </h3>
                  </div>
                </div>
                <div className="lg:col-span-6">
                  <p className="mb-3 font-body-md text-body-md text-on-surface-variant">
                    {ph.text}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {ph.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-outline-variant/30 bg-surface-container-high px-2.5 py-1 font-label-sm text-label-sm text-outline"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col justify-center lg:col-span-3 lg:border-l lg:border-outline-variant/20 lg:pl-6">
                  <span className="mb-1 font-label-sm text-label-sm uppercase text-secondary-fixed">
                    Result
                  </span>
                  <span className="font-body-sm text-body-sm font-medium text-on-surface">
                    {ph.out}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tools */}
      <section className="flex flex-col gap-8">
        <SectionHead
          eyebrow="Toolkit"
          title="Tools & Technologies"
          text="The languages, frameworks and tools I use day to day."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLS.map((t, i) => {
            const cyanAb = i % 2 === 0;
            return (
              <div
                key={t.name}
                className="glass-panel lift-hover flex flex-col justify-between rounded-xl p-6"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg border border-outline-variant/30 bg-surface-container-high font-bold ${cyanAb ? "text-secondary-fixed" : "text-primary"}`}
                  >
                    {t.ab}
                  </div>
                  <span
                    className={
                      cyanAb
                        ? "rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-label-sm text-label-sm text-primary"
                        : "rounded-full border border-secondary-fixed/30 bg-secondary-fixed/10 px-2.5 py-0.5 font-label-sm text-label-sm text-secondary-fixed"
                    }
                  >
                    {t.badge}
                  </span>
                </div>
                <div>
                  <h4 className="font-headline-sm text-headline-sm text-on-surface">{t.name}</h4>
                  <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">{t.text}</p>
                </div>
                <div className="mt-4 flex justify-between border-t border-outline-variant/20 pt-3 font-label-sm text-label-sm text-outline">
                  <span>{t.k}</span>
                  <span className="text-on-surface">{t.v}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Artifacts */}
      <section className="flex flex-col gap-8">
        <SectionHead
          cyan
          eyebrow="What You Get"
          title="When We Work Together"
          text="What you can expect at the end of a project."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {ARTIFACTS.map((a) => (
            <div key={a.title} className="glass-panel flex flex-col justify-between rounded-xl p-6">
              <div>
                <div
                  className={`mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-surface-container-high ${a.tone}`}
                >
                  <Icon name={a.icon} />
                </div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface">{a.title}</h4>
                <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">{a.text}</p>
              </div>
              <div className="mt-6 border-t border-outline-variant/20 pt-3">
                <span className={`font-label-sm text-label-sm ${a.footTone}`}>{a.foot}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="glass-panel relative flex flex-col items-center justify-between gap-8 overflow-hidden rounded-2xl p-8 md:flex-row md:p-12">
        <div className="pointer-events-none absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative z-10 max-w-xl">
          <span className="mb-2 block font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">
            Have a project in mind?
          </span>
          <h3 className="font-headline-md text-headline-md text-on-surface">
            Let's build something great together.
          </h3>
          <p className="mt-2 font-body-md text-body-md text-on-surface-variant">
            Open to frontend internships, junior roles and freelance websites — from landing pages
            to React apps.
          </p>
        </div>
        <div className="relative z-10 flex w-full flex-col items-center gap-4 sm:flex-row md:w-auto">
          <Link
            to="/contact"
            className="btn-brand w-full rounded px-6 py-3 text-center font-label-md text-label-md sm:w-auto"
          >
            Contact Me
          </Link>
          <Link
            to="/work"
            className="btn-ghost w-full rounded px-6 py-3 text-center font-label-md text-label-md sm:w-auto"
          >
            See My Projects
          </Link>
        </div>
      </section>
    </div>
  );
}
