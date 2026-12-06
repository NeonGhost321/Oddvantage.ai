#!/usr/bin/env python3
"""Serve only the ODD-Vantage install page and APK, without exposing source files."""
from __future__ import annotations

import argparse
import socket
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PROJECT = ROOT.parent
APK = PROJECT / "odd-vantage.apk"
PAGE = ROOT / "download.html"


def primary_ip() -> str:
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
            sock.connect(("8.8.8.8", 80))
            return sock.getsockname()[0]
    except OSError:
        return "127.0.0.1"


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def _resolve(self):
        path = self.path.split("?", 1)[0].split("#", 1)[0].rstrip("/") or "/"

        if path in {"/", "/download", "/download.html", "/install"}:
            if not PAGE.is_file():
                return None
            return PAGE.read_bytes(), "text/html; charset=utf-8", None

        if path in {"/odd-vantage.apk", "/apk", "/download.apk"}:
            if not APK.is_file():
                return None
            return (
                APK.read_bytes(),
                "application/vnd.android.package-archive",
                "odd-vantage.apk",
            )

        if path == "/health":
            return b"ok", "text/plain; charset=utf-8", None

        return None

    def _respond(self, head_only: bool = False) -> None:
        resolved = self._resolve()
        if resolved is None:
            body, content_type, filename, status = (
                b"Not found",
                "text/plain; charset=utf-8",
                None,
                404,
            )
        else:
            body, content_type, filename = resolved
            status = 200

        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store, max-age=0")
        self.send_header("X-Content-Type-Options", "nosniff")
        if filename:
            self.send_header("Content-Disposition", f'attachment; filename="{filename}"')
        self.end_headers()
        if not head_only:
            self.wfile.write(body)

    def do_GET(self) -> None:
        self._respond()

    def do_HEAD(self) -> None:
        self._respond(head_only=True)


def main() -> None:
    parser = argparse.ArgumentParser(description="Serve the ODD-Vantage test APK")
    parser.add_argument("--host", default="127.0.0.1", help="Bind address")
    parser.add_argument("--port", type=int, default=8080, help="Bind port")
    args = parser.parse_args()

    if not APK.is_file():
        raise SystemExit(f"Missing APK: {APK}. Run bash android/build.sh first.")
    if not PAGE.is_file():
        raise SystemExit(f"Missing install page: {PAGE}")

    server = ThreadingHTTPServer((args.host, args.port), Handler)
    display_host = primary_ip() if args.host == "0.0.0.0" else args.host
    base = f"http://{display_host}:{args.port}"

    print(f"ODD-Vantage test build: {base}/download.html")
    print(f"Direct APK link: {base}/odd-vantage.apk")
    print("Press Ctrl+C to stop.")

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
