#!/bin/bash
# Instagram учун бир ёки бир нечта бўлим: bash video/umumiy/qisqa.sh dars-02 2 (ёки 2,3,5)   → video/dars-02/chiqish/qisqa-2.mp4 ва qisqa-2.jpg (муқоваси)
# Тайёр овоздан йиғади (кредит кетмайди): 30 кадр/с, матн Instagram тугмалари ёпмайдиган жойда, охирида логотип. MUQ=26 — муқова сонияси
set -e; H="$(cd "$(dirname "$0")" && pwd)"; C="$H/../$1/chiqish"; N="${2//,/-}"; D="$C/q$N"; mkdir -p "$D"; ln -sfn ../../umumiy "$C/umumiy"
for f in ssenariy.txt oqilishi.json jarang.json tanlov.json ovoz dars.html sahna.js; do [ -e "$H/../$1/$f" ] && ln -sfn "../../$f" "$D/$f"; done; true
export DARS="$1/chiqish/q$N" BOLIM="$2" FPS=30 QISQA=1 YOZUV="${YOZUV:-Тўлиқ дарс Telegram ботимизда}"
python3 "$H/montaj.py"; node "$H/render.js" "$D" full; node "$H/yakun.js" "$D"
ffmpeg -v error -y -f concat -safe 0 -i "$D/chiqish/kadr.txt" -f s16le -ar 44100 -ac 1 -i "$D/chiqish/ovoz.raw" -vf "fps=30,format=yuv420p" -c:v libx264 -preset medium -tune animation -crf 18 -af apad -c:a aac -b:a 160k -shortest -movflags +faststart "$C/qisqa-$N.mp4"
ffmpeg -v error -y -ss "${MUQ:-26}" -i "$C/qisqa-$N.mp4" -frames:v 1 -q:v 2 "$C/qisqa-$N.jpg"
