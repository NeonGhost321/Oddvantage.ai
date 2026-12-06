# Android release notes

## Build method

Local WebView APK built without a full Gradle/Android SDK platform install:

- `javac` + `d8` compile Java sources to `classes.dex`.
- `aapt2` compiles resources and links manifest/assets.
- `dist/` is copied unmodified into `android/app/src/main/assets/www/`.
- `aapt2 link -A android/app/src/main/assets` preserves the `www/` prefix so `file:///android_asset/www/index.html` resolves.
- Python helpers resize the launcher icon, append `classes.dex`, and align stored ZIP entries before signing.
- `apksigner` signs with `android/debug.keystore`.

`zipalign` is not installed, so `android/align_apk.py` pads local extra fields to make all STORED entries 4-byte aligned before `apksigner` runs. This app bundles no native `.so` libraries, so page-sized native-library alignment is not applicable.

## Toolchain verified 2026-11-28

| Tool | Version / source |
|---|---|
| Java | 21.0.13.1 |
| aapt2 | 2.20-android-16.0.0_r4 |
| d8 | 9.2.4-dev |
| apksigner | 0.9 |
| android.jar | `com.google.android:android:4.1.1.4` from Maven Central, cached at `/data/data/com.termux/files/usr/tmp/opencode/android.jar` |
| Compile shim | `android/compat/android/webkit/JavascriptInterface.java`, excluded from `classes.dex`; runtime API 17+ provides it |
| APK aligner | `android/align_apk.py` (Python 3), used before signing |

The cached `android.jar` was removed by a server restart and restored from Maven Central. The compile-only shim is necessary because the API 16 stub lacks `android.webkit.JavascriptInterface`, while the app targets modern WebViews.

## Current APK

- Path: `/data/data/com.termux/files/home/projects/odd-vantage-landing/odd-vantage.apk`
- Copy: `/sdcard/Download/odd-vantage.apk`
- Package: `com.oddvantage.app`
- Label: `ODD`
- Launcher icon: lime “ODD” glyph on dark, generated from `src/assets/apple-touch-icon.png`
- Signature: local debug self-signed RSA 2048, CN `ODD-Vantage`
- Size: 1,337,275 bytes (≈1.3M) — rebuilt after Phase 02 content population
- Verification: v1 true, v2 true, v3 true; v3.1/v3.2/v4 false for this signer
- Alignment: all STORED entries 4-byte aligned before signing; helper self-verification passes

## Live test download

- Same-device install page: `http://127.0.0.1:8080/download.html`
- Same-device direct APK: `http://127.0.0.1:8080/odd-vantage.apk`
- LAN page (IP can change): `http://10.210.197.98:8080/download.html`
- Temporary public page: `bun run expose:apk`, then open the printed `https://*.loca.lt/download.html` URL
- Current session URL: `https://odd-vantage-test.loca.lt/download.html` (temporary; valid while the tunnel runs)

`android/serve_apk.py` serves only `/`, `/download.html`, `/odd-vantage.apk` and `/health`; the APK is returned as `application/vnd.android.package-archive`. `android/tunnel.mjs` uses the `localtunnel` Node API because the Cloudflared and localtunnel CLI paths do not resolve/run correctly inside Termux. `android/keep_exposed.sh` wraps it in an auto-restart loop; `bun run expose:apk:once` skips the loop.

## Back bridge contract

- JS registers `window.OddVantage.handleBack()` and reports `OddVantageBridge.setBackHandler(canHandleBack)`.
- Native back closes AVIS popup → closes submenu → collapses expanded dock → pops navigation history → falls back to WebView history → exits.
- The annotation shim is not shipped in `classes.dex`; runtime uses the platform annotation.

## Rebuild

```sh
cd /data/data/com.termux/files/home/projects/odd-vantage-landing
bun run check
bun run build
bash android/build.sh
apksigner verify --verbose odd-vantage.apk
cp odd-vantage.apk /sdcard/Download/odd-vantage.apk

# Live test links
bun run serve:apk
bun run expose:apk   # optional temporary public URL
```

`bash android/build.sh` bundles web assets, compiles resources/Java/Dalvik, runs `align_apk.py`, signs the aligned APK, and verifies it. Do not sign before alignment.

If `android.jar` is missing:

```sh
curl -fL -o /data/data/com.termux/files/usr/tmp/opencode/android.jar \
  https://repo1.maven.org/maven2/com/google/android/android/4.1.1.4/android-4.1.1.4.jar
```

## Known limitations

- Direct install from Termux `pm` is still blocked: it cannot read app-private (`u:object_r:app_data_file`) or shared-storage FUSE APK paths, and stdin install requires `INTERACT_ACROSS_USERS_FULL`. Use the browser download link instead.
- `adb devices` reports no attached device.
- The public tunnel URL is temporary and works only while `bun run expose:apk` and `bun run serve:apk` are running; the LAN IP may change.
- The browser may prompt to allow “Install unknown apps”; this is an Android requirement, not an app permission.
- `d8` emits a benign warning about the old stub missing `java.lang.Object`.
- No native permissions or external network access are required by the bundled site.
- Debug keystore is local to this machine; replace with a release keystore for distribution.
- On-device gesture/back/theme QA is still outstanding.
