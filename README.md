# Odd Vantage — landing page

Fully animated marketing site for the Odd Vantage AI sports-intelligence concept.

```sh
bun install --frozen-lockfile
bun run dev      # http://localhost:5173
bun run build    # typecheck + production bundle in dist/
bun run preview

# Android WebView test build
bun run apk       # signed, aligned APK
bun run serve:apk # install page + direct APK link on port 8080
bun run expose:apk # temporary public https link via localtunnel Node API
```

## Android live test build

- Same-device install page: `http://127.0.0.1:8080/download.html`
- Same-device direct APK: `http://127.0.0.1:8080/odd-vantage.apk`
- LAN install page: `http://10.210.197.98:8080/download.html` (device IP may change)
- Public link: run `bun run expose:apk` and use the printed `https://*.loca.lt/download.html` URL
- Current session: `https://odd-vantage-test.loca.lt/download.html` (temporary)

The local server exposes only the install page, APK and health check — no project source is served. The public tunnel URL is temporary; `bun run expose:apk` auto-restarts it if it drops, while `bun run expose:apk:once` runs a single tunnel.

## What's here

- `src/components/` — navigation, hero, ambient glow, signal board, features, steps, stats, signup, footer
- `src/styles/global.css` — dark glass design system, glow layers, keyframes, reduced-motion fallback
- `src/data/sample.ts` — **illustrative** fixtures and market movement (not live data)
- `src/content/` — reference-derived page copy and a shared content-surface renderer
- `src/components/surfaces/` — working local Browser, Feeds, Research, Settings, Slip and honest unavailable states
- `src/state/Preferences.tsx` — on-device preferences and sample picks; no account or server
- `motion/react` — scroll reveals, stagger, layout tab pill, tab transitions, count-up stats
- CSS keyframes — aurora drift, orbit, marquee, float, shimmer, dot pulse

## OpenCode skills (project-local)

| ID | Purpose |
|----|---------|
| `motion-design` | Motion tokens, micro-interaction recipes, reduced-motion rules |
| `glow-system` | Palette, three-layer glow recipe, glass-card pattern |
| `landing-audit` | Pre-ship audit for motion, a11y, honesty, performance |

Load them with the `skill` tool, e.g. `skill({ id: "motion-design" })`.

## OpenCode plugin (project-local)

`.opencode/plugins/odd-vantage-motion/` registers:

- `/motion-check` — audit animations and reduced-motion coverage
- `/glow-polish` — apply restrained glow accents to a section or the whole page
- `oddvantage_tokens` tool — exact color/motion/glow tokens
- a `context` hook that keeps brand and data-honesty rules in every model call

The plugin and skills auto-load when OpenCode runs in this directory (`opencode plugin list` / `/api/skill` confirm registration).

## Honesty note

All teams, fixtures, odds, confidence values, and coverage figures are sample interface data. The signup form is a preview only and sends nothing. No live sports, weather, news, media, auth, payment or AI service is connected; surfaces without a provider say so explicitly.
