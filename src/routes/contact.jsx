import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { submitInquiry } from "@/lib/inquiries.functions";
import { notifyInbox } from "@/lib/notify-inbox";
import { useEffect, useState } from "react";
import { Icon } from "@/components/site/Icon";
import { CONTACT_EMAIL, PROFILE } from "@/data/portfolio";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Hire Umair Ahmed, Web Developer" },
      {
        name: "description",
        content:
          "Contact Umair Ahmed for WordPress websites, Shopify stores, React JS apps, Figma-to-code work, internships, or developer roles.",
      },
      { property: "og:title", content: "Contact Umair Ahmed — Web Developer" },
      {
        property: "og:description",
        content: "Let's build something great together.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const MODES = [
  {
    t: "WordPress & WooCommerce",
    d: "Custom themes, Elementor websites & online stores",
    s: "Available",
    tone: "border-primary/30 bg-primary/10 text-primary",
  },
  {
    t: "Shopify Storefronts",
    d: "Store setup, theme customization & responsive sections",
    s: "Available",
    tone: "border-secondary-fixed/30 bg-secondary-fixed/10 text-secondary-fixed",
  },
  {
    t: "React JS & Frontend",
    d: "Interactive web apps & responsive sites with React & Tailwind",
    s: "Available",
    tone: "border-primary/30 bg-primary/10 text-primary",
  },
  {
    t: "Figma Design to Website",
    d: "Converting your Figma UI/UX designs into live websites",
    s: "Available",
    tone: "border-secondary-fixed/30 bg-secondary-fixed/10 text-secondary-fixed",
  },
];

const SOCIALS = [
  { k: "GitHub", v: "@7umair-ahmed7", href: PROFILE.githubUrl, hover: "group-hover:text-primary" },
  {
    k: "WhatsApp",
    v: PROFILE.phone,
    href: PROFILE.whatsappHref,
    hover: "group-hover:text-secondary-fixed",
  },
  {
    k: "Email",
    v: "Send a message",
    href: `mailto:${PROFILE.email}`,
    hover: "group-hover:text-tertiary",
  },
];

const SCOPES = [
  "WordPress / WooCommerce",
  "Shopify Store",
  "React JS Web App",
  "Figma to Website",
  "Responsive Website",
  "Job / Internship Offer",
];
const BUDGETS = [
  { v: "small", l: "Small project" },
  { v: "medium", l: "Medium project" },
  { v: "large", l: "Large project" },
  { v: "role", l: "Job / Internship" },
];
const TIMELINES = ["As soon as possible", "Within a month", "Flexible"];

const FAQ = [
  {
    icon: "code",
    tone: "text-primary",
    q: "What can you build for me?",
    a: "Complete WordPress and WooCommerce websites, custom WordPress themes, customized Shopify storefronts, responsive React JS & Tailwind web apps, and Figma designs turned into live sites.",
  },
  {
    icon: "schema",
    tone: "text-secondary-fixed",
    q: "How do we work together?",
    a: "We define the pages, platform, and features first. I plan the layout in Figma (or work from your design), build and test it across all screen sizes, and launch it on Vercel or live hosting with domain/DNS setup.",
  },
  {
    icon: "public",
    tone: "text-tertiary",
    q: "Do you work remotely?",
    a: "Yes. I'm based in Sialkot, Pakistan (PKT, UTC+5) and work remotely — all of my internships at Innova Corex Institute and Ezitech Institute were fully remote.",
  },
];

function SfClock() {
  const [time, setTime] = useState(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: PROFILE.timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="font-label-md text-label-md font-semibold text-secondary-fixed">
      {time ? `${time} PKT` : "—"}
    </span>
  );
}

function PingDot() {
  return (
    <span className="relative flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary-fixed opacity-75" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary-fixed" />
    </span>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const [scopes, setScopes] = useState([]);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);
  const submit = useServerFn(submitInquiry);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const toggleScope = (s) =>
    setScopes((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  const onSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus("sending");
    setError(null);
    try {
      const budgetValue = String(fd.get("budget") ?? "");
      const payload = {
        source: "contact",
        name: String(fd.get("name") ?? ""),
        company: String(fd.get("company") ?? ""),
        email: String(fd.get("email") ?? ""),
        scopes,
        budget: BUDGETS.find((b) => b.v === budgetValue)?.l ?? budgetValue,
        timeline: String(fd.get("timeline") ?? ""),
        details: String(fd.get("brief") ?? ""),
      };
      await submit({ data: payload });
      notifyInbox(payload);
      setStatus("sent");
    } catch {
      setError("Something went wrong sending your inquiry. Please try again.");
      setStatus("idle");
    }
  };

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 -z-10 opacity-40"
      />
      <div className="mx-auto max-w-[1440px] space-y-20 px-6 py-12 md:px-12 md:py-20">
        {/* Header */}
        <section className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-outline-variant/40 bg-surface-container px-3.5 py-1.5 font-label-sm text-label-sm text-secondary-fixed">
            <PingDot />
            Open to web developer roles, internships &amp; freelance projects
          </div>
          <h1 className="font-headline-lg text-headline-lg-mobile tracking-tight text-on-surface md:text-headline-lg">
            Let's build something <span className="text-gradient-accent">great</span> together.
          </h1>
          <p className="max-w-2xl font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
            Whether you need a custom WordPress website, a Shopify store, a React web app, or a
            Figma design turned into code — or you have a web developer role to fill — I'd love to
            hear from you.
          </p>
        </section>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="glass-panel space-y-5 rounded-xl p-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="flex items-center gap-2 font-label-lg text-label-lg text-on-surface">
                  <Icon name="verified" className="text-[18px] text-primary" />
                  What I Can Help With
                </h2>
                <span className="font-label-sm text-label-sm text-secondary-fixed">
                  Sialkot / PKT
                </span>
              </div>
              <div className="space-y-3">
                {MODES.map((m) => (
                  <div
                    key={m.t}
                    className="flex items-center justify-between gap-3 rounded-lg border border-outline-variant/30 bg-surface-container/60 p-3"
                  >
                    <div>
                      <p className="font-label-md text-label-md text-on-surface">{m.t}</p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">{m.d}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded border px-2 py-0.5 font-label-sm text-label-sm ${m.tone}`}
                    >
                      {m.s}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel space-y-4 rounded-xl p-6">
              <h2 className="flex items-center gap-2 font-label-lg text-label-lg text-on-surface">
                <Icon name="alternate_email" className="text-[18px] text-secondary-fixed" />
                Contact Details
              </h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3 rounded-lg border border-outline-variant/40 bg-surface-container/80 p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <Icon name="mail" className="text-[20px] text-outline" />
                    <div className="min-w-0">
                      <p className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                        Email
                      </p>
                      <p className="truncate font-body-md text-body-md font-medium text-on-surface">
                        {CONTACT_EMAIL}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="flex shrink-0 items-center gap-1.5 rounded-md border border-outline-variant/50 bg-surface-bright/70 px-3 py-1.5 font-label-sm text-label-sm text-on-surface transition-all duration-150 hover:bg-primary-container hover:text-on-brand"
                  >
                    <Icon name={copied ? "done" : "content_copy"} className="text-[14px]" />
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-lg border border-outline-variant/40 bg-surface-container/80 p-3.5">
                  <div className="flex items-center gap-3">
                    <Icon name="call" className="text-[20px] text-outline" />
                    <div>
                      <p className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                        Phone / WhatsApp
                      </p>
                      <a
                        href={PROFILE.phoneHref}
                        className="font-body-md text-body-md font-medium text-on-surface hover:text-primary"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                  </div>
                  <a
                    href={PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 rounded-md border border-outline-variant/50 bg-surface-bright/70 px-3 py-1.5 font-label-sm text-label-sm text-secondary-fixed transition-colors hover:bg-surface-variant"
                  >
                    Message <Icon name="arrow_outward" className="text-[14px]" />
                  </a>
                </div>
                <div className="flex items-center gap-3 rounded-lg border border-outline-variant/40 bg-surface-container/80 p-3.5">
                  <Icon name="schedule" className="text-[20px] text-outline" />
                  <div className="flex flex-1 items-center justify-between gap-3">
                    <div>
                      <p className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                        Location &amp; Time
                      </p>
                      <p className="font-body-md text-body-md text-on-surface">
                        Sialkot, Pakistan (PKT / UTC+5)
                      </p>
                    </div>
                    <SfClock />
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel lift-hover group relative overflow-hidden rounded-xl p-6">
              <div className="absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-primary/10 blur-2xl transition-all group-hover:bg-primary/20" />
              <div className="relative z-10 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="rounded border border-primary-container/40 bg-primary-container/20 px-2.5 py-0.5 font-label-sm text-label-sm text-primary">
                      Open Source
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      Browse my code on GitHub
                    </h3>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-outline-variant/30 bg-surface-bright text-primary">
                    <Icon name="code" className="text-[20px]" />
                  </div>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Explore my React apps, JavaScript projects, and responsive web builds with public
                  repositories and live demos on GitHub.
                </p>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-outline-variant/50 bg-surface-container-high px-4 py-2.5 font-label-md text-label-md text-on-surface transition-colors hover:bg-surface-variant hover:text-primary"
                >
                  Visit {PROFILE.github} <Icon name="arrow_forward" className="text-[16px]" />
                </a>
              </div>
            </div>

            <div className="glass-panel space-y-4 rounded-xl p-6">
              <h2 className="flex items-center gap-2 font-label-lg text-label-lg text-on-surface">
                <Icon name="hub" className="text-[18px] text-outline" />
                Find Me Online
              </h2>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {SOCIALS.map((s, i) => (
                  <a
                    key={s.k}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex min-w-0 flex-col gap-1 rounded-lg border border-outline-variant/30 bg-surface-container/60 p-3 transition-all hover:bg-surface-container-high ${i === SOCIALS.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}
                  >
                    <span
                      className={`font-label-sm text-label-sm text-on-surface-variant transition-colors ${s.hover}`}
                    >
                      {s.k}
                    </span>
                    <span className="flex items-center justify-between gap-1 truncate font-label-md text-label-md font-semibold text-on-surface">
                      {s.v}
                      <Icon
                        name="north_east"
                        className="text-[12px] opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: form */}
          <div id="inquiry-form" className="lg:col-span-7">
            <div className="glass-panel relative space-y-8 rounded-xl p-6 md:p-10">
              <div className="flex flex-col justify-between gap-4 border-b border-outline-variant/20 pb-6 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Send Me a Message
                  </h2>
                  <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                    Tell me about your website, store, or opportunity and I'll get back to you by
                    email.
                    
                  </p>
                </div>
                <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-outline-variant/40 bg-surface-container-high px-3 py-1.5 font-label-sm text-label-sm text-secondary-fixed sm:self-auto">
                  <Icon name="mail" className="text-[16px]" />
                  Goes straight to my inbox
                </div>
              </div>

              {status === "sent" ? (
                <div
                  role="status"
                  className="space-y-1 rounded-lg border border-secondary-container bg-secondary-container/10 p-6 text-center"
                >
                  <p className="flex items-center justify-center gap-2 font-headline-sm text-[18px] text-on-surface">
                    <Icon name="check_circle" className="text-secondary-fixed" />
                    Message sent!
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Thanks for reaching out. I'll reply by email soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-3 font-label-md text-label-md text-primary hover:text-secondary-fixed"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={onSubmit}>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="full-name"
                        className="block font-label-md text-label-md text-on-surface"
                      >
                        Your Name *
                      </label>
                      <input
                        id="full-name"
                        name="name"
                        required
                        type="text"
                        placeholder="e.g. Ayesha Khan"
                        className="field"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="company-name"
                        className="block font-label-md text-label-md text-on-surface"
                      >
                        Company (optional)
                      </label>
                      <input
                        id="company-name"
                        name="company"
                        type="text"
                        placeholder="e.g. Sialkot Traders"
                        className="field"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="work-email"
                      className="block font-label-md text-label-md text-on-surface"
                    >
                      Email *
                    </label>
                    <input
                      id="work-email"
                      name="email"
                      required
                      type="email"
                      placeholder="you@example.com"
                      className="field"
                    />
                  </div>

                  <fieldset className="space-y-3 pt-2">
                    <legend className="mb-3 block font-label-md text-label-md text-on-surface">
                      What do you need? (Select any)
                    </legend>
                    <div className="flex flex-wrap gap-2.5">
                      {SCOPES.map((s) => {
                        const on = scopes.includes(s);
                        return (
                          <button
                            key={s}
                            type="button"
                            aria-pressed={on}
                            onClick={() => toggleScope(s)}
                            className={`rounded-full border px-3.5 py-2 font-label-md text-label-md transition-all duration-150 ${on ? "border-primary bg-primary/20 text-primary" : "border-veil/10 bg-veil/[0.03] text-on-surface-variant hover:border-veil/30"}`}
                          >
                            {s}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <fieldset className="space-y-3 pt-2">
                    <legend className="mb-3 block font-label-md text-label-md text-on-surface">
                      Project Size
                    </legend>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {BUDGETS.map((b) => (
                        <label key={b.v} className="cursor-pointer">
                          <input
                            className="peer sr-only"
                            name="budget"
                            type="radio"
                            value={b.v}
                            defaultChecked={b.v === "small"}
                          />
                          <div className="rounded-lg border border-veil/10 bg-veil/[0.03] p-3 text-center font-label-md text-label-md text-on-surface-variant transition-all peer-checked:border-secondary-fixed peer-checked:bg-secondary-container/10 peer-checked:text-secondary-fixed peer-focus-visible:ring-2 peer-focus-visible:ring-primary hover:border-veil/30">
                            {b.l}
                          </div>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset className="space-y-3 pt-2">
                    <legend className="mb-3 block font-label-md text-label-md text-on-surface">
                      When do you want to start?
                    </legend>
                    <div className="grid grid-cols-3 gap-2.5">
                      {TIMELINES.map((t) => (
                        <label key={t} className="cursor-pointer">
                          <input
                            className="peer sr-only"
                            name="timeline"
                            type="radio"
                            value={t}
                            defaultChecked={t === "Flexible"}
                          />
                          <div className="rounded-lg border border-veil/10 bg-veil/[0.03] p-2.5 text-center font-label-md text-label-md text-on-surface-variant transition-all peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:text-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary">
                            {t}
                          </div>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="space-y-2 pt-2">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="project-brief"
                        className="block font-label-md text-label-md text-on-surface"
                      >
                        Message
                      </label>
                    </div>
                    <textarea
                      id="project-brief"
                      name="brief"
                      rows={4}
                      placeholder="Describe your project, platform preference (WordPress, Shopify, or React), or the role you're hiring for..."
                      className="field resize-y"
                    />
                  </div>

                  <div className="space-y-3 pt-4">
                    {error && (
                      <p role="alert" className="text-center font-body-sm text-body-sm text-error">
                        {error}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="btn-brand flex w-full items-center justify-center gap-2 rounded-lg px-6 py-4 font-label-md text-label-md font-bold uppercase tracking-wider disabled:opacity-80"
                    >
                      {status === "sending" ? (
                        <>
                          <Icon name="progress_activity" className="animate-spin text-[18px]" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Icon name="arrow_forward" className="text-[18px]" />
                        </>
                      )}
                    </button>
                    <p className="text-center font-label-sm text-label-sm text-outline">
                      {/* Your details are only used to reply to you. */}
                      Note: This form is currently under testing. Kindly contact on WhatsApp or email.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* FAQ */}
        <section className="space-y-8 border-t border-outline-variant/30 pt-16">
          <div className="max-w-xl space-y-2">
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Frequently Asked Questions
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              A few quick answers before you reach out.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FAQ.map((f) => (
              <div key={f.q} className="glass-panel space-y-3 rounded-xl p-6">
                <div className={`flex items-center gap-2 ${f.tone}`}>
                  <Icon name={f.icon} className="text-[20px]" />
                  <h3 className="font-label-lg text-label-lg text-on-surface">{f.q}</h3>
                </div>
                <p className="font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}