#!/bin/bash
# Овозсиз намуна (субтитрли), бир неча дарсни битта видео қилиб: bash ovozsiz.sh dars-01-sarf dars-02-sarf → биринчи папкада chiqish/namuna.mp4
set -e; H="$(cd "$(dirname "$0")" && pwd)"; L="$H/../$1/chiqish/royxat.txt"; mkdir -p "$(dirname "$L")"; : > "$L"
for d in "$@"; do D="$(cd "$H/../$d" && pwd)"; DARS="$d" python3 "$H/ovozsiz.py"; node "$H/render.js" "$D" full
 ffmpeg -v error -y -f concat -safe 0 -i "$D/chiqish/kadr.txt" -vf "fps=25,format=yuv420p" -c:v libx264 -preset veryfast -tune animation -crf 22 "$D/chiqish/tovushsiz.mp4"; echo "file '$D/chiqish/tovushsiz.mp4'" >> "$L"; done
ffmpeg -v error -y -f concat -safe 0 -i "$L" -c copy -movflags +faststart "$(dirname "$L")/namuna.mp4"
