#!/usr/bin/env node
/* Дарс матнининг овози.  node tools/ovoz.js <дарс id> …   (ffmpeg керак)
   Гапларнинг тайёр ёзувлари video/<папка>/tanlov.json дан олинади (калити — гапнинг ўзи), битта ovoz/<id>.mp3 га йиғилади,
   гапларнинг бошланиш вақти app.js даги OVZ жадвалига ёзилади, FH янгиланади. Етишмаган гап бўлса, рўйхатини чиқаради ва дарсни ёзмайди.
   Етишмаганини ёздириш: video/ да янги папка, ssenariy.txt да «Ж: гап», кейин DARS=папка python3 video/umumiy/arabcha.py */
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const ROOT = path.join(__dirname, ".."), VID = path.join(ROOT, "video"), OUT = path.join(ROOT, "ovoz"), APP = path.join(ROOT, "app.js");
const R = 44100, GAP = 1.3, HEAD = 0.3, RMS = 0.14; /* гаплар ораси, боши (сония); овоз баландлиги */
const nrm = (t) => t.replace(/[–\s]+/g, " ").replace(/\.\s*$/, "").trim();
const ff = (args, input) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { input, maxBuffer: 1 << 28 });
const ids = process.argv.slice(2).map(Number); if (!ids.length) { console.log("node tools/ovoz.js <дарс id> …"); process.exit(1); }

const REC = {}; /* гап → ёзув файли */
for (const d of fs.readdirSync(VID).sort()) { const f = path.join(VID, d, "tanlov.json"); if (!fs.existsSync(f)) continue;
  for (const [k, v] of Object.entries(JSON.parse(fs.readFileSync(f, "utf8")))) REC[nrm(k)] = REC[nrm(k)] || path.join(VID, d, "ovoz", v); }

/* Гапнинг ёзувлари: бутунича ёки (видеодаги каби) вергулдан бўлинган бўлаклари; топилмаса — null */
function recs(t) { t = nrm(t); if (REC[t]) return [REC[t]]; const q = t.split("، ").map((x) => REC[nrm(x)]); return q.length > 1 && q.every(Boolean) ? q : null; }

/* Битта гап: четидаги жимлик кесилади, баландлиги текисланади, охири силлиқ сўнади */
function piece(f) {
  const b = ff(["-i", "pipe:0", "-ac", "1", "-ar", String(R), "-f", "f32le", "pipe:1"], Buffer.from(JSON.parse(fs.readFileSync(f, "utf8")).audio_base64, "base64"));
  const x = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); let i = 0, j = x.length - 1;
  while (Math.abs(x[i]) < 0.012) i++; while (Math.abs(x[j]) < 0.012) j--;
  const y = x.slice(Math.max(0, i - 0.04 * R | 0), Math.min(x.length, j + 0.2 * R | 0)); let s = 0, n = 0, pk = 0;
  for (const v of y) { const a = Math.abs(v); if (a > 0.01) { s += v * v; n++; } if (a > pk) pk = a; }
  const g = Math.min(RMS / Math.sqrt(s / n), 0.95 / pk), m = 0.12 * R | 0;
  return y.map((v, k) => v * g * Math.min(1, (y.length - 1 - k) / m));
}

(async () => {
  const { chromium } = require("playwright"), b = await chromium.launch(), T = {};
  for (const q of ["", "?kitob=balogat", "?kitob=unvon"]) { const p = await b.newPage();
    await p.addInitScript(() => ["mq.v1", "unvon.v1"].forEach((k) => localStorage.setItem(k, '{"lang":"uzc","lp":1,"lpb":1,"lpu":1}')));
    await p.goto("file://" + ROOT + "/index.html" + q); await p.waitForSelector(".bnav");
    Object.assign(T, await p.evaluate((ids) => Object.fromEntries(LESSONS.filter((l) => ids.includes(l.id)).map((l) => [l.id, l.text.map(sentText)])), ids)); await p.close(); }
  await b.close();
  let src = fs.readFileSync(APP, "utf8"); const RE = /(\/\*>>ovz\*\/)([\s\S]*?)(\/\*<<ovz\*\/)/, tab = Function(`return {${src.match(RE)[2]}}`)();
  fs.mkdirSync(OUT, { recursive: true });
  for (const id of ids) {
    if (!T[id]) { console.log(id, "— бундай дарс йўқ"); process.exitCode = 1; continue; }
    const no = T[id].filter((t) => !recs(t)); if (no.length) { console.log(`${id}: ${no.length} гап ёзилмаган:\n  ${no.join("\n  ")}`); process.exitCode = 1; continue; }
    const parts = [new Float32Array(HEAD * R)], at = []; let n = parts[0].length;
    T[id].forEach((t, i) => { at.push(Math.round(n / R * 100)); recs(t).map(piece).forEach((x, k, q) => { const z = new Float32Array((k < q.length - 1 ? 0.4 : i < T[id].length - 1 ? GAP : 0.3) * R | 0); parts.push(x, z); n += x.length + z.length; }); });
    const all = new Float32Array(n); let o = 0; for (const x of parts) { all.set(x, o); o += x.length; }
    ff(["-f", "f32le", "-ar", String(R), "-ac", "1", "-i", "pipe:0", "-map_metadata", "-1", "-ar", "32000", "-c:a", "libmp3lame", "-b:a", "48k", path.join(OUT, id + ".mp3")], Buffer.from(all.buffer));
    tab[id] = at; console.log(`${id}: ${at.length} гап, ${(n / R).toFixed(1)} сония, ${(fs.statSync(path.join(OUT, id + ".mp3")).size / 1024).toFixed(0)} KB`);
  }
  src = src.replace(RE, (_, a, m, z) => a + "\n" + Object.entries(tab).map(([k, v]) => `  ${k}: [${v}]`).join(",\n") + "\n" + z);
  fs.writeFileSync(APP, src); require("./nusxa.js")();
})();
