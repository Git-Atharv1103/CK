"""Create the static production directory for Aanant Enterprises."""
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "dist"
FILES = ("index.html", "styles.css", "clients.css", "app.js", "data.js", "robots.txt", "sitemap.xml")

if OUT.exists():
    shutil.rmtree(OUT)
OUT.mkdir()
for name in FILES:
    shutil.copy2(ROOT / name, OUT / name)
shutil.copytree(ROOT / "public", OUT / "public")
print(f"Static production site built at {OUT}")
