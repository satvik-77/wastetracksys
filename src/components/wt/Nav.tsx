import * as React from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { MonoTag } from "./bits";

const LINKS = [
  { label: "Overview", href: "#problem" },
  { label: "How It Works", href: "#workflow" },
  { label: "Features", href: "#features" },
  { label: "System Preview", href: "#preview" },
];

const SECTION_IDS = ["problem", "workflow", "features", "preview"];

export function Nav() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [active, setActive] = React.useState<string | null>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-border/80 bg-background/85 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 md:px-10"
      >
        <a href="#top" className="flex items-baseline gap-2.5" aria-label="WasteTrack — back to top">
          <span className="font-display text-lg font-bold tracking-[0.02em] text-foreground">
            WASTE<span className="text-silver-dim">TRACK</span>
          </span>
          <MonoTag className="hidden text-[10px] sm:inline">SYS/10</MonoTag>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href.slice(1) ? "true" : undefined}
              className={cn(
                "font-mono text-[11px] uppercase tracking-[0.18em] transition-colors",
                active === link.href.slice(1)
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#preview"
            className="border border-border bg-elevated px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            View Demo
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center border border-border text-foreground md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      <div
        id="mobile-nav"
        className={cn(
          "grid overflow-hidden border-border transition-[grid-template-rows] duration-300 md:hidden",
          open ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="flex flex-col px-5 py-4">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-border/50 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground last:border-0 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#preview"
              onClick={() => setOpen(false)}
              className="mt-4 mb-2 inline-flex items-center justify-center bg-primary px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-primary-foreground"
            >
              View Demo
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
