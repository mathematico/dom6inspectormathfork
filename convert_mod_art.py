"""Convert a mod's art so the inspector can show it.

    python convert_mod_art.py <mod stem> <folder of the installed mod>

Browsers cannot show .tga, so every picture that mods/<mod stem>.dm refers to is written under
mods/ as a .png, at the path the inspector asks for. Follows the game's colour keys (and upstream's
own converted art): black is transparent, magenta is a half-transparent shadow, and the empty border
is cropped. Pictures with a real alpha channel keep it. The mod's folder is only read. Needs Pillow.
"""
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import io
import re
import struct
import sys
import zlib

from PIL import Image

MODS = Path(__file__).resolve().parent / "mods"
REF = re.compile(r'^\s*#(?:x?spr[12]?|unmountedspr[12])\s+"([^"]+)"', re.M)


def read_tga(b):
    idlen, cmap, kind = b[0], b[1], b[2]
    w, h = struct.unpack("<HH", b[12:16])
    n, desc, p = b[16] // 8, b[17], 18 + b[0]
    if cmap or kind not in (2, 10) or n not in (3, 4):
        raise ValueError("unsupported tga type %d, %d bit" % (kind, b[16]))
    total = w * h * n
    if kind == 2:
        raw = bytearray(b[p:p + total])
    else:
        raw = bytearray()
        while len(raw) < total and p < len(b):
            c, p = b[p], p + 1
            k = (c & 127) + 1
            if c & 128:
                raw += b[p:p + n] * k
                p += n
            else:
                raw += b[p:p + n * k]
                p += n * k
        raw = raw[:total]
    if len(raw) != total:
        raise ValueError("truncated")
    px = bytearray(w * h * 4)
    px[0::4], px[1::4], px[2::4] = raw[2::n], raw[1::n], raw[0::n]
    px[3::4] = raw[3::n] if n == 4 else b"\xff" * (w * h)
    if not desc & 0x20:
        px = bytearray(b"".join(px[y * w * 4:(y + 1) * w * 4] for y in range(h - 1, -1, -1)))
    return w, h, px


def read_png(b):
    im = Image.open(io.BytesIO(b)).convert("RGBA")
    return im.width, im.height, bytearray(im.tobytes())


def colour_key(px):
    for i in range(0, len(px), 4):
        r, g, b = px[i], px[i + 1], px[i + 2]
        if r == g == b == 0:
            px[i + 3] = 0
        elif r >= 240 and b >= 240 and g <= 8:
            px[i:i + 4] = b"\0\0\0\x80"


def crop(w, h, px):
    rows = [px[y * w * 4:(y + 1) * w * 4] for y in range(h)]
    full = [y for y, r in enumerate(rows) if any(r[3::4])]
    if not full:
        return 1, 1, [b"\0\0\0\0"]
    rows = rows[full[0]:full[-1] + 1]
    left = min(next((x for x, a in enumerate(r[3::4]) if a), w) for r in rows)
    right = max(max((x for x, a in enumerate(r[3::4]) if a), default=-1) for r in rows)
    return right - left + 1, len(rows), [bytes(r[left * 4:(right + 1) * 4]) for r in rows]


def write_png(w, h, rows):
    def chunk(t, d):
        return struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d))
    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0))
            + chunk(b"IDAT", zlib.compress(b"".join(b"\0" + r for r in rows), 9)) + chunk(b"IEND", b""))


def convert(job):
    src, dst = job
    try:
        b = Path(src).read_bytes()
        png = b[:4] == b"\x89PNG"
        w, h, px = read_png(b) if png else read_tga(b)
        keyed = min(px[3::4]) == max(px[3::4])  # no real alpha channel
        if keyed:
            px[3::4] = b"\xff" * (w * h)
            colour_key(px)
        out = write_png(*crop(w, h, px)) if keyed or not png else b
        Path(dst).parent.mkdir(parents=True, exist_ok=True)
        if not Path(dst).exists() or Path(dst).read_bytes() != out:
            Path(dst).write_bytes(out)
        return None
    except (OSError, ValueError, IndexError, struct.error, zlib.error) as e:
        return "%s: %s" % (src, e)


def main():
    if len(sys.argv) != 3:
        print(__doc__)
        return 2
    text = (MODS / (sys.argv[1] + ".dm")).read_text(encoding="utf-8", errors="replace")
    root = Path(sys.argv[2]).resolve()
    jobs = {}
    for ref in sorted(set(REF.findall(text))):
        rel = re.sub(r"^\./", "", ref.replace("\\", "/"))
        src, dst = (root / rel).resolve(), (MODS / re.sub(r"\.tga$", ".png", rel, flags=re.I)).resolve()
        if not src.is_relative_to(root) or not dst.is_relative_to(MODS):
            print("skipped, outside the mod folder:", ref)
            continue
        jobs[str(dst)] = str(src)
    lower = {}
    for d in jobs:
        if lower.setdefault(d.lower(), d) != d:
            print("same file, different capitals (matters on the live site):", d)
    with ProcessPoolExecutor(6) as pool:
        bad = [e for e in pool.map(convert, [(s, d) for d, s in jobs.items()], chunksize=40) if e]
    print("%d pictures referenced, %d converted or copied, %d failed" % (len(jobs), len(jobs) - len(bad), len(bad)))
    print("\n".join(bad[:20]))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
