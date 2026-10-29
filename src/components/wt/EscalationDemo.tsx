import * as React from "react";
import { cn } from "@/lib/utils";
import type { PickupStatus } from "@/data/demo";
import { MonoTag, Reveal, SectionHead, StatusPill } from "./bits";
import { usePrefersReducedMotion } from "./hooks";

const GRACE_OPTIONS = [10, 30, 40];
const THRESHOLD_OPTIONS = [30, 60];

function fmt(mins: number) {
  const h = Math.floor(mins / 60) % 24;
  const m = mins % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function EscalationDemo() {
  const reduced = usePrefersReducedMotion();
  const [grace, setGrace] = React.useState(10);
  const [threshold, setThreshold] = React.useState(30);
  const [step, setStep] = React.useState(0); // 0 = idle, 1..6 = steps shown
  const timer = React.useRef<ReturnType<typeof setInterval> | null>(null);

  const windowEnd = 8 * 60 + 30;
  const flagAt = windowEnd + grace;
  const escalateAt = flagAt + threshold;
  const resolveAt = escalateAt + 20;

  const steps: { time: string; label: string; status?: PickupStatus }[] = [
    { time: fmt(8 * 60), label: "Pickup scheduled at demo location LOC-77 · Depot Road", status: "Scheduled" },
    { time: fmt(windowEnd), label: "Expected collection window ends — no verification recorded", status: "Pending verification" },
    { time: fmt(flagAt), label: `Grace period of ${grace} min expires without valid verification`, status: "Potentially missed" },
    { time: fmt(flagAt), label: "Demo system flags the pickup for review — a signal, not proof of failure" },
    { time: fmt(escalateAt), label: `Unresolved for ${threshold} min — escalation threshold reached; supervisor alert generated locally (simulated)`, status: "Escalated" },
    { time: fmt(resolveAt), label: "Sample resolution recorded — case closed with traceable history", status: "Resolved" },
  ];

  const stopTimer = () => {
    if (timer.current) {
      clearInterval(timer.current);
      timer.current = null;
    }
  };

  const run = () => {
    stopTimer();
    if (reduced) {
      setStep(steps.length);
      return;
    }
    setStep(1);
    timer.current = setInterval(() => {
      setStep((s) => {
        if (s >= steps.length) {
          stopTimer();
          return s;
        }
        return s + 1;
      });
    }, 1100);
  };

  const reset = () => {
    stopTimer();
    setStep(0);
  };

  React.useEffect(() => stopTimer, []);

  const currentStatus: PickupStatus =
    step === 0
      ? "Scheduled"
      : [...steps.slice(0, step)].reverse().find((s) => s.status)?.status ?? "Scheduled";

  return (
    <section id="escalation" className="relative border-t border-border/60">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <SectionHead
          eyebrow="Escalation Demonstration"
          title={
            <>
              Watch one missed pickup
              <br className="hidden md:block" /> go the <span className="wt-outline-text">distance.</span>
            </>
          }
          lead="A fictional location and sample schedule show the proposed escalation logic end to end. All times are illustrative example data; the thresholds below are configurable."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          {/* Controls + status legend */}
          <Reveal>
            <div className="space-y-4">
              <div className="border border-border bg-surface p-5">
                <MonoTag className="text-silver">Configuration</MonoTag>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cfg-grace" className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Grace period after window
                    </label>
                    <select
                      id="cfg-grace"
                      value={grace}
                      onChange={(e) => setGrace(Number(e.target.value))}
                      className="mt-1.5 w-full border border-input bg-elevated px-3 py-2.5 text-sm text-foreground"
                    >
                      {GRACE_OPTIONS.map((g) => (
                        <option key={g} value={g}>
                          {g} minutes
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cfg-threshold" className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Escalation threshold
                    </label>
                    <select
                      id="cfg-threshold"
                      value={threshold}
                      onChange={(e) => setThreshold(Number(e.target.value))}
                      className="mt-1.5 w-full border border-input bg-elevated px-3 py-2.5 text-sm text-foreground"
                    >
                      {THRESHOLD_OPTIONS.map((t) => (
                        <option key={t} value={t}>
                          {t} minutes unresolved
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={run}
                    className="bg-primary px-5 py-3 font-display text-sm font-medium text-primary-foreground transition-colors hover:bg-silver"
                  >
                    Run scenario
                  </button>
                  <button
                    type="button"
                    onClick={reset}
                    className="border border-input bg-background px-5 py-3 font-display text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="border border-border bg-surface p-5">
                <MonoTag className="text-silver">Case statuses</MonoTag>
                <div className="mt-4 flex flex-wrap gap-2">
                  <StatusPill status="Scheduled" />
                  <StatusPill status="Verified" />
                  <StatusPill status="Pending verification" />
                  <StatusPill status="Potentially missed" />
                  <StatusPill status="Escalated" />
                  <StatusPill status="Resolved" />
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                  Every state carries its own text label and border treatment — status is never communicated by
                  color alone. The absence of verification indicates an{" "}
                  <span className="text-foreground">unverified or potentially missed</span> collection; late
                  verification or a reviewed exception can still change the case status.
                </p>
              </div>

              <div className="border border-border bg-surface p-5">
                <MonoTag className="text-silver">Current case state</MonoTag>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <StatusPill status={currentStatus} className="text-[11px]" />
                  {step === 0 ? <MonoTag>Press “Run scenario” to begin</MonoTag> : <MonoTag>{`Step ${step} of ${steps.length}`}</MonoTag>}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Scenario timeline */}
          <Reveal delay={120}>
            <div className="border border-border bg-surface">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <MonoTag className="text-silver">Scenario — LOC-77 · Depot Road (fictional)</MonoTag>
                <MonoTag className="hidden sm:inline">Example data</MonoTag>
              </div>
              <ol className="p-5">
                {steps.map((s, i) => {
                  const shown = i < step;
                  const isCurrent = i === step - 1;
                  return (
                    <li
                      key={i}
                      className={cn(
                        "relative flex gap-4 pb-5 transition-opacity duration-500 last:pb-0",
                        shown ? "opacity-100" : "opacity-30",
                      )}
                      aria-current={isCurrent ? "step" : undefined}
                    >
                      <div className="relative flex flex-col items-center">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "mt-1 block h-2.5 w-2.5 shrink-0 border",
                            isCurrent
                              ? "border-foreground bg-foreground"
                              : shown
                                ? "border-foreground/70 bg-secondary"
                                : "border-border bg-background",
                          )}
                        />
                        {i < steps.length - 1 ? <span className="mt-1 w-px flex-1 bg-border" aria-hidden="true" /> : null}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <MonoTag className={cn(shown ? "text-silver" : "text-muted-foreground/60")}>{s.time}</MonoTag>
                          {s.status ? <StatusPill status={s.status} /> : null}
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-foreground/90">{s.label}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-muted-foreground">
              Frontend demonstration only — no real GPS, vehicle tracking, SMS, email, push notifications or
              background escalation jobs are operational in this build
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
