<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

# WasteTrack landing page

- The landing page is a single route at `src/routes/index.tsx` with `ssr: false`; all sections are components under `src/components/wt/` and anchor-scroll to each other by design (user asked for one long scrolling landing page).
- The 3D hero lives in `src/components/wt/HeroScene.tsx` (procedural React Three Fiber scene, no external 3D assets). It falls back to a static CSS composition (`HeroFallback`) when WebGL is unavailable, and sets `data-scene-ready` on its wrapper once rendered.
- Design tokens are strictly monochromatic (black/silver) in `src/styles.css`; never introduce chromatic color. Fonts are Space Grotesk (display), IBM Plex Sans (body), IBM Plex Mono (metadata), loaded via <link> in `src/routes/__root.tsx`.
- All demo data is fictional and comes from `src/data/demo.ts`; no backend, auth, or persistence — demo state is local to the browser session and must stay clearly labeled as simulated.
