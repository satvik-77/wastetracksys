import * as React from "react";
import { cn } from "@/lib/utils";
import { WORKFLOW_STAGES } from "@/data/demo";
import { MonoTag, Reveal, SectionHead } from "./bits";

export function Workflow() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const active = WORKFLOW_STAGES[activeIdx];

  const onArrowKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    setActiveIdx((i) =>
      e.key === "ArrowRight"
        ? Math.min(i + 1, WORKFLOW_STAGES.length - 1)
        : Math.max(i - 1, 0),
    );
  };

  return (
    <section id="workflow" className="relative border-t border-border/60">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <SectionHead
          eyebrow="How WasteTrack Works"
          title={
            <>
              Six stages. One <span className="wt-outline-text">accountable</span> workflow.
            </>
          }
          lead="From an assigned schedule to a closed, traceable case — each stage produces a record the next stage depends on."
        />

        {/* Timeline */}
        <Reveal delay={100}>
          <div
            className="mt-16 md:mt-20"
            role="group"
            aria-label="Workflow stages — select a stage for details"
          >
            {/* progress track */}
            <div className="relative mb-0 hidden h-px w-full bg-border md:block" aria-hidden="true">
              <div
                className="absolute left-0 top-0 h-px bg-foreground transition-[width] duration-500 ease-out"
                style={{ width: `${(activeIdx / (WORKFLOW_STAGES.length - 1)) * 100}%` }}
              />
            </div>

            <div
              className="grid grid-cols-2 gap-px bg-border sm:grid-cols-3 md:grid-cols-6 md:gap-0 md:bg-transparent"
              onKeyDown={onArrowKey}
            >
              {WORKFLOW_STAGES.map((stage, i) => {
                const isActive = i === activeIdx;
                return (
                  <button
                    key={stage.n}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    aria-pressed={isActive}
                    className={cn(
                      "group relative flex flex-col items-start gap-3 border border-border bg-background p-4 text-left transition-colors md:border-0 md:bg-transparent md:p-5 md:pt-6",
                      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {/* marker */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute left-0 top-0 hidden h-2.5 w-2.5 -translate-y-1/2 border md:block",
                        isActive
                          ? "border-foreground bg-foreground"
                          : "border-silver-dim bg-background group-hover:border-foreground",
                      )}
                    />
                    <MonoTag className={isActive ? "text-foreground" : undefined}>{stage.n}</MonoTag>
                    <span className="font-display text-lg font-semibold tracking-tight md:text-xl">
                      {stage.title}
                    </span>
                    <span className="hidden text-xs leading-relaxed text-muted-foreground lg:block">
                      {stage.short}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Detail panel */}
        <Reveal delay={140}>
          <div className="mt-10 border border-border bg-surface md:mt-12">
            <div key={active.n} className="wt-fade grid gap-8 p-6 md:grid-cols-[1fr_1.2fr] md:p-10">
              <div>
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-5xl font-semibold text-foreground/20 md:text-6xl">
                    {active.n}
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                    {active.title}
                  </h3>
                </div>
                <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
                  {active.detail}
                </p>
              </div>
              <div className="flex flex-col justify-center gap-3 border-border md:border-l md:pl-10">
                {active.points.map((p) => (
                  <div key={p} className="flex items-center gap-3 border-b border-border/60 pb-3 last:border-0">
                    <span aria-hidden="true" className="font-mono text-xs text-silver-dim">
                      →
                    </span>
                    <span className="text-sm text-foreground/90">{p}</span>
                  </div>
                ))}
                {active.n === "03" ? (
                  <div className="mt-2 border border-border bg-elevated p-3">
                    <MonoTag className="text-silver">Logic note</MonoTag>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      A missed deadline indicates an <span className="text-foreground">unverified or potentially missed</span>{" "}
                      collection. It is not treated as definitive proof that the vehicle never arrived —
                      late verification, grace periods, and reviewed exceptions can still change the case status.
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
