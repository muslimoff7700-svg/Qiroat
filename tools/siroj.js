/* «Сирожийя» маълумотини текширади: node tools/siroj.js [--hamma]
   Саволлар тузилиши, ҳошия белгилари, аралаш ҳарфлар, масалалар ва ҳисоблагич (тасодифий масалалар). --hamma — ҳар масаланинг ечимини ҳам чиқаради. */
const fs = require("fs"), path = require("path"), R = path.join(__dirname, "..", "siroj"), H = require(path.join(R, "hisob.js"));
const D = [], X = []; global.DARS = (d) => D.push(d);
const fl = fs.readdirSync(R).filter((f) => /^b\d+\.js$/.test(f)).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1))); fl.forEach((f) => require(path.join(R, f)));
for (const f of fl) { const t = fs.readFileSync(path.join(R, f), "utf8"); for (const m of t.matchAll(/[A-Za-z][\u0400-\u04ff]|[\u0400-\u04ff][A-Za-z]|[\u0621-\u06ff][A-Za-z\u0400-\u04ff]|[\u0400-\u04ff][\u0621-\u06ff]/g)) X.push(`${f}: аралаш ҳарф «${t.slice(m.index - 8, m.index + 10)}»`); }
let sv = 0, az = 0, ms = 0, sn = 0, mu = 0;
const sol = (r) => r.rows.map((y) => `${y.k}=${y.st === "mahjub" ? "x" : y.s}`).join(" ") + ` | ${r.asl} ${r.tur} ${r.jami}`;
for (const d of D) {
  for (const x of d.savol.trim().split("\n")) { sv++; const p = x.split(" // "), o = (p[1] || "").split(" | "); if (p.length !== 3 || o.length !== 4 || new Set(o).size !== 4) X.push(`${d.id}-дарс савол: ${x}`); }
  const pa = (t, br) => { let c = null, k = ""; const o = []; for (const l of t.trim().split("\n")) { const m = l.match(/^@([a-zA-Z])/); if (m) { k = m[1]; if (br.includes(k)) o.push(c = {}); } if (c) c[k] = (c[k] || "") + "\n" + l.replace(/^@[a-zA-Z] ?/, ""); } return o; };
  const A = d.azhar ? pa(d.azhar, "q") : []; az += A.length;
  for (const c of [...pa(d.matn, "mh"), ...A]) { const s = (c.s || "") + (c.a || ""), i = c.i || "";
    for (const z of new Set(s.match(/\^[\d*]/g) || [])) if (!i.includes("\n" + z + " ")) X.push(`${d.id}-дарс: ${z} нинг ҳошияси йўқ`);
    for (const z of i.match(/\n\^[\d*]/g) || []) if (!s.includes(z.trim())) X.push(`${d.id}-дарс: матнда ${z.trim()} белгиси йўқ`);
    if ((s.match(/\{/g) || []).length !== (s.match(/\}/g) || []).length) X.push(`${d.id}-дарс: қавс ёпилмаган`);
    if (c.m && !c.t) X.push(`${d.id}-дарс: таржимаси йўқ`); }
  for (const c of A) if (!/^\n\d+\|\d*\|\d+ /.test(c.q) || !c.Q || !(c.A || c.o)) X.push(`${d.id}-дарс Азҳар машқи: ${c.q}`);
  for (const x of (d.sonlar || "").trim().split("\n").filter(Boolean)) { sn++; const p = x.split(" // "); if (!/^\d+, \d+$/.test(p[0]) && (p.length !== 3 || p[1].split("; ").some((y) => !/^[^=]+ = \d+$/.test(y)))) X.push(`${d.id}-дарс сонлар: ${x}`); }
  for (const x of (d.munos || "").trim().split("\n").filter(Boolean)) { mu++; try { const r = H.MUN(x), e = r.d[r.d.length - 1], j = Object.entries(e.s).reduce((s, [k, v]) => s + v * e.c[k], 0);
    if (!r.t || r.d.length < 2 || j !== e.T || Object.values(e.s).some((v) => v % 1)) X.push(`${d.id}-дарс муносаха: ${x}: йиғинди ${j}, жами ${e.T}`);
    if (process.argv[2] === "--hamma") console.log(d.id, x, "→", r.d.map((y) => (y.w ? `${y.q}/${y.N} ${y.tur} ` : "") + y.T).join(" → "), JSON.stringify(e.s)); } catch (z) { X.push(`${d.id}-дарс ${z.message}`); } }
  for (const x of (d.masala || "").trim().split("\n").filter(Boolean)) { ms++; const y = H.MP(x), r = H.hisob(y.h, d.zayd);
    if (r && !!d.zayd !== !!r.jd) X.push(`${d.id}-дарс: бобо масаласи эмас: ${x}`);
    if (r && (d.masalaB || "").includes("r") && !r.rd) X.push(`${d.id}-дарс: радд эмас: ${x}`);
    if (r && y.pul) { const c = y.ch || [], l = r.rows.filter((z) => z.s).map((z) => [z.k, z.bir, z.n - (z.k === c[0] ? c[1] : 0)]).filter((z) => z[2] > 0), N = l.reduce((s, z) => s + z[1] * z[2], 0), o = l.map((z) => [z[0], y.pul * z[1] / N]); if (o.some((z) => z[1] % 1)) X.push(`${d.id}-дарс: бутун чиқмайди: ${x} → ${o.join(" ")}`); if (process.argv[2] === "--hamma") console.log("   мол:", o.map((z) => z.join("=")).join(" ")); } if (!r || !x.includes(" // ")) X.push(`${d.id}-дарс масала: ${x}`); else if (process.argv[2] === "--hamma") console.log(d.id, x, "→", sol(r)); }
}
/* Бобо ва ака-укалар (Зайд усули): китобнинг мисоллари ва «Найлул маориб» (2/65–67) даги тўрт масала */
for (const [q, t] of [["bobo, opaT, opaO 2", "bobo=8 opaT=10 opaO=2 | 20"], ["er, bobo, akaT", "er=2 bobo=1 akaT=1 | 4"], ["bobo, buviO, opaT, akaT 2", "bobo=5 buviO=3 akaT=8 opaT=2 | 18"], ["bobo, buviO, qiz, akaT 2", "qiz=6 bobo=2 buviO=2 akaT=2 | 12"], ["er, qiz, ona, bobo, opaT", "er=3 qiz=6 ona=2 bobo=2 opaT=0 | 13"], ["er, ona, bobo, opaT", "er=9 ona=6 bobo=8 opaT=4 | 27"], ["er, ona, bobo, akaT", "er=3 ona=2 bobo=1 akaT=0 | 6"], ["er, ona, bobo, opaT 2", "er=6 ona=2 bobo=2 opaT=2 | 12"], ["bobo, opaT, akaO", "bobo=4 opaT=5 akaO=1 | 10"], ["ona, bobo, opaT, akaO, opaO", "ona=9 bobo=15 opaT=27 akaO=2 opaO=1 | 54"], ["ona, bobo, opaT, akaO 2, opaO", "ona=15 bobo=25 opaT=45 akaO=4 opaO=1 | 90"]]) { const r = H.hisob(H.VP(q), 1), s = r.rows.map((y) => `${y.k}=${y.s}`).join(" ") + ` | ${r.jami}`; if (s !== t) X.push(`бобо: ${q}: ${s}, керак: ${t}`); }
for (let z = 0; z < 50000; z++) { const h = { bobo: 1 }; for (const k of H.VRK) if (!["ota", "ugil", "nevaU"].includes(k) && Math.random() < .25) h[k] = 1 + (Math.random() * 4 | 0); if (h.er) delete h.xotin; const r = H.hisob(h, 1), j = r.jd; if (!j) continue;
  if (r.rows.reduce((s, x) => s + x.s, 0) !== r.jami || r.rows.some((x) => x.bir % 1 || x.s < 0) || j.D < 1 || j.q % 1 || Object.values(j.v).some((x) => x % 1)) { X.push("бобо: " + JSON.stringify(h)); break; } }
/* Муносаха: матн мисоли (161–162-бетлар), Бушро ҳошияси, Маъмуния ва «Кашшофул қиноъ» (10/418) мисоли */
for (const [q, t] of [["er, qiz, ona; er: xotin, ota, ona; qiz: ugil 2, qiz, buviO=ona; ona: er, akaT 2", "16 16 32 128 | 8 16 8 24 12 18 9"], ["er, qiz, ona; er: xotin, ota, ona; 2.xotin: qiz, opaT; 3.opaT: ugil, qiz", "16 16 32 96 | 54 18 12 6 3 2 1"], ["ota, ona, qiz 2; qiz: bobo=ota, buviT=ona, opaT=qiz", "6 18 | 6 8 4"], ["ota, ona, qiz 2; qiz: buviO=ona, opaT=qiz", "6 12 | 7 2 3"], ["xotin, ugil, qiz; qiz: ona=xotin, akaT=ugil", "24 72 | 16 56"]]) { const r = H.MUN(q), s = r.d.map((y) => y.T).join(" ") + " | " + Object.values(r.d[r.d.length - 1].s).filter(Boolean).join(" "); if (s !== t) X.push(`муносаха: ${q}: ${s}, керак: ${t}`); }
/* Ҳисоблагич: маълум масалалар ва тасодифийлари */
for (const [q, t] of [["er, opaT 2", "er=3 opaT=4 | 6 avl 7"], ["er, ota, ona", "er=3 ota=2 ona=1 | 6 odil 6"], ["xotin, ota, ona", "xotin=1 ota=2 ona=1 | 4 odil 4"], ["xotin, qiz 2, ota, ona", "xotin=3 qiz=16 ota=4 ona=4 | 24 avl 27"], ["qiz, ona", "qiz=3 ona=1 | 6 radd 4"]]) { const s = sol(H.hisob(H.VP(q))); if (s !== t) X.push(`ҳисоб: ${q}: ${s}, керак: ${t}`); }
for (let z = 0; z < 50000; z++) { const h = {}; for (const k of H.VRK) if (Math.random() < .2) h[k] = 1 + (Math.random() * 4 | 0); if (h.er) delete h.xotin; const r = H.hisob(h); if (!r || r.tur === "raddsiz") continue;
  if (r.rows.reduce((s, x) => s + x.s, 0) !== r.jami || r.rows.some((x) => x.s % x.n)) { X.push("ҳисоб: " + JSON.stringify(h)); break; } }
console.log(`${D.length} дарс, ${sv} савол, ${az} Азҳар машқи, ${ms} масала, ${sn} сонлар машқи, ${mu} муносаха`); X.forEach((x) => console.log("!", x)); process.exit(X.length ? 1 : 0);
