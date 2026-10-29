import * as React from "react";
import { cn } from "@/lib/utils";
import { DEMO_CASES, DEMO_LOCATIONS, DEMO_PICKUPS, type DemoPickup, type PickupStatus } from "@/data/demo";
import {
  DataCell,
  DataRow,
  DataTable,
  Metric,
  MonoTag,
  Panel,
  Reveal,
  SectionHead,
  StatusPill,
  TimelineEntry,
} from "./bits";

type Role = "citizen" | "staff" | "supervisor";

const ROLES: { id: Role; label: string; desc: string }[] = [
  { id: "citizen", label: "Citizen", desc: "Report a missed pickup and follow its status." },
  { id: "staff", label: "Collection Staff", desc: "See the assigned schedule and verify pickups." },
  { id: "supervisor", label: "Supervisor", desc: "Monitor the queue and drive cases to closure." },
];

function nowTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
}

interface Report {
  ref: string;
  location: string;
  description: string;
  time: string;
  status: PickupStatus;
}

export function SystemPreview() {
  const [role, setRole] = React.useState<Role>("citizen");
  const [pickups, setPickups] = React.useState<DemoPickup[]>(DEMO_PICKUPS);
  const [reports, setReports] = React.useState<Report[]>([]);
  const [cases, setCases] = React.useState(DEMO_CASES);

  /* ----- citizen form state ----- */
  const [locId, setLocId] = React.useState(DEMO_LOCATIONS[0]!.id);
  const [description, setDescription] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);

  /* ----- staff action ----- */
  const verifyPickup = (id: string) => {
    setPickups((ps) =>
      ps.map((p) =>
        p.id === id
          ? {
              ...p,
              status: "Verified",
              verifiedAt: nowTime(),
              evidence: "Staff confirmation · simulated location record (demo)",
            }
          : p,
      ),
    );
  };

  /* ----- citizen submit ----- */
  const submitReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (description.trim().length < 10) {
      setError("Please describe the issue in at least 10 characters.");
      return;
    }
    setError(null);
    const loc = DEMO_LOCATIONS.find((l) => l.id === locId);
    setReports((r) => [
      {
        ref: `WT-2026-0${148 + r.length}`,
        location: `${loc?.id} · ${loc?.name}`,
        description: description.trim(),
        time: nowTime(),
        status: "Pending verification",
      },
      ...r,
    ]);
    setDescription("");
  };

  /* ----- supervisor actions ----- */
  const assignCase = (id: string) => {
    setCases((cs) =>
      cs.map((c) =>
        c.id === id
          ? {
              ...c,
              assignedTo: "Zone B supervisor (demo)",
              timeline: [...c.timeline, { time: nowTime(), label: "Case assigned to Zone B supervisor (demo)" }],
            }
          : c,
      ),
    );
  };

  const resolveCase = (id: string) => {
    setCases((cs) =>
      cs.map((c) =>
        c.id === id
          ? {
              ...c,
              status: "Resolved",
              resolutionNote: "Collection completed on a late run. Late verification accepted after review.",
              timeline: [
                ...c.timeline,
                { time: nowTime(), label: "Resolution recorded — case closed with traceable history (demo)" },
              ],
            }
          : c,
      ),
    );
  };

  const mainCase = cases.find((c) => c.id === "CASE-0441")!;
  const verifiedCount = pickups.filter((p) => p.status === "Verified").length;
  const queue = pickups.filter((p) => p.status !== "Verified");

  return (
    <section id="preview" className="relative border-t border-border/60">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <SectionHead
          eyebrow="System Preview"
          title={
            <>
              Walk the system.
              <br className="hidden md:block" /> Pick a <span className="wt-outline-text">role.</span>
            </>
          }
          lead="An interactive frontend preview of the proposed WasteTrack application. All data is simulated and stays in this browser session — nothing is sent anywhere."
        />

        {/* Role selector */}
        <Reveal delay={100}>
          <div
            role="tablist"
            aria-label="System preview roles"
            className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-3"
          >
            {ROLES.map((r) => {
              const selected = role === r.id;
              return (
                <button
                  key={r.id}
                  role="tab"
                  id={`tab-${r.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${r.id}`}
                  onClick={() => setRole(r.id)}
                  className={cn(
                    "flex flex-col items-start gap-1.5 bg-background p-4 text-left transition-colors md:p-5",
                    selected ? "bg-elevated" : "hover:bg-secondary",
                  )}
                >
                  <span className="flex w-full items-center justify-between gap-3">
                    <span
                      className={cn(
                        "font-display text-base font-semibold tracking-tight md:text-lg",
                        selected ? "text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {r.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-2 w-2 border",
                        selected ? "border-foreground bg-foreground" : "border-silver-dim",
                      )}
                    />
                  </span>
                  <span className="text-xs leading-relaxed text-muted-foreground">{r.desc}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-4 flex items-center gap-3">
          <span aria-hidden="true" className="h-px flex-1 bg-border/70" />
          <MonoTag className="text-center text-[10px]">
            Interactive demonstration · simulated data · stored only in this browser session
          </MonoTag>
          <span aria-hidden="true" className="h-px flex-1 bg-border/70" />
        </div>

        {/* Citizen panel */}
        {role === "citizen" ? (
          <div key="citizen" role="tabpanel" id="panel-citizen" aria-labelledby="tab-citizen" className="wt-fade mt-8 grid gap-6 lg:grid-cols-2 [&>*]:min-w-0">
            <Panel title="Report a Missed Pickup" meta="Demo form — local only">
              <form onSubmit={submitReport} className="space-y-4">
                <div>
                  <label htmlFor="rp-location" className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    Collection location
                  </label>
                  <select
                    id="rp-location"
                    value={locId}
                    onChange={(e) => setLocId(e.target.value)}
                    className="mt-1.5 w-full border border-input bg-elevated px-3 py-2.5 text-sm text-foreground"
                  >
                    {DEMO_LOCATIONS.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.id} · {l.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="rp-desc" className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    Short description
                  </label>
                  <textarea
                    id="rp-desc"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="e.g. Bin was still full after the scheduled morning window…"
                    className="mt-1.5 w-full resize-none border border-input bg-elevated px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60"
                  />
                </div>
                {error ? (
                  <p role="alert" className="border border-border bg-elevated px-3 py-2 text-xs text-foreground">
                    {error}
                  </p>
                ) : null}
                <button
                  type="submit"
                  className="w-full bg-primary px-4 py-3 font-display text-sm font-medium text-primary-foreground transition-colors hover:bg-silver sm:w-auto"
                >
                  Submit report (demo)
                </button>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  No real submission is made — the report exists only on this page
                </p>
              </form>
            </Panel>

            <Panel title="Your Reports" meta={`${reports.length} in this session`}>
              {reports.length === 0 ? (
                <div className="border border-dashed border-border px-4 py-10 text-center">
                  <MonoTag>No reports yet — submit the demo form to see one</MonoTag>
                </div>
              ) : (
                <div className="space-y-4">
                  {reports.map((r) => (
                    <div key={r.ref} className="border border-border bg-elevated p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <MonoTag className="text-silver">{r.ref}</MonoTag>
                        <StatusPill status={r.status} />
                      </div>
                      <p className="mt-2 text-sm text-foreground/90">{r.location}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{r.description}</p>
                      <div className="mt-3 pt-1">
                        <TimelineEntry time={r.time} label="Report submitted — awaiting verification against the schedule" last />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Panel>
          </div>
        ) : null}

        {/* Staff panel */}
        {role === "staff" ? (
          <div key="staff" role="tabpanel" id="panel-staff" aria-labelledby="tab-staff" className="wt-fade mt-8 grid gap-6 lg:grid-cols-2 [&>*]:min-w-0">
            <Panel title="Assigned Schedule — VH-02 · 12 MAR" meta="Demo duty list">
              <ul className="space-y-3">
                {pickups.map((p) => (
                  <li key={p.id} className="border border-border bg-elevated p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="font-mono text-xs text-foreground">{p.locationId} · {p.location}</div>
                        <div className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                          Expected window {p.window}
                        </div>
                      </div>
                      <StatusPill status={p.status} />
                    </div>
                    {p.status === "Verified" ? (
                      <div className="mt-2 border-t border-border/60 pt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                        Verified {p.verifiedAt} · {p.evidence}
                      </div>
                    ) : p.status === "Scheduled" || p.status === "Pending verification" || p.status === "Potentially missed" ? (
                      <button
                        type="button"
                        onClick={() => verifyPickup(p.id)}
                        className="mt-2 w-full border border-input bg-background px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-primary hover:text-primary-foreground sm:w-auto"
                      >
                        Mark pickup verified (demo)
                      </button>
                    ) : null}
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-muted-foreground">
                Marking verified records a timestamp and an explicitly simulated location — no real GPS is used
              </p>
            </Panel>

            <Panel title="Completion Status" meta="This session">
              <div className="grid grid-cols-2 gap-3">
                <Metric label="Assigned" value={pickups.length} />
                <Metric label="Verified" value={verifiedCount} />
                <Metric label="Awaiting action" value={pickups.length - verifiedCount} />
                <Metric label="Flagged" value={pickups.filter((p) => p.status === "Potentially missed").length} />
              </div>
              <div className="mt-4 border border-border bg-elevated p-3">
                <MonoTag className="text-muted-foreground">How verification works</MonoTag>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  In the proposed workflow, staff confirm each completed pickup with a confirmation, a timestamp and
                  location evidence. Until then, the pickup stays pending — and may be flagged as{" "}
                  <span className="text-foreground">potentially missed</span> if its deadline passes.
                </p>
              </div>
            </Panel>
          </div>
        ) : null}

        {/* Supervisor panel */}
        {role === "supervisor" ? (
          <div key="supervisor" role="tabpanel" id="panel-supervisor" aria-labelledby="tab-supervisor" className="wt-fade mt-8 space-y-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Metric label="Scheduled pickups" value={pickups.length} />
              <Metric label="Verified" value={verifiedCount} />
              <Metric label="Unverified overdue" value={pickups.filter((p) => p.status === "Potentially missed").length} note="flagged" />
              <Metric label="Open cases" value={cases.filter((c) => c.status !== "Resolved").length} />
            </div>

            <div className="grid gap-6 lg:grid-cols-2 [&>*]:min-w-0">
              <Panel title="Missed & Unverified Queue" meta="Live demo state">
                <DataTable head={["Pickup", "Location", "Window", "Status"]}>
                  {queue.map((p) => (
                    <DataRow key={p.id}>
                      <DataCell className="font-mono text-xs">{p.id}</DataCell>
                      <DataCell className="text-muted-foreground">{p.location}</DataCell>
                      <DataCell className="font-mono text-xs">{p.window}</DataCell>
                      <DataCell>
                        <StatusPill status={p.status} />
                      </DataCell>
                    </DataRow>
                  ))}
                </DataTable>
                <div className="mt-3 border border-border bg-elevated p-3">
                  <MonoTag className="text-muted-foreground">Repeated failures by location</MonoTag>
                  <p className="mt-1.5 text-xs leading-relaxed text-foreground/90">
                    Old Depot Lane (LOC-033) — 3 flags in the last 7 days (simulated history)
                  </p>
                </div>
              </Panel>

              <Panel title={`Escalation Timeline — ${mainCase.id}`} meta={mainCase.location}>
                <div className="pt-1">
                  {mainCase.timeline.map((t, i) => (
                    <TimelineEntry key={i} time={t.time} label={t.label} last={i === mainCase.timeline.length - 1} />
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-border/60 pt-3">
                  <StatusPill status={mainCase.status} />
                  {mainCase.status !== "Resolved" ? (
                    <>
                      <button
                        type="button"
                        onClick={() => assignCase(mainCase.id)}
                        className="border border-input bg-background px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-secondary"
                      >
                        Assign case (demo)
                      </button>
                      <button
                        type="button"
                        onClick={() => resolveCase(mainCase.id)}
                        className="bg-primary px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-primary-foreground transition-colors hover:bg-silver"
                      >
                        Record resolution (demo)
                      </button>
                    </>
                  ) : (
                    <MonoTag className="text-silver">Resolved · {mainCase.resolutionNote}</MonoTag>
                  )}
                </div>
              </Panel>
            </div>

            <Panel title="Collection History" meta="Simulated records">
              <DataTable head={["Pickup", "Location", "Status", "Evidence"]}>
                {pickups.map((p) => (
                  <DataRow key={p.id}>
                    <DataCell className="font-mono text-xs">{p.id}</DataCell>
                    <DataCell className="text-muted-foreground">{p.location}</DataCell>
                    <DataCell>
                      <StatusPill status={p.status} />
                    </DataCell>
                    <DataCell className="text-muted-foreground">{p.evidence ?? "—"}</DataCell>
                  </DataRow>
                ))}
              </DataTable>
            </Panel>
          </div>
        ) : null}
      </div>
    </section>
  );
}
