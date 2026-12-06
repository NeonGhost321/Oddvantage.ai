# Project status — Advantage / ODD-Vantage

**Snapshot:** 2026-11-28 · Phase 02 · Live-reference content population and rebuilt APK

## Verified current state

| Area | Status | Evidence |
|---|---|---|
| Framework | React 19 + Vite 8 + TypeScript single-page app; no migration performed | `package.json`, `src/main.tsx` |
| Home surface | Original ODD-Vantage landing page preserved inside the new shell | `src/components/LandingHome.tsx` |
| Other surfaces | All 20 non-Home destinations are populated from the live reference copy or working local modules; reserved shells remain only as a fallback | `src/content/*`, `src/components/surfaces/InteractiveSurfaces.tsx`, `src/navigation/SurfaceRouter.tsx` |
| How to Use | Complete ten-topic platform guide covering every required master-prompt topic | `src/content/pages.ts` |
| Local preferences | On-device favourite sports, odds format, research depth, risk appetite and sample picks; no server or account | `src/state/Preferences.tsx` |
| Working modules | Browser search/filter, Feeds desk, Research Gate depth, Slip analysis, Settings and Advanced Settings reset all work locally | `src/components/surfaces/InteractiveSurfaces.tsx` |
| Live reference | Route bundles from `https://oddvantage.lovable.app` parsed for genuine copy; no TanStack architecture imported | `lovable-strings.txt`, `src/content/pages.ts` |
| Motion | `motion@14.14.0` via `motion/react`; reusable primitives added | `src/motion/*` |
| Theme | Dark default, light via `data-theme`, early no-flash script, persisted preference, OS default | `src/styles/tokens.css`, `src/theme/ThemeProvider.tsx`, `index.html` |
| Design system | Single token source; liquid-glass, lemon signature, sky accent, shared UI primitives | `src/styles/tokens.css`, `src/components/ui/*` |
| Navigation | Registry, history, direction, submenus, expanded/collapsed dock, gesture targets | `src/navigation/*` |
| Gestures | Pointer events for up/down/left/right; 450ms hold for AVIS only when collapsed | `src/navigation/AdvantageDock.tsx` |
| Android back | Native bridge reports JS-handled state; JS `window.OddVantage.handleBack()` closes popup/menu, collapses dock, or pops history | `MainActivity.java`, `NavigationProvider.tsx` |
| State preservation | Theme, dock/menu state, navigation history, per-destination scroll offsets, and prediction-board tab preserved | `ThemeProvider.tsx`, `NavigationProvider.tsx`, `PredictionBoard.tsx` |
| Live theme cleanup | PredictionBoard and Ticker use shared tokens; stale dark-only colors removed | `PredictionBoard.tsx`, `Ticker.tsx` |
| Database / API / auth | None invented or connected | Source audit |
| Build integrity | `bun run check` and `bun run build` pass; 487 modules transformed | Command output 2026-11-28 |
| APK build | `bash android/build.sh` passes all 8 steps including verification | Command output 2026-11-28 |
| APK alignment | STORED entries are 4-byte aligned before signing by `android/align_apk.py`; no `zipalign` binary needed | `android/build.sh`, `android/align_apk.py`, alignment self-check |
| APK verification | `apksigner verify --verbose` reports v1/v2/v3 true | Command output 2026-11-28 |
| APK asset path | Web bundle lands at `assets/www/index.html`, matching the WebView URL | `unzip -l odd-vantage.apk` |
| APK location | `/data/data/com.termux/files/home/projects/odd-vantage-landing/odd-vantage.apk` (1,337,275 bytes), copied to `/sdcard/Download/odd-vantage.apk` | `stat` |
| Dependency integrity | `bun install --frozen-lockfile` succeeds with no changes | Command output 2026-11-28 |
| Live test download | Install page, restricted APK server, and localtunnel helper added; local and public links verified | `android/download.html`, `android/serve_apk.py`, `android/tunnel.mjs` |

## Reference audit outcome

The extracted reference (`grok-workspace-1.zip`) is a TanStack Start app with 16 routes, seeded/local data, cosmetic auth, and unused DB/connector prewire. Its dock has compact/expanded states and hold-to-open assistant, but only three destinations and no swipe gestures. No explicit “six outstanding pages” list was found. Phase 01 reserved those surfaces; Phase 02 visited `https://oddvantage.lovable.app`, downloaded its route bundles and ported the genuine copy into the existing SPA. No reference architecture, backend or fabricated live data was imported.

## Creative direction

Preserved original ODD-Vantage identity: ODD logo masks, charcoal `#16181c`, lemon `#bef53e`, amber `#e3b46a`, Inter Tight + JetBrains Mono. Added Advantage layer: dark/light themes, `--sky` accent, liquid-glass surfaces, restrained glow, editorial typography and spacing. Inspected references: Wondertabs, Fragment, PCMP.

## Outstanding

- Direct Termux `pm` install remains blocked by SELinux/FUSE and cross-user rules, but the browser install link now provides a usable install path.
- On-device manual QA is still pending: open the live link, install, and verify gestures, 450ms hold, Android back, light-theme contrast, reduced motion, animation smoothness, and the new local modules.
- No backend, database, auth provider, live odds/news/weather, or AI model is connected by design. Weather, News, Messages, Now Playing, Progression and AVIS explicitly say so.
- The six additional page specifications have not been supplied; no contents were invented for them.

## Next phase

Only when a data source or one of the six specifications is supplied: connect the real provider/model, replace the honest unavailable states, then repeat build, APK, and device QA.
