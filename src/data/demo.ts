// WasteTrack demo data. All records are fictional and clearly labelled as
// simulated in the UI. No real citizens, staff, municipalities or operations
// are represented. Kept in one module so a future backend can replace it.

export type PickupStatus =
  | "Scheduled"
  | "Verified"
  | "Pending verification"
  | "Potentially missed"
  | "Escalated"
  | "Resolved";

export interface DemoPickup {
  id: string;
  locationId: string;
  location: string;
  zone: string;
  date: string;
  window: string;
  vehicle: string;
  status: PickupStatus;
  verifiedAt?: string;
  evidence?: string;
}

export const DEMO_LOCATIONS = [
  { id: "LOC-014", name: "Sector 7 · Market Road", zone: "Zone A" },
  { id: "LOC-021", name: "Riverside Block C", zone: "Zone A" },
  { id: "LOC-033", name: "Old Depot Lane", zone: "Zone B" },
  { id: "LOC-047", name: "North Industrial Gate", zone: "Zone B" },
];

export const DEMO_PICKUPS: DemoPickup[] = [
  {
    id: "PU-2601",
    locationId: "LOC-014",
    location: "Sector 7 · Market Road",
    zone: "Zone A",
    date: "12 MAR",
    window: "07:30 – 08:30",
    vehicle: "VH-02",
    status: "Verified",
    verifiedAt: "08:12",
    evidence: "Staff confirmation · simulated location record",
  },
  {
    id: "PU-2602",
    locationId: "LOC-021",
    location: "Riverside Block C",
    zone: "Zone A",
    date: "12 MAR",
    window: "08:00 – 09:00",
    vehicle: "VH-02",
    status: "Pending verification",
  },
  {
    id: "PU-2603",
    locationId: "LOC-033",
    location: "Old Depot Lane",
    zone: "Zone B",
    date: "12 MAR",
    window: "09:15 – 10:15",
    vehicle: "VH-05",
    status: "Potentially missed",
  },
  {
    id: "PU-2604",
    locationId: "LOC-047",
    location: "North Industrial Gate",
    zone: "Zone B",
    date: "12 MAR",
    window: "10:30 – 11:30",
    vehicle: "VH-05",
    status: "Scheduled",
  },
];

export interface DemoCase {
  id: string;
  pickupId: string;
  location: string;
  reported: string;
  status: PickupStatus;
  assignedTo?: string;
  timeline: { time: string; label: string }[];
  resolutionNote?: string;
}

export const DEMO_CASES: DemoCase[] = [
  {
    id: "CASE-0441",
    pickupId: "PU-2603",
    location: "Old Depot Lane (LOC-033)",
    reported: "11:02",
    status: "Escalated",
    timeline: [
      { time: "10:15", label: "Expected collection window ended without verification" },
      { time: "10:55", label: "Flagged as potentially missed after grace period" },
      { time: "11:02", label: "Alert raised in demo workflow" },
      { time: "11:32", label: "Escalation threshold reached — supervisor review (simulated)" },
    ],
  },
  {
    id: "CASE-0440",
    pickupId: "PU-2602",
    location: "Riverside Block C (LOC-021)",
    reported: "09:20",
    status: "Pending verification",
    timeline: [
      { time: "09:00", label: "Expected collection window ended" },
      { time: "09:20", label: "Awaiting verification within grace period" },
    ],
  },
];

export const WORKFLOW_STAGES = [
  {
    n: "01",
    title: "Schedule",
    short: "Schedules are assigned to locations and time windows.",
    detail:
      "Every collection location receives a schedule with a defined date and expected time window, so each pickup has a clear, checkable expectation.",
    points: ["Locations and zones", "Expected time windows", "Assigned vehicles"],
  },
  {
    n: "02",
    title: "Verify",
    short: "Completed pickups are confirmed with evidence.",
    detail:
      "A completed pickup is confirmed in the proposed system with a staff confirmation, a timestamp, and simulated location evidence attached to the record.",
    points: ["Staff confirmation", "Recorded timestamp", "Simulated location evidence"],
  },
  {
    n: "03",
    title: "Detect",
    short: "A passed deadline without verification is flagged for review.",
    detail:
      "When the collection deadline passes without valid verification, the pickup is flagged as potentially missed. The flag is a signal for review — not proof the vehicle never arrived.",
    points: ["Deadline monitoring", "Grace period", "Flagged for review, not presumed failed"],
  },
  {
    n: "04",
    title: "Alert",
    short: "A flagged pickup raises an alert in the workflow.",
    detail:
      "A potentially missed pickup generates an alert in the proposed workflow so operations staff can see and act on it instead of it going unnoticed.",
    points: ["Missed-pickup event", "Visible in the alert queue", "Linked to its schedule record"],
  },
  {
    n: "05",
    title: "Escalate",
    short: "Unresolved cases move to the responsible supervisor.",
    detail:
      "If a case remains unresolved for the configured interval, it escalates to the appropriate supervisor or escalation level automatically within the proposed workflow.",
    points: ["Configured escalation threshold", "Supervisor-level review", "Repeated failures surfaced"],
  },
  {
    n: "06",
    title: "Resolve",
    short: "The case is closed with a traceable history.",
    detail:
      "The responsible person records what happened, documents the resolution, and closes the event — leaving a complete, traceable history of the case.",
    points: ["Resolution notes", "Closure timestamp", "Traceable case history"],
  },
];
