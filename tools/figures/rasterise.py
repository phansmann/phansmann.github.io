"""Publish a TikZ figure as WebP instead of SVG (for figures with many shaded facets or spheres,
whose SVG would be megabytes). Usage, from the website root:
  uv run --with pillow python tools/figures/rasterise.py tools/figures/crystal-field/l5-octahedron.tex 1520
The output path is the "% target:" line of the source with .webp instead of .svg (a target line that starts
with "(rasterised" is read from the path inside the parentheses). Width in pixels, default 1520 (2x display).
"""
import pathlib, re, subprocess, sys, tempfile
from PIL import Image

src = pathlib.Path(sys.argv[1]).resolve()
width = int(sys.argv[2]) if len(sys.argv) > 2 else 1520
root = pathlib.Path(__file__).resolve().parents[2]
line = src.read_text().splitlines()[0]
m = re.search(r"(content/\S+?)\.(svg|webp)", line)
if not m: sys.exit(f"no target path in first line of {src}")
out = root / (m.group(1) + ".webp")
with tempfile.TemporaryDirectory() as tmp:
    env = {"TEXINPUTS": f"{root / 'tools/figures'}:", "PATH": "/Library/TeX/texbin:/opt/homebrew/bin:/usr/bin:/bin"}
    subprocess.run(["pdflatex", "-interaction=nonstopmode", "-halt-on-error", str(src)], cwd=tmp, env=env, check=True, capture_output=True)
    subprocess.run(["pdftocairo", "-png", "-r", "300", "-singlefile", f"{src.stem}.pdf", "fig"], cwd=tmp, check=True)
    im = Image.open(pathlib.Path(tmp) / "fig.png").convert("RGBA")
bg = Image.new("RGBA", im.size, (255, 255, 255, 255)); bg.alpha_composite(im)
im = bg.convert("RGB")
im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
im.save(out, "WEBP", quality=86, method=6)
print(f"{src.name} -> {out.relative_to(root)} ({out.stat().st_size // 1024} KB)")
