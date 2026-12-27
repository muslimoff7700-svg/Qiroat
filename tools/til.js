#!/usr/bin/env node
/* Тил файлларини ясовчи.  node tools/til.js          — til/ ни қайта ёзади
                           node tools/til.js --check  — til/ манбага мосми (ўзгартирмайди)
   Манба: data.js, balogat.js, unvon.js (илдизда, ўзбекча ва русча ёнма-ён) — фақат шулар қўлда таҳрир қилинади.
   Натижа (til/): data.js, balogat.js, unvon.js — матнлар ўрнида $u() / $r() / $m(); uz.js, ru.js, uz-b.js, ru-b.js, uz-u.js, ru-u.js — матнларнинг ўзи.
   Тартиби: ҳар кирилл матнга белги қўйиб, манба ишга туширилади ва матн қайси майдонга (uz / ru) тушгани кўрилади.
   Тили аниқланмагани ва функция ичидагиси умумий data.js да қолади. Охирида ҳар тил асл манба билан солиштирилади. */
const fs = require("fs"), path = require("path"), vm = require("vm"), ROOT = path.join(__dirname, "..");
if (!process.execArgv.includes("--expose-internals")) {
  const r = require("child_process").spawnSync(process.execPath, ["--expose-internals", __filename, ...process.argv.slice(2)], { stdio: "inherit" });
  process.exit(r.status == null ? 1 : r.status);
}
const A = require("internal/deps/acorn/acorn/dist/acorn"), W = require("internal/deps/acorn/acorn-walk/dist/walk");
const SRC = [["data.js", ""], ["balogat.js", "-b"], ["unvon.js", "-u"]], CYR = /[а-яёўқғҳ]/i, SEG = /[^|¦;\n:,/]*[а-яёўқғҳ][^|¦;\n:,/]*/gi;
const TILS = ["uz", "ru"];

/* 1. Функциядан ташқаридаги, бир марта ва тартиб билан ишлайдиган кирилл матнлар */
const segs = [], names = [], files = SRC.map(([f, sfx]) => {
  const src = fs.readFileSync(path.join(ROOT, f), "utf8"), ast = A.parse(src, { ecmaVersion: 2022 }), lits = [];
  for (const n of ast.body) if (n.type === "VariableDeclaration") n.declarations.forEach((d) => d.id.name && names.push(d.id.name));
  W.fullAncestor(ast, (n, anc) => {
    const v = n.type === "Literal" && typeof n.value === "string" ? n.value : n.type === "TemplateLiteral" && !n.expressions.length ? n.quasis[0].value.cooked : null;
    if (v == null || !CYR.test(v)) return;
    const p = anc[anc.length - 2];
    if (p && p.type === "Property" && p.key === n || p && p.type === "TaggedTemplateExpression") return;
    if (anc.some((x) => /Function|Conditional|Logical|^(If|For|While|DoWhile|Switch|Try)/.test(x.type))) return;
    lits.push({ a: n.start, z: n.end, v, segs: [] });
  });
  lits.sort((x, y) => x.a - y.a);
  for (const l of lits) for (const m of l.v.matchAll(SEG)) { const q = (m[0].match(l.v.includes("¦") ? /^=\S+ ?|^[^а-яёўқғҳ]* — /i : /^=\S+ ?/) || [""])[0].length; l.segs.push(segs.length); segs.push({ at: m.index + q, t: m[0].slice(q), l }); } /* «=l1+f2 матн»: қонун рамзи, «арабча — …¦…»: арабчаси умумий */
  return { f, sfx, src, lits };
});
/* Матнларни алмаштириб, манбани қайта йиғиш */
const put = (F, fn) => { let o = "", at = 0; for (const l of F.lits) { o += F.src.slice(at, l.a) + fn(l); at = l.z; } return o + F.src.slice(at); };
const run = (codes) => { const c = vm.createContext({ BAL: true, console }); codes.forEach((s) => vm.runInContext(s, c)); vm.runInContext("globalThis.__X = {" + names.join(",") + "}", c); return c.__X; };
const sub = (l, fn) => { let o = "", at = 0; for (const i of l.segs) { const g = segs[i]; o += l.v.slice(at, g.at) + fn(g, i); at = g.at + g.t.length; } return o + l.v.slice(at); };

/* 2. Қайси матн қайси майдонга тушади */
const enc = (i) => "\uE000" + [...String(i)].map((d) => String.fromCharCode(0xE010 + +d)).join("") + "\uE001";
const MK = /\uE000([\uE010-\uE019]+)\uE001/g, dec = (s) => +[...s].map((c) => c.charCodeAt(0) - 0xE010).join("");
const KEY = { uz: "u", eu: "u", nu: "u", vu: "u", ru: "r", er: "r", nr: "r", vr: "r" };
/* Калитсиз жуфтлар: рўйхатдаги ўрни бўйича (/узунлиги) */
const POS = [[/\.bq\.#\.o\.#\.0\/2$/, "u"], [/\.bq\.#\.o\.#\.1\/2$/, "r"], [/^NAHV\..*\.vocab\.#\.1\/[34]$/, "u"], [/^NAHV\..*\.vocab\.#\.2\/[34]$/, "r"],
  [/\.ex\.#\.items\.#\.(2\/[456]|4\/6)$/, "u"], [/\.ex\.#\.items\.#\.(3\/[456]|5\/6)$/, "r"], [/\.ex\.#\.verbs\.#\.3\/5$/, "u"], [/\.ex\.#\.verbs\.#\.4\/5$/, "r"]];
const up = (p) => p.replace(/\.\d+(\/\d+)?$/, ".#"), posOf = (p) => (POS.find((y) => y[0].test(p)) || [])[1];
const X1 = run(files.map((F) => put(F, (l) => JSON.stringify(sub(l, (g, i) => g.t + enc(i))))));
/* Код жадваллари (GRL, BGN…): функциялар улардан иккала тилда гап ясайди, шунинг учун умумий қолади */
const TBL = /^(?!(?:LESSONS|NAHV|SARF|D)\.)\w+\./;
const use = segs.map(() => ({ u: 0, r: 0, x: 0 }));
{ const seen = new Set(), st = Object.keys(X1).map((k) => [X1[k], k, k]);
  while (st.length) { const [o, key, p] = st.pop();
    if (typeof o === "string") { for (const m of o.matchAll(MK)) { const c = KEY[key] || posOf(p) || "x", u = use[dec(m[1])]; u[c]++; if (c === "x" && TBL.test(p)) u.tb = 1; } continue; }
    if (!o || typeof o !== "object" || seen.has(o)) continue; seen.add(o);
    const arr = Array.isArray(o); for (const k in o) st.push([o[k], k, up(p) + "." + k + (arr ? "/" + o.length : "")]); } }
segs.forEach((g, i) => { const { u, r, x, tb } = use[i]; if (tb) { g.c = ""; return; } g.c = u && !r ? "u" : r && !u ? "r" : "";
  /* «арабча — ўзбекча¦русча»: ¦ дан олдин ўзбекча, кейин русча */
  if (!u && !r && x) { const v = g.l.v, b = v.slice(0, g.at), e = v.slice(g.at + g.t.length), d = /[;,\n]/; if (b.split(d).pop().includes("¦")) g.c = "r"; else if (e.split(d)[0].includes("¦")) g.c = "u"; } });

/* 3. Матн тури: u — фақат ўзбекча, r — фақат русча, m — аралаш (ҳар тилда ўзиники), "" — умумий */
const st = { u: 0, r: 0, m: 0, "": 0 };
const ver = (l, t) => sub(l, (g) => (g.c && g.c !== t[0] ? "" : g.t));
for (const F of files) for (const l of F.lits) { const c = new Set(l.segs.map((i) => segs[i].c));
  l.k = c.size === 1 && !c.has("") && !/\/\/|[|¦\n]/.test(l.v) ? [...c][0] : c.has("u") || c.has("r") ? "m" : ""; st[l.k]++; }
const HEAD = "/* tools/til.js ясаган: қўлда таҳрир қилинмайди. Манба — илдиздаги data.js, balogat.js ва unvon.js */\n";
const js = (s) => JSON.stringify(s).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029"), arr = (a) => "[\n" + a.map(js).join(",\n") + "]";
const out = {};
for (const F of files) {
  out[F.f] = HEAD + put(F, (l) => (l.k ? `$${l.k}()` : F.src.slice(l.a, l.z)));
  for (const t of TILS) {
    const k = t[0], a = arr(F.lits.filter((l) => l.k === k).map((l) => l.v)), m = arr(F.lits.filter((l) => l.k === "m").map((l) => ver(l, t)));
    out[t + F.sfx + ".js"] = HEAD + (F.sfx ? `$A = ${a};\n$M = ${m};\n$i = $j = 0;\n`
      : `var $til = "${t}", $i = 0, $j = 0, $A = ${a}, $M = ${m};\n` + ["u", "r"].map((x) => `function $${x}() { return ${x === k ? "$A[$i++]" : '""'}; }\n`).join("") + "function $m() { return $M[$j++]; }\n");
  }
}

/* 4. Текширув: ҳар тилда ўша тилнинг ҳамма матни ва тилга боғлиқ бўлмаган ҳамма маълумот асли билан бир хил бўлсин */
const X0 = run(files.map((F) => F.src)); let bad = 0;
for (const t of TILS) {
  const X = run(SRC.flatMap(([f, x]) => [out[t + x + ".js"], out[f]])), seen = new Set(), q = Object.keys(X0).map((k) => [X0[k], X[k], k, k, k]), er = [];
  while (q.length) {
    const [a, b, key, p, full] = q.pop(), c = KEY[key] || posOf(p);
    if (typeof a === "string" && c && c !== t[0]) continue;
    if (a && typeof a === "object") {
      if (seen.has(a)) continue; seen.add(a);
      if (!b || typeof b !== "object" || Object.keys(a).length !== Object.keys(b).length) { er.push([full, "тузилиши", Object.keys(a).filter((k) => !b || !(k in b)).slice(0, 5).join()]); continue; }
      const ar = Array.isArray(a); for (const k in a) q.push([a[k], b[k], k, up(p) + "." + k + (ar ? "/" + a.length : ""), full + "." + k]); continue;
    }
    if (typeof a === "function") { if (String(a) !== String(b)) er.push([full, "функция"]); continue; }
    if (a === b || a !== a && b !== b) continue;
    if (typeof a === "string" && typeof b === "string" && a.includes("¦") && b.includes("¦")) { const i = t === "uz" ? 0 : 1; if (a.split("¦")[i].replace(/^.* — /, "") === b.split("¦")[i].replace(/^.* — /, "")) continue; }
    er.push([full, String(a).slice(0, 90), String(b).slice(0, 90)]);
  }
  bad += er.length; if (er.length) { console.log(`${t}: ${er.length} фарқ`); er.slice(0, +process.env.N || 40).forEach((e) => console.log("  ", e.join(" ⟶ "))); }
}
console.log(`матн: ўзбекча ${st.u}, русча ${st.r}, аралаш ${st.m}, умумий ${st[""]}`);
if (bad) { console.log("Хато: til/ ёзилмади."); process.exit(1); }
const dir = path.join(ROOT, "til");
if (process.argv.includes("--check")) {
  const old = Object.keys(out).filter((f) => { try { return fs.readFileSync(path.join(dir, f), "utf8") !== out[f]; } catch (e) { return true; } });
  if (old.length) { console.log("Эскирган: " + old.join(", ") + " — node tools/til.js ни ишга туширинг."); process.exit(1); }
  if (!require("./nusxa")(true)) { console.log("index.html даги FH эскирган — node tools/nusxa.js"); process.exit(1); }
  console.log("til/ манбага мос.");
} else { fs.mkdirSync(dir, { recursive: true }); for (const f in out) { fs.writeFileSync(path.join(dir, f), out[f]); console.log(`til/${f} ${(Buffer.byteLength(out[f]) / 1e6).toFixed(2)} MB`); } require("./nusxa")(); }
