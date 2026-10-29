import { Reveal, SectionHead, MonoTag } from "./bits";

const FAILURES = [
  {
    n: "01",
    title: "Missed Collection",
    body: "A scheduled vehicle fails to arrive at a designated collection location. Without a record of what was expected versus what happened, the failure simply never enters the system.",
  },
  {
    n: "02",
    title: "Unverified Pickup",
    body: "There is insufficient reliable evidence that a collection was completed. A schedule can be marked done on paper while the location was actually skipped.",
  },
  {
    n: "03",
    title: "Unresolved Complaint",
    body: "A reported failure lacks transparent follow-up. Complaints stall, responsibility is unclear, and citizens have no way to see whether anything was resolved.",
  },
];

export function Problem() {
  return (
    <section id="problem" className="relative border-t border-border/60">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <SectionHead
          eyebrow="The Problem"
          title={
            <>
              Scheduled doesn&apos;t always
              <br className="hidden md:block" /> mean{" "}
              <span className="wt-outline-text">completed.</span>
            </>
          }
          lead="WasteTrack addresses one specific problem: missed or failed waste collection, and the lack of reliable verification, escalation, and resolution tracking."
        />

        <div className="mt-16 md:mt-24">
          {FAILURES.map((f, i) => (
            <Reveal key={f.n} delay={i * 60}>
              <article className="group grid gap-6 border-t border-border py-10 transition-colors last:border-b hover:bg-secondary/40 md:grid-cols-[180px_1fr_1.4fr] md:items-baseline md:gap-10 md:py-14">
                <div className="font-display text-6xl font-semibold leading-none tracking-tight text-foreground/25 transition-colors group-hover:text-foreground/60 md:text-7xl">
                  {f.n}
                </div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                  {f.title}
                </h3>
                <p className="max-w-xl text-base leading-relaxed text-muted-foreground">{f.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-14 grid gap-8 border border-border bg-surface p-6 md:grid-cols-3 md:p-10">
            {[
              "Missed pickups can remain unnoticed — no alert, no record, no follow-up.",
              "Repeated failures at the same location may be overlooked over time.",
              "Citizens may lack any visibility into whether their report was resolved.",
            ].map((line) => (
              <div key={line} className="flex gap-4">
                <span aria-hidden="true" className="mt-1 h-2 w-2 shrink-0 border border-foreground/50 bg-secondary" />
                <p className="text-sm leading-relaxed text-foreground/85">{line}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-14 max-w-3xl">
            <MonoTag className="text-silver-dim">The response</MonoTag>
            <p className="mt-4 text-lg leading-relaxed text-foreground/90 md:text-xl">
              Every scheduled collection can be monitored, failed pickups can be flagged, and
              unresolved cases can be escalated — with a traceable record from schedule to closure.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
