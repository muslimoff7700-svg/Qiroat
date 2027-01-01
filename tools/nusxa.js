#!/usr/bin/env node
/* Файлларнинг нусха рақами: index.html даги FH жадвалини мазмундан (sha1) ёзади. Мазмуни ўзгармаган файл янги чиқарилишда қайта юкланмайди.
   tools/til.js, tools/quron.js ва tools/ovoz.js ўзи чақиради. app.js бу ерда йўқ: у қўлда таҳрир қилинади, рақами — саҳифанинг санаси (VER). */
const fs = require("fs"), path = require("path"), ROOT = path.join(__dirname, ".."), IX = path.join(ROOT, "index.html");
const RE = /(\/\*>>fh\*\/)[\s\S]*?(\/\*<<fh\*\/)/;
const list = () => ["til", "quron", "ovoz"].flatMap((d) => fs.readdirSync(path.join(ROOT, d)).filter((f) => /\.(js|mp3)$/.test(f)).sort().map((f) => `${d}/${f}`)).concat(fs.existsSync(path.join(ROOT, "tg.js")) ? ["tg.js"] : []);
const hash = (f) => require("crypto").createHash("sha1").update(fs.readFileSync(path.join(ROOT, f))).digest("hex").slice(0, 10);
/* «Сирожийя» (siroj.html) — алоҳида илова: ўз жадвали (SFH), юклаш тартиби ҳам шундан (hisob.js, app.js, кейин бобларнинг b1.js, b2.js…) */
const siroj = (check) => {
  const P = path.join(ROOT, "siroj.html"), old = fs.readFileSync(P, "utf8"), b = fs.readdirSync(path.join(ROOT, "siroj")).filter((f) => /^b\d+\.js$/.test(f)).sort((x, y) => x.slice(1, -3) - y.slice(1, -3));
  const now = old.replace(RE, (_, a, z) => `${a}\n${["tg.js", "siroj/hisob.js", "siroj/app.js", ...b.map((f) => `siroj/${f}`)].map((f) => `  "${f}": "${hash(f)}"`).join(",\n")}\n${z}`);
  if (now !== old && !check) fs.writeFileSync(P, now);
  return now === old;
};
/* true — index.html аллақачон мос эди. check — ёзмасдан текшириш */
module.exports = (check) => {
  const old = fs.readFileSync(IX, "utf8"); if (!RE.test(old)) throw new Error("index.html да FH жадвали топилмади");
  const now = old.replace(RE, (_, a, b) => `${a}\n${list().map((f) => `  "${f}": "${hash(f)}"`).join(",\n")}\n${b}`);
  if (now !== old && !check) fs.writeFileSync(IX, now);
  return siroj(check) && now === old;
};
if (require.main === module) { const ok = module.exports(process.argv.includes("--check")); console.log(ok ? "FH мос." : process.argv.includes("--check") ? "FH эскирган: node tools/nusxa.js" : "FH ёзилди."); if (!ok && process.argv.includes("--check")) process.exit(1); }
