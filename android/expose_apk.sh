#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PORT="${PORT:-8080}"
export PORT

if ! curl -fsS --max-time 3 "http://127.0.0.1:$PORT/health" >/dev/null; then
  echo "APK server is not running. Start it first: bun run serve:apk" >&2
  exit 1
fi

exec node "$ROOT/android/tunnel.mjs"
