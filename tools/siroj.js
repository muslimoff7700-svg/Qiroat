/* «Сирожийя» маълумотини текширади: node tools/siroj.js [--hamma]
   Саволлар тузилиши, ҳошия белгилари, аралаш ҳарфлар, масалалар ва ҳисоблагич (тасодифий масалалар). --hamma — ҳар масаланинг ечимини ҳам чиқаради. */
const fs = require("fs"), path = require("path"), R = path.join(__dirname, "..", "siroj"), H = require(path.join(R, "hisob.js"));
const D = [], X = []; global.DARS = (d) => D.push(d);
const fl = fs.readdirSync(R).filter((f) => /^b\d+\.js$/.test(f)).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1))); fl.forEach((f) => require(path.join(R, f)));
for (const f of fl) { const t = fs.readFileSync(path.join(R, f), "utf8"); for (const m of t.matchAll(/[A-Za-z][\u0400-\u04ff]|[\u0400-\u04ff][A-Za-z]|[\u0621-\u06ff][A-Za-z\u0400-\u04ff]|[\u0400-\u04ff][\u0621-\u06ff]/g)) X.push(`${f}: аралаш ҳарф «${t.slice(m.index - 8, m.index + 10)}»`); }
let sv = 0, az = 0, ms = 0, sn = 0;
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
  for (const x of (d.masala || "").trim().split("\n").filter(Boolean)) { ms++; const y = H.MP(x), r = H.hisob(y.h);
    if (r && (d.masalaB || "").includes("r") && !r.rd) X.push(`${d.id}-дарс: радд эмас: ${x}`);
    if (r && y.pul) { const c = y.ch || [], l = r.rows.filter((z) => z.s).map((z) => [z.k, z.bir, z.n - (z.k === c[0] ? c[1] : 0)]).filter((z) => z[2] > 0), N = l.reduce((s, z) => s + z[1] * z[2], 0), o = l.map((z) => [z[0], y.pul * z[1] / N]); if (o.some((z) => z[1] % 1)) X.push(`${d.id}-дарс: бутун чиқмайди: ${x} → ${o.join(" ")}`); if (process.argv[2] === "--hamma") console.log("   мол:", o.map((z) => z.join("=")).join(" ")); } if (!r || !x.includes(" // ")) X.push(`${d.id}-дарс масала: ${x}`); else if (process.argv[2] === "--hamma") console.log(d.id, x, "→", sol(r)); }
}
/* Ҳисоблагич: маълум масалалар ва тасодифийлари */
for (const [q, t] of [["er, opaT 2", "er=3 opaT=4 | 6 avl 7"], ["er, ota, ona", "er=3 ota=2 ona=1 | 6 odil 6"], ["xotin, ota, ona", "xotin=1 ota=2 ona=1 | 4 odil 4"], ["xotin, qiz 2, ota, ona", "xotin=3 qiz=16 ota=4 ona=4 | 24 avl 27"], ["qiz, ona", "qiz=3 ona=1 | 6 radd 4"]]) { const s = sol(H.hisob(H.VP(q))); if (s !== t) X.push(`ҳисоб: ${q}: ${s}, керак: ${t}`); }
for (let z = 0; z < 50000; z++) { const h = {}; for (const k of H.VRK) if (Math.random() < .2) h[k] = 1 + (Math.random() * 4 | 0); if (h.er) delete h.xotin; const r = H.hisob(h); if (!r || r.tur === "raddsiz") continue;
  if (r.rows.reduce((s, x) => s + x.s, 0) !== r.jami || r.rows.some((x) => x.s % x.n)) { X.push("ҳисоб: " + JSON.stringify(h)); break; } }
console.log(`${D.length} дарс, ${sv} савол, ${az} Азҳар машқи, ${ms} масала, ${sn} сонлар машқи`); X.forEach((x) => console.log("!", x)); process.exit(X.length ? 1 : 0);
