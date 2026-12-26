"""Make images/scaleicons.png, the row of twelve scale icons the inspector shows.

    python make_scale_icons.py <Dominions6 game folder>

The icons are pictures 136 to 147 of the game's misc.trs, in the order of NAMES. The game folder is only
read. Run it again if a game update changes them. Needs Pillow.
"""
from pathlib import Path
import struct
import sys

from PIL import Image

NAMES = "order turmoil productivity sloth heat cold growth death luck misfortune magic drain".split()
FIRST, SIZE = 136, 32


def picture(trs, i):
    """a picture stored as runs: pixels to skip, pixels to draw, their colours"""
    w, h, _, _, at = struct.unpack_from(">BBHII", trs, 12 + 12 * i)
    if (w, h) != (SIZE, SIZE):
        raise SystemExit(f"picture {i} of misc.trs is {w}x{h}: the icons have moved")
    px, p = [(0, 0, 0, 0)] * (w * h), 0
    runs, = struct.unpack_from(">I", trs, at)
    at += 4
    for _ in range(runs):
        skip, draw = trs[at], trs[at + 1]
        at += 2
        p += skip
        for (v,) in struct.iter_unpack(">H", trs[at:at + draw * 2]):
            shadow = v == 0xF81F
            px[p] = (0, 0, 0, 128) if shadow else ((v >> 11) * 255 // 31, (v >> 5 & 63) * 255 // 63, (v & 31) * 255 // 31, 255)
            p += 1
        at += draw * 2
    im = Image.new("RGBA", (w, h))
    im.putdata(px)
    return im


def main():
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    trs = (Path(sys.argv[1]) / "data" / "misc.trs").read_bytes()
    sheet = Image.new("RGBA", (SIZE * len(NAMES), SIZE))
    for n in range(len(NAMES)):
        sheet.paste(picture(trs, FIRST + n), (n * SIZE, 0))
    out = Path(__file__).resolve().parent / "images" / "scaleicons.png"
    sheet.save(out, optimize=True)
    print("wrote", out)


main()
