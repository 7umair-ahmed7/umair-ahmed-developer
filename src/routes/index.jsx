import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { submitInquiry } from "@/lib/inquiries.functions";
import { notifyInbox } from "@/lib/notify-inbox";
import { useState } from "react";
import { Icon } from "@/components/site/Icon";
import { EXPERIENCE, PROFILE, WORK_PROJECTS } from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Umair Ahmed — Web Developer" },
      {
        name: "description",
        content:
          "Web developer from Sialkot, Pakistan building responsive websites, e-commerce stores, and web apps with WordPress, Shopify, and React JS.",
      },
      {
        property: "og:title",
        content: "Umair Ahmed — Building responsive web experiences in WordPress, Shopify and React",
      },
      {
        property: "og:description",
        content: "Projects, skills and internship experience of web developer Umair Ahmed.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const METRICS = [
  {
    label: "Projects",
    icon: "code",
    tone: "text-primary",
    value: "25+",
    unit: "Built",
    text: "WordPress sites, custom themes, responsive web clones, and React/JS apps on GitHub.",
  },
  {
    label: "Experience",
    icon: "work",
    tone: "text-secondary-fixed",
    value: "1+",
    unit: "Year",
    text: "Hands-on web development and remote internships at Ezitech Institute & Innova Corex.",
  },
  {
    label: "Core Stack",
    icon: "deployed_code",
    tone: "text-primary",
    value: "Web",
    unit: "Dev",
    text: "Full website & store development using WordPress, Shopify, and React JS.",
  },
  {
    label: "Deployment",
    icon: "rocket_launch",
    tone: "text-secondary-fixed",
    value: "Live",
    unit: "Shipped",
    text: "Deployed on Vercel & shared hosting with DNS setup, migration, and Git version control.",
  },
];

const STACK = [
  "WordPress",
  "Shopify",
  "WooCommerce",
  "Elementor",
  "HTML5",
  "CSS3",
  "JavaScript",
  "React JS",
  "Tailwind CSS",
  "Figma",
  "Git & GitHub",
  "Vercel",
];

const FEATURED = [0, 1, 3].map((i) => WORK_PROJECTS[i]).filter((p) => Boolean(p));

const PILLARS = [
  {
    icon: "devices",
    tone: "text-primary",
    title: "Responsive First",
    text: "Layouts built with Flexbox, Grid, and media queries that adapt seamlessly across phones, tablets, and desktops.",
  },
  {
    icon: "palette",
    tone: "text-secondary-fixed",
    title: "Figma to Website",
    text: "Converting Figma wireframes and UI/UX designs into pixel-accurate WordPress, Shopify, and React interfaces.",
  },
  {
    icon: "school",
    tone: "text-primary",
    title: "CMS & Custom Themes",
    text: "Building custom WordPress themes, WooCommerce stores, and tailored Shopify sections for scalable websites.",
  },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative mx-auto max-w-[1440px] px-6 pt-16 pb-16 md:px-12 md:pt-24">
        <div className="flex max-w-5xl flex-col items-start gap-6">
          <div className="inline-flex flex-wrap items-center gap-2.5 rounded-2xl sm:rounded-full border border-outline-variant/40 bg-surface-container/60 px-3.5 py-1.5 font-label-md text-label-md text-on-surface-variant backdrop-blur-md">
            <Icon name="terminal" className="text-[15px] text-secondary-fixed" />
            <span>Web Developer • WordPress • Shopify • React JS</span>
            <span className="text-label-sm text-outline">|</span>
            <span className="flex items-center gap-1 text-secondary-fixed">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary-fixed" />
              Open to Work
            </span>
          </div>
          <h1 className="font-display text-headline-lg-mobile leading-none font-extrabold tracking-tight text-on-surface md:text-display">
            Hi, I'm Umair. <br className="hidden md:block" />I build  
            <span className="text-gradient-hero"> fast, responsive</span> websites<br />
          </h1>
          <p className="max-w-2xl font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
            Web Developer with 1+ year of hands-on experience crafting custom WordPress websites, Shopify storefronts, and modern React.js web applications—from Figma UI/UX designs to live deployment.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a
              href="#work"
              className="btn-brand inline-flex items-center justify-center gap-3 rounded-lg px-6 py-3.5 font-label-md text-label-md hover:-translate-y-0.5"
            >
              View My Projects
              <Icon name="arrow_downward" className="text-[18px]" />
            </a>
            <Link
              to="/contact"
              className="btn-ghost inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 font-label-md text-label-md"
            >
              Get in Touch
              <Icon name="mail" className="text-[18px]" />
            </Link>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 font-label-md text-label-md"
            >
              GitHub
              <Icon name="north_east" className="text-[18px]" />
            </a>
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section className="mx-auto max-w-[1440px] px-6 py-10 md:px-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {METRICS.map((m) => (
            <div
              key={m.label}
              className="glass-card flex flex-col justify-between rounded-xl p-6 md:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline">
                  {m.label}
                </span>
                <Icon name={m.icon} className={`text-[20px] ${m.tone}`} />
              </div>
              <div className="mt-6">
                <div className="font-display text-headline-lg-mobile font-bold text-on-surface">
                  {m.value} <span className={`text-headline-sm ${m.tone}`}>{m.unit}</span>
                </div>
                <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">{m.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STACK BAR */}
      <section className="mx-auto max-w-[1440px] px-6 py-12 md:px-12">
        <div className="flex flex-col justify-between gap-6 border-y border-outline-variant/20 py-8 md:flex-row md:items-center">
          <span className="whitespace-nowrap font-label-sm text-label-sm uppercase tracking-widest text-outline">
            Tools I work with
          </span>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 opacity-80 transition-opacity hover:opacity-100 md:gap-x-12">
            {STACK.map((t, i) => (
              <span
                key={t}
                className={`font-display text-headline-sm font-semibold text-on-surface transition-colors ${i % 2 ? "hover:text-secondary-fixed" : "hover:text-primary"}`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section
        id="work"
        className="mx-auto max-w-[1440px] scroll-mt-24 px-6 py-16 md:px-12 md:py-24"
      >
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 font-label-sm text-label-sm uppercase tracking-widest text-primary">
              <span className="h-0.5 w-2 bg-primary" />
              Featured Work
            </div>
            <h2 className="font-headline-lg text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Selected Projects
            </h2>
          </div>
          <p className="max-w-md font-body-md text-body-md text-on-surface-variant">
            A few things I've built — from WordPress sites and custom themes to React apps and responsive web clones.
          </p>
        </div>
        <div className="flex flex-col gap-12">
          {FEATURED.map((c, idx) => {
            const imageFirst = idx % 2 === 1;
            const cyan = imageFirst;
            return (
              <article
                key={c.title}
                className="glass-card group grid grid-cols-1 overflow-hidden rounded-2xl lg:grid-cols-12"
              >
                <div
                  className={`order-2 flex flex-col justify-between p-8 md:p-12 lg:col-span-7 ${imageFirst ? "lg:order-2" : "lg:order-1"}`}
                >
                  <div>
                    <div className="mb-4 flex flex-wrap items-center gap-2">
                      {c.stack.map((t, i) => (
                        <span
                          key={t}
                          className={
                            i === 0
                              ? cyan
                                ? "rounded-full border border-secondary-fixed/30 bg-secondary-fixed/10 px-3 py-1 font-label-sm text-label-sm text-secondary-fixed"
                                : "rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-label-sm text-label-sm text-primary"
                              : "rounded-full border border-outline-variant/30 bg-surface-container px-3 py-1 font-label-sm text-label-sm text-on-surface-variant"
                          }
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <h3
                      className={`font-headline-md text-headline-sm text-on-surface transition-colors md:text-headline-md ${cyan ? "group-hover:text-secondary-fixed" : "group-hover:text-primary"}`}
                    >
                      {c.title}
                    </h3>
                    <p className="mt-4 font-body-md text-body-md leading-relaxed text-on-surface-variant">
                      {c.summary}
                    </p>
                    <ul className="mt-6 space-y-2 border-t border-outline-variant/20 pt-6">
                      {c.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 font-body-sm text-body-sm text-on-surface-variant"
                        >
                          <Icon
                            name="check_circle"
                            className={`mt-0.5 text-[16px] ${cyan ? "text-secondary-fixed" : "text-primary"}`}
                          />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-6 pt-8">
                    {c.live && (
                      <a
                        href={c.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 font-label-md text-label-md transition-all hover:gap-3 ${cyan ? "text-secondary-fixed" : "text-primary"}`}
                      >
                        Live Demo
                        <Icon name="arrow_forward" className="text-[18px]" />
                      </a>
                    )}
                    <a
                      href={c.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-label-md text-label-md text-on-surface-variant transition-colors hover:text-on-surface"
                    >
                      View Code
                      <Icon name="code" className="text-[18px]" />
                    </a>
                  </div>
                </div>
                <div
                  className={`relative order-1 min-h-[300px] overflow-hidden bg-surface-container-high lg:col-span-5 lg:min-h-full ${imageFirst ? "lg:order-1" : "lg:order-2"}`}
                >
                  <img
                    src={c.image}
                    alt={`${c.title} screenshot`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60 lg:hidden" />
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-10 flex justify-center">
          <Link
            to="/work"
            className="btn-ghost inline-flex items-center gap-2 rounded-lg px-6 py-3.5 font-label-md text-label-md"
          >
            See all projects <Icon name="arrow_forward" className="text-[18px]" />
          </Link>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="mx-auto max-w-[1440px] px-6 py-12 md:px-12">
        <div className="glass-card relative overflow-hidden rounded-2xl p-8 md:p-12">
          <div className="pointer-events-none absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">
                How I Work
              </span>
              <h3 className="mt-2 font-headline-md text-headline-md text-on-surface">
                Clean code, careful details.
              </h3>
              <p className="mt-3 font-body-md text-body-md text-on-surface-variant">
                Focused on building responsive, user-friendly websites across WordPress, Shopify, and React.
              </p>
              <Link
                to="/skills"
                className="mt-5 inline-flex items-center gap-2 font-label-md text-label-md text-primary transition-all hover:gap-3"
              >
                See my skills <Icon name="arrow_forward" className="text-[16px]" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8">
              {PILLARS.map((p) => (
                <div
                  key={p.title}
                  className="rounded-xl border border-outline-variant/30 bg-surface-container-low p-5"
                >
                  <Icon name={p.icon} className={`text-[28px] ${p.tone}`} />
                  <h4 className="mt-3 font-headline-sm text-headline-sm text-on-surface">
                    {p.title}
                  </h4>
                  <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SNAPSHOT */}
      <section id="about" className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-20">
        <div className="glass-card relative rounded-2xl p-8 md:p-14">
          <div className="mb-8 flex items-center gap-3 border-b border-outline-variant/20 pb-6">
            <Icon name="work_history" className="text-[24px] text-secondary-fixed" />
            <span className="font-label-md text-label-md uppercase tracking-wider text-on-surface-variant">
              Experience
            </span>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">
                {EXPERIENCE[0].years}
              </span>
              <h3 className="mt-1 font-headline-sm text-headline-sm text-on-surface md:text-headline-md">
                {EXPERIENCE[0].title}
              </h3>
              <p className="font-body-md text-body-md text-primary">
                {EXPERIENCE[0].company} • {EXPERIENCE[0].place}
              </p>
              <p className="mt-4 font-body-md text-body-md leading-relaxed text-on-surface-variant">
                Completed remote internships in WordPress and Frontend Web Development at Innova Corex Institute and Ezitech Institute — building custom WordPress themes, e-commerce stores, and responsive web applications.
              </p>
            </div>
            <div className="flex items-center gap-4 lg:col-span-4 lg:justify-end">
              <div className="h-16 w-16 overflow-hidden rounded-full border border-secondary-fixed/40 bg-surface-container">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <div className="font-label-lg text-label-lg font-semibold text-on-surface">
                  {PROFILE.name}
                </div>
                <div className="font-body-sm text-body-sm text-outline">
                  Web Developer • Certified Intern
                </div>
                <Link
                  to="/about"
                  className="mt-1 inline-flex items-center gap-1 font-label-md text-label-md text-primary hover:text-secondary-fixed"
                >
                  Full background <Icon name="arrow_forward" className="text-[14px]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HomeContact />
    </>
  );
}

function HomeContact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const submit = useServerFn(submitInquiry);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const scopeSelect = form.elements.namedItem("scope");
    setSending(true);
    setError(null);
    try {
      const payload = {
        source: "home",
        name: String(fd.get("name") ?? ""),
        email: String(fd.get("email") ?? ""),
        scopes: scopeSelect ? [scopeSelect.selectedOptions[0]?.text ?? scopeSelect.value] : [],
        details: String(fd.get("details") ?? ""),
      };
      await submit({ data: payload });
      notifyInbox(payload);
      form.reset();
      setSent(true);
    } catch {
      setError("Something went wrong sending your inquiry. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-24">
      <div className="glass-card relative grid grid-cols-1 items-center gap-12 overflow-hidden rounded-2xl p-8 md:p-16 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">
            <span className="h-2 w-2 animate-pulse-glow rounded-full bg-secondary-fixed" />
            Open to Internships, Jobs &amp; Freelance
          </div>
          <h2 className="font-headline-lg text-headline-lg-mobile font-bold text-on-surface md:text-headline-lg">
            Let's work together. <br />
            <span className="text-primary">Web Developer — WordPress, Shopify &amp; React</span>
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Need a custom WordPress website, a Shopify store, a React web app, or a Figma design turned into code? Send me a message and tell me about your project.
          </p>
          <div className="flex flex-col gap-3 pt-2 font-label-md text-label-md text-on-surface-variant">
            {[
              "WordPress & WooCommerce websites and custom themes",
              "Shopify storefronts & custom responsive sections",
              "React JS & Tailwind CSS web apps + Figma to Code",
            ].map((t) => (
              <div key={t} className="flex items-center gap-3">
                <Icon name="check_circle" className="text-[18px] text-primary" />
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-outline-variant/30 bg-surface-container-lowest/80 p-8 lg:col-span-6">
          {sent ? (
            <div role="status" className="flex flex-col items-center gap-3 py-10 text-center">
              <Icon name="check_circle" className="text-[40px] text-secondary-fixed" />
              <p className="font-headline-sm text-headline-sm text-on-surface">Inquiry received</p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Thanks for reaching out. I'll reply by email soon.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-2 font-label-md text-label-md text-primary hover:text-secondary-fixed"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form className="flex flex-col gap-5" onSubmit={onSubmit}>
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block font-label-md text-label-md text-on-surface-variant"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  type="text"
                  placeholder="e.g. Ayesha Khan"
                  className="field"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block font-label-md text-label-md text-on-surface-variant"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  required
                  type="email"
                  placeholder="you@example.com"
                  className="field"
                />
              </div>
              <div>
                <label
                  htmlFor="scope"
                  className="mb-2 block font-label-md text-label-md text-on-surface-variant"
                >
                  Project Focus
                </label>
                <select id="scope" name="scope" className="field bg-surface-container">
                  <option value="wordpress">WordPress / WooCommerce Website</option>
                  <option value="shopify">Shopify Store Development</option>
                  <option value="react">React JS Web App</option>
                  <option value="website">Responsive Website (HTML / CSS / JS)</option>
                  <option value="figma">Figma Design to Code</option>
                  <option value="job">Job or Internship Opportunity</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="details"
                  className="mb-2 block font-label-md text-label-md text-on-surface-variant"
                >
                  Message
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={3}
                  placeholder="Tell me a little about your project or role..."
                  className="field"
                />
              </div>
             
              {error && (
                <p role="alert" className="font-body-sm text-body-sm text-error">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={sending}
                className="btn-brand mt-2 inline-flex w-full items-center justify-center gap-2 rounded px-6 py-3.5 font-label-md text-label-md disabled:opacity-80"
              >
                {sending ? "Sending..." : "Send Message"}
                <Icon
                  name={sending ? "progress_activity" : "send"}
                  className={`text-[18px] ${sending ? "animate-spin" : ""}`}
                />
              </button>
               <p className="text-center font-label-sm text-label-sm text-outline">
                      {/* Your details are only used to reply to you. */}
                      Note: This form is currently under testing. Kindly contact on WhatsApp or email.
                    </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}