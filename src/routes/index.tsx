import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/wt/Nav";
import { Hero } from "@/components/wt/Hero";
import { Problem } from "@/components/wt/Problem";
import { Workflow } from "@/components/wt/Workflow";
import { Features } from "@/components/wt/Features";
import { SystemPreview } from "@/components/wt/SystemPreview";
import { EscalationDemo } from "@/components/wt/EscalationDemo";
import { Closing } from "@/components/wt/Closing";

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      {
        title: "WasteTrack — Collection Verification & Missed-Pickup Escalation",
      },
      {
        name: "description",
        content:
          "WasteTrack verifies scheduled waste collection, detects missed pickups, escalates unresolved cases, and tracks every resolution.",
      },
      { property: "og:title", content: "WasteTrack — Every pickup. Accounted for." },
      {
        property: "og:description",
        content:
          "Verify scheduled waste collection. Detect missed pickups. Escalate unresolved cases. Track every resolution.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IndexPage,
});

function IndexPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Workflow />
        <Features />
        <SystemPreview />
        <EscalationDemo />
        <Closing />
      </main>
    </div>
  );
}
