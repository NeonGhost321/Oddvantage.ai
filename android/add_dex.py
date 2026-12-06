#!/usr/bin/env python3
"""Append classes.dex to an APK produced by aapt2."""
import sys
from zipfile import ZipFile, ZIP_DEFLATED

source, dex, output = sys.argv[1:4]
with ZipFile(source, "r") as zin, ZipFile(output, "w") as zout:
    for item in zin.infolist():
        data = zin.read(item.filename)
        if item.filename == "classes.dex":
            continue
        zout.writestr(item, data)
    with open(dex, "rb") as handle:
        zout.writestr("classes.dex", handle.read(), compress_type=ZIP_DEFLATED)
print("wrote", output)
