#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
APP_DIR="$ROOT/android/app/src/main"
BUILD="$ROOT/android/build"
DIST="$ROOT/dist"
ASSETS="$APP_DIR/assets/www"
RES="$APP_DIR/res"
JAVA_SRC="$APP_DIR/java"
COMPAT_JAVA="$ROOT/android/compat"
MANIFEST="$APP_DIR/AndroidManifest.xml"
KEYSTORE="$ROOT/android/debug.keystore"
ANDROID_JAR="${ANDROID_JAR:-/data/data/com.termux/files/usr/tmp/opencode/android.jar}"
UNSIGNED_APK="$BUILD/app-unsigned.apk"
RAW_APK="$BUILD/app-dex.apk"
ALIGNED_APK="$BUILD/app-aligned.apk"
OUTPUT_APK="$ROOT/odd-vantage.apk"

if [ ! -f "$DIST/index.html" ]; then
  echo "Build the web app first: bun run build" >&2
  exit 1
fi
if [ ! -f "$ANDROID_JAR" ]; then
  echo "android.jar not found at $ANDROID_JAR" >&2
  exit 1
fi

for tool in aapt2 javac d8 apksigner keytool python3; do
  command -v "$tool" >/dev/null || { echo "Missing tool: $tool" >&2; exit 1; }
done

echo "[1/8] Clean build directories"
rm -rf "$BUILD" "$OUTPUT_APK"
mkdir -p "$BUILD/gen" "$BUILD/classes" "$BUILD/dex" "$ASSETS"

echo "[2/8] Bundle web assets and generate launcher icons"
rm -rf "$ASSETS"/*
cp -a "$DIST"/. "$ASSETS"/
python3 "$ROOT/android/make_icons.py" "$ROOT/src/assets/apple-touch-icon.png" "$RES"

echo "[3/8] Compile Android resources"
aapt2 compile --dir "$RES" -o "$BUILD/res.zip"

echo "[4/8] Link resources, manifest and assets"
aapt2 link \
  -o "$UNSIGNED_APK" \
  -I "$ANDROID_JAR" \
  --manifest "$MANIFEST" \
  -A "$APP_DIR/assets" \
  --java "$BUILD/gen" \
  --min-sdk-version 21 \
  --target-sdk-version 34 \
  "$BUILD/res.zip"

echo "[5/8] Compile Java sources"
find "$BUILD/gen" -name 'R.java' > "$BUILD/sources.txt"
find "$JAVA_SRC" -name '*.java' >> "$BUILD/sources.txt"
find "$COMPAT_JAVA" -name '*.java' >> "$BUILD/sources.txt"
javac -nowarn -source 8 -target 8 -Xlint:-options -classpath "$ANDROID_JAR" \
  -d "$BUILD/classes" @"$BUILD/sources.txt"

echo "[6/8] Convert classes to Dalvik bytecode"
find "$BUILD/classes" -name '*.class' ! -path '*/android/webkit/JavascriptInterface.class' -print0 | xargs -0 d8 \
  --lib "$ANDROID_JAR" \
  --min-api 21 \
  --output "$BUILD/dex"

echo "[7/8] Assemble, align and sign APK"
python3 "$ROOT/android/add_dex.py" "$UNSIGNED_APK" "$BUILD/dex/classes.dex" "$RAW_APK"
python3 "$ROOT/android/align_apk.py" "$RAW_APK" "$ALIGNED_APK"

if [ ! -f "$KEYSTORE" ]; then
  keytool -genkeypair -v \
    -keystore "$KEYSTORE" \
    -storepass android \
    -keypass android \
    -alias androiddebugkey \
    -keyalg RSA \
    -keysize 2048 \
    -validity 10000 \
    -dname "CN=ODD-Vantage, OU=Development, O=ODD-Vantage, L=Lagos, ST=Lagos, C=NG" >/dev/null
fi

apksigner sign \
  --ks "$KEYSTORE" \
  --ks-key-alias androiddebugkey \
  --ks-pass pass:android \
  --key-pass pass:android \
  --out "$OUTPUT_APK" \
  "$ALIGNED_APK"

echo "[8/8] Verify APK"
apksigner verify --verbose "$OUTPUT_APK"

echo
echo "APK: $OUTPUT_APK"
ls -lh "$OUTPUT_APK"
