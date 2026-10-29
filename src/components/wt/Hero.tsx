import * as React from "react";
import { HeroScene, hasWebGL } from "./HeroScene";
import { usePrefersReducedMotion } from "./hooks";
import { MonoTag } from "./bits";

/** Static CSS composition used when WebGL is unavailable. */
function HeroFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative h-[72vmin] w-[72vmin]">
        <div className="absolute inset-0 rounded-full border border-border/70" />
        <div className="absolute inset-[7%] rounded-full border border-border/50" />
        <div className="absolute inset-[15%] rounded-full border border-border/40" />
        <div className="absolute inset-[24%] rounded-full border border-border/60" />
        <div className="absolute inset-[31%] rounded-full bg-gradient-to-br from-silver/50 via-elevated to-background" />
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,transparent_40%,#050505_78%)]" />
      </div>
    </div>
  );
}

export function Hero() {
  const [webgl] = React.useState(hasWebGL);
  const [ready, setReady] = React.useState(false);
  const reduced = usePrefersReducedMotion();

  return (
    <section id="top" className="relative flex min-h-svh flex-col overflow-hidden">
      {/* 3D composition — right-weighted on desktop, centred behind on mobile */}
      <div
        className="pointer-events-none absolute inset-0 md:left-[32%]"
        aria-hidden="true"
        data-scene-ready={ready && webgl ? "true" : undefined}
      >
        {webgl ? <HeroScene onReady={() => setReady(true)} /> : <HeroFallback />}
        {/* legibility gradients — stronger on mobile where the scene sits behind text */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent md:from-background md:via-background/30" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-14 pt-32 md:px-10 md:pt-36">
        <div className="wt-fade" style={{ animationDelay: "100ms" }}>
          <MonoTag className="text-silver">Collection Intelligence System</MonoTag>
        </div>

        <h1 className="mt-6 font-display text-[clamp(3.1rem,10vw,8.75rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
          <span className="wt-fade block" style={{ animationDelay: "220ms" }}>
            Every pickup.
          </span>
          <span
            className="wt-fade wt-outline-text block md:ml-[0.06em]"
            style={{ animationDelay: "340ms" }}
          >
            Accounted for.
          </span>
        </h1>

        <p
          className="wt-fade mt-7 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg"
          style={{ animationDelay: "460ms" }}
        >
          Verify scheduled waste collection. Detect missed pickups. Escalate unresolved cases.
          Track every resolution.
        </p>

        <div
          className="wt-fade mt-10 flex flex-wrap items-center gap-3 md:gap-4"
          style={{ animationDelay: "580ms" }}
        >
          <a
            href="#preview"
            className="inline-flex items-center bg-primary px-7 py-3.5 font-display text-sm font-medium tracking-wide text-primary-foreground transition-colors hover:bg-silver"
          >
            Explore the System
          </a>
          <a
            href="#workflow"
            className="inline-flex items-center border border-input bg-background/40 px-7 py-3.5 font-display text-sm font-medium tracking-wide text-foreground backdrop-blur-sm transition-colors hover:bg-secondary"
          >
            See How It Works
          </a>
        </div>

        <div
          className="wt-fade mt-12 hidden md:block"
          style={{ animationDelay: "700ms" }}
        >
          <MonoTag className="text-muted-foreground/70">
            {reduced ? "Reduced motion enabled" : webgl && ready ? "Rendered locally · WebGl" : "Rendering…"}
          </MonoTag>
        </div>
      </div>

      <div className="relative z-10 border-t border-border/60 bg-background/30 backdrop-blur-[2px]">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-10">
          <div className="flex flex-wrap gap-x-8 gap-y-1.5">
            <MonoTag>Verification</MonoTag>
            <MonoTag>Detection</MonoTag>
            <MonoTag className="hidden sm:inline">Escalation</MonoTag>
            <MonoTag className="hidden md:inline">Resolution tracking</MonoTag>
          </div>
          <div className="flex items-center gap-3" aria-hidden="true">
            <MonoTag className="hidden sm:inline">Scroll</MonoTag>
            <span className="relative h-10 w-px overflow-hidden bg-border">
              <span className="wt-scroll-line absolute inset-0 bg-foreground/70" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
