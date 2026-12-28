#!/bin/bash
# Тўлиқ видео: bash video/umumiy/video.sh dars-01   (~3 дақиқа) → video/dars-01/chiqish/dars.mp4
set -e; H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../${1:-dars-01}"; export DARS="${1:-dars-01}"
python3 "$H/montaj.py"; node "$H/render.js" "$D" full; node "$H/yakun.js" "$D"
ffmpeg -v error -y -f concat -safe 0 -i "$D/chiqish/kadr.txt" -f s16le -ar 44100 -ac 1 -i "$D/chiqish/ovoz.raw" -vf "fps=25,format=yuv420p" -c:v libx264 -preset veryfast -tune animation -crf 21 -af apad -c:a aac -b:a 128k -shortest -movflags +faststart "$D/chiqish/dars.mp4"
