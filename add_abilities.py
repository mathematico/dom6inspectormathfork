"""Fill in unit abilities the game data dump leaves out.

    python add_abilities.py <Dominions6 game folder>

Reads them from the game's own unit table and writes them to gamedata/BaseU.csv. The game folder is
only read. Run it again after every update of BaseU.csv.
"""
from pathlib import Path
import struct
import sys

ROOT = Path(__file__).resolve().parent
SIZE, FIRST, LAST = 888, 64, 832  # bytes per unit, and where its list of (ability, value) pairs starts and ends
ABILITIES = {"grandcom": 1160, "commaster": 1106}  # column: the game's number for it


def main(folder):
    exe = (Path(folder) / "Dominions6.exe").read_bytes()
    path = ROOT / "gamedata" / "BaseU.csv"
    head, *rows = [line.split(b"\t") for line in path.read_bytes().split(b"\r\n") if line]

    # the name also turns up elsewhere in the file: the table is where the next unit's name follows
    names = {int(r[0]): r[1] for r in rows}
    start = exe.find(names[1109] + b"\0")
    while start >= 0 and not exe.startswith(names[1110] + b"\0", start + SIZE):
        start = exe.find(names[1109] + b"\0", start + 1)
    if start < 0:
        raise SystemExit("the unit table in Dominions6.exe has moved")
    start -= 1109 * SIZE
    plain = [i for i in names if names[i].isascii()]
    if sum(exe.startswith(names[i] + b"\0", start + i * SIZE) for i in plain) < len(plain) * .98:
        raise SystemExit("BaseU.csv and Dominions6.exe don't list the same units: different game versions?")

    def abilities(unit):
        found = {}
        for at in range(FIRST, LAST, 16):
            key, value = struct.unpack_from("<qq", exe, start + unit * SIZE + at)
            if not key:
                break
            found[key] = value
        return found

    for column in ABILITIES:
        if column.encode() not in head:
            at = head.index(b"end")
            head.insert(at, column.encode())
            for r in rows:
                r.insert(at, b"")
    count = dict.fromkeys(ABILITIES, 0)
    for r in rows:
        found = abilities(int(r[0]))
        for column, key in ABILITIES.items():
            value = found.get(key, 0)
            r[head.index(column.encode())] = str(value).encode() if value else b""
            count[column] += bool(value)
    path.write_bytes(b"".join(b"\t".join(r) + b"\r\n" for r in [head] + rows))
    print(", ".join(f"{column}: {n} units" for column, n in count.items()))


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    main(sys.argv[1])
