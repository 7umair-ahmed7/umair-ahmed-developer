import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Icon } from "./Icon";
import { NAV_LINKS } from "@/data/portfolio";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-outline-variant/30 bg-surface/70 backdrop-blur-md shadow-header">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-6 py-4 md:px-12">
        <Link to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="h-2.5 w-2.5 rounded-full bg-primary dot-glow-violet transition-transform duration-300 group-hover:scale-125" />
          <span className="font-label-lg text-label-lg uppercase tracking-wider text-on-surface">
            Umair Ahmed
            <span className="hidden xl:inline"> // Frontend Developer</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="font-label-md text-label-md text-on-surface-variant transition-colors duration-200 hover:text-primary active:scale-[0.98]"
              activeProps={{ className: "!text-secondary-fixed nav-glow font-medium" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-secondary-container/30 bg-secondary-container/10 px-3 py-1.5 font-label-sm text-label-sm text-secondary-fixed lg:inline-flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary-fixed opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary-fixed dot-glow-cyan" />
            </span>
            Open to Work
          </div>
          <Link
            to="/contact"
            className="btn-brand hidden items-center gap-2 rounded-lg px-4 py-2 font-label-md text-label-md sm:inline-flex"
          >
            Let's Talk
            <Icon name="north_east" className="text-[16px]" />
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-outline-variant/50 text-on-surface md:hidden"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-outline-variant/30 bg-surface/95 px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container"
                activeProps={{ className: "!text-secondary-fixed bg-surface-container" }}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="btn-brand mt-2 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 font-label-md text-label-md"
            >
              Let's Talk <Icon name="north_east" className="text-[16px]" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
