import * as React from "react";
import { cn } from "@/lib/utils";
import { useInView } from "./hooks";
import type { PickupStatus } from "@/data/demo";

/** Small uppercase monospaced technical label. */
export function MonoTag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Scroll-triggered reveal wrapper. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn("wt-reveal", inView && "wt-reveal-in", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** Section header: eyebrow + oversized editorial title + optional lead. */
export function SectionHead({
  eyebrow,
  title,
  lead,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Reveal>
        <MonoTag className="text-silver-dim">{eyebrow}</MonoTag>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-foreground">
          {title}
        </h2>
      </Reveal>
      {lead ? (
        <Reveal delay={160}>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">{lead}</p>
        </Reveal>
      ) : null}
    </div>
  );
}

const STATUS_STYLES: Record<PickupStatus, string> = {
  Scheduled: "border-border text-muted-foreground",
  Verified: "border-primary bg-primary text-primary-foreground",
  "Pending verification": "border-dashed border-silver-dim text-muted-foreground",
  "Potentially missed": "border-foreground/60 bg-secondary text-foreground",
  Escalated: "border-foreground bg-foreground text-background",
  Resolved: "border-border bg-elevated text-foreground",
};

const STATUS_MARK: Record<PickupStatus, string> = {
  Scheduled: "·",
  Verified: "●",
  "Pending verification": "○",
  "Potentially missed": "◐",
  Escalated: "■",
  Resolved: "◆",
};

/** Grayscale status pill. Always carries its text label — never color alone. */
export function StatusPill({ status, className }: { status: PickupStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em]",
        STATUS_STYLES[status],
        className,
      )}
    >
      <span aria-hidden="true">{STATUS_MARK[status]}</span>
      {status}
    </span>
  );
}

/** Bordered dashboard panel with a technical header bar. */
export function Panel({
  title,
  meta,
  children,
  className,
}: {
  title: string;
  meta?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("border border-border bg-surface", className)}>
      <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
        <MonoTag className="text-silver">{title}</MonoTag>
        {meta ? <MonoTag className="hidden sm:inline">{meta}</MonoTag> : null}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

/** Compact metric tile for operational overviews. */
export function Metric({ label, value, note }: { label: string; value: string | number; note?: string }) {
  return (
    <div className="border border-border bg-elevated px-4 py-3">
      <MonoTag className="text-muted-foreground">{label}</MonoTag>
      <div className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-foreground">
        {value}
      </div>
      {note ? <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{note}</div> : null}
    </div>
  );
}

/** Simple table shell with monospaced cells. */
export function DataTable({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border">
            {head.map((h) => (
              <th
                key={h}
                className="whitespace-nowrap px-3 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function DataRow({ children }: { children: React.ReactNode }) {
  return <tr className="border-b border-border/60 last:border-0">{children}</tr>;
}

export function DataCell({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={cn("px-3 py-2.5 align-middle text-foreground/90", className)}>{children}</td>;
}

/** Vertical escalation-style timeline entry. */
export function TimelineEntry({
  time,
  label,
  last,
}: {
  time: string;
  label: React.ReactNode;
  last?: boolean;
}) {
  return (
    <div className="relative flex gap-4 pb-4 last:pb-0">
      <div className="relative flex flex-col items-center">
        <span className="mt-1 block h-2 w-2 shrink-0 border border-foreground/70 bg-secondary" aria-hidden="true" />
        {!last ? <span className="mt-1 w-px flex-1 bg-border" aria-hidden="true" /> : null}
      </div>
      <div className="min-w-0 flex-1">
        <MonoTag className="text-silver-dim">{time}</MonoTag>
        <div className="mt-0.5 text-sm leading-relaxed text-foreground/90">{label}</div>
      </div>
    </div>
  );
}
