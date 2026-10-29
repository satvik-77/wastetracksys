import { MonoTag, Reveal } from "./bits";

export function Closing() {
  return (
    <>
      {/* Final CTA */}
      <section id="cta" className="relative overflow-hidden border-t border-border/60">
        <div className="wt-grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 py-28 text-center md:px-10 md:py-40">
          <Reveal>
            <MonoTag className="text-silver-dim">WasteTrack</MonoTag>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mx-auto mt-6 max-w-4xl font-display text-[clamp(2.6rem,7vw,6.5rem)] font-semibold leading-[1.0] tracking-[-0.03em] text-foreground">
              Make every collection{" "}
              <span className="wt-outline-text">accountable.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              One workflow for verifying pickups, identifying missed collections, escalating unresolved cases,
              and tracking resolution.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#preview"
                className="inline-flex items-center bg-primary px-8 py-4 font-display text-sm font-medium tracking-wide text-primary-foreground transition-colors hover:bg-silver"
              >
                Explore the System
              </a>
              <a
                href="#workflow"
                className="inline-flex items-center border border-input px-8 py-4 font-display text-sm font-medium tracking-wide text-foreground transition-colors hover:bg-secondary"
              >
                Review the Workflow
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-10">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-lg font-bold tracking-[0.02em] text-foreground">
                  WASTE<span className="text-silver-dim">TRACK</span>
                </span>
                <MonoTag className="text-[10px]">SYS/10</MonoTag>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                Smart Waste Collection Verification and Automatic Missed-Pickup Escalation System. Verifying
                scheduled collection, detecting missed pickups, escalating unresolved cases, and tracking every
                resolution.
              </p>
            </div>
            <nav aria-label="Footer" className="md:justify-self-end">
              <MonoTag className="text-silver-dim">Sections</MonoTag>
              <ul className="mt-4 space-y-2.5">
                {[
                  ["Overview", "#problem"],
                  ["How It Works", "#workflow"],
                  ["Features", "#features"],
                  ["System Preview", "#preview"],
                  ["Escalation Demo", "#escalation"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="mt-12 border-t border-border/60 pt-6">
            <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground">
              WasteTrack is an academic software engineering project. This page is a frontend demonstration —
              all records, metrics and timelines shown are simulated example data, no real citizens, staff or
              municipal operations are represented, and no operational collection, notification, GPS or
              tracking systems are connected.
            </p>
            <MonoTag className="mt-4 block text-[10px] text-muted-foreground/70">
              WasteTrack · Academic project · 2026
            </MonoTag>
          </div>
        </div>
      </footer>
    </>
  );
}
