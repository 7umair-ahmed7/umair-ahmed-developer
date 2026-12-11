import { createFileRoute, Link } from "@tanstack/react-router";
import { Icon } from "@/components/site/Icon";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  PROFILE,
  SKILL_GROUPS,
  WORK_PROJECTS,
} from "@/data/portfolio";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Umair Ahmed — Web Developer from Sialkot" },
      {
        name: "description",
        content:
          "Umair Ahmed's background: web development internships in WordPress and Frontend, education, certifications, and skills in WordPress, Shopify, and React JS.",
      },
      { property: "og:title", content: "About Umair Ahmed — Web Developer" },
      {
        property: "og:description",
        content:
          "Web developer skilled in WordPress, Shopify, React JS, Tailwind CSS, JavaScript, and Figma.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: PROFILE.avatar },
      { name: "twitter:image", content: PROFILE.avatar },
    ],
  }),
  component: About,
});

const PRINCIPLES = [
  {
    icon: "devices",
    tone: "text-primary",
    n: "01",
    title: "Responsive by Default",
    text: "Every page is built to adapt — Flexbox, Grid, and media queries so layouts work seamlessly on any screen size.",
    foot: "Mobile to Desktop",
  },
  {
    icon: "palette",
    tone: "text-secondary-fixed",
    n: "02",
    title: "Modern UI/UX Principles",
    text: "Clear hierarchy, readable typography, and intuitive interactions planned in Figma before writing code.",
    foot: "Design in Figma",
  },
  {
    icon: "account_tree",
    tone: "text-tertiary",
    n: "03",
    title: "Clean, Versioned Code",
    text: "Reusable React components, semantic markup, and every change tracked cleanly with Git and GitHub.",
    foot: "Git & GitHub",
  },
  {
    icon: "school",
    tone: "text-primary-container",
    n: "04",
    title: "CMS & E-Commerce Ready",
    text: "Building custom WordPress themes, WooCommerce stores, and tailored Shopify sections for dynamic, scalable websites.",
    foot: "WordPress & Shopify",
  },
];

function Eyebrow({ children }) {
  return (
    <span className="mb-2 block font-label-md text-label-md uppercase tracking-widest text-secondary-fixed">
      {children}
    </span>
  );
}

function About() {
  const exp = EXPERIENCE[0];
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="mesh-glow pointer-events-none absolute top-0 left-1/2 -z-10 h-[700px] w-full max-w-[1440px] -translate-x-1/2"
      />

      {/* HERO */}
      <section className="mx-auto max-w-[1440px] px-6 pt-16 pb-16 md:px-12 md:pt-24">
        <div className="max-w-5xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-outline-variant/40 bg-surface-container-high px-3 py-1">
            <Icon name="terminal" className="text-[14px] text-primary" />
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary">
              Web Developer · WordPress · Shopify · React JS · Figma
            </span>
          </div>
          <h1 className="mb-8 font-headline-lg text-headline-lg-mobile tracking-tight text-on-surface sm:text-headline-lg md:font-display md:text-display">
            Turning designs into responsive websites &amp; online stores.
          </h1>
          <p className="max-w-2xl font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
            I'm Umair Ahmed, a web developer from Sialkot, Pakistan with 1+ year of hands-on experience building WordPress sites, Shopify storefronts, and modern React web applications.
          </p>
        </div>
      </section>

      {/* BIO */}
      <section className="mx-auto max-w-[1440px] px-6 py-12 md:px-12">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="glass-panel relative flex flex-col justify-between overflow-hidden rounded-xl p-8 md:p-12 lg:col-span-7">
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
            <div className="space-y-6">
              <span className="block font-label-md text-label-md uppercase tracking-widest text-secondary-fixed">
                01 // Profile
              </span>
              <h2 className="font-headline-md text-headline-md text-on-surface">About Me</h2>
              <div className="space-y-4 font-body-md text-body-md leading-relaxed text-on-surface-variant">
                <p>
                  I'm a web developer skilled in HTML5, CSS3, Tailwind CSS, JavaScript, React JS, WordPress, Shopify, and Figma — with a strong focus on responsive web design and modern UI/UX principles.
                </p>
                <p>
                  I completed remote internships in frontend and WordPress development at{" "}
                  <strong className="font-medium text-on-surface">Ezitech Institute</strong> and{" "}
                  <strong className="font-medium text-on-surface">Innova Corex Institute</strong>, where I built custom WordPress themes, e-commerce storefronts, and responsive web applications deployed via Vercel and shared hosting.
                </p>
                <p>
                  Currently pursuing a{" "}
                  <strong className="font-medium text-on-surface">BS in Computer Science at UMT Sialkot</strong>, I enjoy converting Figma wireframes into clean, maintainable websites and helping businesses establish a strong online presence.
                </p>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-outline-variant/30 pt-8">
              <div>
                <div className="font-headline-sm text-headline-sm text-primary">
                  {WORK_PROJECTS.length}+
                </div>
                <div className="font-label-sm text-label-sm text-on-surface-variant">
                  Projects Built
                </div>
              </div>
              <div>
                <div className="font-headline-sm text-headline-sm text-secondary-fixed">1+ yr</div>
                <div className="font-label-sm text-label-sm text-on-surface-variant">
                  Hands-On Exp.
                </div>
              </div>
              <div>
                <div className="font-headline-sm text-headline-sm text-on-surface">87.7%</div>
                <div className="font-label-sm text-label-sm text-on-surface-variant">
                  Intermediate (CS)
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="glass-panel group overflow-hidden rounded-xl p-3">
              <div className="relative h-[340px] w-full overflow-hidden rounded-lg bg-surface-container-high">
                <img
                  src={PROFILE.avatar}
                  alt={`Profile picture of ${PROFILE.name}`}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-90" />
                <div className="absolute right-4 bottom-4 left-4">
                  <span className="mb-1 block font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">
                    Based in {PROFILE.location}
                  </span>
                  <p className="font-headline-sm text-headline-sm text-on-surface">
                    {PROFILE.name}
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {PROFILE.role}
                  </p>
                </div>
              </div>
              <div className="mt-3 space-y-3 border-t border-veil/5 p-4 font-label-md text-label-md text-on-surface-variant">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-outline">Focus</span>
                  <span className="text-right text-on-surface">WordPress, Shopify, React JS</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-outline">GitHub</span>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-right text-on-surface hover:text-primary"
                  >
                    {PROFILE.github}
                  </a>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-outline">Status</span>
                  <span className="text-right text-secondary-fixed">Open to Work</span>
                </div>
              </div>
            </div>
            <div className="glass-panel rounded-xl p-6">
              <div className="mb-3 flex items-center gap-2 font-label-lg text-label-lg text-on-surface">
                <Icon name="translate" className="text-[18px] text-primary" /> Languages
              </div>
              <div className="flex flex-wrap gap-3">
                {LANGUAGES.map((l) => (
                  <span
                    key={l.name}
                    className="rounded-full border border-outline-variant/30 bg-surface-container px-3 py-1 font-label-md text-label-md text-on-surface-variant"
                  >
                    {l.name} <span className="text-outline">— {l.level}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 md:px-12">
        <div className="mb-12 flex flex-col justify-between md:flex-row md:items-end">
          <div>
            <Eyebrow>02 // Approach</Eyebrow>
            <h2 className="font-headline-lg text-headline-lg-mobile text-on-surface md:text-headline-lg">
              What I Care About
            </h2>
          </div>
          <p className="mt-4 max-w-md font-body-md text-body-md text-on-surface-variant md:mt-0">
            The habits I bring to every website, store, and web app.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((p) => (
            <div
              key={p.n}
              className="glass-panel lift-hover flex h-full flex-col justify-between rounded-xl p-6"
            >
              <div>
                <div
                  className={`mb-6 flex h-12 w-12 items-center justify-center rounded-lg border border-outline-variant/40 bg-surface-container-high ${p.tone}`}
                >
                  <Icon name={p.icon} />
                </div>
                <span className="mb-2 block font-label-sm text-label-sm uppercase tracking-wider text-outline">
                  Principle {p.n}
                </span>
                <h3 className="mb-3 font-headline-sm text-headline-sm text-on-surface">
                  {p.title}
                </h3>
                <p className="font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
                  {p.text}
                </p>
              </div>
              <div
                className={`mt-6 flex items-center gap-2 border-t border-veil/5 pt-6 font-label-sm text-label-sm ${p.tone}`}
              >
                <span>{p.foot}</span>
                <Icon name="arrow_forward" className="text-[14px]" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 md:px-12">
        <Eyebrow>03 // Track Record</Eyebrow>
        <h2 className="mb-12 font-headline-lg text-headline-lg-mobile text-on-surface md:text-headline-lg">
          Experience &amp; Education
        </h2>
        <div className="relative space-y-12 border-l border-outline-variant/40 pl-6 md:pl-10">
          <div className="group relative">
            <div className="absolute top-1.5 -left-[33px] h-4 w-4 rounded-full border-2 border-primary bg-surface transition-all duration-300 group-hover:bg-primary group-hover:dot-glow-violet md:-left-[49px]" />
            <div className="glass-panel rounded-xl p-6 md:p-8">
              <div className="mb-4 flex flex-col justify-between gap-2 md:flex-row md:items-center">
                <div>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">
                    {exp.years}
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">{exp.title}</h3>
                  <p className="font-body-md text-body-md text-primary">{exp.company}</p>
                </div>
                <div className="self-start rounded border border-outline-variant/30 bg-surface-container px-3 py-1 font-label-sm text-label-sm text-on-surface-variant md:self-auto">
                  {exp.place}
                </div>
              </div>
              <ul className="mb-4 space-y-2">
                {exp.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 font-body-md text-body-md leading-relaxed text-on-surface-variant"
                  >
                    <Icon name="check_circle" className="mt-1 text-[16px] text-primary" />
                    {pt}
                  </li>
                ))}
              </ul>
              <p className="mb-3 font-body-sm text-body-sm text-on-surface-variant">
                Featured projects across WordPress, Shopify, and React —{" "}
                <Link to="/work" className="text-primary hover:text-secondary-fixed">
                  see them on the Work page
                </Link>
                .
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {exp.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded bg-surface px-2.5 py-1 font-label-sm text-label-sm text-outline"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
          {EDUCATION.map((e) => (
            <div key={e.title} className="group relative">
              <div className="absolute top-1.5 -left-[33px] h-4 w-4 rounded-full border-2 border-outline bg-surface transition-all duration-300 group-hover:border-secondary-fixed group-hover:bg-secondary-fixed group-hover:dot-glow-cyan md:-left-[49px]" />
              <div className="glass-panel rounded-xl p-6 md:p-8">
                <div className="flex flex-col justify-between gap-2 md:flex-row md:items-center">
                  <div>
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline">
                      {e.year}
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">{e.title}</h3>
                    <p className="font-body-md text-body-md text-primary">{e.school}</p>
                  </div>
                  <div className="self-start rounded border border-secondary-fixed/30 bg-secondary-fixed/10 px-3 py-1 font-label-sm text-label-sm text-secondary-fixed md:self-auto">
                    {e.score}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS & RESUME */}
      <section id="resume" className="mx-auto max-w-[1440px] scroll-mt-24 px-6 py-16 md:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <Eyebrow>04 // Toolkit</Eyebrow>
              <h2 className="font-headline-lg text-headline-lg-mobile text-on-surface md:text-headline-lg">
                Skills &amp; Certifications
              </h2>
            </div>
            <div className="space-y-4">
              {SKILL_GROUPS.map((g, i) => (
                <div
                  key={g.title}
                  className="glass-panel lift-hover flex items-start gap-4 rounded-xl p-5"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-outline-variant/40 bg-surface-container-high ${i % 2 ? "text-secondary-fixed" : "text-primary"}`}
                  >
                    <Icon name={g.icon} />
                  </div>
                  <div>
                    <h3 className="font-label-lg text-label-lg text-on-surface">{g.title}</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {g.items.map((it) => (
                        <span
                          key={it}
                          className="rounded bg-surface px-2.5 py-1 font-label-sm text-label-sm text-on-surface-variant"
                        >
                          {it}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
              {CERTIFICATIONS.map((c) => (
                <div key={c.title} className="glass-panel flex items-center gap-4 rounded-xl p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-outline-variant/40 bg-surface-container-high text-tertiary">
                    <Icon name="workspace_premium" />
                  </div>
                  <div>
                    <h3 className="font-label-lg text-label-lg text-on-surface">{c.title}</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {c.issuer} • {c.year}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel glow-violet relative overflow-hidden rounded-xl border-primary/30 p-8 lg:col-span-5">
            <div className="absolute top-0 right-0 p-6 text-outline/30">
              <Icon name="description" className="text-7xl font-light" />
            </div>
            <span className="mb-2 block font-label-sm text-label-sm uppercase tracking-widest text-primary">
              Curriculum Vitae
            </span>
            <h3 className="mb-3 font-headline-md text-headline-md text-on-surface">
              Resume at a Glance
            </h3>
            <p className="mb-6 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
              Want the full resume? Ask by email and I'll send it over.
            </p>
            <div className="mb-6 space-y-2 rounded-lg border border-outline-variant/30 bg-surface-container-lowest p-4 font-label-sm text-label-sm">
              <div className="flex justify-between gap-4 text-outline">
                <span>ROLE</span>
                <span className="text-right text-on-surface">Web Developer</span>
              </div>
              <div className="flex justify-between gap-4 text-outline">
                <span>STACK</span>
                <span className="text-right text-secondary-fixed">
                  WordPress · Shopify · React JS
                </span>
              </div>
              <div className="flex justify-between gap-4 text-outline">
                <span>EXPERIENCE</span>
                <span className="text-right text-on-surface">Ezitech &amp; Innova Corex (2025)</span>
              </div>
              <div className="flex justify-between gap-4 text-outline">
                <span>EDUCATION</span>
                <span className="text-right text-on-surface">BSCS — UMT Sialkot</span>
              </div>
              <div className="flex justify-between gap-4 text-outline">
                <span>LOCATION</span>
                <span className="text-right text-on-surface">Sialkot, Pakistan</span>
              </div>
              <div className="flex justify-between gap-4 text-outline">
                <span>STATUS</span>
                <span className="text-right text-secondary-fixed">Open to Work</span>
              </div>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href={`mailto:${PROFILE.email}?subject=Resume%20request`}
                className="btn-brand flex flex-1 items-center justify-center gap-2 rounded px-4 py-3 font-label-md text-label-md"
              >
                <Icon name="mail" className="text-[18px]" />
                Request Resume
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost flex items-center justify-center gap-2 rounded px-4 py-3 font-label-md text-label-md"
              >
                <Icon name="code" className="text-[18px]" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 md:px-12">
        <div className="glass-panel relative flex flex-col items-center justify-between gap-8 overflow-hidden rounded-2xl border-outline-variant/40 p-8 md:flex-row md:p-14">
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-secondary-container/10 blur-3xl" />
          <div className="z-10 space-y-3 text-center md:text-left">
            <span className="block font-label-md text-label-md uppercase tracking-wider text-secondary-fixed">
              Say Hello
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Have a project or role in mind?
            </h2>
            <p className="max-w-xl font-body-md text-body-md text-on-surface-variant">
              I'm open to web development roles, internships, and freelance WordPress, Shopify, or React projects.
            </p>
          </div>
          <Link
            to="/contact"
            className="btn-brand z-10 flex items-center justify-center gap-2 rounded px-8 py-4 font-label-md text-label-md"
          >
            <Icon name="send" className="text-[18px]" />
            Contact Me
          </Link>
        </div>
      </section>
    </div>
  );
}