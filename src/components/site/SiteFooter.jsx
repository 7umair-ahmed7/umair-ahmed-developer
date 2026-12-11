import { Link } from "@tanstack/react-router";
import { SOCIAL_LINKS } from "@/data/portfolio";

const FOOTER_LINKS = [
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/about", label: "Resume", hash: "resume" },
  { to: "/contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-16 border-t border-outline-variant/20 bg-surface-container-lowest">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-6 py-16 md:px-16">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <span className="block font-headline-sm text-headline-sm font-bold text-on-surface">
              Umair Ahmed // Web Developer
            </span>
            <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
              WordPress • Shopify • React JS • Figma • Sialkot, Pakistan
            </p>
          </div>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 md:gap-8"
          >
            {FOOTER_LINKS.map((l) =>
              "hash" in l ? (
                <Link
                  key={l.label}
                  to={l.to}
                  hash={l.hash}
                  className="font-label-sm text-label-sm text-on-surface-variant transition-colors duration-200 hover:text-secondary"
                >
                  {l.label}
                </Link>
              ) : (
                <Link
                  key={l.label}
                  to={l.to}
                  className="font-label-sm text-label-sm text-on-surface-variant transition-colors duration-200 hover:text-secondary"
                  activeProps={{ className: "!text-primary font-medium" }}
                >
                  {l.label}
                </Link>
              ),
            )}
          </nav>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-outline-variant/20 pt-8 font-body-sm text-body-sm text-outline sm:flex-row">
          <p>© {new Date().getFullYear()} Umair Ahmed. Built with React &amp; care.</p>
          <div className="flex flex-wrap items-center gap-6">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-primary"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}