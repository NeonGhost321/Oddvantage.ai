# QA report

**Last verified:** 2026-11-28 · Phase 02 content population, web, APK, alignment and signature verification

## Passing

| Check | Result |
|---|---|
| `bun run check` (`tsc --noEmit`) | PASS |
| `bun run build` | PASS — 487 modules transformed, `dist/` generated |
| Theme no-flash script | PASS — present in `dist/index.html` and APK web bundle |
| Single token source | PASS — one `:root` in `tokens.css`; `global.css` imports it |
| Light theme tokens | PASS — `[data-theme="light"]` defined for all surface/text/accent tokens |
| Theme persistence | PASS — source check: localStorage + OS preference + early script |
| Reusable UI primitives | PASS — `GlassCard`, `Chip`, `IconButton`, `ThemeToggle` |
| Motion primitives | PASS — source and bundle checks |
| Reduced-motion paths | PASS — source check across all new primitives and CSS blanket rule |
| Navigation destinations | PASS — 11 primary + 5 Profile + 5 More ids registered |
| Gesture mapping | PASS — UP Now Playing, DOWN Weather, LEFT Browser, RIGHT Messages |
| Long press | PASS — 450ms timer, collapsed-only, cancels after 10px movement |
| Android back contract | PASS — native bridge + JS handler + history fallback in source and dex strings |
| Prediction-board tab persistence | PASS — `sessionStorage` key `oddvantage-board-sport` with safe fallback |
| Theme-aware board/ticker colors | PASS — `--lime` / `--muted-2` replace stale `--cyan` / hard-coded dark values |
| APK build | PASS — `bash android/build.sh` completed all 8 steps, including verification |
| APK verification | PASS — v1/v2/v3 signatures true; v3.1/v3.2/v4 false as expected for this signer |
| APK alignment | PASS — `align_apk.py` runs before signing; all stored entries are 4-byte offset aligned |
| APK web path | PASS — `assets/www/index.html` and `assets/www/assets/*` present |
| APK bridge strings | PASS — `OddVantageBridge`, `setBackHandler`, `window.OddVantage.handleBack()` |
| APK copy | PASS — copied to `/sdcard/Download/odd-vantage.apk` |
| Dependency lockfile | PASS — `bun install --frozen-lockfile`, 313 installs, no changes |
| Live install page | PASS — `/download.html` returns 200 and renders install instructions |
| Direct APK link | PASS — `/odd-vantage.apk` returns 200 with `application/vnd.android.package-archive` |
| Public tunnel helper | PASS — `bun run expose:apk` starts the localtunnel Node API against the local server |
| Public install URL | PASS — `https://odd-vantage-test.loca.lt/download.html` serves the page; direct APK returns correct MIME type |
| Content surface routing | PASS — 20 non-Home destinations render from `SurfaceRouter`; reserved shell only as fallback |
| Ten-topic How to Use | PASS — all required master-prompt topics present in source and production bundle |
| Local preferences | PASS — favourite sports, odds format, depth, risk appetite and picks persisted in localStorage |
| Interactive modules | PASS — Browser search/filter, Feeds risk filter, Research depth, Slip analysis, Settings reset compile into bundle |
| New APK copy | PASS — `Understanding the platform` and `Ask with screenshot` present in dex-packaged web bundle |
| APK size | 1,337,275 bytes, mirrored to `/sdcard/Download/odd-vantage.apk` |

## Resolved findings

| Finding | Resolution |
|---|---|
| Duplicate `:root` tokens in `global.css` | Removed; `tokens.css` is the single source |
| Hard-coded dark-only surfaces | Mapped to shared tokens with light overrides |
| Stale ambient orb class names | Changed to `--lime` / `--amber` |
| No light/dark provider | Added `ThemeProvider` and no-flash inline script |
| No motion primitives | Added `src/motion/*` with reduced-motion paths |
| No navigation shell | Added `AppShell`, registry, provider, dock, reserved surface, AVIS popup |
| Android back did not understand app state | Added native flag bridge + JS `handleBack()` |
| APK bundled web files outside `www/` | Fixed `aapt2` asset root; `assets/www/index.html` verified |
| Old android.jar lacked `JavascriptInterface` | Added compile-only shim excluded from dex |
| Prediction-board tab reset on Home unmount | Persisted selected sport in `sessionStorage` |
| Stale Ticker/PredictionBoard colors | Switched to shared `--lime` / `--muted-2` tokens |
| APK had no alignment step | Added `android/align_apk.py` before signing; `zipalign` no longer required |
| No browser-based install path | Added install page, restricted APK server, and temporary localtunnel public link |

## Remaining limitations

| Severity | Item | Notes |
|---|---|---|
| Blocked here | Direct Termux install | `pm` cannot read app-private/FUSE APK paths and stdin install lacks `INTERACT_ACROSS_USERS_FULL`; use the browser install link instead. |
| Pending | On-device manual QA | Open the local or public link, install through the browser, and run the checklist below. |
| Low | d8 warning | Old stub reports missing `java.lang.Object`; build succeeds |
| Low | Preview server | Must be restarted with `bun run preview -- --host --port 4173` if a browser demo is needed |

## Honesty / data checks

- All non-Home destinations now have real reference-derived copy or an explicitly unavailable state; no live data, account info, news, weather, odds, or AI answers were fabricated.
- Landing sample board remains labelled sample data; newsletter remains preview-only.
- Reference route bundles were parsed for copy only; no backend or TanStack architecture was imported.
- Weather shows no invented readings; News, Messages, Now Playing, Progression and AVIS state plainly that no provider/model is connected.
- No six outstanding pages were invented.

## On-device QA checklist

1. Open the live install link — same-device `http://127.0.0.1:8080/download.html` or the temporary public `https://odd-vantage-test.loca.lt/download.html` — and tap **Download APK**. If localtunnel shows a confirmation screen, tap **Continue**.
2. Confirm landing page renders identically to previous build on Home.
3. Toggle theme in the marketing nav; restart app and confirm persistence.
4. Collapse/expand dock; verify grid and submenus.
5. Swipe up/down/left/right on the dock; verify Now Playing / Weather / Browser / Messages.
6. Hold the collapsed dock for 450ms; verify AVIS popup only when collapsed.
7. Press Android back repeatedly; verify popup → submenu → collapse → history → exit order.
8. Navigate away from Home and back; verify scroll offset restoration.
9. Select a non-default prediction-board sport, navigate away and back, and verify the tab is retained.
10. Enable OS reduced motion and repeat key transitions.
11. Open More → How to Use and confirm all ten guide topics render and scroll.
12. Open Browser: search a team, switch sport and window, clear filters, add a pick to the slip.
13. Open Profile → Slip and run Analyze; remove a leg and clear the slip.
14. Change Settings preferences, navigate away and back, then confirm they persist.
15. Open Research Gate: switch Quick/Balanced/Deep, choose a fixture, and confirm no AI answer is invented.
16. Confirm Weather, News, Messages, Now Playing, Progression and AVIS display honest unavailable states.
