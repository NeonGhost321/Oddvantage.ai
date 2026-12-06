#!/usr/bin/env python3
"""Create density-specific launcher icons from the reference ODD glyph."""
import os
import struct
import sys
import zlib

SIZES = {
    "mipmap-mdpi": 48,
    "mipmap-hdpi": 72,
    "mipmap-xhdpi": 96,
    "mipmap-xxhdpi": 144,
    "mipmap-xxxhdpi": 192,
}


def decode_png(path):
    data = open(path, "rb").read()
    if data[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError("not a PNG: " + path)
    pos = 8
    idat = bytearray()
    w = h = None
    while pos < len(data):
        length = struct.unpack(">I", data[pos:pos + 4])[0]
        kind = data[pos + 4:pos + 8]
        payload = data[pos + 8:pos + 8 + length]
        pos += 12 + length
        if kind == b"IHDR":
            w, h, depth, color, _, _, interlace = struct.unpack(">IIBBBBB", payload)
            if depth != 8 or color != 6 or interlace:
                raise ValueError("expected 8-bit RGBA, non-interlaced PNG")
        elif kind == b"IDAT":
            idat.extend(payload)
        elif kind == b"IEND":
            break

    raw = zlib.decompress(bytes(idat))
    stride = w * 4
    rows = []
    prev = bytearray(stride)
    offset = 0
    for _ in range(h):
        filter_type = raw[offset]
        offset += 1
        row = bytearray(raw[offset:offset + stride])
        offset += stride
        for i in range(stride):
            a = row[i - 4] if i >= 4 else 0
            b = prev[i]
            c = prev[i - 4] if i >= 4 else 0
            if filter_type == 1:
                row[i] = (row[i] + a) & 0xFF
            elif filter_type == 2:
                row[i] = (row[i] + b) & 0xFF
            elif filter_type == 3:
                row[i] = (row[i] + ((a + b) // 2)) & 0xFF
            elif filter_type == 4:
                p = a + b - c
                pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                predictor = a if pa <= pb and pa <= pc else (b if pb <= pc else c)
                row[i] = (row[i] + predictor) & 0xFF
            elif filter_type != 0:
                raise ValueError("unsupported PNG filter " + str(filter_type))
        rows.append(row)
        prev = row
    return w, h, rows


def resize(rows, sw, sh, dw, dh):
    out = []
    for y in range(dh):
        sy = (y + 0.5) * sh / dh - 0.5
        y0 = max(0, min(sh - 1, int(sy)))
        y1 = max(0, min(sh - 1, y0 + 1))
        fy = sy - y0
        row = bytearray(dw * 4)
        for x in range(dw):
            sx = (x + 0.5) * sw / dw - 0.5
            x0 = max(0, min(sw - 1, int(sx)))
            x1 = max(0, min(sw - 1, x0 + 1))
            fx = sx - x0
            for channel in range(4):
                top = rows[y0][x0 * 4 + channel] * (1 - fx) + rows[y0][x1 * 4 + channel] * fx
                bottom = rows[y1][x0 * 4 + channel] * (1 - fx) + rows[y1][x1 * 4 + channel] * fx
                row[x * 4 + channel] = int(top * (1 - fy) + bottom * fy + 0.5)
        out.append(row)
    return out


def chunk(kind, payload):
    return (
        struct.pack(">I", len(payload))
        + kind
        + payload
        + struct.pack(">I", zlib.crc32(kind + payload) & 0xFFFFFFFF)
    )


def encode_png(path, w, h, rows):
    raw = b"".join(b"\x00" + bytes(row) for row in rows)
    png = b"\x89PNG\r\n\x1a\n"
    png += chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0))
    png += chunk(b"IDAT", zlib.compress(raw, 9))
    png += chunk(b"IEND", b"")
    with open(path, "wb") as handle:
        handle.write(png)


def main():
    source = sys.argv[1] if len(sys.argv) > 1 else "src/assets/apple-touch-icon.png"
    res_dir = sys.argv[2] if len(sys.argv) > 2 else "app/src/main/res"
    sw, sh, rows = decode_png(source)
    for folder, size in SIZES.items():
        target_dir = os.path.join(res_dir, folder)
        os.makedirs(target_dir, exist_ok=True)
        encode_png(os.path.join(target_dir, "ic_launcher.png"), size, size, resize(rows, sw, sh, size, size))
        print("wrote", os.path.join(target_dir, "ic_launcher.png"))


if __name__ == "__main__":
    main()
