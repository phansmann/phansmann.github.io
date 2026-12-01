#!/bin/sh
# Build every figure source <dir>/*.tex into an SVG next to the page that uses it.
# Usage: tools/figures/build.sh tools/figures/crystal-field
# Each source starts with a line "% target: content/.../file.svg" (path from the website root).
set -e
root=$(cd "$(dirname "$0")/../.." && pwd)
dir=$(cd "$1" && pwd)
tmp=$(mktemp -d)
for src in "$dir"/*.tex; do
  target=$(sed -n 's/^% target: //p' "$src" | head -1)
  [ -n "$target" ] || { echo "no target line in $src" >&2; exit 1; }
  case "$target" in "("*) echo "skip $(basename "$src") (rasterised by hand, see README)"; continue;; esac
  name=$(basename "$src" .tex)
  (cd "$tmp" && TEXINPUTS="$root/tools/figures:" pdflatex -interaction=nonstopmode -halt-on-error "$src" >/dev/null) || { echo "LaTeX failed: $src" >&2; exit 1; }
  pdftocairo -svg "$tmp/$name.pdf" "$root/$target"
  echo "$name -> $target"
done
rm -rf "$tmp"
