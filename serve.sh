#!/usr/bin/env bash
# Serve a public copy on loopback, reading manual prices live on every request.
set -euo pipefail
cd "$(dirname "$0")"
public_dir=$(mktemp -d "${TMPDIR:-/tmp}/beef-chart-public.XXXXXX")
trap 'rm -rf "$public_dir"' EXIT
mkdir -p "$public_dir/assets/fonts" "$public_dir/data"
for entry in index.html animals.html compare.html data/prices.json data/atlas-compare.js; do
  [ ! -L "$entry" ] || { echo "Refusing symlink entry file: $entry" >&2; exit 1; }
  cp "$entry" "$public_dir/$entry"
done
shopt -s nullglob
[ ! -L assets/fonts ] || { echo "Refusing symlink font directory: assets/fonts" >&2; exit 1; }
for asset in assets/*.css assets/*.js assets/*.webp assets/*.png assets/*.jpg assets/*.svg \
  assets/fonts/*.woff2 assets/fonts/*.ttf assets/fonts/*OFL*.txt; do
  [ ! -L "$asset" ] || { echo "Refusing symlink asset: $asset" >&2; exit 1; }
  cp "$asset" "$public_dir/$asset"
done
port=${BEEF_CHART_PORT:-8792}
printf 'Beef Chart: http://127.0.0.1:%s — Ctrl-C to stop; save manual prices and reload. Other files: restart after edits.\n' "$port"
python3 serve_public.py --port "$port" --directory "$public_dir"
