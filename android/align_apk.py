#!/usr/bin/env python3
"""Minimal zipalign replacement for this local APK build.

Aligns the data offset of STORED entries to 4 bytes by padding the local extra
field. Deflated entries are copied by recompressing their payload.
"""
import struct
import sys
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_STORED

ALIGNMENT = 4
EXTRA_ID = 0xD935


def make_extra(name_len: int, local_offset: int) -> bytes:
    base = local_offset + 30 + name_len
    pad = (-(base + 4)) % ALIGNMENT
    return struct.pack("<HH", EXTRA_ID, pad) + (b"\0" * pad)


def align(source: Path, target: Path) -> None:
    with ZipFile(source, "r") as source_zip, open(target, "wb") as raw:
        with ZipFile(raw, "w") as target_zip:
            for info in source_zip.infolist():
                data = source_zip.read(info.filename)
                copied = ZipInfo(info.filename, info.date_time)
                copied.compress_type = info.compress_type
                copied.create_system = info.create_system
                copied.external_attr = info.external_attr
                copied.internal_attr = info.internal_attr
                copied.comment = info.comment

                if info.compress_type == ZIP_STORED:
                    name_len = len(info.filename.encode("utf-8"))
                    copied.extra = make_extra(name_len, raw.tell())
                else:
                    copied.extra = b""

                target_zip.writestr(copied, data)


def verify(path: Path) -> None:
    with open(path, "rb") as handle:
        with ZipFile(path, "r") as archive:
            for info in archive.infolist():
                if info.compress_type != ZIP_STORED:
                    continue
                handle.seek(info.header_offset)
                header = handle.read(30)
                if header[:4] != b"PK\x03\x04":
                    raise SystemExit(f"Bad local header: {info.filename}")
                name_len, extra_len = struct.unpack_from("<HH", header, 26)
                data_offset = info.header_offset + 30 + name_len + extra_len
                if data_offset % ALIGNMENT:
                    raise SystemExit(f"Unaligned stored entry: {info.filename} @ {data_offset}")


def main() -> None:
    if len(sys.argv) != 3:
        raise SystemExit("usage: align_apk.py <input.apk> <output.apk>")
    source, target = Path(sys.argv[1]), Path(sys.argv[2])
    align(source, target)
    verify(target)
    print(f"aligned {target}")


if __name__ == "__main__":
    main()
