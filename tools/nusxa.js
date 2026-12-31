#!/usr/bin/env node
/* Файлларнинг нусха рақами: index.html даги FH жадвалини мазмундан (sha1) ёзади. Мазмуни ўзгармаган файл янги чиқарилишда қайта юкланмайди.
   tools/til.js, tools/quron.js ва tools/ovoz.js ўзи чақиради. app.js бу ерда йўқ: у қўлда таҳрир қилинади, рақами — саҳифанинг санаси (VER). */
const fs = require("fs"), path = require("path"), ROOT = path.join(__dirname, ".."), IX = path.join(ROOT, "index.html");
const RE = /(\/\*>>fh\*\/)[\s\S]*?(\/\*<<fh\*\/)/;
const list = () => ["til", "quron", "ovoz"].flatMap((d) => fs.readdirSync(path.join(ROOT, d)).filter((f) => /\.(js|mp3)$/.test(f)).sort().map((f) => `${d}/${f}`)).concat(fs.existsSync(path.join(ROOT, "tg.js")) ? ["tg.js"] : []);
const hash = (f) => require("crypto").createHash("sha1").update(fs.readFileSync(path.join(ROOT, f))).digest("hex").slice(0, 10);
/* true — index.html аллақачон мос эди. check — ёзмасдан текшириш */
module.exports = (check) => {
  const old = fs.readFileSync(IX, "utf8"); if (!RE.test(old)) throw new Error("index.html да FH жадвали топилмади");
  const now = old.replace(RE, (_, a, b) => `${a}\n${list().map((f) => `  "${f}": "${hash(f)}"`).join(",\n")}\n${b}`);
  if (now !== old && !check) fs.writeFileSync(IX, now);
  return now === old;
};
if (require.main === module) { const ok = module.exports(process.argv.includes("--check")); console.log(ok ? "FH мос." : process.argv.includes("--check") ? "FH эскирган: node tools/nusxa.js" : "FH ёзилди."); if (!ok && process.argv.includes("--check")) process.exit(1); }
