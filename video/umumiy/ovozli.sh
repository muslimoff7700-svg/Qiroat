#!/bin/bash
# Тайёр chiqish/ovoz.raw ва vaqt.json (ovoz_bepul.py) дан битта видео: bash ovozli.sh dars-01-sarf dars-02-sarf → биринчи папкада chiqish/ovozli.mp4
set -e; H="$(cd "$(dirname "$0")" && pwd)"; L="$H/../$1/chiqish/royxat.txt"; : > "$L"
for d in "$@"; do D="$(cd "$H/../$d" && pwd)"; rm -rf "$D/chiqish/kadr"; node "$H/render.js" "$D" full
 ffmpeg -v error -y -f concat -safe 0 -i "$D/chiqish/kadr.txt" -f s16le -ar 44100 -ac 1 -i "$D/chiqish/ovoz.raw" -vf "fps=25,format=yuv420p" -c:v libx264 -preset veryfast -tune animation -crf 22 -c:a aac -b:a 128k -shortest "$D/chiqish/dars.mp4"; echo "file '$D/chiqish/dars.mp4'" >> "$L"; done
ffmpeg -v error -y -f concat -safe 0 -i "$L" -c copy -movflags +faststart "$(dirname "$L")/ovozli.mp4"; echo TAYYOR
