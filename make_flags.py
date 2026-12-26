"""Make the nation banners the inspector shows.

    python make_flags.py <Dominions6 game folder> [<mod stem> <folder of the installed mod>]...

The game draws a nation's banner from a pole, a cloth and a trim (tinted in the nation's two
colours) and the nation's own pole top. This puts them together as images/flags/<nation id>.png, plus
<nation id>_<colour>_<second colour>.png where a mod in mods/ only changes the colours. For each mod
named, its own #flag pictures are written under mods/ as .png. The game's and the mod's folders are only
read. Run it again after a game update or for a new mod. Needs Pillow.
"""
from pathlib import Path
import csv
import re
import struct
import sys

from PIL import Image

from convert_mod_art import colour_key, read_png, read_tga

ROOT = Path(__file__).resolve().parent
POLE, CLOTH, TRIM, TOPS = 501, 502, 503, 500  # picture numbers in flag.trs. a nation's pole top is 500 + its id
BOX = (16, 0, 112, 128)  # every banner keeps this frame, so they line up in a list


class Game:
    def __init__(self, folder):
        self.trs = (folder / "data" / "flag.trs").read_bytes()
        self.exe = (folder / "Dominions6.exe").read_bytes()
        if self.trs[:4] != b"TCSF":
            raise SystemExit("flag.trs is not in the expected format")
        # nation records are 3000 bytes; the two colours are six floats at a fixed place after the file name
        self.first = self.exe.index(b"early_arcoscephale\0") - 5 * 3000
        for nation, name in ((6, b"early_mekone\0"), (127, b"late_rlyeh\0")):
            if not self.exe.startswith(name, self.first + nation * 3000):
                raise SystemExit("the nation table in Dominions6.exe has moved")
        self.colour_at = self.exe.index(struct.pack("<3f", .9, .7, .4), self.first + 6 * 3000) - self.first - 6 * 3000
        if self.colour_at > 200:
            raise SystemExit("the nation colours in Dominions6.exe have moved")

    def colours(self, nation):
        c = struct.unpack_from("<6f", self.exe, self.first + nation * 3000 + self.colour_at)
        return c[:3], c[3:]

    def picture(self, i):
        w, h, _, at = struct.unpack_from(">BBHI", self.trs, 12 + 12 * i)
        px = []
        for (v,) in struct.iter_unpack(">H", self.trs[at:at + w * h * 2]):
            px.append(((v >> 11) * 255 // 31, (v >> 5 & 63) * 255 // 63, (v & 31) * 255 // 31))
        return px

    def banner(self, nation, colours):
        out = [(0, 0, 0, 0)] * (128 * 128)
        for i, tint in ((POLE, (1, 1, 1)), (CLOTH, colours[0]), (TRIM, colours[1]), (TOPS + nation, (1, 1, 1))):
            for p, c in enumerate(self.picture(i)):
                if c == (255, 0, 255):  # shadow
                    r, g, b, a = out[p]
                    out[p] = (r // 2, g // 2, b // 2, max(a, 128))
                elif c != (0, 0, 0):
                    out[p] = tuple(min(255, max(0, round(v * t))) for v, t in zip(c, tint)) + (255,)
        im = Image.new("RGBA", (128, 128))
        im.putdata(out)
        return im.crop(BOX)


def mod_nations(text):
    """what each #selectnation / #newnation block says about its banner"""
    nation, found = None, []
    for line in text.splitlines():
        m = re.match(r'\s*#(selectnation|newnation|end|flag|color|secondarycolor)\b\s*(?:"([^"]*)"|((?:-?[\d.]+\s*)*))', line)
        if not m:
            continue
        if m[1] in ("selectnation", "newnation"):
            nation = {"id": m[3].strip() if m[1] == "selectnation" else ""}
            found.append(nation)
        elif m[1] == "end":
            nation = None
        elif nation is not None:
            nation[m[1]] = m[2] or (m[3] or "").strip()
    return found


def save(im, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, optimize=True)


def main():
    if len(sys.argv) < 2 or len(sys.argv) % 2:
        print(__doc__)
        return 2
    game, n = Game(Path(sys.argv[1])), 0
    with open(ROOT / "gamedata" / "nations.csv", encoding="utf-8") as f:
        ids = {r["id"] for r in csv.DictReader(f, delimiter="\t") if r["era"] in ("1", "2", "3")}
    for i in ids:
        save(game.banner(int(i), game.colours(int(i))), ROOT / "images" / "flags" / (i + ".png"))
    print(len(ids), "banners from the game")

    for dm in sorted((ROOT / "mods").glob("*.dm")):
        merged = {}
        for o in mod_nations(dm.read_text(encoding="utf-8", errors="replace")):
            merged.setdefault(o["id"], {}).update(o)
        for i, o in merged.items():
            if i in ids and "flag" not in o and ("color" in o or "secondarycolor" in o):
                own = game.colours(int(i))
                raw = [re.sub(r"\s+", "-", o.get(k, "")) for k in ("color", "secondarycolor")]
                colours = [tuple(map(float, r.split("-"))) if r else c for r, c in zip(raw, own)]
                save(game.banner(int(i), colours), ROOT / "images" / "flags" / ("%s_%s_%s.png" % (i, *raw)))
                print(dm.stem, "recolours nation", i)

    for stem, folder in zip(sys.argv[2::2], sys.argv[3::2]):
        root, n = Path(folder).resolve(), 0
        for o in mod_nations((ROOT / "mods" / (stem + ".dm")).read_text(encoding="utf-8", errors="replace")):
            if "flag" not in o:
                continue
            rel = re.sub(r"^\./", "", o["flag"].replace("\\", "/"))
            src, dst = (root / rel).resolve(), (ROOT / "mods" / re.sub(r"\.tga$", ".png", rel, flags=re.I)).resolve()
            if not src.is_relative_to(root) or not dst.is_relative_to(ROOT / "mods") or not src.exists():
                print("missing or outside the mod folder:", rel)
                continue
            b = src.read_bytes()
            w, h, px = read_png(b) if b[:4] == b"\x89PNG" else read_tga(b)
            if (w, h) == (96, 128):  # already done: the folder was mods/ itself
                continue
            if min(px[3::4]) == max(px[3::4]):  # no real alpha channel
                px[3::4] = b"\xff" * (w * h)
                colour_key(px)
            save(Image.frombytes("RGBA", (w, h), bytes(px)).crop(BOX), dst)
            n += 1
        print(n, "banners from", stem)
    return 0


if __name__ == "__main__":
    sys.exit(main())
