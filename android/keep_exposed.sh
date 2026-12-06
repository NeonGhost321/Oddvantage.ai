#!/usr/bin/env bash
set -uo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PORT="${PORT:-8080}"

while true; do
  if curl -fsS --max-time 3 "http://127.0.0.1:$PORT/health" >/dev/null; then
    echo "[$(date -u +%H:%M:%S)] Starting localtunnel..."
    node "$ROOT/android/tunnel.mjs" || true
  else
    echo "[$(date -u +%H:%M:%S)] APK server is down; waiting for bun run serve:apk"
  fi
  sleep 3
done
