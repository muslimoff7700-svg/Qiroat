#!/usr/bin/env node
/* «Ханафий усули фиқҳи» (usul/) файлларини ясайди. Режаси — docs/usul.md.
   node tools/usul.js            — мавзулар ва жавоблар: usul/manba.js → usul/til/, usul/j/, usul/b.json. Ҳар иқтибос бетидан текширилади.
   node tools/usul.js --matn     — китоб матнлари ва қидирув индекси ҳам (usul/m/, usul/q/): манбаси очиқ тўпламдан юкланади (≈150 МБ).
   node tools/usul.js --nusxa    — фақат app.js ўзгарганда: нусха рақами.
   Юкланган папка тайёр бўлса: --matn <папка> (<папка>/<h>/pages.jsonl, toc.jsonl). */
const fs = require("fs"), path = require("path"), cp = require("child_process"), crypto = require("crypto");
const U = path.join(__dirname, "..", "usul"), Q = require("../usul/qidiruv.js"), { KITOB, MAVZU, JAVOB } = require("../usul/manba.js");
const wr = (f, o) => { f = path.join(U, f); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, typeof o === "string" ? o : JSON.stringify(o)); };
const rd = (f) => JSON.parse(fs.readFileSync(path.join(U, f), "utf8"));
const clean = (d) => { d = path.join(U, d); fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true }); };
const die = (s) => { console.error("✗ " + s); process.exit(1); };
const b36 = (n) => n.toString(36);

/* ---------- манба: Hugging Face, AuthenticIlm/Shamela4_Full_DB ---------- */
function download() {
  const H = "https://huggingface.co/", D = "AuthenticIlm/Shamela4_Full_DB", out = path.join(require("os").tmpdir(), "usul-manba");
  const curl = (u, o) => cp.execFileSync("curl", ["-sSfL", "--retry", "8", "--retry-delay", "20", "--retry-all-errors", "-m", "600", ...(o ? ["-o", o] : []), u], { maxBuffer: 1 << 28 });
  const ls = JSON.parse(curl(H + "api/datasets/" + D)).siblings.map((x) => x.rfilename);
  for (const b of KITOB) for (const n of ["pages.jsonl", "toc.jsonl"]) {
    const f = ls.find((x) => x.startsWith("11__") && x.split("/")[1].startsWith(b.h + "__") && x.endsWith("/" + n)), o = path.join(out, String(b.h), n);
    if (!f) die("тўпламда йўқ: " + b.ar); if (fs.existsSync(o)) continue;
    fs.mkdirSync(path.dirname(o), { recursive: true }); console.log("⇣", b.ar, n);
    curl(H + "datasets/" + D + "/resolve/main/" + f.split("/").map(encodeURIComponent).join("/"), o);
  }
  return out;
}

/* бет матни: сарлавҳа {…} ичида, матн ва шарҳ орасида \n=\n, ҳошия рақамлари олинган */
const SEP = "\n=\n";
function body(b, s) {
  s = s.replace(/<span data-type="title"[^>]*>([\s\S]*?)<\/span>/g, (_, t) => "{" + t.replace(/[\r\n]+/g, " ").trim() + "}").replace(/<[^>]+>/g, "");
  if (b.sh) { const k = s.indexOf("{" + b.sh + "}"); if (k < 0) die("шарҳ белгиси йўқ: " + b.id); s = s.slice(0, k).replace(/\s*ــ\s*$/, "") + SEP + s.slice(k + b.sh.length + 2); }
  if (b.fn) s = s.replace(/ ?\([٠-٩]{1,2}\)/g, "");
  return s.split(SEP).map((x) => x.replace(/\r\n?/g, "\n").replace(/[ \t\u00a0]+/g, " ").replace(/ ?\n ?/g, "\n").replace(/\n{2,}/g, "\n").trim()).join(SEP);
}

function matn(src) {
  clean("m"); clean("q");
  const docs = [], df = new Map(); let off = 0;
  for (const b of KITOB) {
    const J = (f) => fs.readFileSync(path.join(src, String(b.h), f), "utf8").split("\n").filter(Boolean).map((x) => JSON.parse(x));
    const P = J("pages.jsonl").sort((a, c) => a.sequence_num - c.sequence_num).filter((p) => p.shamela_page_id >= (b.from || 1) && p.shamela_page_id <= (b.to || 1e9));
    const at = new Map(P.map((p, i) => [p.page_id, i]));
    /* мундарижа: [бет тартиби, сарлавҳа, даража] */
    const T = J("toc.jsonl").filter((t) => at.has(t.page_id)).sort((a, c) => at.get(a.page_id) - at.get(c.page_id) || a.shamela_title_id - c.shamela_title_id), by = new Map(T.map((t) => [t.title_id, t]));
    const lv = (t) => { let n = 0; while (t && t.parent_id && by.has(t.parent_id) && n < 4) { n++; t = by.get(t.parent_id); } return n; };
    /* жилд/бет: [тартиб, жилд, бет] — рақам биттага ошиб борган жойлар ёзилмайди */
    const run = []; let pp = null, pn = null;
    P.forEach((p, i) => { const v = p.part && /^\d+$/.test(p.part) ? +p.part : 0, n = +p.page_num || 0; if (v !== pp || n !== pn + 1) run.push([i, v, n]); pp = v; pn = n; });
    /* бўлаклар: 48 КБ гача */
    const C = []; let cur = [], sz = 0;
    const flush = () => { if (!cur.length) return; wr(`m/${b.id}/${C.length}.json`, cur.map((x) => x[1])); C.push(cur[0][0]); cur = []; sz = 0; };
    P.forEach((p, i) => { const t = body(b, p.body), n = Buffer.byteLength(t); if (sz && sz + n > 48e3) flush(); cur.push([i, t]); sz += n;
      const tf = new Map(); for (const w of Q.words(t)) if (!Q.STOP.has(w)) tf.set(w, (tf.get(w) || 0) + 1);
      docs.push(tf); for (const [w, k] of tf) df.set(w, (df.get(w) || 0) + k); });
    flush();
    const ids = []; P.forEach((p, i) => { if (!i || p.shamela_page_id !== P[i - 1].shamela_page_id + 1) ids.push([i, p.shamela_page_id]); });
    wr(`m/${b.id}.json`, { n: P.length, o: off, c: C, p: run, i: ids, t: T.map((t) => [at.get(t.page_id), t.title_text.replace(/\s+/g, " ").trim(), lv(t)]) });
    off += P.length; console.log(b.ar, P.length, "бет,", C.length, "бўлак,", T.length, "сарлавҳа");
  }
  /* индекс: сўз ўз шакли билан, қўшимчасиз шакли эса кўпроқ учраса — у билан ҳам */
  const inv = new Map(), vs = new Map();
  const V = (w) => { let r = vs.get(w); if (!r) vs.set(w, (r = [...new Set(Q.vars(w))].filter((v) => v === w || (!Q.STOP.has(v) && (df.get(v) || 0) > df.get(w))))); return r; };
  docs.forEach((tf, d) => { const m = new Map(); for (const [w, k] of tf) for (const v of V(w)) m.set(v, (m.get(v) || 0) + k); for (const [v, k] of m) { let a = inv.get(v); if (!a) inv.set(v, (a = [])); a.push([d, k]); } });
  const sh = new Map();
  for (const [w, a] of inv) { if (w.length < 2) continue; const k = Q.key(w); if (!sh.has(k)) sh.set(k, {}); let p = -1; sh.get(k)[w] = a.map(([d, n]) => { const x = b36(d - p) + (n > 1 ? "." + b36(Math.min(n, 35)) : ""); p = d; return x; }).join(" "); }
  let mx = 0, tot = 0; for (const [k, o] of sh) { const s = JSON.stringify(o), n = Buffer.byteLength(s); tot += n; mx = Math.max(mx, n); wr(`q/${Q.fname(k)}.json`, s); }
  console.log("индекс:", inv.size, "сўз,", sh.size, "файл,", (tot / 1e6).toFixed(1), "МБ, энг каттаси", (mx / 1e3).toFixed(0), "КБ");
}

/* ---------- мавзулар, жавоблар ---------- */
function mavzu() {
  const B = {}; for (const b of KITOB) { const m = rd(`m/${b.id}.json`); m.pg = []; m.c.forEach((_, k) => m.pg.push(...rd(`m/${b.id}/${k}.json`))); m.w = m.pg.map((t) => Q.toks(t)); m.tt = m.t.map((t) => Q.toks(t[1]));
    /* сўз → бетлар: иборани ҳамма бетдан эмас, сўзлари бор бетлардан излаш учун */
    m.ix = new Map(); m.w.forEach((T, i) => { for (const t of T) for (const v of t[2]) { let a = m.ix.get(v); if (!a) m.ix.set(v, (a = new Set())); a.add(i); } }); B[b.id] = m; }
  const sid = (m, i) => { let r = m.i[0]; for (const x of m.i) if (x[0] <= i) r = x; return r[1] + i - r[0]; };
  const seq = (m, s) => { for (let k = m.i.length - 1; k >= 0; k--) if (m.i[k][1] <= s) return m.i[k][0] + s - m.i[k][1]; return -1; };
  /* иқтибос: бетдан топилган асл ёзуви, [китоб, тартиб, матн, 1 — шарҳ остидаги матн] */
  const quote = (id, s, q, who) => { const m = B[id], i = m ? seq(m, s) : -1; if (i < 0 || !m.pg[i]) die(`${who}: ${id} ${s} — бет йўқ`);
    if (!q) return [id, i]; const r = Q.find(m.w[i], Q.words(q), 0)[0]; if (!r) die(`${who}: ${id} ${s} — иқтибос бетда топилмади: ${q}`);
    const t = m.pg[i]; let a = r[0], e = r[1]; const cut = t.indexOf(SEP);
    return [id, i, par(t.slice(a, e).replace(/[{}]/g, "").replace(/\s+/g, " ")), KITOB.find((b) => b.id === id).sh && cut >= 0 && e <= cut ? 1 : 0]; };
  /* кесилганда ёлғиз қолган қавсни тўлдиради */
  const par = (x) => { let d = 0, lo = 0; for (const c of x) { if (c === "(") d++; if (c === ")") { d--; lo = Math.min(lo, d); } } return "(".repeat(-lo) + x + ")".repeat(Math.max(0, d - lo)); };
  const snip = (t, a, e) => { let s = Math.max(0, a - 90), z = Math.min(t.length, e + 190); while (s > 0 && !/\s/.test(t[s])) s--; while (z < t.length && !/\s/.test(t[z])) z++; return (s ? "… " : "") + t.slice(s, z).replace(SEP, " ").replace(/[{}]/g, "").replace(/\s+/g, " ").trim() + (z < t.length ? " …" : ""); };
  const S = [], uz = { s: {}, m: {}, j: {} }, ru = { s: {}, m: {}, j: {} }, seen = new Set(); let cur = null, pl = 0, few = [];
  clean("j");
  for (const r of MAVZU.trim().split("\n")) {
    const a = r.replace(/^# /, "").split("|").map((x) => x.trim());
    if (r[0] === "#") { S.push((cur = [a[0], []])); uz.s[a[0]] = a[1]; ru.s[a[0]] = a[2]; continue; }
    const [k, u, x, ar, su, sr, ib] = a; if (a.length !== 7 || seen.has(k)) die("мавзу қатори: " + r.slice(0, 60)); seen.add(k);
    cur[1].push([k, ar, ib.split(/ *; */).filter(Boolean).join(";")]); uz.m[k] = [u, su]; ru.m[k] = [x, sr];
    const qs = ib.split(";").map((s) => Q.words(s.trim())).filter((w) => w.length), G = [];
    for (const b of KITOB) { const m = B[b.id], sc = new Map(), add = (i, n, h) => { const o = sc.get(i) || { n: 0, h: null, x: [] }; o.n += n; if (h && (!o.h || h.r < o.h.r)) o.h = h; sc.set(i, o); };
      qs.forEach((w, r) => { const wt = (w.length > 1 ? 1 : 0.3) * (1 - r * 0.06), one = w.length < 2;
        m.tt.forEach((T, n) => { const f = Q.find(T, w, one ? 0 : 1); if (f.length) add(m.t[n][0], wt * (30 + 20 * ((f[0][3] - f[0][2] + 1) / T.length))); });
        const L = w.map((x) => m.ix.get(x) || new Set()).sort((p, q) => p.size - q.size); [...L[0]].filter((i) => L.every((x) => x.has(i))).sort((p, q) => p - q).forEach((i) => { const f = Q.find(m.w[i], w, one ? 0 : 1); if (f.length) add(i, wt * Math.min(f.length, one ? 6 : 4) * 3, { r, a: f[0][0], e: f[0][1] }); }); });
      const top = [...sc].map(([i, o]) => [i, o.n, o.h]).filter((o) => o[1] >= 2.5).sort((p, q) => q[1] - p[1]), got = [];
      for (const o of top) { if (got.length === 4 || (got.length && o[1] < got[0][1] * 0.18)) break; if (got.some((g) => Math.abs(g[0] - o[0]) < 2)) continue; got.push(o); }
      if (got.length) { G.push([b.id, got.map(([i, , h]) => [i, h ? snip(m.pg[i], h.a, h.e) : snip(m.pg[i], 0, 60)])]); pl += got.length; } }
    if (G.length < 9) few.push(k + " " + G.length);
    wr(`j/${k}.json`, G);
    const A = JAVOB[k]; if (!A) continue;
    for (const [o, l] of [[uz, "uz"], [ru, "ru"]]) { const z = (o.j[k] = { q: A.q[l], t: A.t.map(([id, s, q, t]) => [...quote(id, s, q, k), t[l]]) });
      if (A.m) z.m = [A.m[l], quote(...A.mk, null, k)]; if (A.n) z.n = [A.n[l], ...(A.nk ? [quote(...A.nk, null, k)] : [])]; }
  }
  for (const k in JAVOB) if (!seen.has(k)) die("жавобнинг мавзуси йўқ: " + k);
  const K = (l) => Object.fromEntries(KITOB.map((b) => [b.id, [b[l], l === "uz" ? b.mu : b.mr, ...(b.mt ? [b.mt[l]] : [])]]));
  uz.k = K("uz"); ru.k = K("ru");
  wr("til/uz.json", uz); wr("til/ru.json", ru);
  /* умумий: китоблар, бўлимлар. Тартиби — муаллиф вафоти бўйича */
  wr("b.json", { k: KITOB.map((b) => ({ id: b.id, s: b.s, v: b.v, ar: b.ar, o: B[b.id].o, n: B[b.id].n })), s: S });
  console.log("мавзу:", seen.size, "жавоби бор:", Object.keys(JAVOB).length, "жой:", pl, "камроқ китобда топилгани:", few.join(", ") || "—");
}

/* файллар нусха рақами (usul/index.html): M — китоб матни ва индекс, V — қолгани. Шунинг учун янги чиқарилишда ўқувчи фақат ўзгарганини юклайди */
function nusxa() {
  const walk = (h, d) => fs.readdirSync(d).sort().forEach((f) => { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(h, p) : h.update(f).update(fs.readFileSync(p)); });
  const H = (dirs, files) => { const h = crypto.createHash("sha1"); dirs.forEach((d) => walk(h, path.join(U, d))); files.forEach((f) => h.update(fs.readFileSync(path.join(U, f)))); return h.digest("hex").slice(0, 8); };
  const f = path.join(U, "index.html"), M = H(["m", "q"], []), V = H(["j", "til"], ["b.json", "qidiruv.js", "app.js"]), s = fs.readFileSync(f, "utf8");
  fs.writeFileSync(f, s.replace(/var V = "[^"]*", M = "[^"]*"/, `var V = "${V}", M = "${M}"`)); console.log("нусха:", V, M);
}
const i = process.argv.indexOf("--matn"); if (i > 0) matn(process.argv[i + 1] || download());
if (!process.argv.includes("--nusxa")) mavzu(); nusxa();
