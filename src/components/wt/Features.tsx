import * as React from "react";
import { DEMO_PICKUPS, type DemoPickup } from "@/data/demo";
import {
  DataCell,
  DataRow,
  DataTable,
  MonoTag,
  Panel,
  Reveal,
  StatusPill,
  TimelineEntry,
  Metric,
  SectionHead,
} from "./bits";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

/* ---------- Feature preview mocks (all simulated data) ---------- */

function SchedulePreview() {
  return (
    <Panel title="Collection Schedule — 12 MAR" meta="4 locations · 2 vehicles">
      <DataTable head={["Location", "Zone", "Date", "Window", "Vehicle", "Status"]}>
        {DEMO_PICKUPS.map((p) => (
          <DataRow key={p.id}>
            <DataCell className="font-mono text-xs">{p.locationId}</DataCell>
            <DataCell className="text-muted-foreground">{p.zone}</DataCell>
            <DataCell className="text-muted-foreground">{p.date}</DataCell>
            <DataCell className="font-mono text-xs">{p.window}</DataCell>
            <DataCell className="font-mono text-xs">{p.vehicle}</DataCell>
            <DataCell>
              <StatusPill status={p.status} />
            </DataCell>
          </DataRow>
        ))}
      </DataTable>
    </Panel>
  );
}

function VerificationPreview() {
  const rec = DEMO_PICKUPS[0]!;
  return (
    <Panel title="Collection Record — PU-2601" meta="Verified">
      <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
        {[
          ["Location", `${rec.locationId} · ${rec.location}`],
          ["Scheduled window", rec.window],
          ["Verification status", "Verified"],
          ["Recorded timestamp", `${rec.date} · ${rec.verifiedAt}`],
          ["Evidence source", "Staff confirmation"],
          ["Location evidence", "Simulated location record (demo)"],
        ].map(([k, v]) => (
          <div key={k} className="border-b border-border/60 pb-2.5">
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{k}</dt>
            <dd className="mt-1 text-sm text-foreground/90">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
        Simulated evidence — part of the proposed workflow
      </p>
    </Panel>
  );
}

function DetectionPreview() {
  return (
    <Panel title="Overdue — No Valid Verification" meta="Auto-flagged">
      <DataTable head={["Location", "Window ended", "Deadline passed", "Verification", "Status"]}>
        <DataRow>
          <DataCell className="font-mono text-xs">LOC-033 · Old Depot Lane</DataCell>
          <DataCell className="font-mono text-xs">10:15</DataCell>
          <DataCell className="font-mono text-xs">10:55</DataCell>
          <DataCell className="text-muted-foreground">None recorded</DataCell>
          <DataCell>
            <StatusPill status="Potentially missed" />
          </DataCell>
        </DataRow>
        <DataRow>
          <DataCell className="font-mono text-xs">LOC-021 · Riverside Block C</DataCell>
          <DataCell className="font-mono text-xs">09:00</DataCell>
          <DataCell className="font-mono text-xs">09:40</DataCell>
          <DataCell className="text-muted-foreground">None recorded</DataCell>
          <DataCell>
            <StatusPill status="Pending verification" />
          </DataCell>
        </DataRow>
      </DataTable>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        Overdue schedules without valid verification are flagged <span className="text-foreground">for review</span> —
        not automatically recorded as failed. Late verification or a reviewed exception can still close the flag.
      </p>
    </Panel>
  );
}

function EscalationPreview() {
  return (
    <Panel title="Escalation Timeline — CASE-0441" meta="Simulated">
      <div className="pt-1">
        <TimelineEntry time="10:15" label="Expected window ended without verification" />
        <TimelineEntry time="10:55" label="Grace period expired — flagged as potentially missed" />
        <TimelineEntry time="11:02" label="Initial alert generated in the demo workflow" />
        <TimelineEntry time="11:32" label="Escalation threshold reached — moved to supervisor review" last />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border/60 pt-3">
        <StatusPill status="Escalated" />
        <MonoTag>Supervisor notification: simulated, local only</MonoTag>
      </div>
    </Panel>
  );
}

function CitizenReportPreview() {
  return (
    <Panel title="Report a Missed Pickup" meta="Example interface">
      <div className="space-y-3">
        <div>
          <label className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Collection location
          </label>
          <div className="mt-1.5 border border-input bg-elevated px-3 py-2.5 text-sm text-foreground/90">
            LOC-033 · Old Depot Lane
          </div>
        </div>
        <div>
          <label className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Description
          </label>
          <div className="mt-1.5 border border-input bg-elevated px-3 py-2.5 text-sm leading-relaxed text-muted-foreground">
            Bin was still full after the scheduled morning window…
          </div>
        </div>
        <div className="flex items-center justify-between border border-border bg-background px-3 py-2.5">
          <MonoTag>Reference · WT-2026-0148</MonoTag>
          <StatusPill status="Pending verification" />
        </div>
      </div>
    </Panel>
  );
}

function SupervisorPreview() {
  return (
    <Panel title="Operations Overview" meta="Today · 12 MAR">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Metric label="Scheduled" value="24" />
        <Metric label="Verified" value="18" />
        <Metric label="Unverified overdue" value="3" note="flagged" />
        <Metric label="Open escalations" value="2" note="1 repeated" />
      </div>
      <div className="mt-4">
        <DataTable head={["Case", "Location", "Raised", "Status"]}>
          <DataRow>
            <DataCell className="font-mono text-xs">CASE-0441</DataCell>
            <DataCell className="text-muted-foreground">Old Depot Lane</DataCell>
            <DataCell className="font-mono text-xs">11:02</DataCell>
            <DataCell>
              <StatusPill status="Escalated" />
            </DataCell>
          </DataRow>
          <DataRow>
            <DataCell className="font-mono text-xs">CASE-0440</DataCell>
            <DataCell className="text-muted-foreground">Riverside Block C</DataCell>
            <DataCell className="font-mono text-xs">09:20</DataCell>
            <DataCell>
              <StatusPill status="Pending verification" />
            </DataCell>
          </DataRow>
        </DataTable>
      </div>
    </Panel>
  );
}

function CaseHistoryPreview() {
  return (
    <Panel title="Case History — WT-2026-0148" meta="Closed">
      <div className="grid gap-6 md:grid-cols-2 [&>*]:min-w-0">
        <div>
          <TimelineEntry time="07:40" label="Citizen report submitted — LOC-033, Old Depot Lane" />
          <TimelineEntry time="08:05" label="Case verified against schedule — no verification on record" />
          <TimelineEntry time="08:30" label="Assigned to Zone B supervisor (demo)" />
          <TimelineEntry time="09:30" label="Resolution recorded — collection completed 09:05, late run" />
          <TimelineEntry time="09:30" label="Case closed with traceable history" last />
        </div>
        <div className="space-y-3">
          <div className="border border-border bg-elevated p-3">
            <MonoTag className="text-muted-foreground">Resolution note</MonoTag>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
              Vehicle delayed by route congestion. Late verification accepted after review —
              location confirmed cleared.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <StatusPill status="Resolved" />
            <MonoTag>Closed 09:30 · all steps traceable</MonoTag>
          </div>
        </div>
      </div>
    </Panel>
  );
}

function HistoryPreview() {
  const rows: [string, string, React.ReactNode, string, string][] = [
    ["11 MAR", "LOC-014 · Market Road", <StatusPill key="1" status="Verified" />, "Staff confirmation", "—"],
    ["11 MAR", "LOC-033 · Old Depot Lane", <StatusPill key="2" status="Resolved" />, "Citizen report", "Late run accepted"],
    ["10 MAR", "LOC-021 · Riverside C", <StatusPill key="3" status="Verified" />, "Staff confirmation", "—"],
    ["10 MAR", "LOC-047 · Industrial Gate", <StatusPill key="4" status="Escalated" />, "Deadline monitor", "Under review"],
  ];
  return (
    <Panel title="Collection History" meta="Searchable">
      <div className="mb-3 flex items-center gap-2 border border-input bg-elevated px-3 py-2">
        <Search className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
        <span className="text-sm text-muted-foreground">Search by location, date or status…</span>
      </div>
      <DataTable head={["Date", "Location", "Status", "Source", "Outcome"]}>
        {rows.map(([date, loc, status, source, outcome], i) => (
          <DataRow key={i}>
            <DataCell className="font-mono text-xs">{date}</DataCell>
            <DataCell className="text-muted-foreground">{loc}</DataCell>
            <DataCell>{status}</DataCell>
            <DataCell className="text-muted-foreground">{source}</DataCell>
            <DataCell className="text-muted-foreground">{outcome}</DataCell>
          </DataRow>
        ))}
      </DataTable>
    </Panel>
  );
}

/* ---------- Feature list ---------- */

const FEATURES = [
  {
    key: "A",
    title: "Collection Schedule Management",
    body: "A proposed interface for managing pickup locations, collection dates, assigned vehicles, and expected time windows — the baseline every verification is checked against.",
    preview: <SchedulePreview />,
  },
  {
    key: "B",
    title: "Pickup Verification",
    body: "A collection record carrying a location identifier, scheduled time, verification status, timestamp, and evidence source — so completion is a recorded fact, not an assumption.",
    preview: <VerificationPreview />,
  },
  {
    key: "C",
    title: "Missed-Pickup Detection",
    body: "When a schedule passes its deadline without valid verification, it is flagged for review. Detection starts the accountability chain.",
    preview: <DetectionPreview />,
  },
  {
    key: "D",
    title: "Automatic Alert & Escalation",
    body: "A clear escalation path: initial alert, a waiting interval, an overdue state, and supervisor notification — each step timestamped in the case record.",
    preview: <EscalationPreview />,
  },
  {
    key: "E",
    title: "Citizen Reports",
    body: "A simple report-submission interface for selecting a location, describing a missed pickup, and checking the reported issue's status.",
    preview: <CitizenReportPreview />,
  },
  {
    key: "F",
    title: "Supervisor Monitoring",
    body: "An operational overview of scheduled pickups, verified pickups, unverified overdue pickups, open complaints, and overdue escalations.",
    preview: <SupervisorPreview />,
  },
  {
    key: "G",
    title: "Resolution Tracking",
    body: "A case history carrying its initial report, assigned responsibility, status changes, resolution notes, and closure timestamp.",
    preview: <CaseHistoryPreview />,
  },
  {
    key: "H",
    title: "Collection History & Reports",
    body: "A searchable history with date, location, status, verification source, and resolution outcome — evidence for reviews and audits.",
    preview: <HistoryPreview />,
  },
];

export function Features() {
  return (
    <section id="features" className="relative border-t border-border/60">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <SectionHead
          eyebrow="Feature Showcase"
          title={
            <>
              Eight capabilities.
              <br className="hidden md:block" /> One chain of{" "}
              <span className="wt-outline-text">evidence.</span>
            </>
          }
          lead="Every interface below is a proposed design for the WasteTrack system, shown with simulated data. Metrics are shown only where they serve the workflow."
        />

        <div className="mt-16 md:mt-24">
          {FEATURES.map((f, i) => (
            <Reveal key={f.key}>
              <article
                className={cn(
                  "grid items-center gap-8 border-t border-border py-12 last:border-b md:grid-cols-12 md:gap-12 md:py-16 [&>*]:min-w-0",
                )}
              >
                <div className={cn("md:col-span-4", i % 2 === 1 && "md:order-2 md:col-start-9")}>
                  <MonoTag className="text-silver-dim">Feature {f.key}</MonoTag>
                  <h3 className="mt-4 font-display text-[clamp(1.6rem,2.6vw,2.4rem)] font-semibold leading-tight tracking-tight text-foreground">
                    {f.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {f.body}
                  </p>
                </div>
                <div className={cn("md:col-span-8", i % 2 === 1 && "md:order-1 md:col-start-1 md:row-start-1")}>
                  {f.preview}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
