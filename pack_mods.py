"""Pack every mods/*.dm into a JS file the standalone inspector can load from file://.

A file:// page cannot read arbitrary local files (fetch/XHR are blocked), but it CAN load a
classic <script src="mods/x.js">, so each .dm is mirrored as <name>.js which assigns its text to
window.__EMB_MODS["<name>"]. mods/index.js lists what is available for the mod bar.

Run after adding/removing/editing a .dm in vanilla/dom6inspector-main/mods/ (or just rebuild the
standalone HTML — the builder calls this first).
"""
from pathlib import Path
import json
import sys

ROOT = Path(__file__).resolve().parents[1]
HERE = Path(__file__).resolve().parent
MODS = HERE / "mods" if (HERE / "mods").is_dir() else ROOT / "vanilla" / "dom6inspector-main" / "mods"


def label_for(stem: str) -> str:
    for prefix in ("DomEnhanced-clockwork_v", "DomEnhanced-clockwork_", "DomEnhanced_"):
        if stem.startswith(prefix):
            return "DE " + stem[len(prefix):]
    if stem.startswith("Hellenika_v"):
        return "Hellenika " + stem[len("Hellenika_v"):].replace("_", ".")
    return stem


def main() -> int:
    if not MODS.is_dir():
        print("no mods folder:", MODS)
        return 1
    entries = []
    for dm in sorted(MODS.glob("*.dm"), key=lambda p: p.name.lower()):
        stem = dm.stem
        text = dm.read_text(encoding="utf-8", errors="replace")
        js = (
            "window.__EMB_MODS = window.__EMB_MODS || {};\n"
            "window.__EMB_MODS[%s] = {file: %s, label: %s, text: %s};\n"
            % (
                json.dumps(stem),
                json.dumps(dm.name),
                json.dumps(label_for(stem)),
                json.dumps(text, ensure_ascii=True),
            )
        )
        (MODS / (stem + ".js")).write_text(js, encoding="utf-8")
        entries.append(
            {
                "key": stem,
                "file": dm.name,
                "label": label_for(stem),
                "size": dm.stat().st_size,
            }
        )
    index = "window.__EMB_MOD_INDEX = %s;\n" % json.dumps(entries, ensure_ascii=True)
    (MODS / "index.js").write_text(index, encoding="utf-8")
    print("packed %d mod(s) into %s" % (len(entries), MODS / "index.js"))
    for e in entries:
        print("   %-40s %6.1f MB  -> %s" % (e["label"], e["size"] / 1e6, e["key"] + ".js"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
