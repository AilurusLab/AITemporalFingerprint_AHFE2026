"""Copy and downsize the figures, photos and data the website uses.

Run from the repository root:  uv run python website/scripts/prepare_assets.py
(The talk's source images live in the git-ignored presentation/ folder; the
outputs are committed, so this only needs re-running when they change.)
"""
import csv
import json
import shutil
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
OUT_IMG = ROOT / "website" / "public" / "img"
OUT_DATA = ROOT / "website" / "src" / "data"
DECK = ROOT / "presentation" / "src"


def resize(src: Path, dst: Path, width: int) -> None:
    im = Image.open(src)
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(dst, optimize=True)


def main() -> None:
    OUT_IMG.mkdir(parents=True, exist_ok=True)
    OUT_DATA.mkdir(parents=True, exist_ok=True)

    for name in ["fig0_methods_overview", "fig1_signatures_spectrum", "fig2_afterlife", "fig3_example_timelines"]:
        resize(ROOT / "results" / f"{name}.png", OUT_IMG / f"{name}.png", 2000)

    if DECK.exists():
        for name, w in [("eduardo", 320), ("yike", 320), ("trinity_white", 300), ("stmarys_white", 400)]:
            resize(DECK / "img" / f"{name}.png", OUT_IMG / f"{name}.png", w)
        shutil.copy(DECK / "timelines.json", OUT_DATA / "timelines.json")

    # Writing reliance spectrum (paper Fig. 2c): largest burst vs. pauses per 100 events
    pts = []
    with open(ROOT / "results" / "writing_spectrum.csv") as f:
        for r in csv.DictReader(f):
            pts.append([round(float(r["burst_max"]), 1), round(float(r["pause_rate_per_100"]), 2),
                        {"human_only": 0, "collaborative": 1, "overreliance_sim": 2}[r["condition"]]])
    (OUT_DATA / "spectrum.json").write_text(json.dumps(pts, separators=(",", ":")))


if __name__ == "__main__":
    main()
