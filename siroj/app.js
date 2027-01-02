/* «Сирожийя» интерфейси. Дарслар — b1.js, b2.js… (DARS), ҳисоб — hisob.js. Қўлланма — docs/siroj.md */
"use strict";
const DL = [], DARS = (d) => DL.push(d);
/* Китоб боблари. sh: 1 — ҳали ёзилмаган, «Тайёрланмоқда» чиқади */
const BOBS = [
  { id: 1, ar: "الْحُقُوقُ الْمُتَعَلِّقَةُ بِالتَّرِكَةِ", uz: "Тарика ва меросхўрлар", bet: "3–17" },
  { id: 2, ar: "مَوَانِعُ الْإِرْثِ", uz: "Мероснинг тўсиқлари", bet: "18–27" },
  { id: 3, ar: "الْفُرُوضُ وَمُسْتَحِقُّوهَا", uz: "Фарз улушлар ва эгалари", bet: "28–61" },
  { id: 4, ar: "الْعَصَبَاتُ", uz: "Асабалар", bet: "62–78" },
  { id: 5, ar: "الْحَجْبُ", uz: "Ҳажб: тўсилиш", bet: "79–86" },
  { id: 6, ar: "مَخَارِجُ الْفُرُوضِ وَالْعَوْلُ", uz: "Масаланинг асли ва авл", bet: "87–101" },
  { id: 7, ar: "التَّصْحِيحُ", uz: "Тасҳиҳ ва тарикани бўлиш", bet: "102–131" },
  { id: 8, ar: "الرَّدُّ", uz: "Радд", bet: "132–143" },
  { id: 9, ar: "مُقَاسَمَةُ الْجَدِّ", uz: "Бобо билан бўлишиш", bet: "144–157" },
  { id: 10, ar: "الْمُنَاسَخَةُ", uz: "Муносаха", bet: "158–165" },
  { id: 11, ar: "ذَوُو الْأَرْحَامِ", uz: "Завил арҳом", bet: "166–207" },
  { id: 12, ar: "الْخُنْثَى وَالْحَمْلُ وَالْمَفْقُودُ", uz: "Хунсо, ҳомила, бедарак ва бошқалар", bet: "208–238" }
];
/* ================= Хотира =================
   Калитлари ўзиники: siroj.v1 (localStorage), siroj_0…, siroj_n (Telegram CloudStorage), siroj_v (sessionStorage) */
const S = Object.assign({ lang: "uzc", theme: "auto", fs: 26, sv: "ikki", d: {}, az: {}, ms: {}, last: 0, m: {}, pul: {}, x: {}, ts: 0 }, (() => { try { return JSON.parse(localStorage.getItem("siroj.v1")) || {}; } catch (e) { return {}; } })());
const TG = (() => { const t = window.Telegram && window.Telegram.WebApp; return t && t.platform && t.platform !== "unknown" ? t : null; })();
const tgV = (v) => { try { return !!TG && TG.isVersionAtLeast(v); } catch (e) { return false; } };
const TGC = tgV("6.9") ? TG.CloudStorage : null;
let cloudT = 0;
function save() {
  S.ts = Date.now();
  const js = JSON.stringify(S); try { localStorage.setItem("siroj.v1", js); } catch (e) {}
  if (!TGC) return; clearTimeout(cloudT);
  cloudT = setTimeout(() => { try { const n = Math.ceil(js.length / 4000); for (let i = 0; i < n; i++) TGC.setItem("siroj_" + i, js.slice(i * 4000, (i + 1) * 4000)); TGC.setItem("siroj_n", String(n)); } catch (e) {} }, 1500);
}
function cloudLoad() { /* бошқа қурилмадаги янгироқ натижа */
  if (!TGC) return;
  try { TGC.getItem("siroj_n", (e, v) => { const n = +v; if (e || !n) return; const ks = Array.from({ length: n }, (_, i) => "siroj_" + i);
    TGC.getItems(ks, (e2, o) => { if (e2 || !o) return; try { const d = JSON.parse(ks.map((k) => o[k] || "").join("")); if (d && d.ts > S.ts) { Object.assign(S, d); localStorage.setItem("siroj.v1", JSON.stringify(S)); look(); draw(); } } catch (x) {} }); }); } catch (e) {}
}
/* ================= Матн ================= */
const LAT = { "а":"a","б":"b","в":"v","г":"g","д":"d","е":"e","ё":"yo","ж":"j","з":"z","и":"i","й":"y","к":"k","л":"l","м":"m","н":"n","о":"o","п":"p","р":"r","с":"s","т":"t","у":"u","ф":"f","х":"x","ц":"ts","ч":"ç","ш":"ş","ъ":"ʼ","ь":"","э":"e","ю":"yu","я":"ya","ў":"ö","қ":"q","ғ":"ğ","ҳ":"h" };
const CYR = /[а-яёўқғҳ]/i, VOW = /[аеёиоуэюяў]/i;
/* Кирилл → янги лотин (2026): «Қироат» даги lat() нинг айнан ўзи */
function lat(s) {
  let o = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i], lc = c.toLowerCase(); if (!(lc in LAT)) { o += c; continue; }
    let m = LAT[lc]; const prev = s[i - 1] || " ";
    if (lc === "е" && (!CYR.test(prev) || VOW.test(prev) || prev === "ъ" || prev === "ь")) m = "ye";
    if (lc === "ц" && !CYR.test(prev)) m = "s";
    if (c !== lc && m) { const nx = s[i + 1] || ""; m = nx && /[А-ЯЁЎҚҒҲ]/.test(nx) ? m.toUpperCase() : m[0].toUpperCase() + m.slice(1); }
    o += m;
  }
  return o;
}
const L = (s) => S.lang === "uzl" ? lat(s) : s;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/* Ўзбекча матн ичидаги арабча бўлак бўлинмасин: «…» ва тиниш белгилари билан бирга битта .ar */
const ARX = /[«(]?[\u0621-\u066F\u0670-\u06FF][\u0600-\u06FF\s،؛؟:.…«»()–]*[\u0600-\u06FF…](?:[»)]|(?=[^\u0600-\u06FF]|$))/g;
const mx = (s) => esc(L(s)).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(ARX, (a) => `<span class="ar" lang="ar">${a}</span>`);
const ar = (s, c) => `<span class="ar${c ? " " + c : ""}" lang="ar">${esc(s)}</span>`;
const I = {
  back: '<path d="M15 5l-7 7 7 7"/>', gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
  book: '<path d="M4 5.5C7 4 10 4.5 12 6c2-1.500 5-2 8-.5V19c-3-1.500-6-1-8 .5-2-1.500-5-2-8-.5zM12 6v13.500"/>', pen: '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>', stat: '<path d="M5 20V11M12 20V4M19 20v-7"/>'
};
const ic = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
/* Дарс матнини бўлакларга ажратиш: @m матн, @t таржима, @h сарлавҳа, @s шарҳ, @i ҳошия, @b баён */
function parts(txt) {
  const out = []; let k = null, cur = null;
  for (const ln of txt.trim().split("\n")) {
    const m = ln.match(/^@([a-zA-Z]) ?(.*)$/), t = m ? m[2] : ln;
    if (m) { k = m[1]; if (k === "m" || k === "h" || k === "q" || !cur) { if (!(k === "m" && cur && cur.h && !cur.m && !cur.s)) out.push(cur = {}); } }
    (cur[k] = cur[k] || []).push(t);
  }
  return out;
}
const seg = (d) => d._p || (d._p = parts(d.matn));
/* Шарҳ: {…} — «Сирожийя» матни, ^1 — ҳошия, |7| — китоб бети */
const shr = (ln) => esc(ln).replace(/\{([^}]*)\}/g, (_, x) => `(<b>${x}</b>)`).replace(/\|(\d+)\|/g, (_, n) => `<span class="pg">${n}</span>`)
  .replace(/\^(\d|\*)/g, (_, n) => `<button class="fx" data-a="fx" aria-label="${L("Изоҳ")}">${n === "*" ? "✱" : "(" + n + ")"}</button>`);
const izoh = (a) => a ? `<div class="iz" hidden>${a.map((x) => { const m = x.match(/^\^(\d|\*) (.*)$/), n = m ? m[1] : "", t = (m ? m[2] : x).split(" // ");
  return `<p>${n === "*" ? "✱ " : ""}${/^[\u0600-\u06FF]/.test(t[0]) ? `<span class="bl">${ar(t[0])}</span>` + (t[1] ? mx(t[1]) : "") : mx(t[0])}</p>`; }).join("")}</div>` : "";
const baz = (a) => a.map((x) => `<p>${mx(x)}</p>`).join("");
const tbl = (t) => `<div class="tw"><table><thead><tr>${t.h.map((x) => `<th>${mx(x)}</th>`).join("")}</tr></thead><tbody>${t.r.map((r) => `<tr>${r.map((x) => `<td>${mx(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
/* ================= Ҳолат ва саҳифалар ================= */
const V = { v: "home", id: 0, tab: "matn", q: null, mz: null, sn: null, mu: null, rh: null, tq: null, his: 0 }, BK = [], $ = (s) => document.querySelector(s), app = $("#app");
const DR = (id) => DL.find((d) => d.id === id);
const go = (o, tr) => { if (!tr) BK.push([{ ...V }, scrollY]); Object.assign(V, { q: null, mz: null, sn: null, mu: null, rh: null, tq: null }, o); draw(); scrollTo(0, 0); };
const back = () => { if (V.v === "home") return location.replace(UY); const b = BK.pop(); if (b) { Object.assign(V, b[0]); draw(); scrollTo(0, b[1]); } else { V.v = "home"; draw(); scrollTo(0, 0); } };
const top_ = (t) => `<header class="top"><div class="topin"><button class="ib" data-a="back" aria-label="${L("Орқага")}">${ic("back")}</button><b>${esc(L(t))}</b>${V.v === "set" ? "" : `<button class="ib" data-a="set" aria-label="${L("Созламалар")}">${ic("gear")}</button>`}</div></header>`;
const nav = () => `<nav class="bnav">${[["home", "book", "Дарслар"], ["mas", "pen", "Масалалар"], ["his", "calc", "Ҳисоблагич"], ["st", "stat", "Натижа"]].map(([k, i, t]) => `<button data-a="nav" data-k="${k}" aria-current="${V.v === k || ["les", "qid", "syn", "xat"].includes(V.v) && k === "home"}">${ic(i)}<span>${L(t)}</span></button>`).join("")}</nav>`;
const segb = (a, cur, xs) => `<div class="seg" role="group">${xs.map(([k, t]) => `<button data-a="${a}" data-k="${k}" aria-pressed="${k === cur}">${esc(L(t))}</button>`).join("")}</div>`;
const pct = (d) => S.d[d.id] && S.d[d.id].q != null ? S.d[d.id].q + "%" : S.d[d.id] && S.d[d.id].o ? "✓" : "";

/* Бош саҳифа «Кофия» ва «Исоғужий» никидек: қидирув, давом эттириш картаси, синов, хатолар, боблар */
function home() {
  const ld = DR(S.last) || DL[0], xn = Object.keys(S.x).filter(savK).length, qr = (k, t, n) => `<button class="qr" data-a="bor" data-k="${k}"><span>${L(t)}</span>${n ? `<small>${n}</small>` : ""}</button>`;
  return top_("Сирожийя") + `<main class="wrap"><button class="qt" data-a="bor" data-k="qid">${L("Қидириш: сўз, қоида, машқ")}</button>
<button class="dv" data-a="les" data-id="${ld.id}"><small>${L(S.last ? "Давом эттириш" : "Бошлаш")}</small>${ar(ld.ar)}<span>${esc(L(`${ld.id}-дарс: ${ld.uz}`))}</span></button>
${qr("syn", "Синовлар")}${qr("xat", "Хатолар таҳлили", xn)}
<section class="kt"><h1>${ar("السِّرَاجِيَّةُ")}<span>${L("«Сирожийя», мерос илми матни")}</span></h1><p>${L("Сирожиддин Сажовандий, шарҳи Саййид Шариф Журжонийдан (ваф. 816 ҳ.)")}</p></section>
${BOBS.map((b) => { const ds = DL.filter((d) => d.bob === b.id);
    return `<section class="bob"><h2>${esc(L(`${b.id}. ${b.uz}`))}</h2>${ds.map((d) => `<button class="lrow ld" data-a="les" data-id="${d.id}"><span class="n">${d.id}</span><span>${esc(L(d.uz))}${pct(d) ? `<small class="pc">${pct(d)}</small>` : ""}</span>${ar(d.ar)}</button>`).join("") || `<div class="soon"><span>${L("Тайёрланмоқда")}</span>${ar(b.ar)}</div>`}</section>`; }).join("")}</main>` + nav();
}
/* Биринчи очилиш: ёзув танлаш, кейин қисқа қўлланма (S.lp — кўрилган) */
const YOL = [["Матн ва шарҳ", "Ҳар дарсда аввал матн ва таржимаси. «Шарҳ» варағида Журжоний шарҳи ва ўзбекча баёни."], ["Изоҳ белгиси", "Арабча матндаги (1) ёки ✱ босилса, ҳошияси очилади."], ["Қоида", "Дарснинг ҳаммаси қисқа жадвалларда."], ["Машқ", "Саволлар, Азҳар машқлари ва мерос масалалари. Улушларни ўзингиз топасиз, жавобни илова текширади."], ["Ҳисоблагич", "Меросхўрларни белгиланг: улушлари ечими билан чиқади."]];
const kir = () => `<main class="wrap"><div class="hero">${ar("السِّرَاجِيَّةُ")}</div>${V.kq ? `<h1 style="margin:20px 0 4px;font-size:21px">${L("Иловадан фойдаланиш")}</h1><ol class="stp yol">${YOL.map(([a, b]) => `<li><b>${L(a)}</b><br>${L(b)}</li>`).join("")}</ol><div class="acts"><button class="btn" data-a="kt">${L("Бошлаш")}</button></div>` : `<h1 style="margin:24px 0 14px;font-size:21px">Ёзувни танланг<br>${lat("Ёзувни танланг")}</h1><div class="opts"><button class="opt" data-a="kl" data-k="uzc">Ўзбекча</button><button class="opt" data-a="kl" data-k="uzl">${lat("Ўзбекча")}</button></div>`}</main>`;
/* Қидирув: кирилл, лотин ва арабча; ҳ/х, қ/к, ғ/г, ў/у ва ҳаракатлар фарқсиз */
const nz = (x) => lat(x.toLowerCase()).replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/[ʻʼ'’‘`*{}]/g, "").replace(/ş/g, "sh").replace(/ç/g, "ch").replace(/ö/g, "o").replace(/ğ/g, "g").replace(/q/g, "k").replace(/h/g, "x").replace(/\s+/g, " ");
let QI = null;
const qind = () => QI || (QI = DL.flatMap((d) => [{ d, tab: "matn", i: -1, t: d.uz, a: d.ar },
  ...seg(d).filter((g) => g.m).map((g, i) => ({ d, tab: "matn", i, t: g.t.join(" "), a: g.m.join(" ") })),
  ...seg(d).flatMap((g, i) => [g.b && { d, tab: "sharh", i, t: g.b.join(" ") }, g.s && { d, tab: "sharh", i, t: "", a: g.s.join(" ").replace(/\||\^./g, "") }]).filter(Boolean),
  ...d.qoida.map((q, i) => ({ d, tab: "qoida", i, t: [q.h, ...(q.tb ? q.tb.r.flat() : []), q.t || ""].join(" · ") })),
  ...azh(d).map((z, i) => ({ d, tab: "mashq", i, t: z.Q, a: z.q }))].map((z) => ({ ...z, n: nz(z.t), na: nz(z.a || "") }))));
const TABN = { matn: "Матн", sharh: "Шарҳ", qoida: "Қоида", mashq: "Машқ" };
function qidJ() {
  const w = nz(V.qs || "").trim(); if (w.length < 2) return `<p class="mut" style="margin-top:14px">${L("Ўзбекча ёки арабча ёзинг: «бобо», «авл», «كلالة».")}</p>`;
  const r = qind().filter((x) => x.n.includes(w) || x.na.includes(w)).sort((a, b) => a.i < 0 ? -1 : b.i < 0 ? 1 : 0); if (!r.length) return `<p style="margin-top:14px">${L("Ҳеч нарса топилмади.")}</p>`;
  const kes = (t, n, k) => { const o = t.length > 110 ? Math.max(0, Math.round(n.indexOf(w) / n.length * t.length) - 45) : 0, z = o ? t.indexOf(" ", o) + 1 : 0; return (z ? "… " : "") + t.slice(z, z + 110).replace(/\*\*/g, "") + (z + 110 < t.length ? " …" : ""); };
  return `<p class="mut" style="margin:12px 0 0">${L("Топилди")}: ${r.length}</p>` + r.slice(0, 60).map((x) => `<button class="lrow qn2" data-a="qz2" data-id="${x.d.id}" data-tab="${x.tab}" data-i="${x.i}"><span class="n">${x.d.id}</span><span>${x.n.includes(w) ? mx(kes(x.t, x.n)) : ar(kes(x.a, x.na).replace(/[{}]/g, ""), "b")}<small>${esc(L(x.d.uz))} · ${L(TABN[x.tab])}</small></span></button>`).join("");
}
const qid = () => top_("Қидирув") + `<main class="wrap"><input class="in" id="qs" type="search" style="margin-top:14px" placeholder="${L("Сўз, қоида, машқ")}" aria-label="${L("Қидирув")}" value="${esc(V.qs || "")}" autocomplete="off"><div id="qj">${qidJ()}</div></main>` + nav();
/* Синов: ҳамма дарс ёки битта боб саволларидан аралаш 20 та. Хатолар: нотўғри жавоб берилган саволлар (S.x), тўғри жавобда рўйхатдан чиқади */
const savK = (k) => { const [id, i] = k.split(":"), d = DR(+id); return d && qs(d)[i]; };
const syn = () => top_("Синовлар") + `<main class="wrap">${V.q ? quiz() : `<p class="mut" style="margin-top:16px">${L("Аралаш 20 та савол. Ҳар жавобда изоҳи чиқади.")}</p>${[[0, "Ҳамма дарслар"], ...BOBS.filter((b) => DL.some((d) => d.bob === b.id)).map((b) => [b.id, `${b.id}. ${b.uz}`])].map(([k, t]) => `<button class="lrow" style="grid-template-columns:minmax(0,1fr) auto" data-a="sn" data-k="${k}"><span>${esc(L(t))}<small>${DL.filter((d) => !k || d.bob === k).reduce((n, d) => n + qs(d).length, 0)} ${L("та саволдан")}</small></span><span class="pc">${S.sy && S.sy[k] != null ? S.sy[k] + "%" : ""}</span></button>`).join("")}`}</main>` + nav();
const xat = () => { const l = Object.keys(S.x).filter(savK); return top_("Хатолар таҳлили") + `<main class="wrap">${V.q ? quiz() : l.length ? `<p class="mut" style="margin-top:16px">${L("Тўғри жавоб берсангиз, савол рўйхатдан чиқади.")}</p><div class="acts"><button class="btn" data-a="xq">${L("Хатоларни қайта ишлаш")} · ${l.length}</button></div>${DL.map((d) => { const z = l.filter((k) => +k.split(":")[0] === d.id); return z.length ? `<section class="bob"><h2>${esc(L(`${d.id}-дарс. ${d.uz}`))}</h2>${z.map((k) => { const x = savK(k); return `<div class="fb"><b>${mx(x.q)}</b><p>${mx(x.o[0])}</p><p class="mut">${mx(x.w)}</p></div>`; }).join("")}</section>` : ""; }).join("")}` : `<p style="margin-top:20px">${L("Ҳозирча хато йўқ. Дарс саволлари ёки синовда нотўғри жавоб берган саволларингиз шу ерда йиғилади.")}</p>`}</main>` + nav(); };
function les() {
  const d = DR(V.id), i = DL.indexOf(d), nx = DL[i + 1], pr = DL[i - 1];
  let h = "";
  if (V.tab === "matn") h = seg(d).filter((s) => s.m).map((s) => `<div class="sg"><p class="mtn ar" lang="ar">${esc(s.m.join(" "))}</p><p class="tar">${mx(s.t.join(" "))}</p></div>`).join("") + `<div class="acts"><button class="btn" data-a="tab" data-k="sharh">${L("Шарҳни ўқиш")}</button></div>`;
  if (V.tab === "sharh") h = segb("sv", S.sv, [["ikki", "Иккаласи"], ["ar", "Арабча"], ["uz", "Ўзбекча"]]) + seg(d).map((s) => `<div class="sg">${s.h ? (([a, u]) => `<h3>${ar(a)}<span>${esc(L(u || ""))}</span></h3>`)(s.h[0].split(" // ")) : ""}${s.m ? `<p class="mtn ar red" lang="ar">${esc(s.m.join(" "))}</p>` : ""}${s.m && S.sv === "uz" ? `<p class="tar">${mx(s.t.join(" "))}</p>` : ""}${S.sv !== "uz" && s.s ? `<div class="shr ar" lang="ar">${s.s.map((x) => `<p${x.includes("\u2066") ? " style=\"text-align:start\"" : ""}>${shr(x)}</p>`).join("")}</div>${izoh(s.i)}` : ""}${S.sv !== "ar" && s.b ? `<div class="byn"><small>${L("Баён")}</small>${baz(s.b)}</div>` : ""}</div>`).join("") + `<div class="acts"><button class="btn" data-a="oqi">${S.d[d.id] && S.d[d.id].o ? "✓ " + L("Ўқилган") : L("Ўқиб чиқдим")}</button><button class="btn sec" data-a="tab" data-k="mashq">${L("Машқларга")}</button></div>`;
  if (V.tab === "qoida") h = d.qoida.map((q) => `<section class="qd"><h3>${mx(q.h)}</h3>${q.tb ? tbl(q.tb) : ""}${q.t ? `<p style="margin-top:10px">${q.t.split("\n").map(mx).join("<br>")}</p>` : ""}</section>`).join("");
  if (V.tab === "mashq") h = mashq(d);
  return top_(`${d.id}-дарс`) + `<main class="wrap"><div class="lh">${ar(d.ar)}<h1>${esc(L(d.uz))}</h1><small>${L("китобда")} ${d.bet}-${L("бет")}</small></div>
<div class="stk">${segb("tab", V.tab, [["matn", "Матн"], ["sharh", "Шарҳ"], ["qoida", "Қоида"], ["mashq", "Машқ"]])}</div>${h}
${V.q || V.mz || V.sn || V.mu || V.rh || V.tq ? "" : `<div class="acts">${pr ? `<button class="btn sec" data-a="les" data-id="${pr.id}" data-r="1">← ${pr.id}-${L("дарс")}</button>` : ""}${nx ? `<button class="btn sec" data-a="les" data-id="${nx.id}" data-r="1">${nx.id}-${L("дарс")} →</button>` : ""}</div>`}</main>` + nav();
}
/* ================= Дарс машқлари ================= */
const qs = (d) => d._q || (d._q = (d.savol || "").trim().split("\n").filter(Boolean).map((x, i) => { const [q, o, w] = x.split(" // "); return { q, o: o.split(" | "), w, k: d.id + ":" + i }; }));
const azh = (d) => d._a || (d._a = d.azhar ? parts(d.azhar).map((a) => { const m = a.q[0].match(/^(\d+)\|(\d*)\|(\d+) (.*)$/); return { bet: m[1], t: m[2], n: m[3], q: [m[4], ...a.q.slice(1)].join(" "), Q: a.Q.join(" "), a: a.a && a.a.join(" "), A: (a.A || a.o).join(" "), i: a.i, oz: !a.a }; }) : []);
/* «er, ona, amakiT = 60 млн - er // изоҳ»: «=» дан кейин бўлинадиган мол, «-» дан кейин келишиб чиқиб кетган меросхўр (MP — hisob.js) */
const mms = (d) => (d.masala || "").trim().split("\n").filter(Boolean).map(MP);
/* Сонлар машқи: «8, 20 // изоҳ» — икки соннинг нисбати; «савол // ёрлиқ = 12; ёрлиқ = 3 // изоҳ» — ҳисоб */
const NIS = ["тамосул", "тадохул", "тавофуқ", "табоюн"], nisb = (a, b) => a === b ? 0 : Math.min(a, b) === 1 ? 3 : Math.max(a, b) % Math.min(a, b) === 0 ? 1 : gcd(a, b) > 1 ? 2 : 3;
const nisI = (a, b) => { const n = nisb(a, b), g = gcd(a, b), k = Math.min(a, b), m = Math.max(a, b);
  return [`Иккаласи тенг: биттасини олиш кифоя.`, `${m} : ${k} = ${m / k}, қолдиқсиз. Каттасини олиш кифоя.`, `Иккаласи ҳам ${g} га бўлинади: ${a} = ${g} × ${a / g}, ${b} = ${g} × ${b / g}. Бирининг вафқи иккинчисига кўпайтирилади: ${a / g} × ${b} = ${lcm(a, b)}.`, `Иккаласини бирга бўладиган сон йўқ (1 дан бошқа). Бутунича кўпайтирилади: ${a} × ${b} = ${a * b}.`][n]; };
const snP = (x) => { const p = x.split(" // "), m = p[0].match(/^(\d+), (\d+)$/);
  if (m) { const a = +m[1], b = +m[2]; return { q: `**${a}** ва **${b}** орасида қандай нисбат бор?`, op: NIS, o: nisb(a, b), f: [["Иккаласини бўладиган энг катта сон", gcd(a, b)], ["Иккаласига бўлинадиган энг кичик сон", lcm(a, b)]], w: (p[1] ? p[1] + " " : "") + nisI(a, b) }; }
  return { q: p[0], f: p[1].split("; ").map((y) => { const z = y.split(" = "); return [z[0], +z[1]]; }), w: p[2] }; };
const sns = (d) => (d.sonlar || "").trim().split("\n").filter(Boolean).map(snP);
const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function mashq(d) {
  if (V.q) return quiz();
  if (V.mz) return solver();
  if (V.sn) return sonV();
  if (V.mu) return munV();
  if (V.rh) return arhV();
  if (V.tq) return tqV();
  const a = azh(d), m = mms(d), sn = sns(d), mu = mus(d), rh = arhs(d), tq = tqs(d), k = S.d[d.id] || {};
  return `<div class="card"><h3>${L("Саволлар")}</h3><small>${qs(d).length} ${L("та савол, жавоби изоҳи билан")}${k.q != null ? ` · ${L("энг яхши натижа")} ${k.q}%` : ""}</small><div class="acts"><button class="btn" data-a="qz">${L("Бошлаш")}</button></div></div>
${sn.length ? `<div class="card"><h3>${L("Сонлар машқи")}</h3><small>${sn.length} ${L("та ҳисоб: жавобини ўзингиз ёзасиз")}${k.sm ? ` · ${L("ечилгани")} ${k.sm.length}` : ""}</small><div class="acts"><button class="btn" data-a="snd">${L("Ечиш")}</button></div></div>` : ""}
${mu.length ? `<div class="card"><h3>${L("Муносаха масалалари")}</h3><small>${mu.length} ${L("та масала: ҳар марҳумнинг улушини кейингиларга ўтказасиз")}${k.mm ? ` · ${L("ечилгани")} ${k.mm.length}` : ""}</small><div class="acts"><button class="btn" data-a="mud">${L("Ечиш")}</button></div></div>` : ""}
${rh.length ? `<div class="card"><h3>${L("Завил арҳом масалалари")}</h3><small>${rh.length} ${L((d.arhomB || "kym") === "k" ? "та масала: ким мерос олади?" : d.arhomB === "ky" ? "та масала: ким ва қанча олади?" : "та масала: икки имом қавли бўйича бўласиз")}${k.rm ? ` · ${L("ечилгани")} ${k.rm.length}` : ""}</small><div class="acts"><button class="btn" data-a="rhd">${L("Ечиш")}</button></div></div>` : ""}
${tq.length ? `<div class="card"><h3>${L("Икки тақдирли масалалар")}</h3><small>${tq.length} ${L("та масала: икки ҳолда ҳисоблаб, эҳтиёт улушни топасиз")}${k.tm ? ` · ${L("ечилгани")} ${k.tm.length}` : ""}</small><div class="acts"><button class="btn" data-a="tqd">${L("Ечиш")}</button></div></div>` : ""}
${m.length ? `<div class="card"><h3>${L("Мерос масалалари")}</h3><small>${m.length} ${L(d.masalaB && d.masalaB[0] !== "u" ? "та масала: ҳисобини ўзингиз қиласиз" : "та масала: улушларни ўзингиз топасиз")}${k.m ? ` · ${L("ечилгани")} ${k.m.length}` : ""}</small><div class="acts"><button class="btn" data-a="mzd">${L("Ечиш")}</button></div></div>` : ""}
${a.length ? `<h3 style="margin:24px 0 0">${L("Азҳар машқлари")}</h3><p class="mut">${L("Китобнинг ўз саволлари. Аввал ўзингиз жавоб беринг, кейин текширинг.")}</p>${a.map((x, i) => { const key = d.id + ":" + i, op = V["a" + key];
    return `<div class="card azc"><small>${x.bet}-${L("бет")} · ${L(x.t ? `${x.t}-татбиқ` : "ихтиборот")}, ${x.n}${S.az[key] ? " · " + (S.az[key] > 0 ? "✓ " + L("билдим") : L("такрорлаш керак")) : ""}</small>${ar(x.q, "q")}<p>${mx(x.Q)}</p>${op ? `<div class="ax"><small>${L(x.oz ? "Жавоб (китобда жавоби йўқ, ўзимизники)" : "Китобнинг жавоби")}</small>${x.a ? `<div class="shr ar" lang="ar"><p>${shr(x.a)}</p></div>${izoh(x.i)}` : ""}<p>${mx(x.A)}</p><div class="acts"><button class="btn sec" data-a="az" data-k="${key}" data-n="-1">${L("Билмадим")}</button><button class="btn" data-a="az" data-k="${key}" data-n="1">${L("Билдим")}</button></div></div>` : `<div class="acts"><button class="btn sec" data-a="azo" data-k="${key}">${L("Жавобни кўриш")}</button></div>`}</div>`; }).join("")}` : ""}`;
}
function qzStart(l, re) { V.q = { l: shuf(l).slice(0, re ? 20 : 99).map((x) => ({ ...x, op: shuf(x.o) })), i: 0, ok: 0, s: null, re }; }
function quiz() {
  const Q = V.q, x = Q.l[Q.i];
  if (!x) { const p = Math.round(Q.ok / Q.l.length * 100); return `<div class="jm">${p}%</div><p style="text-align:center">${L(`${Q.l.length} та саволдан ${Q.ok} таси тўғри.`)} ${L(p === 100 ? "Ҳаммаси тўғри!" : p >= 70 ? "Яхши. Хатоларни қайта кўринг." : "Шарҳни яна бир ўқиб чиқинг.")}</p>${Q.xa && Q.xa.length ? `<section class="qd"><h3>${L("Хатолар")}</h3>${Q.xa.map((y) => `<div class="fb"><b>${mx(y.q)}</b><p>${mx(y.o[0])}</p><p class="mut">${mx(y.w)}</p></div>`).join("")}</section>` : ""}<div class="acts"><button class="btn sec" data-a="qx">${L("Тугатиш")}</button><button class="btn" data-a="qz">${L(V.v === "xat" ? "Қолган хатолар" : "Қайтадан")}</button></div>`; }
  const dn = Q.s != null;
  return `<div class="qn"><span>${Q.i + 1} / ${Q.l.length}</span><span>${L("тўғри")}: ${Q.ok}</span></div><div class="bar"><i style="width:${Q.i / Q.l.length * 100}%"></i></div><p class="qq">${mx(x.q)}</p>
<div class="opts">${x.op.map((o, i) => `<button class="opt${dn ? (o === x.o[0] ? " ok" : i === Q.s ? " no" : "") : ""}" data-a="qo" data-i="${i}"${dn ? " disabled" : ""}>${mx(o)}</button>`).join("")}</div>
${dn ? `<div class="fb" role="status"><b class="${x.op[Q.s] === x.o[0] ? "g" : "b"}">${L(x.op[Q.s] === x.o[0] ? "Тўғри" : "Нотўғри")}</b><p>${mx(x.w)}</p></div><div class="acts"><button class="btn" data-a="qk">${L(Q.i + 1 < Q.l.length ? "Кейинги" : "Натижа")}</button></div>` : ""}`;
}
/* ================= Масала ечиш ================= */
const FR = { "1/2": [1, 2], "1/4": [1, 4], "1/8": [1, 8], "2/3": [2, 3], "1/3": [1, 3], "1/6": [1, 6] };
const ULX = [["1/2", "1/2"], ["1/4", "1/4"], ["1/8", "1/8"], ["2/3", "2/3"], ["1/3", "1/3"], ["1/6", "1/6"], ["bq", "қолганининг 1/3"], ["fa", "1/6 + қолгани"], ["as", "асаба: қолгани"], ["mj", "тўсилган"]];
const ULZ = { mu: "муқосама", s3: "1/3", tb: "қолганининг 1/3", s6: "1/6", yq: "қолмади", yr: "асаба: ярмигача", ak: "1/6, кейин қўшиб 2 : 1", ak2: "1/2, кейин қўшиб 2 : 1" }; /* бобо ва ака-укалар, Зайд усули (r.jd) */
const ulush = (r) => r.z ? r.z : r.st === "mahjub" ? "mj" : r.st === "asaba" ? "as" : r.st === "fardasaba" ? "fa" : r.bq ? "bq" : r.f.join("/");
const ulTx = (k) => ULZ[k] || (ULX.find((x) => x[0] === k) || [0, k])[1];
const nomi = (r) => (r.n > 1 ? r.n + " та " : "") + VR[r.k][0];
const arN = { 2: "", 3: "ثَلَاثُ", 4: "أَرْبَعُ", 5: "خَمْسُ", 6: "سِتُّ", 7: "سَبْعُ", 8: "ثَمَانِي", 9: "تِسْعُ", 10: "عَشْرُ" }, arM = { 3: "ثَلَاثَةُ", 4: "أَرْبَعَةُ", 5: "خَمْسَةُ", 6: "سِتَّةُ", 7: "سَبْعَةُ", 8: "ثَمَانِيَةُ", 9: "تِسْعَةُ", 10: "عَشَرَةُ" };
const TSN = { xotin: "زَوْجَتَانِ", ugil: "ابْنَانِ", qiz: "بِنْتَانِ", nevaU: "ابْنَا ابْنٍ", nevaQ: "بِنْتَا ابْنٍ", akaT: "أَخَوَانِ لِأَبٍ وَأُمٍّ", opaT: "أُخْتَانِ لِأَبٍ وَأُمٍّ", akaO: "أَخَوَانِ لِأَبٍ", opaO: "أُخْتَانِ لِأَبٍ", akaM: "أَخَوَانِ لِأُمٍّ", opaM: "أُخْتَانِ لِأُمٍّ", jiyanT: "ابْنَا أَخٍ لِأَبٍ وَأُمٍّ", jiyanO: "ابْنَا أَخٍ لِأَبٍ", amakiT: "عَمَّانِ لِأَبٍ وَأُمٍّ", amakiO: "عَمَّانِ لِأَبٍ", amakivT: "ابْنَا عَمٍّ لِأَبٍ وَأُمٍّ", amakivO: "ابْنَا عَمٍّ لِأَبٍ" };
const arNom = (r) => r.n === 1 ? VR[r.k][1] : r.n === 2 ? TSN[r.k] : `${(VR[r.k][4] ? arM : arN)[r.n]} ${VR[r.k][2]}`;
/* Масала турлари: shart(r) — тасодифий таркиб шу турга мосми; b — босқичлар (u улуш, a асл, s саҳмлар) */
const TURK = {
  ulush: { uz: "Улушини топ", i: "Ҳар бир меросхўрга қанча тегишини белгиланг", b: "u", k: [2, 4], sh: (r) => r.tur === "odil" || r.tur === "avl" },
  hajb: { uz: "Ким тўсилади?", i: "Ичида албатта тўсилган меросхўр бор", b: "u", k: [3, 5], sh: (r) => r.rows.some((x) => x.st === "mahjub") },
  asl: { uz: "Масаланинг асли", i: "Улуш, асл ва саҳмлар: авлсиз ва раддсиз", b: "uas", k: [2, 4], sh: (r) => r.tur === "odil" && r.zarb === 1 && r.rows.some((x) => x.f) && r.rows.length > 1 },
  avl: { uz: "Авл", i: "Улушлар аслдан ошиб кетади", b: "uas", k: [3, 5], sh: (r) => r.tur === "avl" && r.zarb === 1 },
  radd: { uz: "Радд", i: "Мол ортиб қолади, асаба йўқ", b: "urs", k: [2, 4], sh: (r) => r.tur === "radd" && r.zarb === 1 },
  raddt: { uz: "Радд: эр ёки хотин билан", i: "Эр-хотинга радд йўқ: махражи, қолгани ва тасҳиҳи", b: "rt", k: [2, 4], sh: (r) => r.tur === "radd" && !!r.rd.j && r.jami <= 480 },
  tash: { uz: "Тасҳиҳ", i: "Саҳмлар бош сонига бўлинмайди", b: "uat", k: [2, 4], sh: (r) => r.zarb > 1 && r.jami <= 360 && r.tur !== "raddsiz" && r.tur !== "radd" },
  bobo: { uz: "Бобо ва ака-укалар", i: "Абу Юсуф ва Муҳаммад қавли: бобога қайси йўл афзал?", b: "js", z: 1, bor: { bobo: 1 }, k: [2, 4], sh: (r) => r.jd && r.jami <= 90 && r.jd.D <= 360 },
  tarika: { uz: "Тарикани бўлиш", i: "Ҳар бирига молдан қанча тегишини топинг", b: "sp", k: [2, 4], pul: 1, sh: (r) => r.jami <= 72 && r.tur !== "raddsiz" && r.rows.filter((x) => x.s).length > 1 },
  tahoruj: { uz: "Тахоруж", i: "Бир меросхўр келишиб чиқиб кетди, қолган мол қандай бўлинади?", b: "sp", k: [3, 4], pul: 1, chiq: 1, sh: (r) => r.jami <= 48 && r.tur !== "raddsiz" && r.tur !== "radd" && r.rows.filter((x) => x.s).length > 2 },
  munos: { uz: "Муносаха", i: "Мол бўлинмасдан туриб меросхўрлардан бири ҳам вафот этган", mu: () => munR() },
  arhom1: { uz: "Завил арҳом: қизларнинг авлоди", i: "1-тоифа: ким олади, икки имом қавлида қанчадан", rh: 1 },
  arhom: { uz: "Завил арҳом: тўрт тоифа", i: "Невара, фосид бобо, жиян, амма, тоға, хола ва болалари", rh: 0 },
  xunso: { uz: "Хунсо мерос олса", i: "Эркак ва аёл деб ҳисоблайсиз, хунсога ками берилади", tq: "x" },
  hamil: { uz: "Ҳомила бор масала", i: "Ўғил ва қиз тақдири: ҳозир ками берилади, қолгани сақланади", tq: "h" },
  mafqud: { uz: "Бедарак кетган меросхўр", i: "Тирик ва ўлик тақдири, кейин хабари келади", tq: "m" },
  shabiy: { uz: "Хунсо: Муҳаммаднинг тахрижи", i: "Ўғиллар, қизлар ва хунсо: икки улушнинг ярми", sn: () => { const R = (a, b) => a + (Math.random() * (b - a + 1) | 0); let a, b; do { a = R(0, 3); b = R(0, 3); } while (!a && !b); const e = 2 * (a + 1) + b, q = 2 * a + b + 1, T = 2 * e * q, K = (n, s) => n > 1 ? `${n} та ${s}` : s;
    return { q: `Фарзандлари: ${[a && K(a, "ўғил"), b && K(b, "қиз"), "хунсо"].filter(Boolean).join(", ")}. Муҳаммаднинг тахрижи бўйича масала нечадан ва ҳар бирига қанча?`, f: [["Масала нечадан (ихтисорсиз)", T], ["хунсога", 2 * q + e], ...(a ? [[`ўғилга${a > 1 ? " (биттасига)" : ""}`, 2 * q + 2 * e]] : []), ...(b ? [[`қизга${b > 1 ? " (биттасига)" : ""}`, q + e]] : [])],
      w: `Хунсо эркак бўлса, масала ${e} дан, аёл бўлса ${q} дан. ${e} × ${q} × 2 = ${T} (икки тақдир ва ярми учун 2). Ҳар кимнинг ${e} даги саҳми ${q} га, ${q} даги саҳми ${e} га кўпайтирилиб қўшилади. Хунсо: 2 × ${q} + 1 × ${e} = ${2 * q + e}.` }; } },
  gariq: { uz: "Бирга ҳалок бўлганлар", i: "Қайси бири олдин ўлгани номаълум: бир-биридан мерос олмайди", sn: () => { const R = (a) => a[Math.random() * a.length | 0], B = [["qiz", "бир қизи"], ["qiz 2", "икки қизи"], ["ugil", "ўғли"], ["xotin, qiz", "хотини ва қизи"], ["xotin", "хотини"]]; let x, y, a, b;
    do { x = R(B); y = R(B); } while (x === y); a = hisob(VP("ona, amakiT, " + x[0])); b = hisob(VP("ona, amakiT, " + y[0])); const sm = (r, k) => (r.rows.find((z) => z.k === k) || { s: 0 }).s, m = a.jami * R([2, 5, 10]), n = b.jami * R([2, 5, 10]), p = m / a.jami, q = n / b.jami;
    return { q: `Икки туғишган ака-ука бирга чўкиб кетди, қайси бири олдин ўлгани номаълум. Уларнинг онаси ва амакиси тирик. Каттасидан ${m} млн ва ${x[1]} қолди, кичигидан ${n} млн ва ${y[1]} қолди. Онаси ва амакиси жами қанча олади?`, f: [["Онасига каттасидан, млн", sm(a, "ona") * p], ["Онасига кичигидан, млн", sm(b, "ona") * q], ["Амакисига жами, млн", sm(a, "amakiT") * p + sm(b, "amakiT") * q]],
      w: `Улар бир-биридан мерос олмайди, ҳар бирининг моли фақат тирикларга бўлинади. Каттасининг масаласи ${a.jami} дан: онага ${sm(a, "ona")}, амакига ${sm(a, "amakiT")}. Кичигиники ${b.jami} дан: онага ${sm(b, "ona")}, амакига ${sm(b, "amakiT")}. Бирга ўлгани учун иккинчи ака-ука онани ҳам тўсмайди.` }; } },
  nisbat: { uz: "Икки соннинг нисбати", i: "Тамосул, тадохул, тавофуқ ёки табоюн", sn: () => { const c = Math.random(), R = (a, b) => a + (Math.random() * (b - a + 1) | 0); let a, b;
    if (c < .1) a = b = R(3, 24); else if (c < .35) { a = R(2, 12); b = a * R(2, 6); } else if (c < .7) { const g = R(2, 12); do { a = R(2, 7); b = R(2, 9); } while (gcd(a, b) > 1); a *= g; b *= g; } else do { a = R(4, 24); b = R(5, 40); } while (gcd(a, b) > 1);
    if (Math.random() < .5) [a, b] = [b, a]; return snP(`${a}, ${b}`); } },
  qarz: { uz: "Қарздорлик", i: "Мол қарзга етмади, қарз берганлар қандай бўлишади?", sn: () => { const n = 2 + (Math.random() * 2 | 0), R = (a, b) => a + (Math.random() * (b - a + 1) | 0); let d, s, g; do { d = Array.from({ length: n }, () => R(1, 9)); s = d.reduce((a, x) => a + x, 0); } while (new Set(d).size < n || s < 5);
    const k = R(2, 6), p = R(1, k - 1), q = d.map((x) => x * k); /* ҳар кимга қарзининг p/k қисми */
    return { q: `Марҳумнинг қарзлари: ${q.map((x, i) => `${i + 1}-кишига ${x} млн`).join(", ")}. Кафандан кейин ${s * p} млн қолди. Ҳар бирига қанча тегади?`, f: [["Қарзлар жами (асл ўрнида)", s * k], ...d.map((x, i) => [`${i + 1}-кишига, млн`, x * p])], w: `Қарзлар жами ${s * k}: масаланинг асли ўрнида. Ҳар қарз молга кўпайтирилиб, жамига бўлинади: ${q.map((x, i) => `${x} × ${s * p} : ${s * k} = ${d[i] * p}`).join("; ")}. Ҳамма қарзининг ${fr(p, k).join("/")} қисмини олди.` }; } }
};
const YAQ = { er: 5, xotin: 5, ugil: 4, qiz: 6, nevaU: 2, nevaQ: 3, ota: 5, ona: 7, bobo: 2, buviO: 2, buviT: 2, akaT: 4, opaT: 5, akaO: 2, opaO: 3, akaM: 3, opaM: 3, jiyanT: 1, jiyanO: 1, amakiT: 2, amakiO: 1, amakivT: 1, amakivO: 0 };
function rasm(t) { /* тасодифий масала */
  const T = TURK[t], W = VRK.flatMap((k) => Array(YAQ[k]).fill(k));
  for (let z = 0; z < 4000; z++) {
    const n = T.k[0] + (Math.random() * (T.k[1] - T.k[0] + 1) | 0), h = { ...T.bor };
    while (Object.keys(h).length < n) { const k = W[Math.random() * W.length | 0]; if (h[k] || k === "er" && h.xotin || k === "xotin" && h.er) continue; h[k] = VR[k][3] === 1 ? 1 : k === "xotin" ? (Math.random() < .7 ? 1 : 2 + (Math.random() * 3 | 0)) : 1 + (Math.random() * (t === "tash" ? 5 : 3) | 0); }
    const r = hisob(h, T.z); if (T.sh(r)) return rasmP(T, r);
  }
  return rasmP(T, hisob({ er: 1, ona: 1, opaT: 2 }));
}
/* Мол миқдори: ҳар бир кишига бутун сон чиқадиган қилиб */
function rasmP(T, r) {
  if (!T.pul) return [r, {}];
  const l = r.rows.filter((x) => x.s), c = T.chiq ? l[Math.random() * l.length | 0] : null, n = r.jami - (c ? c.s : 0), g = l.filter((x) => x !== c).reduce((m, x) => gcd(m, x.bir), n);
  return [r, { pul: n / g * (1 + (Math.random() * 5 | 0)), bl: "млн", ch: c ? [c.k, c.n] : null }];
}
const mzNew = (r, b, o) => { V.mz = Object.assign({ r, b, j: {}, on: 0, st: 0, ok: null, xato: 0, f: {}, uok: b[0] === "u" ? 0 : 1 }, o); };
const YOLJ = (r) => [["mu", "Муқосама"], ["s3", r.jd.f.length ? "Қолганининг 1/3 и" : "Бутун молнинг 1/3 и"], ...(r.jd.f.length ? [["s6", "Бутун молнинг 1/6 и"], ["ak", "Истисно: Акдария"]] : [])];
/* Босқичдаги катаклар: [калит, ёрлиқ, тўғри жавоб]. t — тасҳиҳ, p — мол бўлиш */
const olg = (M) => M.r.rows.filter((x) => x.st !== "mahjub").map((x) => { const c = M.ch && M.ch[0] === x.k ? M.ch[1] : 0; return { x, n: x.n - c }; });
const mxr = (M) => olg(M).reduce((s, y) => s + y.n * y.x.bir, 0);
function kat(M) {
  const r = M.r, B = M.b[M.st], h = r.rows.filter((x) => x.st !== "mahjub"), bt = (x) => VR[x.k][0] + (x.n > 1 ? " (биттасига)" : "");
  if (B === "a") return [["asl", "Асли", r.asl]];
  if (B === "j") { const j = r.jd; return [["jb", "Бошлар сони (эркак 2, аёл 1, бобо ҳам 2)", j.bosh], ...(j.f.length ? [["jq", "Фарзлардан кейин қолгани", j.q]] : []), ["jmu", "Муқосамада бобога", j.v.mu], ["js3", j.f.length ? "Қолганининг 1/3 и" : "Бутун молнинг 1/3 и", j.v.s3], ...(j.f.length ? [["js6", "Бутун молнинг 1/6 и", j.v.s6]] : [])]; }
  if (B === "s") return [...(r.jd || r.jami !== r.asl ? [["jami", "Жами", r.jami]] : []), ...h.map((x) => [x.k, nomi(x) + (x.n > 1 ? " (ҳаммасига)" : ""), x.s])];
  if (B === "r") { const d = r.rd; return d.j ? [["rm", `${r.h[d.j] > 1 ? "Хотинлар" : d.j === "er" ? "Эр" : "Хотин"} улушининг махражи`, d.m], ["rr", "Ундан кейин қолган саҳм", d.r], ["rq", d.bir ? "Қолганларнинг бошлари сони" : "Қолганларнинг ўз масаласи (саҳмлари йиғиндиси)", d.q], ["rb", "Масала нечадан бўлди? (бошларга ҳали қарамай)", r.base]] : [["rb", d.bir ? "Бошлар сони: масала шундан" : "Саҳмлар йиғиндиси: масала шундан", r.base]]; }
  if (B === "t") return [["zarb", "Нечага кўпайтирамиз?", r.zarb], ["jami", "Жами неча саҳм бўлди?", r.jami], ...h.map((x) => [x.k, bt(x), x.bir])];
  if (B === "p") { const N = mxr(M); return [...(M.ch ? [["qol", "Қолганларнинг саҳмлари жами", N]] : []), ...olg(M).filter((y) => y.n).map((y) => [y.x.k, `${bt(y.x)}, ${M.bl}`, M.pul * y.x.bir / N])]; }
  return [];
}
const tolq = (M) => M.b[M.st] === "u" ? M.r.rows.every((x) => M.j[x.k]) : kat(M).every((x) => M.f[x[0]]) && (M.b[M.st] !== "a" || !!M.f.tur) && (M.b[M.st] !== "j" || !!M.f.yol);
const guruh = (r) => r.G.map((g) => `${g.ks.map((k) => (r.h[k] > 1 ? r.h[k] + " та " : "") + VR[k][0]).join(" ва ")} — ${g.s}`).join("; ");
function solver() {
  const M = V.mz, r = M.r, rs = r.rows, er = r.h.er, B = M.b[M.st], tek = M.ok != null;
  const sar = er ? "Марҳума вафот этди, меросхўрлари:" : r.h.xotin ? "Марҳум вафот этди, меросхўрлари:" : "Бир киши вафот этди, меросхўрлари:";
  let h = `<div class="qn"><span>${esc(L(M.nom || ""))}</span><span>${M.sn || ""}</span></div>${hisob(r.h, 1).jd ? `<p class="mut">${L(r.jd ? "Абу Юсуф ва Муҳаммад қавли бўйича (Зайд усули)" : "Абу Ҳанифа қавли бўйича")}</p>` : ""}<p class="qq">${L(sar)}</p>`; /* изоҳ (M.t) жавобни айтиб қўяди: фақат ечилгач чиқади */
  const row = (x, i, yop) => { const j = M.j[x.k], t = ulush(x), ok = j === t; const bor = yop || M.uok, sir = r.jd && !M.end && r.res.includes(x.k); /* бобо ва ака-укалар улуши ечилгунча кўринмайди */
    return `<button class="hr${sir ? "" : bor ? " ok" : tek ? (ok ? " ok" : " no") : M.on === i ? " on" : ""}" data-a="hr" data-i="${i}"${bor || tek ? " disabled" : ""}><span>${esc(L(nomi(x)))}</span>${ar(arNom(x))}${sir ? "" : bor ? `<span class="v g">${L(ulTx(t))}</span>` : j ? `<span class="v ${tek ? (ok ? "g" : "b") : ""}">${L(ulTx(j))}${tek && !ok ? " → " + L(ulTx(t)) : ""}</span>` : ""}${tek && B === "u" ? `<span class="y">${mx(x.why)}</span>` : ""}</button>${!tek && !bor && M.on === i ? `<div class="chips">${ULX.map(([k, u]) => `<button class="chip" data-a="ul" data-k="${k}" aria-pressed="${j === k}">${L(u)}</button>`).join("")}</div>` : ""}`; };
  h += rs.map((x, i) => row(x, i)).join("");
  const inp = (k, lb, t0) => { const v = M.f[k], t = t0 * (tek && M.kp || 1), ok = tek && +v === t; return `<label class="fl"><span>${mx(lb)}</span><input class="in${tek ? (ok ? " ok" : " no") : ""}" inputmode="numeric" data-f="${k}" value="${v == null ? "" : esc(v)}"${tek ? " disabled" : ""} autocomplete="off"></label>${tek && !ok ? `<div class="red" style="text-align:end">${t}</div>` : ""}`; };
  const kt = kat(M).map((x) => inp(...x)).join("");
  if (B === "a") h += `<p class="qq">${L("Масаланинг асли нечадан?")}</p>${kt}<div class="chips">${[["odil", "Тенг чиқди ёки асаба олди"], ["avl", "Авл"], ["radd", "Радд"]].map(([k, u]) => `<button class="chip${tek ? (k === r.tur ? " ok" : k === M.f.tur ? " no" : "") : ""}" data-a="tur" data-k="${k}" aria-pressed="${M.f.tur === k}"${tek ? " disabled" : ""}>${L(u)}</button>`).join("")}</div>`;
  if (B === "r") h += `<p class="qq">${L(r.rd.j ? "Радд: эр-хотин ўз улушини олади, қолгани бошқаларга" : "Радд: ҳамма мол шуларга")}</p>${kt}`;
  if (B === "j") h += `<p class="qq">${mx(`Мол ${r.jd.D} саҳм бўлсин. Бобога қанчадан тегади?`)}</p>${kt}<p>${L("Қайси йўл афзал?")}</p><div class="chips">${YOLJ(r).map(([k, u]) => `<button class="chip${tek ? (r.jd.a.includes(k) ? " ok" : k === M.f.yol ? " no" : "") : ""}" data-a="yol" data-k="${k}" aria-pressed="${M.f.yol === k}"${tek ? " disabled" : ""}>${L(u)}</button>`).join("")}</div>${tek && r.jd.a.length > 1 ? `<p class="mut">${L("Тенг чиқди: қайси бирини айтсангиз ҳам тўғри.")}</p>` : ""}${tek && r.jd.ak ? `<p class="mut">${L("Бу Акдария: 1/6 берилса, сингил қуруқ қолади, шунинг учун унга ярим ёзилади.")}</p>` : ""}`;
  if (B === "s") h += `<p class="qq">${L(r.jd ? "Масала нечадан бўлади ва ҳар кимга неча саҳм?" : r.zarb > 1 ? "Тасҳиҳдан кейин неча бўлади ва ҳар кимга неча саҳм?" : r.tur === "avl" ? "Авлдан кейин неча бўлади ва ҳар кимга неча саҳм?" : r.tur === "radd" ? "Раддан кейин неча бўлади ва ҳар кимга неча саҳм?" : "Ҳар кимга неча саҳм?")}</p>${r.jd || r.jami !== r.asl ? "" : `<p class="mut">${L("Жами")}: ${r.jami}</p>`}${kt}`;
  if (B === "t") h += `<p class="qq">${L("Саҳмлар бошларга бўлинадими?")}</p><p>${mx(`**${r.tur === "avl" ? `Асли ${r.asl}, авли ${r.sum}` : r.tur === "radd" ? `Раддан кейин ${r.base}` : `Асли ${r.asl}`}.** Саҳмлар: ${guruh(r)}.`)}</p>${kt}<p class="mut">${L("Ҳаммаси бўлинса, 1 ёзинг.")}</p>`;
  if (B === "p") h += `<p class="qq">${mx(M.ch ? `${M.ch[1] < r.h[M.ch[0]] ? "Битта " : ""}${VR[M.ch[0]][0]} келишиб чиқиб кетди. Қолган мол ${son(M.pul)} ${M.bl}: ҳар бирига қанча?` : `Бўлинадиган мол ${son(M.pul)} ${M.bl}. Ҳар бирига қанча?`)}</p><p class="mut">${L(`Саҳмлар: ${olg(M).map((y) => `${nomi(y.x)} — ${y.x.s}`).join("; ")}. Жами ${r.jami}.`)}</p>${kt}`;
  if (M.end) { h += `<section class="qd"><h3>${L("Тўлиқ ечими")}</h3>${M.t ? `<p>${mx(M.t)}</p>` : ""}${yechim(r, M.pul && !M.ch ? M.pul : null)}${M.pul ? pulE(M) : ""}</section>`; }
  else if (tek) h += `<div class="fb" role="status"><b class="${M.ok ? "g" : "b"}">${L(M.ok ? "Тўғри" : "Хатоси бор: тўғриси кўрсатилди")}</b></div>`;
  const tol = tolq(M);
  h += `<div class="acts">${M.end ? `<button class="btn sec" data-a="mzx">${L("Тугатиш")}</button><button class="btn" data-a="mzn">${L(M.l && M.i + 1 >= M.l.length ? "Бошидан" : "Кейинги масала")}</button>`
    : tek ? `<button class="btn" data-a="mzk">${L(M.st + 1 < M.b.length ? "Кейинги босқич" : "Тўлиқ ечими")}</button>` : `<button class="btn" id="tk" data-a="tk"${tol ? "" : " disabled"}>${L("Текшириш")}</button>`}</div>`;
  return h;
}
function tekshir() {
  const M = V.mz, r = M.r, B = M.b[M.st];
  M.kp = r.jd && B === "s" && M.f.jami % r.jami === 0 ? M.f.jami / r.jami : 1; /* қисқартирилмаган тасҳиҳ ҳам қабул: 4, 2, 2 = 2, 1, 1 */
  M.ok = B === "u" ? r.rows.every((x) => M.j[x.k] === ulush(x)) : kat(M).every((x) => +M.f[x[0]] === x[2] * M.kp) && (B !== "j" || r.jd.a.includes(M.f.yol)) && (B !== "a" || M.f.tur === r.tur);
  if (!M.ok) M.xato++;
}
function mzYoz() { /* натижани ёзиш: бир марта */
  const M = V.mz; if (M.tur) { const s = S.ms[M.tur] = S.ms[M.tur] || [0, 0]; s[1]++; if (!M.xato) s[0]++; }
  else if (!M.xato) { const k = S.d[V.id] = S.d[V.id] || {}; k.m = [...new Set([...(k.m || []), M.i])]; }
  save();
}
/* Мол бўлишнинг изоҳи: икки йўл (бир саҳмга қанча; саҳм × мол : жами) */
function pulE(M) {
  const N = mxr(M), g = gcd(M.pul, N), l = olg(M).filter((y) => y.n);
  return `<div class="fb"><b>${L("Молни бўлиш")}</b>${M.ch ? `<p>${mx(`Чиқиб кетганнинг саҳми айириб ташланади: ${M.r.jami} − ${M.r.jami - N} = **${N}**. Энди мол шу ${N} саҳмга бўлинади.`)}</p>` : ""}<p>${mx(`Мол ${son(M.pul)}, саҳмлар ${N}: ${["тенг, саҳм қанча бўлса, мол ҳам шунча", "тадохул", "тавофуқ", "табоюн"][nisb(M.pul, N)]}. ${g > 1 && M.pul !== N ? `Иккаласини ${g} га бўламиз: ${M.pul / g} ва ${N / g}.` : ""}`)}</p><p>${l.map((y) => mx(`${nomi({ ...y.x, n: 1 })}: ${y.x.bir} × ${son(M.pul / g)}${N / g > 1 ? ` : ${N / g}` : ""} = **${son(M.pul * y.x.bir / N)}** ${M.bl}`)).join("<br>")}</p></div>`;
}
/* ================= Сонлар машқи: нисбат, вафқ, қарз ================= */
function sonV() {
  const N = V.sn, x = N.x, tek = N.ok != null, tol = (!x.op || N.o != null) && x.f.every((_, i) => N.f[i]);
  return `<div class="qn"><span>${esc(L(N.nom))}</span><span>${N.sn || ""}</span></div><p class="qq">${mx(x.q)}</p>
${x.op ? `<div class="chips">${x.op.map((u, i) => `<button class="chip${tek ? (i === x.o ? " ok" : i === N.o ? " no" : "") : ""}" data-a="sno" data-i="${i}" aria-pressed="${N.o === i}"${tek ? " disabled" : ""}>${L(u)}</button>`).join("")}</div>` : ""}
${x.f.map(([k, v], i) => { const ok = tek && +N.f[i] === v; return `<label class="fl"><span>${mx(k)}</span><input class="in${tek ? (ok ? " ok" : " no") : ""}" inputmode="numeric" data-s="${i}" value="${N.f[i] == null ? "" : esc(N.f[i])}"${tek ? " disabled" : ""} autocomplete="off"></label>${tek && !ok ? `<div class="red" style="text-align:end">${v}</div>` : ""}`; }).join("")}
${tek ? `<div class="fb" role="status"><b class="${N.ok ? "g" : "b"}">${L(N.ok ? "Тўғри" : "Хатоси бор: тўғриси кўрсатилди")}</b><p>${mx(x.w)}</p></div>` : ""}
<div class="acts">${tek ? `<button class="btn sec" data-a="snx">${L("Тугатиш")}</button><button class="btn" data-a="snn">${L(N.l && N.i + 1 >= N.l.length ? "Бошидан" : "Кейингиси")}</button>` : `<button class="btn" id="tk" data-a="snt"${tol ? "" : " disabled"}>${L("Текшириш")}</button>`}</div>`;
}
const snL = (i) => { const l = sns(DR(V.id)); V.sn = { l, i, x: l[i], f: {}, o: null, ok: null, nom: "Сонлар машқи", sn: `${i + 1} / ${l.length}` }; draw(); scrollTo(0, 0); };
const snR = (k) => { V.sn = { tur: k, x: TURK[k].sn(), f: {}, o: null, ok: null, nom: TURK[k].uz }; draw(); scrollTo(0, 0); };
/* ================= Муносаха (10-боб): MUN — hisob.js =================
   Босқичлари: [марҳум, "m"] биринчи масала; кейинги ҳар марҳумга [i, "x"] — қўлидаги саҳм, ўз масаласи ва нисбати, [i, "k"] — кўпайтириш ва янги саҳмлар */
const EGA = { er: "эри", xotin: "хотини", ugil: "ўғли", qiz: "қизи", nevaU: "ўғлининг ўғли", nevaQ: "ўғлининг қизи", ota: "отаси", ona: "онаси", bobo: "бобоси", buviO: "бувиси (онасининг онаси)", buviT: "бувиси (отасининг онаси)", akaT: "туғишган укаси", opaT: "туғишган синглиси", akaO: "ота бир укаси", opaO: "ота бир синглиси", akaM: "она бир укаси", opaM: "она бир синглиси", jiyanT: "туғишган укасининг ўғли", jiyanO: "ота бир укасининг ўғли", amakiT: "амакиси", amakiO: "ота бир амакиси", amakivT: "амакисининг ўғли", amakivO: "ота бир амакисининг ўғли", chevU: "ўғлининг ўғлининг ўғли", chevQ: "ўғлининг ўғлининг қизи", boboB: "бобосининг отаси", buviOO: "катта бувиси (онасининг онасининг онаси)", buviTO: "катта бувиси (отасининг онасининг онаси)", buviBB: "катта бувиси (бобосининг онаси)", jiyan2T: "туғишган укасининг ўғлининг ўғли", jiyan2O: "ота бир укасининг ўғлининг ўғли", amakiv2T: "амакисининг ўғлининг ўғли", amakiv2O: "ота бир амакисининг ўғлининг ўғли", oamakiT: "отасининг амакиси", oamakiO: "отасининг ота бир амакиси", oamakivT: "отасининг амакисининг ўғли", oamakivO: "отасининг ота бир амакисининг ўғли" };
const MUT = { ist: "Бўлинади (истиқома)", tav: "Мувофақа", tab: "Мубояна" };
const mus = (d) => (d.munos || "").trim().split("\n").filter(Boolean);
const muO = (R, id) => R.o.find((y) => y.id === id), kimN = (R, id, n) => { const o = muO(R, id); return `${o.m}‑марҳумнинг ${n > 1 ? n + " та " : ""}${EGA[o.k]}`; };
const muTir = (R, i) => Object.entries(R.d[i].s).filter((x) => x[1]); /* i-марҳумдан кейин улуши бор тириклар */
/* Ким вафот этди: 2-марҳум — 1-марҳумнинг эри */
const muKim = (R, i) => { const d = R.d[i]; if (!i) return `${d.x.some((y) => y.k === "er") ? "Марҳума" : "Марҳум"} вафот этди`; const o = muO(R, d.w); return `${i + 1}‑марҳум: ${o.m}‑марҳумнинг ${d.kop ? `${d.qol} та ${EGA[o.k]}дан бири` : EGA[o.k]}`; };
const muVoq = (R) => `<ol class="stp">${R.d.map((d, i) => `<li><b>${esc(L(muKim(R, i)))}.</b> ${esc(L(`Қолдирди: ${d.x.map((y) => nomi(y) + (y.eski ? ` (бу — ${kimN(R, y.id, y.n)})` : "")).join(", ")}.`))}<div style="margin-top:6px">${ar(d.x.map(arNom).join(" وَ"))}</div></li>`).join("")}</ol>`;
function mukat(M) {
  const [i, B] = M.b[M.st], R = M.R, d = R.d[i], bt = (t, n) => t + (n > 1 ? " (биттасига)" : ""), h = d.x.filter((y) => d.r.rows.find((z) => z.k === y.k).st !== "mahjub").map((y) => [y.k, bt(VR[y.k][0], y.n), y.b]);
  if (B === "m") return [["N", "Масала нечадан?", d.N], ...h];
  if (B === "x") return [["q", "Қўлида неча саҳм бор?", d.q], ["N", "Ўзининг масаласи нечадан?", d.N], ...h];
  return [["z", "Аввалги жами нечага кўпайтирилади?", d.z], ["T", "Энди жами неча саҳм?", d.T], ...muTir(R, i).map(([id, b]) => ["s" + id, bt(kimN(R, id), muSon(R, i, id)), b])];
}
const muSon = (R, i, id) => R.d[i].c[id];
const mutol = (M) => mukat(M).every((x) => M.f[x[0]]) && (M.b[M.st][1] !== "x" || !!M.f.tur);
const muHoz = (R, i) => `<p class="mut">${esc(L(`Ҳозиргача жами ${R.d[i].T} саҳм: ${muTir(R, i).map(([id, b]) => `${kimN(R, id)}${muSon(R, i, id) > 1 ? ` (${muSon(R, i, id)} та, биттасига)` : ""} — ${b}`).join("; ")}.`))}</p>`;
function munV() {
  const M = V.mu, R = M.R, [i, B] = M.b[M.st], d = R.d[i], tek = M.ok != null, kim = i ? kimN(R, d.w) : "";
  let h = `<div class="qn"><span>${esc(L(M.nom))}</span><span>${M.sn || ""}</span></div><p class="qq">${L("Мол бўлинмасдан туриб, меросхўрлардан ҳам вафот этганлар бор:")}</p>${muVoq(R)}`;
  if (!M.end || tek) {
    h += `<div class="qn"><span>${M.st + 1}-${L("босқич")} / ${M.b.length}</span></div><p class="qq">${esc(L(B === "m" ? "Биринчи марҳумнинг масаласи: нечадан ва ҳар кимга неча саҳм?" : B === "x" ? `${i + 1}-марҳум (${kim}): қўлидаги саҳми ва ўз масаласи` : `${i + 1}-марҳумдан кейин: умумий жами ва тирикларнинг саҳмлари`))}</p>`;
    if (B === "x") h += muHoz(R, i - 1);
    if (B === "k") h += `<p class="mut">${esc(L(`Қўлида ${d.q}, масаласи ${d.N}: ${{ ist: "бўлинади", tav: `мувофақа, ${d.g} га бўлинади`, tab: "мубояна" }[d.tur]}. Саҳмлари: ${d.x.filter((y) => y.b).map((y) => `${VR[y.k][0]} — ${y.b}`).join(", ")}. Кўпайтириш керак бўлмаса, 1 ёзинг.`))}</p>${muHoz(R, i - 1)}`;
    h += mukat(M).map(([k, lb, t]) => { const v = M.f[k], ok = tek && +v === t; return `<label class="fl"><span>${mx(lb)}</span><input class="in${tek ? (ok ? " ok" : " no") : ""}" inputmode="numeric" data-u="${k}" value="${v == null ? "" : esc(v)}"${tek ? " disabled" : ""} autocomplete="off"></label>${tek && !ok ? `<div class="red" style="text-align:end">${t}</div>` : ""}`; }).join("");
    if (B === "x") h += `<p style="margin-top:14px">${L("Қўлидаги саҳм ўз масаласига бўлинадими?")}</p><div class="chips">${Object.entries(MUT).map(([k, u]) => `<button class="chip${tek ? (k === d.tur ? " ok" : k === M.f.tur ? " no" : "") : ""}" data-a="mus" data-k="${k}" aria-pressed="${M.f.tur === k}"${tek ? " disabled" : ""}>${L(u)}</button>`).join("")}</div>`;
    if (tek) h += `<div class="fb" role="status"><b class="${M.ok ? "g" : "b"}">${L(M.ok ? "Тўғри" : "Хатоси бор: тўғриси кўрсатилди")}</b></div>`;
  }
  if (M.end) h += `<section class="qd"><h3>${L("Тўлиқ ечими")}</h3>${R.t ? `<p>${mx(R.t)}</p>` : ""}${munE(R)}</section>`;
  return h + `<div class="acts">${M.end ? `<button class="btn sec" data-a="mux">${L("Тугатиш")}</button><button class="btn" data-a="mun">${L(M.l && M.i + 1 >= M.l.length ? "Бошидан" : "Кейинги масала")}</button>` : tek ? `<button class="btn" data-a="muk">${L("Кейинги босқич")}</button>` : `<button class="btn" id="tk" data-a="mut"${mutol(M) ? "" : " disabled"}>${L("Текшириш")}</button>`}</div>`;
}
/* Ечими: ҳамма одамнинг саҳми ҳар марҳумдан кейин, қадамлар, ихтисор */
function munE(R) {
  const n = R.d.length, ol = R.d.map((d) => d.w), cell = (o, i) => { const d = R.d[i]; if (i + 1 < o.m) return ""; if (o.id in d.s) return d.s[o.id] + (d.c[o.id] > 1 ? ` × ${d.c[o.id]}` : ""); return L("вафот"); };
  const rw = R.o.filter((o) => R.d.some((d) => d.s[o.id]) || ol.includes(o.id)), T = R.d[n - 1], g = Object.values(T.s).filter(Boolean).reduce((a, x) => gcd(a, x), T.T);
  return `<p class="mut">${L("Устунлар: 1-масала ва ҳар бир марҳумдан кейинги саҳмлар.")}</p><div class="tw"><table><thead><tr><th>${L("Ким")}</th>${R.d.map((d, i) => `<th class="num">${i + 1}</th>`).join("")}</tr></thead><tbody>${rw.map((o, j) => `${j && rw[j - 1].m === o.m ? "" : `<tr><td class="mut" colspan="${n + 1}">${L(`${o.m}-марҳумнинг`)}</td></tr>`}<tr><td>${esc(L(EGA[o.k]))}</td>${R.d.map((_, i) => `<td class="num">${cell(o, i)}</td>`).join("")}</tr>`).join("")}<tr><th>${L("Жами")}</th>${R.d.map((d) => `<th class="num">${d.T}</th>`).join("")}</tr></tbody></table></div><ol class="stp">${R.d.map((d, i) => `<li>${muQad(R, i).map(mx).join("<br>")}</li>`).join("")}</ol>${g > 1 ? `<div class="fb"><b>${L("Ихтисор")}</b><p>${mx(`Охирги саҳмларнинг ҳаммаси ${g} га бўлинади, шунинг учун масалани қисқартириш мумкин: ${T.T} : ${g} = **${T.T / g}**. ${muTir(R, n - 1).map(([id, b]) => `${kimN(R, id)}${muSon(R, n - 1, id) > 1 ? " (ҳар бири)" : ""} — ${b / g}`).join("; ")}.`)}</p></div>` : ""}${R.d.map((d, i) => `<details><summary>${esc(L(`${i + 1}-марҳумнинг ўз масаласи: ${d.N} дан`))}</summary>${yechim(d.r)}</details>`).join("")}`;
}
function muQad(R, i) {
  const d = R.d[i], ls = (x) => x.filter((y) => y.b).map((y) => `${VR[y.k][0]}${y.n > 1 ? " (ҳар бири)" : ""} ${y.b}`).join(", ");
  if (!i) return [`**1-масала ${d.N} дан:** ${ls(d.x)}.`];
  const old = R.d[i - 1], a = `**${i + 1}-марҳум** (${kimN(R, d.w)}): қўлида ${d.q} саҳм, ўз масаласи ${d.N} дан (${ls(d.x)}). `;
  const b = d.tur === "ist" ? `${d.q} : ${d.N} = ${d.v}, қолдиқсиз бўлинди. Кўпайтириш йўқ, жами **${d.T}** лигича қолади.` : d.tur === "tav" ? `Мувофақа: иккаласи ${d.g} га бўлинади, вафқлари ${d.v} ва ${d.z}. ${old.T} × ${d.z} = **${d.T}**.` : `Мубояна: ${old.T} × ${d.N} = **${d.T}**.`;
  const q = muTir(R, i).map(([id, s]) => { const o = (old.s[id] || 0), x = d.x.find((y) => y.id === id), t = [o ? (d.z > 1 ? `${o} × ${d.z}` : o) : "", x && x.b ? (d.v > 1 ? `${x.b} × ${d.v}` : x.b) : ""].filter((y) => y !== "").join(" + "); return `${kimN(R, id)}${muSon(R, i, id) > 1 ? " (ҳар бири)" : ""}: ${t === String(s) ? "" : t + " = "}${s}`; });
  return [a + b, ...q];
}
const muNew = (txt, o) => { const R = MUN(txt); V.mu = { R, b: R.d.flatMap((_, i) => i ? [[i, "x"], [i, "k"]] : [[0, "m"]]), st: 0, f: {}, ok: null, xato: 0, end: 0, ...o }; draw(); scrollTo(0, 0); };
const muL = (i) => { const l = mus(DR(V.id)); muNew(l[i], { l, i, nom: "Муносаха", sn: `${i + 1} / ${l.length}` }); };
const muR = (k) => muNew(TURK[k].mu(), { tur: k, nom: TURK[k].uz });
/* Тасодифий муносаха: оила шакллари (қариндошлиги тўғри бўлиши учун қўлда), сони тасодифий */
function munR() {
  const r = (a, b) => a + (Math.random() * (b - a + 1) | 0), c = (p) => Math.random() < p, j = (...a) => a.filter(Boolean).join(", "), k = (x, n, e) => n ? `${x} ${n}${e ? "=" + e : ""}` : "", MN = [
    (a, b) => { let t = `${j("xotin", k("ugil", a), k("qiz", b))}; ugil: ${j("ona=xotin", k("akaT", a - 1, "ugil"), k("opaT", b, "qiz"), c(.4) && "xotin")}`; if (c(.4) && a > 1) t += `; 1.xotin: ${j(k("ugil", a - 1, "ugil"), k("qiz", b, "qiz"))}`; return t; },
    (a, b) => { let t = `${j("er", k("ugil", a), k("qiz", b), c(.4) && "ona")}; er: ${j(c(.6) && "xotin", k("ugil", a, "ugil"), k("qiz", b, "qiz"))}`; if (c(.4)) t += `; ugil: ${j("xotin", k("ugil", r(0, 2)), k("qiz", 1))}`; return t; },
    (a, b) => `${j("xotin", k("qiz", b + 1), "akaT")}; qiz: ${j(c(.6) && "er", "ona=xotin", k("opaT", b, "qiz"), "amakiT=akaT")}`,
    (a, b) => `ota, ona, qiz ${b + 1}; qiz: ${j("bobo=ota", "buviT=ona", k("opaT", b, "qiz"), c(.5) && "er")}`,
    (a, b) => `er, ona, opaT ${b + 1}; opaT: ${j(c(.5) ? "er" : "", "ona=ona", k("opaT", b, "opaT"), c(.5) && "qiz")}`,
    (a, b) => { let t = `${j(k("ugil", a), k("qiz", b))}; ugil: ${j("xotin", k("ugil", r(1, 3)), k("qiz", r(0, 2)))}`; if (c(.5)) t += `; qiz: ${j("er", k("ugil", r(0, 2)), k("qiz", 1))}`; return t; },
    (a, b) => `${j("xotin", k("akaT", a), k("opaT", b))}; akaT: ${j("xotin", "qiz", k("akaT", a - 1, "akaT"), k("opaT", b, "opaT"))}`,
    (a, b) => `er, qiz, ona; er: ${j("xotin", "ota", "ona")}; qiz: ${j(k("ugil", a), k("qiz", b), "buviO=ona")}${c(.5) ? `; ona: ${j("er", k("akaT", r(1, 2)))}` : ""}`,
    (a, b) => `${j("xotin", "ona", k("ugil", a), k("qiz", b))}; ona: ${j(k("nevaU", a, "ugil"), k("nevaQ", b, "qiz"))}; xotin: ${j(k("ugil", a, "ugil"), k("qiz", b, "qiz"))}`
  ];
  for (let z = 0; z < 300; z++) try { const t = MN[r(0, MN.length - 1)](r(1, 3), r(1, 3)), R = MUN(t); if (R.T <= 400 && R.d.every((d) => d.N <= 96)) return t; } catch (e) {}
  return "er, qiz, ona; er: xotin, ota, ona";
}
/* ================= Завил арҳом (11-боб): ARH — hisob.js =================
   Босқичлари: "k" ким олади, "y" Абу Юсуф бўйича, "m" Муҳаммад бўйича, "b" иккаласи бир хил. Дарсда arhomB: "k" ё "ky" — кейинги босқичлар ҳали ўтилмаган */
const RT = { T: "туғишган", O: "ота бир", M: "она бир" }, RTA = { T: " لِأَبٍ وَأُمٍّ", O: " لِأَبٍ", M: " لِأُمٍّ" };
const RU = { q: "қизи", u: "ўғли", o: "онаси", t: "отаси", aka: "ака-укаси", opa: "опа-синглиси", amaki: "амакиси", amma: "аммаси", toga: "тоғаси", xola: "холаси" };
/* бош сўз: [бирлик, иккилик, жамъ], ўртада (музофун илайҳ), охирида (марҳумнинг ўзиники) */
const RA = { q: [["بِنْتُ", "بِنْتَا", "بَنَاتُ", "بَنَاتِ"], "بِنْتِ", "بِنْتٍ"], u: [["ابْنُ", "ابْنَا", "أَبْنَاءُ", "أَبْنَاءِ"], "ابْنِ", "ابْنٍ"], o: [["أُمُّ"], "أُمِّ", "أُمٍّ"], t: [["أَبُو"], "أَبِي", "أَبٍ"],
  aka: [0, "أَخِي", "أَخٍ"], opa: [0, "أُخْتِ", "أُخْتٍ"], amaki: [["عَمٌّ", "عَمَّانِ", "أَعْمَامٌ", "أَعْمَامٍ"], "عَمِّ", "عَمٍّ"], amma: [["عَمَّةٌ", "عَمَّتَانِ", "عَمَّاتٌ", "عَمَّاتٍ"], "عَمَّةِ", "عَمَّةٍ"], toga: [["خَالٌ", "خَالَانِ", "أَخْوَالٌ", "أَخْوَالٍ"], "خَالِ", "خَالٍ"], xola: [["خَالَةٌ", "خَالَتَانِ", "خَالَاتٌ", "خَالَاتٍ"], "خَالَةِ", "خَالَةٍ"] };
const SAN = ["", "", "", ["ثَلَاثَةُ", "ثَلَاثُ"], ["أَرْبَعَةُ", "أَرْبَعُ"], ["خَمْسَةُ", "خَمْسُ"], ["سِتَّةُ", "سِتُّ"]];
const rhP = (k) => { const m = AR1.exec(k); return m ? [m[1], m[2]] : [k, ""]; };
const rhU = (q, n) => q.map((k, i) => { const [a, b] = rhP(k); return (n > 1 && i === q.length - 1 ? `${n} та ` : "") + (b ? RT[b] + " " : "") + RU[a] + (i < q.length - 1 ? "нинг" : ""); }).join(" ");
/* Сон охирги сўз олдида: «аммасининг қизининг 2 та ўғли» (олдинда турса, «2 та амма» деб ўқилади) */
const rhNom = (y, n = y.n) => y.p.map((q, i) => rhU(q, i ? 0 : n)).join(", айни пайтда ");
function rhAr(y) {
  const n = y.n, e = y.e, bir = (q) => { const l = q.length - 1, [h] = rhP(q[l]), H = RA[h][0], s = n === 1 ? H[0] : n === 2 ? H[1] : SAN[n] ? `${SAN[n][e ? 0 : 1]} ${H[3]}` : H[2], qol = q.slice(0, l).reverse().map((k, i) => { const [a] = rhP(k); return RA[a][i === l - 1 ? 2 : 1]; }).join(" ");
    return s + (qol ? " " + qol : "") + (rhP(q[0])[1] ? RTA[rhP(q[0])[1]] : ""); };
  return y.p.map(bir).join(`، ${n === 1 ? (e ? "هُوَ" : "هِيَ") : n === 2 ? "هُمَا" : e ? "هُمْ" : "هُنَّ"} أَيْضًا `);
}
const arhs = (d) => (d.arhom || "").trim().split("\n").filter(Boolean);
const rhOl = (R) => R.x.filter((y) => !y.no);
const rhKat = (M) => { const R = M.R, B = M.b[M.st], Y = B === "m" ? R.m : R.y; return [["N", "Масала нечадан?", Y.N, Y.N], ...(R.j ? [["j", R.j === "er" ? "эрига" : "хотинига" + (R.jn > 1 ? " (биттасига)" : ""), Y.j, Y.N]] : []), ...rhOl(R).map((y) => ["x" + y.id, rhU(y.p[0]) + (y.p[1] ? " (икки томондан)" : "") + (y.n > 1 ? " — биттасига" : ""), Y.b[y.id], Y.N])]; };
/* Мутаносиб катта сон ҳам тўғри: 3 ўрнига 6 дан */
const rhOk = (M, [k, , t, N]) => { const v = +M.f[k], n = +M.f.N; return k === "N" ? n > 0 && n % N === 0 : v * N === t * n && n > 0; };
const rhTol = (M) => M.b[M.st] === "k" ? M.R.x.some((y) => M.f["k" + y.id]) : rhKat(M).every((z) => M.f[z[0]] != null && M.f[z[0]] !== "");
function arhV() {
  const M = V.rh, R = M.R, B = M.b[M.st], tek = M.ok != null, ol = rhOl(R);
  let h = `<div class="qn"><span>${esc(L(M.nom))}</span><span>${M.sn || ""}</span></div><p class="qq">${L("Фарз эгаси ва асаба йўқ. Марҳумдан қолгани:")}</p><ol class="stp">${R.j ? `<li><b>${L(R.j === "er" ? "эри" : R.jn > 1 ? R.jn + " та хотини" : "хотини")}</b><div>${ar(R.j === "er" ? "زَوْجٌ" : ["", "زَوْجَةٌ", "زَوْجَتَانِ", "ثَلَاثُ زَوْجَاتٍ", "أَرْبَعُ زَوْجَاتٍ"][R.jn])}</div></li>` : ""}${R.x.map((y) => `<li><b>${esc(L(rhNom(y)))}</b><div>${ar(rhAr(y))}</div></li>`).join("")}</ol>`;
  if (!M.end || tek) {
    h += `${M.b.length > 1 ? `<div class="qn"><span>${M.st + 1}-${L("босқич")} / ${M.b.length}</span></div>` : ""}<p class="qq">${L({ k: `Завил арҳомдан ким мерос олади? ${M.b.length > 1 && !R.bir ? "Икки имом келишган саралаш: т" : "Т"}оифаси, яқинлиги, меросхўрнинг фарзандими.`, y: M.yol ? "Ҳар кимга неча саҳм? (Абу Юсуф қавли)" : "Абу Юсуф қавли: баданлар бўйича. Ҳеч нарса тегмаса, 0 ёзинг", m: "Муҳаммад қавли: аслларнинг сифати, фаръларнинг сони", b: "Ҳар кимга неча саҳм? Икки имом қавли бир хил чиқади" }[B])}</p>`;
    if (B === "k") h += `<div class="opts">${R.x.map((y) => { const on = !!M.f["k" + y.id], t = !y.no; return `<button class="opt${tek ? (t ? " ok" : on ? " no" : "") : on ? " on" : ""}" data-a="rhk" data-i="${y.id}" aria-pressed="${on}"${tek ? " disabled" : ""}>${esc(L(rhNom(y)))}${tek ? `<br><small>${L(t ? "олади" : "олмайди: " + RNO(R, y))}</small>` : ""}</button>`; }).join("")}</div>`;
    else h += rhKat(M).map((z) => { const [k, lb, t] = z, v = M.f[k], ok = tek && rhOk(M, z); return `<label class="fl"><span>${mx(lb)}</span><input class="in${tek ? (ok ? " ok" : " no") : ""}" inputmode="numeric" data-rh="${k}" value="${v == null ? "" : esc(v)}"${tek ? " disabled" : ""} autocomplete="off"></label>${tek && !ok ? `<div class="red" style="text-align:end">${t}</div>` : ""}`; }).join("");
    if (tek) h += `<div class="fb" role="status"><b class="${M.ok ? "g" : "b"}">${L(M.ok ? "Тўғри" : "Хатоси бор: тўғриси кўрсатилди")}</b></div>`;
  }
  if (M.end) h += `<section class="qd"><h3>${L(M.b === "k" ? "Изоҳи" : "Тўлиқ ечими")}</h3>${R.t ? `<p>${mx(R.t)}</p>` : ""}${M.b === "k" ? "" : rhE(R, M.b)}</section>`;
  return h + `<div class="acts">${M.end ? `<button class="btn sec" data-a="rhx">${L("Тугатиш")}</button><button class="btn" data-a="rhn">${L(M.l && M.i + 1 >= M.l.length ? "Бошидан" : "Кейинги масала")}</button>` : tek ? `<button class="btn" data-a="rhc">${L("Кейинги босқич")}</button>` : `<button class="btn" id="tk" data-a="rht"${rhTol(M) ? "" : " disabled"}>${L("Текшириш")}</button>`}</div>`;
}
const TOI = ["", "фаръи (қиз томон авлоди)", "асли (фосид бобо-бувилар)", "ака-ука, опа-сингил авлоди", "амма, тоға, хола томони"];
function RNO(R, y) { return { sinf: `у ${y.s}-тоифадан, ${R.sn}-тоифа эса олдин`, daraja: "узоқроқ, яқинроғи бор", voris: R.sn === 3 ? "тенг даражада асабанинг фарзанди бор" : "тенг даражада меросхўрнинг фарзанди бор", kuch: "ўз томонида қариндошлиги кучлироғи бор", asaba: "ўз томонида асабанинг фарзанди бор" }[y.no]; }
/* Ечими: жадвал (ҳар бирига) ва икки имомнинг қадамлари */
function rhE(R, B, pul) {
  const ml = (b, Y) => pul != null && b ? `<br><small class="mut">${son(pul * b / Y.N)}</small>` : "";
  const ol = rhOl(R), yo = B.includes("y") && !B.includes("m"), C = R.bir || yo ? [["", R.y]] : [["Абу Юсуф", R.y], ["Муҳаммад", R.m]], kas = (f) => f[1] === 1 ? "ҳаммаси" : f.join("/"), kim = (l) => [...new Set(l.map((z) => z.y))].map((y) => rhNom(y)).join("; ");
  const no = R.x.filter((y) => y.no), o = [];
  if (R.j) o.push(`**${R.j === "er" ? "Эрга 1/2" : "Хотинга 1/4"}:** завил арҳом эр-хотинни ${R.j === "er" ? "1/4 га" : "1/8 га"} туширмайди. Қолган ${kas([R.jf[1] - R.jf[0], R.jf[1]])} завил арҳомга, гўё бутун молдек.`);
  o.push(`**Кимлар олади:** ${R.sn}-тоифа, ${TOI[R.sn]}.${no.length ? ` Тўсилганлар: ${no.map((y) => `${rhNom(y)} (${RNO(R, y)})`).join("; ")}.` : ""}`);
  R.x.filter((y) => y.pn && !y.no).forEach((y) => o.push(`**${rhU(y.p[0])}** икки томондан қариндош, лекин «${y.pn.map((q) => rhU(q)).join("», «")}» томони ҳисобга кирмайди: у томонда яқинроғи ёки кучлироғи бор.`));
  const qd = (Y, yu) => Y.q.map((z) => z.t === "tom" ? `**${z.z === "t" ? "Ота томонга" : "Она томонга"} ${kas(z.A)}.**` : z.t === "bol" ? `**${z.k}-бўғинда фарқ бор** (улуш ${kas(z.A)}): эркак орқали ${z.m} киши, аёл орқали ${z.f} киши. ${z.m} × 2 + ${z.f} = ${2 * z.m + z.f}. Эркаклар гуруҳига ${kas(z.a1)}, аёллар гуруҳига ${kas(z.a2)}.`
    : z.t === "oxir" ? new Set(z.l.map((w) => w.y)).size === 1 && z.l.length === 1 ? `${kas(z.A) === "ҳаммаси" ? "Ҳаммаси" : kas(z.A)} — ${kim(z.l)}${z.l[0].n > 1 ? ", тенг" : ""}.` : `${kas(z.A) === "ҳаммаси" ? "Мол" : kas(z.A)} ўзларининг баданлари бўйича: ${z.m && z.f ? `эркаклар ${z.m} × 2, аёллар ${z.f}, жами ${2 * z.m + z.f} бош` : `${z.m + z.f} бош, тенг`} (${kim(z.l)}).`
    : z.t === "kuch" ? (z.hm ? "" : `**Кучлиси олдин:** ${["туғишганлар", "ота бирлар", "она бирлар"][z.k]}нинг фарзандлари бор, қолганларига ҳеч нарса йўқ.`)
    : z.t === "ukalar" ? `**Аввал ака-ука ва опа-сингилларга** бўлинади, ҳар бири фарзандининг сонича саналади: ${z.r.rows.map((w) => `${nomi(w)} — ${w.s}`).join(", ")} (${z.r.jami} дан).${z.R0[1] > 1 ? ` Бу — қолган ${kas(z.R0)} ичида.` : ""}`
    : `**Она бирларнинг фарзандларига** ${kas(z.A)}: эркак-аёл баробар, ${z.n} киши.`).filter(Boolean);
  const qism = (t, Y, yu) => `${t ? `<h3 style="margin-top:16px">${L(t)}</h3>` : ""}<ol class="stp">${qd(Y, yu).map((x) => `<li>${mx(x)}</li>`).join("")}<li>${mx(`**Масала ${Y.N} дан:** ${[R.j ? `${R.j === "er" ? "эрга" : "хотинга"} ${Y.j}` : "", ...ol.map((y) => `${rhU(y.p[0])}${y.n > 1 ? " (ҳар бири)" : ""} — ${Y.b[y.id]}`)].filter(Boolean).join("; ")}.`)}</li></ol>`;
  return `<div class="tw"><table><thead><tr><th>${L("Ким")}</th>${C.map(([t]) => `<th class="num">${L(t || "Саҳм")}</th>`).join("")}</tr></thead><tbody>${R.j ? `<tr><td>${L(R.j === "er" ? "эри" : "хотини")}</td>${C.map(([, Y]) => `<td class="num">${Y.j}${R.jn > 1 ? " × " + R.jn : ""}${ml(Y.j, Y)}</td>`).join("")}</tr>` : ""}${R.x.map((y) => `<tr><td>${esc(L(rhNom(y)))}</td>${C.map(([, Y]) => `<td class="num">${y.no || !Y.b[y.id] ? "—" : Y.b[y.id] + (y.n > 1 ? " × " + y.n : "") + ml(Y.b[y.id], Y)}</td>`).join("")}</tr>`).join("")}<tr><th>${L("Жами")}</th>${C.map(([, Y]) => `<th class="num">${Y.N}</th>`).join("")}</tr></tbody></table></div><ol class="stp">${o.map((x) => `<li>${mx(x)}</li>`).join("")}</ol>${R.bir ? qism("", R.m) : yo ? qism("", R.y, 1) : qism("Абу Юсуф: баданлар бўйича", R.y, 1) + qism("Муҳаммад: асллар бўйича", R.m)}`;
}
const rhNew = (txt, B, o) => { const R = ARH(txt), ol = rhOl(R); let b = B === "k" ? "k" : B === "ky" ? "ky" : R.bir ? "kb" : "kym"; if (!R.j && ol.length === 1) b = "k"; if (R.x.length === 1 && b.length > 1) b = b.slice(1);
  V.rh = { R, b, st: 0, f: {}, ok: null, xato: 0, end: 0, yol: B === "ky", ...o }; draw(); scrollTo(0, 0); };
const rhL = (i) => { const d = DR(V.id), l = arhs(d); rhNew(l[i], d.arhomB || "kym", { l, i, nom: "Завил арҳом", sn: `${i + 1} / ${l.length}` }); };
const rhR = (k) => rhNew(arhR(TURK[k].rh), "kym", { tur: k, nom: TURK[k].uz });
/* Тасодифий масала: s — тоифа (0 — аралаш) */
function arhR(s) {
  const r = (a) => a[Math.random() * a.length | 0], n = () => r(["", "", "", " 2", " 3"]), c = (p) => Math.random() < p;
  for (let z = 0; z < 400; z++) { const w = s || r([1, 2, 3, 3, 4, 4]), d = s === 1 ? r([3, 3, 4]) : r([2, 3, 3]), l = new Set(), m = r([2, 3, 3, 4]);
    for (let i = 0; i < m; i++) { const dd = c(.12) ? d + 1 : d, x = [], b = w === 4 ? r(["ammaT", "ammaO", "ammaM", "amakiM", "togaT", "togaO", "togaM", "xolaT", "xolaO", "xolaM", ...(dd > 1 ? ["amakiT", "amakiO"] : [])]) : w === 3 ? r(["akaT", "akaO", "akaM", "opaT", "opaO", "opaM"]) : "";
      if (b) x.push(b); const u = w === 2 ? ["o", "t"] : ["q", "u"], D = b && w === 4 ? r([1, 2, 2]) : dd; while (x.length < D) x.push(r(u)); l.add(x.join(">")); }
    if (!s && c(.1)) l.add(r(["ammaT", "opaT>u", "xolaO"])); if (l.size < 2) continue;
    try { const t = (c(.3) ? r(["er, ", "xotin, "]) : "") + [...l].map((x) => x + (w === 2 && /^[ot]/.test(x) ? "" : n())).join(", "), R = ARH(t); if (R.y.N <= 60 && R.m.N <= 90 && (rhOl(R).length > 1 || c(.15))) return t; } catch (e) {} }
  return "q>u>q, q>q>u";
}
/* ================= Икки тақдир (12-боб): TQD — hisob.js =================
   Босқичлари: "a" биринчи тақдир, "b" иккинчиси, хунсода "x" — қайси ҳукм берилади; ҳомила ва мафқудда "j" — умумий сон, ҳозирги улушлар ва мавқуф, "o" — натижаси маълум бўлгач (M.oq: 0 | 1 | 2 ўлик туғилган) */
const TQX = { ugil: ["хунсо фарзанд", "وَلَدٌ خُنْثَى"], nevaU: ["ўғлининг хунсо фарзанди", "وَلَدُ ابْنٍ خُنْثَى"], akaT: ["туғишган хунсо", "وَلَدُ أَبٍ وَأُمٍّ خُنْثَى"], akaO: ["ота бир хунсо", "وَلَدُ أَبٍ خُنْثَى"], akaM: ["она бир хунсо", "وَلَدُ أُمٍّ خُنْثَى"], jiyanT: ["туғишган ака-укасининг хунсо фарзанди", "وَلَدُ أَخٍ لِأَبٍ وَأُمٍّ خُنْثَى"], amakiT: ["отасининг туғишган хунсоси", "وَلَدُ جَدٍّ وَجَدَّةٍ خُنْثَى"] };
const TQH = { ugil: ["хотини ҳомиладор", "حَمْلٌ مِنَ الْمَيِّتِ"], nevaU: ["ўғлининг беваси ҳомиладор", "حَمْلٌ مِنِ ابْنِهِ الْمَيِّتِ"], akaT: ["онаси марҳумнинг отасидан ҳомиладор", "أُمُّهُ حَامِلٌ مِنْ أَبِيهِ"], akaO: ["отасининг хотини ҳомиладор", "امْرَأَةُ أَبِيهِ حَامِلٌ"], akaM: ["онаси бошқа эридан ҳомиладор", "أُمُّهُ حَامِلٌ مِنْ غَيْرِ أَبِيهِ"], jiyanT: ["туғишган ака-укасининг беваси ҳомиладор", "امْرَأَةُ أَخِيهِ لِأَبٍ وَأُمٍّ حَامِلٌ"] };
const tqs = (d) => (d.taqdir || "").trim().split("\n").filter(Boolean);
const tqK = (R) => R.q[0].k || R.q[1].k, tqN = (q) => (q.n > 1 ? q.n + " та " : "") + VR[q.k][0];
const tqKim = (R) => R.y === "x" ? TQX[tqK(R)][0] : R.y === "h" ? "ҳомила" : "бедарак " + VR[tqK(R)][0];
const tqAr = (R) => R.y === "x" ? TQX[tqK(R)][1] : R.y === "h" ? TQH[tqK(R)][1] : `${arNom(R.q[0])} ${VR[tqK(R)][4] ? "مَفْقُودٌ" : "مَفْقُودَةٌ"}`;
/* Тақдир номи: «хунсо эркак бўлса» */
const tqT = (R, i) => R.y === "x" ? `хунсо ${i ? "аёл" : "эркак"} бўлса` : R.y === "m" ? `бедарак кетган ${i ? "ўлик" : "тирик"} бўлса` : i === 2 ? "ҳомила ўлик туғилса" : R.q[i].k ? `ҳомила ${tqN(R.q[i])} бўлса` : "ҳомила қиз бўлса (у меросхўр эмас)";
const tqLb = (z) => VR[z.k][0] + (z.n > 1 ? " (биттасига)" : "");
function tqKat(M) {
  const R = M.R, B = M.b[M.st];
  if (B === "a" || B === "b") { const i = B === "a" ? 0 : 1, q = R.q[i]; return [["N", "Масала нечадан?", R.N[i]], ...R.x.map((z) => [z.k, tqLb(z), z[B]]), ...(q.k ? [["q", tqKim(R) + (q.n > 1 ? " (биттасига)" : ""), q.b]] : [])]; }
  if (B === "x") return [];
  if (B === "j") return [["T", "Умумий сон (энг кичиги)", R.T], ...R.x.map((z) => [z.k, tqLb(z), z.j]), ["m", "Сақлаб туриладигани", R.mav]];
  return [...R.x.map((z) => [z.k, tqLb(z) + ": яна", z.d[M.oq]]), ...(M.oq < 2 && R.q[M.oq].k ? [["q", (R.y === "h" ? "туғилган " + VR[R.q[M.oq].k][0] : "топилган " + VR[R.q[M.oq].k][0]) + (R.q[M.oq].n > 1 ? " (биттасига)" : ""), R.q[M.oq].u]] : [])];
}
const tqTol = (M) => M.b[M.st] === "x" ? M.f.x != null : tqKat(M).every((z) => M.f[z[0]] != null && M.f[z[0]] !== "");
const TQOL = { 0: "Эркак ҳукми", 1: "Аёл ҳукми", "-1": "Фарқи йўқ" };
function tqV() {
  const M = V.tq, R = M.R, B = M.b[M.st], tek = M.ok != null, kim = tqKim(R);
  let h = `<div class="qn"><span>${esc(L(M.nom))}</span><span>${M.sn || ""}</span></div><p class="qq">${L("Меросхўрлар")}:</p><ol class="stp">${R.x.map((z) => `<li><b>${esc(L(nomi(z)))}</b><div>${ar(arNom(z))}</div></li>`).join("")}<li><b class="red">${esc(L(R.y === "h" ? TQH[tqK(R)][0] : kim))}</b><div>${ar(tqAr(R))}</div></li></ol>`;
  if (!M.end || tek) {
    const S0 = { a: `Биринчи тақдир: ${tqT(R, 0)}`, b: `Иккинчи тақдир: ${tqT(R, 1)}`, x: "Хунсога қайси ҳукм берилади?", j: "Ҳозир ҳар бирига қанча берилади ва қанчаси сақланади?", o: `Маълум бўлди: ${[["ҳомила ўғил туғилди", "ҳомила қиз туғилди", "ҳомила ўлик туғилди"], ["у тирик экан", "ўлимига ҳукм қилинди"]][R.y === "h" ? 0 : 1][M.oq]}. Сақлангандан ким яна қанча олади?` }[B];
    h += `<div class="qn"><span>${M.st + 1}-${L("босқич")} / ${M.b.length}</span></div><p class="qq">${esc(L(S0))}</p>`;
    if (B === "a" || B === "b") h += `<p class="mut">${L("Ҳеч нарса тегмаса, 0 ёзинг.")}</p>`;
    if (B === "x") h += `<p class="mut">${esc(L(`Эркак бўлса ${R.N[0]} дан ${R.q[0].b}, аёл бўлса ${R.N[1]} дан ${R.q[1].b}. Абу Ҳанифа ва фатво: икки ҳолнинг ёмони.`))}</p><div class="chips">${[0, 1, -1].map((k) => `<button class="chip${tek ? (k === R.ol ? " ok" : k === M.f.x ? " no" : "") : ""}" data-a="tqs" data-k="${k}" aria-pressed="${M.f.x === k}"${tek ? " disabled" : ""}>${L(TQOL[k])}</button>`).join("")}</div>`;
    if (B === "j") h += `<p class="mut">${esc(L(`Масалалар: ${R.N[0]} ва ${R.N[1]}. Ҳар бирига икки тақдирнинг ками берилади.`))}</p>`;
    if (B === "o") h += `<p class="mut">${esc(L(`${R.T} дан берилгани: ${R.x.map((z) => `${tqLb(z)} ${z.j}`).join(", ")}. Сақлангани ${R.mav}.`))}</p>`;
    h += tqKat(M).map(([k, lb, t]) => { const v = M.f[k], ok = tek && +v === t; return `<label class="fl"><span>${mx(lb)}</span><input class="in${tek ? (ok ? " ok" : " no") : ""}" inputmode="numeric" data-tq="${k}" value="${v == null ? "" : esc(v)}"${tek ? " disabled" : ""} autocomplete="off"></label>${tek && !ok ? `<div class="red" style="text-align:end">${t}</div>` : ""}`; }).join("");
    if (tek) h += `<div class="fb" role="status"><b class="${M.ok ? "g" : "b"}">${L(M.ok ? "Тўғри" : "Хатоси бор: тўғриси кўрсатилди")}</b></div>`;
  }
  if (M.end) h += `<section class="qd"><h3>${L("Тўлиқ ечими")}</h3>${R.t ? `<p>${mx(R.t)}</p>` : ""}${tqE(R)}</section>`;
  return h + `<div class="acts">${M.end ? `<button class="btn sec" data-a="tqx">${L("Тугатиш")}</button><button class="btn" data-a="tqn">${L(M.l && M.i + 1 >= M.l.length ? "Бошидан" : "Кейинги масала")}</button>` : tek ? `<button class="btn" data-a="tqc">${L("Кейинги босқич")}</button>` : `<button class="btn" id="tk" data-a="tqt"${tqTol(M) ? "" : " disabled"}>${L("Текшириш")}</button>`}</div>`;
}
function tqE(R) {
  const X = R.y === "x", ust = X ? ["эркак", "аёл"] : R.y === "m" ? ["тирик", "ўлик"] : [0, 1].map((i) => R.q[i].k ? tqN(R.q[i]) : "қиз"), n = (v, c) => v ? v + (c > 1 ? " × " + c : "") : "—", kim = tqKim(R), o = [];
  const kas = (a, b) => fr(a, b).join("/"), qosh = (i) => { const l = R.x.filter((z) => z.d[i]).map((z) => `${tqLb(z)} +${z.d[i]} (жами ${z.j + z.d[i]})`), q = i < 2 && R.q[i]; if (q && q.u) l.push(`${R.y === "h" ? "туғилган " : "топилган "}${VR[q.k][0]}${q.n > 1 ? " (ҳар бири)" : ""} ${q.u}`); return l.length ? l.join(", ") : "қўшимча йўқ"; };
  if (X) {
    o.push(`**Хунсонинг улуши:** эркак бўлса ${R.q[0].b}/${R.N[0]}, аёл бўлса ${R.q[1].b}/${R.N[1]}.`);
    o.push(R.ol < 0 ? "**Иккаласи тенг,** қайси ҳукм олинса ҳам натижа бир хил." : `**Ками** — ${R.ol ? "аёл" : "эркак"} ҳолида${R.q[R.ol].b ? `: ${R.q[0].b} × ${R.N[1]} = ${R.q[0].b * R.N[1]}, ${R.q[1].b} × ${R.N[0]} = ${R.q[1].b * R.N[0]}` : ": ҳеч нарса тегмайди"}. Масала шу ҳукм бўйича бўлинади.`);
    const i = Math.max(R.ol, 0), q = R.q[i]; o.push(`**Якуни, ${R.N[i]} дан:** ${[...R.x.map((z) => `${tqLb(z)} — ${i ? z.b : z.a}`), `${kim} — ${q.b}`].join("; ")}.`);
  } else {
    const g = gcd(R.N[0], R.N[1]);
    o.push(`**Умумий сон ${R.T}:** ${R.N[0] === R.N[1] ? "иккала масала тенг" : R.T === Math.max(R.N[0], R.N[1]) ? `${Math.max(R.N[0], R.N[1])} сони ${Math.min(R.N[0], R.N[1])} га бўлинади` : g > 1 ? `${R.N[0]} ва ${R.N[1]} мувофақа, ${g} га бўлинади: ${R.N[0] / g} × ${R.N[1]}` : `${R.N[0]} ва ${R.N[1]} мубояна: кўпайтирилади`}.`);
    o.push(`**Ҳозир ҳар бирига ками:** ${R.x.map((z) => `${tqLb(z)} ${z.a * R.T / R.N[0] === z.b * R.T / R.N[1] ? `${z.j} (иккаласида бир хил)` : `${z.a * R.T / R.N[0]} ёки ${z.b * R.T / R.N[1]}, берилади ${z.j}`}`).join("; ")}.`);
    o.push(`**Сақлаб турилади:** ${R.T} − ${R.T - R.mav} = ${R.mav}.`);
    for (const i of R.tc ? [0, 1, 2] : [0, 1]) o.push(`**${tqT(R, i)[0].toUpperCase() + tqT(R, i).slice(1)}:** ${qosh(i)}.`);
    if (R.y === "h" && !R.tc) o.push(`**Ҳомила ўлик туғилса,** у ҳисобга кирмайди: масала ${R.N[2]} дан, ${R.x.map((z) => `${tqLb(z)} ${z.c}`).join(", ")}.`);
  }
  return `<div class="tw"><table><thead><tr><th>${L("Ким")}</th>${ust.map((u) => `<th class="num">${esc(L(u))}</th>`).join("")}${X ? "" : `<th class="num">${L("ҳозир")}</th>`}</tr></thead><tbody>${R.x.map((z) => `<tr><td>${esc(L(VR[z.k][0]))}</td><td class="num">${n(z.a, z.n)}</td><td class="num">${n(z.b, z.n)}</td>${X ? "" : `<td class="num">${n(z.j, z.n)}</td>`}</tr>`).join("")}<tr><td>${esc(L(kim))}</td>${R.q.map((q) => `<td class="num">${n(q.b, q.n)}</td>`).join("")}${X ? "" : `<td class="num">${R.mav}</td>`}</tr><tr><th>${L("Жами")}</th><th class="num">${R.N[0]}</th><th class="num">${R.N[1]}</th>${X ? "" : `<th class="num">${R.T}</th>`}</tr></tbody></table></div><ol class="stp">${o.map((x) => `<li>${mx(x)}</li>`).join("")}</ol>${[0, 1].map((i) => `<details><summary>${esc(L(`${tqT(R, i)[0].toUpperCase() + tqT(R, i).slice(1)}: масала ${R.N[i]} дан`))}</summary>${yechim(R.R[i])}</details>`).join("")}`;
}
const tqNew = (txt, o) => { const R = TQD(txt), l = R.tc ? [0, 1, 2] : [0, 1]; V.tq = { R, b: R.y === "x" ? "abx" : R.mav ? "abjo" : "abj", st: 0, f: {}, ok: null, xato: 0, end: 0, oq: l[Math.random() * l.length | 0], ...o }; draw(); scrollTo(0, 0); };
const tqL = (i) => { const d = DR(V.id), l = tqs(d); tqNew(l[i], { l, i, nom: "Икки тақдир", sn: `${i + 1} / ${l.length}` }); };
const tqR = (k) => tqNew(taqR(TURK[k].tq), { tur: k, nom: TURK[k].uz });
/* Тасодифий масала: ҳомила эгаси тирик бўлсин (хотин, она), жами 240 дан ошмасин, мавқуф бўлсин, ўлик туғилса ҳеч кимнинг улуши камаймасин */
function taqR(y) {
  const r = (a) => a[Math.random() * a.length | 0], K = { x: [["ugil", "qiz"], ["ugil", "qiz"], ["nevaU", "nevaQ"], ["akaT", "opaT"], ["akaO", "opaO"], ["akaO", "opaO"], ["jiyanT", "-"]], h: [["ugil", "qiz"], ["ugil", "qiz"], ["ugil", "qiz"], ["nevaU", "nevaQ"], ["akaT", "opaT"], ["akaO", "opaO"]], m: [["ugil"], ["qiz"], ["akaT"], ["akaT"], ["akaO"], ["nevaU"], ["ota"], ["opaT"]] }[y];
  const W = VRK.flatMap((k) => Array(YAQ[k]).fill(k));
  for (let z = 0; z < 6000; z++) {
    const [p, q] = r(K), h = {}; if (y === "h") { if (p === "ugil") h.xotin = 1; if (p === "akaT") h.ona = 1; }
    const n = 2 + (Math.random() * 3 | 0); while (Object.keys(h).length < n) { const k = r(W); if (h[k] || k === "er" && h.xotin || k === "xotin" && h.er || VR[k][3] === 1 && k === p) continue; h[k] = VR[k][3] === 1 || k === "xotin" ? 1 : r([1, 1, 2, 2, 3]); }
    const t = `${y}: ${Object.entries(h).map(([k, n]) => k + (n > 1 ? " " + n : "")).join(", ")} | ${p}${q ? " | " + q : ""}`, R = TQD(t);
    if (R.T > 240 || R.R.some((w) => w && w.tur === "raddsiz") || !R.q[0].b && !R.q[1].b) continue;
    if (y === "x" ? R.ol < 0 && Math.random() < .8 : !R.mav || R.x.some((w) => w.d[2] < 0 && R.y === "h") || R.x.every((w) => !w.j)) continue;
    return t;
  }
  return { x: "x: er, opaT | akaO | opaO", h: "h: xotin, ota, ona, qiz | ugil | qiz", m: "m: er, opaT 2 | akaT" }[y];
}
/* ================= Ечим: жадвал ва қадамлар ================= */
const son = (x) => (Math.round(x * 100) / 100).toLocaleString("ru-RU");
function qadam(r) {
  if (r.jd) return qadamZ(r);
  const o = [], F = r.G.filter((g) => g.f), nom = (g) => g.ks.map((k) => VR[k][0]).join(" ва ");
  const Mj = r.rows.filter((x) => x.st === "mahjub");
  if (Mj.length) o.push(`**Тўсилганлар:** ${Mj.map((x) => VR[x.k][0] + (x.by ? ` (${VR[x.by][0]} тўсади)` : "")).join(", ")}.`);
  if (F.length) o.push(`**Фарз улушлар:** ${F.map((g) => `${nom(g)} — ${r.rows.find((x) => x.k === g.ks[0]).bq ? `қолганининг 1/3, яъни ҳамманинг ${g.f.join("/")}` : g.f.join("/")}`).join("; ")}.${r.res.length ? ` Қолгани: ${r.res.map((k) => VR[k][0]).join(" ва ")}.` : ""}`);
  if (!F.length) o.push(`**Масаланинг асли ${r.asl}:** фарз улуш йўқ, асл — асабаларнинг бош сони (эркак 2, аёл 1 деб саналади${r.rows.some((x) => x.st === "asaba" && !VR[x.k][4]) && r.res.some((k) => VR[k][4]) ? "" : "; ҳаммаси бир жинсдан бўлса, бошлар сони"}).`);
  else o.push(`**Масаланинг асли ${r.asl}:** ${F.length > 1 ? `махражлари ${F.map((g) => g.f[1]).join(", ")}, ҳаммасига бўлинадиган энг кичик сон` : "ягона улушнинг махражи"}. Саҳмлар: ${F.map((g) => `${nom(g)} ${r.asl / g.f[1] * g.f[0]}`).join(", ")}.`);
  if (r.tur === "avl") o.push(`**Авл:** саҳмлар йиғиндиси ${r.sum}, аслдан (${r.asl}) ортиқ. Энди мол ${r.sum} га бўлинади, ҳамманинг улуши мутаносиб камаяди.`);
  else if (r.tur === "radd") { const d = r.rd, B = r.G.filter((g) => g.id !== d.j), nm = B.map(nom).join(" ва ");
    o.push(`**Радд:** ${r.sum} саҳм берилди, ${r.asl - r.sum} ортди, асаба йўқ. ` + (!d.j
      ? d.bir ? `Ҳамма мол битта жинсники, шунинг учун масала уларнинг бош сонидан: **${r.base}**.` : `Масала саҳмлар йиғиндисидан: **${r.base}**.`
      : `${d.j === "er" ? "Эрга" : "Хотинга"} радд йўқ: унинг энг кичик махражи ${d.m}, ўзига 1, қолгани ${d.r}. ` + (d.bir ? `Қолгани (${nm}) битта жинсга: масала **${r.base}** дан.`
        : `Қолганларнинг ўз масаласи ${d.q} (${d.u.join(" + ")}). ` + (d.r % d.q ? `${d.r} саҳм ${d.q} га бўлинмайди: ${d.m} × ${d.q} = **${r.base}**. ${d.j === "er" ? "Эрга" : "Хотинга"} 1 × ${d.q} = ${d.q}; ${B.map((g, i) => `${nom(g)}: ${d.u[i]} × ${d.r} = ${g.s}`).join("; ")}.` : `${d.r} саҳм ${d.q} га бўлинади: масала **${r.base}** дан.`)))); }
  else if (r.tur === "raddsiz") o.push(`**Қолгани (${r.asl - r.sum}/${r.asl})** кейинги мартабага ўтади: завил арҳом, мавлал мувалот… байтулмол. Эр-хотинга радд йўқ. Кейинги ҳанафий олимлари байтулмол тартибли бўлмаган замонда уларга ҳам қайтариш мумкин, дейишган.`);
  else if (r.res.length && F.length) o.push(r.qolgan ? `**Асабага** қолгани: ${r.asl} − ${r.sum} = ${r.qolgan}.` : "**Асабага** ҳеч нарса қолмади: фарз улушлар молни тўлиқ олди.");
  if (r.zarb > 1) o.push(`**Тасҳиҳ:** ${r.kas.map((g) => `${nom(g)}нинг ${g.s} саҳми ${g.bosh} бошга бўлинмайди (${gcd(g.s, g.bosh) > 1 ? `тавофуқ: бош сонининг вафқи ${g.k}` : `табоюн: ${g.k}`})`).join("; ")}. Масала ${r.zarb} га кўпайтирилади: ${r.base} × ${r.zarb} = ${r.jami}.`);
  return `<ol class="stp">${o.map((x) => `<li>${mx(x)}</li>`).join("")}</ol>`;
}
function qadamZ(r) { /* бобо ва ака-укалар: Зайд усули */
  const j = r.jd, o = [], nm = (ks) => ks.map((k) => VR[k][0]).join(" ва "), SB = r.res.slice(1), R = (k) => r.rows.find((x) => x.k === k), Mj = r.rows.filter((x) => x.st === "mahjub"), ks = (x) => (x[0] ? x.join("/") : "0");
  if (Mj.length) o.push(`**Тўсилганлар:** ${Mj.map((x) => VR[x.k][0] + (x.by ? ` (${VR[x.by][0]} тўсади)` : "")).join(", ")}.`);
  if (j.f.length) o.push(`**Фарз улушлар:** ${j.f.map((g) => `${nm(g.ks)} — ${g.f.join("/")}`).join("; ")}. Мол ${j.D} саҳм бўлса, қолгани ${j.q}.`);
  o.push(`**Бошлар:** бобо 2, ${SB.map((k) => `${nomi(R(k))} ${r.h[k] * (VR[k][4] ? 2 : 1)}`).join(", ")}, жами ${j.bosh}.`);
  o.push(`**Бобога қайси йўл афзал?** ${j.D} саҳмдан: муқосамада ${j.v.mu}, ${j.f.length ? "қолганининг" : "бутун молнинг"} 1/3 и ${j.v.s3}${j.f.length ? `, бутун молнинг 1/6 и ${j.v.s6}` : ""}. ${j.ak ? "1/6 энг кўпи, лекин унда сингилга ҳеч нарса қолмайди." : j.a.length > 1 ? "Энг кўпи тенг чиқди." : `Афзали — **${ULZ[R(r.res[0]).z]}**.`}`);
  if (j.ak) o.push(`**Акдария:** сингилга ҳам фарз ёзилади. Асли 6: эр 3, она 2, бобо 1, сингил 3 — авл **9**. Бобо ва сингилнинг 1 + 3 = 4 саҳми қўшилиб, 2 : 1 бўлинади. 4 саҳм 3 бошга бўлинмайди: 9 × 3 = **27**.`);
  else { if (r.tur === "avl") o.push(`**Авл:** асли ${r.asl}, саҳмлар йиғиндиси ${r.sum}. Опа-сингил ва ака-укалар асаба, уларга ҳеч нарса қолмайди.`);
    else if (!j.qs[0]) o.push("**Ака-ука, опа-сингилларга** ҳеч нарса қолмади.");
    else if (j.uz) o.push(`**Туғишган сингил** ёлғиз: бободан кейин қолган ${ks(j.qs)} дан бутун молнинг ярмини олади. Ортгани ота бирларга.`);
    else { const T = SB.filter((k) => /T$/.test(k)), O = SB.filter((k) => /O$/.test(k)); o.push(`**Қолгани (${ks(j.qs)})** ${T.length && O.length ? `туғишганларга: ${nm(T)}. Ота бирлар ҳисобга кирди, лекин ҳеч нарса олмайди.` : `${nm(SB)}га.`}`); }
    o.push(`**Масала ${r.jami} дан:** ${r.rows.filter((x) => x.s).map((x) => `${nomi(x)} ${x.s}${x.n > 1 ? ` (ҳар бирига ${x.bir})` : ""}`).join(", ")}.`); }
  return `<ol class="stp">${o.map((x) => `<li>${mx(x)}</li>`).join("")}</ol>`;
}
function yechim(r, pul) {
  return `<div class="tw"><table><thead><tr><th>${L("Ким")}</th><th>${L("Улуши")}</th><th class="num">${L("Саҳм")}</th>${pul != null ? `<th class="num">${L("Мол")}</th>` : ""}</tr></thead><tbody>${r.rows.map((x) => `<tr><td>${esc(L(nomi(x)))}${x.n > 1 && x.bir ? `<br><small class="mut">${L("ҳар бирига")} ${x.bir}${pul != null ? " · " + son(pul * x.bir / r.jami) : ""}</small>` : ""}</td><td>${L(ulTx(ulush(x)))}</td><td class="num">${x.st === "mahjub" ? "—" : x.s}</td>${pul != null ? `<td class="num">${x.st === "mahjub" ? "—" : son(pul * x.s / r.jami)}</td>` : ""}</tr>`).join("")}<tr><th>${L("Жами")}</th><th></th><th class="num">${r.jami}</th>${pul != null ? `<th class="num">${son(pul)}</th>` : ""}</tr></tbody></table></div>${qadam(r)}<details><summary>${L("Ҳар бирининг сабаби")}</summary>${r.rows.map((x) => `<p><b>${esc(L(nomi(x)))}:</b> ${mx(x.why)}</p>`).join("")}</details>`;
}
/* ================= Масалалар, ҳисоблагич, натижа, созлама ================= */
const mas = () => top_("Масалалар") + `<main class="wrap">${V.mz ? solver() : V.sn ? sonV() : V.mu ? munV() : V.rh ? arhV() : V.tq ? tqV() : `<p class="mut" style="margin-top:16px">${L("Ҳар сафар янги масала тузилади, жавобни илова ўзи ҳисоблаб текширади. Тугамайди.")}</p>${Object.entries(TURK).map(([k, t]) => { const s = S.ms[k]; return `<button class="lrow" style="grid-template-columns:minmax(0,1fr) auto" data-a="mzt" data-k="${k}"><span>${L(t.uz)}<small>${L(t.i)}</small></span><span class="pc">${s ? `${s[0]} / ${s[1]}` : ""}</span></button>`; }).join("")}`}</main>` + nav();
const GUR = [["Эр-хотин", ["er", "xotin"]], ["Фарзандлар", ["ugil", "qiz", "nevaU", "nevaQ"]], ["Ота-она, бобо, буви", ["ota", "ona", "bobo", "buviO", "buviT"]], ["Ака-ука, опа-сингил", ["akaT", "opaT", "akaO", "opaO", "akaM", "opaM"]], ["Узоқроқ асабалар", ["jiyanT", "jiyanO", "amakiT", "amakiO", "amakivT", "amakivO"]]];
/* «Яна узоқроқ қариндошлар»: ёпиқ турадиган бўлим. UZQ — узоқроқ авлод (VR да 5-белгиси 1, S.m да), RHQ — завил арҳом (ARH занжирлари, S.ra да) */
const UZQ = [["Чевара, катта бобо ва катта буви", ["chevU", "chevQ", "boboB", "buviOO", "buviTO", "buviBB"]], ["Жияннинг ўғли, амаки авлоди, отанинг амакиси", ["jiyan2T", "jiyan2O", "amakiv2T", "amakiv2O", "oamakiT", "oamakiO", "oamakivT", "oamakivO"]]];
const RHQ = [["Қиз томон неваралар", "q>u q>q u>q>u u>q>q q>u>u q>u>q q>q>u q>q>q"], ["Она томон бобо ва уларнинг аждодлари", "o>t o>t>t o>t>o o>o>t t>o>t"], ["Опа-сингилнинг болалари, ака-уканинг қизи", "opaT>u opaT>q opaO>u opaO>q opaM>u opaM>q akaT>q akaO>q akaM>u akaM>q akaT>u>q akaO>u>q"], ["Амма, тоға, хола", "ammaT ammaO ammaM amakiM togaT togaO togaM xolaT xolaO xolaM"], ["Амма, тоға, хола болалари, амакининг қизи", "amakiT>q amakiO>q amakiM>u amakiM>q ammaT>u ammaT>q ammaO>u ammaO>q ammaM>u ammaM>q togaT>u togaT>q togaO>u togaO>q togaM>u togaM>q xolaT>u xolaT>q xolaO>u xolaO>q xolaM>u xolaM>q"]].map(([t, l]) => [t, l.split(" ")]);
const rhU1 = (x) => /^[ot>]+$/.test(x); /* бобо-буви биттадан ортиқ бўлмайди */
/* Икки томондан қариндош (S.ik: [{ a, b, n }]): a — эр, хотин, она бир ака-ука (S.m да бор) ё завил арҳом занжири, b — иккинчи қариндошлиги. Меросхўрда b рўйхатга яна бир киши бўлиб қўшилади (mE, raL), жавобда улуши жамланади */
const IKA = ["amakivT", "amakivO", "amakiv2T", "amakiv2O", "oamakivT", "oamakivO"], IK4 = (e) => RHQ[4][1].filter((k) => k.endsWith(">" + e));
const IKR = { "q>u>q": ["q>q>q"], "q>u>u": ["q>q>u"], "akaO>q": ["opaM>q"], "opaO>u": ["akaM>u"], "opaO>q": ["akaM>q"], ...Object.fromEntries(RHQ[4][1].filter((k) => /^am/.test(k)).map((k) => [k, IK4(k.slice(-1)).filter((z) => !/^am/.test(z))])) };
const ikB = (a) => a === "er" ? [...IKA, ...IK4("u").filter((k) => !/^amaki[TO]/.test(k))] : a === "xotin" ? IK4("q") : a === "akaM" ? IKA : IKR[a] || [];
const ikL = () => { const c = {}; return (S.ik || []).filter((x) => { if (!x.a || !x.b || !ikB(x.a).includes(x.b)) return false; if (!VR[x.a]) return true; c[x.a] = (c[x.a] || 0) + 1; return c[x.a] <= (x.a === "akaM" ? S.m.akaM || 0 : S.m[x.a] ? 1 : 0); }); };
const mE = () => { const o = { ...S.m }; ikL().forEach((x) => { if (VR[x.b]) o[x.b] = Math.min(VR[x.b][3], (o[x.b] || 0) + 1); }); return o; };
const raL = () => [...Object.entries(S.ra || {}).map(([k, n]) => `${k} ${n}`), ...ikL().filter((x) => !VR[x.b]).map((x) => VR[x.a] ? `${x.b} 1` : `${x.a}=${x.b} ${x.n || 1}`)];
const hisE = () => hisob(mE(), S.zd);
const raB = () => raL().length > 0, raY = () => raB() && !Object.keys(mE()).some((k) => k !== "er" && k !== "xotin"); /* завил арҳом олади: эр-хотиндан бошқа меросхўр йўқ */
const raR = () => ARH([...Object.entries(S.m).map(([k, n]) => `${k} ${n}`), ...raL()].join(", "));
function uzV() {
  const qs = (t, k, h, on) => `<details data-o="${k}"${on ? " open" : ""}><summary>${L(t)}</summary>${h}</details>`, bor = UZQ.some((g) => g[1].some((k) => S.m[k])) || raB() || (S.ik || []).length > 0;
  return qs("Яна узоқроқ қариндошлар", "uz", `<p class="mut">${L("Кўпинча керак бўлмайди: яқинлари бор бўлса, булар мерос олмайди.")}</p>${UZQ.map(([t, l], i) => qs(t, "uz" + i, l.map((k) => `<div class="ct"><span>${esc(L(VR[k][0]))}${ar(VR[k][1])}</span>${pmq("pm", k, S.m[k])}</div>`).join(""), l.some((k) => S.m[k]))).join("")}<p style="margin-top:16px"><b>${L("Завил арҳом")}</b><br><span class="mut">${L("Эр-хотиндан бошқа ҳеч бир меросхўр бўлмаса, мерос шуларга ўтади.")}</span></p>${RHQ.map(([t, l], i) => qs(t, "ra" + i, l.map((k) => `<div class="ct"><span>${esc(L(rhU(k.split(">"))))}</span>${pmq("ra", k, (S.ra || {})[k])}</div>`).join(""), l.some((k) => (S.ra || {})[k]))).join("")}<p style="margin-top:16px"></p>${qs("Икки томондан қариндош", "ik", ikV(), (S.ik || []).length > 0)}`, bor);
}
const ikT = (k) => VR[k] ? VR[k][0] : rhU(k.split(">"));
function ikV() {
  const l = S.ik || [], A = [...["er", "xotin", "akaM"].filter((k) => S.m[k]), ...Object.keys(IKR)], op = (ks, v, t) => `<option value="">${L(t)}</option>${ks.map((k) => `<option value="${k}"${k === v ? " selected" : ""}>${esc(L(ikT(k)))}</option>`).join("")}`;
  return `<p class="mut">${L("Масалан, эр айни пайтда амакининг ўғли. Бундай киши икки томондан ҳам улуш олади. Эр, хотин ёки она бир ака-укани аввал юқорида белгиланг, завил арҳомни эса фақат шу ерда ёзинг.")}</p>${l.map((x, i) => `<div class="ct ik"><select class="in" data-ik="${i}" data-if="a" aria-label="${L("Ким?")}">${op(A, x.a, "Ким?")}</select>${x.a ? `<select class="in" data-ik="${i}" data-if="b" aria-label="${L("Яна ким бўлади?")}">${op(ikB(x.a), x.b, "Яна ким бўлади?")}</select>` : ""}${x.a && !VR[x.a] ? pmq("ikn", i, x.n || 1) : ""}</div>`).join("")}<div class="acts">${l.length ? `<button class="btn sec" data-a="ik" data-n="-1">${L("Охиргисини олиб ташлаш")}</button>` : ""}${l.length < 6 && !(l.length && !(l[l.length - 1].a && l[l.length - 1].b)) ? `<button class="btn sec" data-a="ik" data-n="1">${L("Қўшиш")}</button>` : ""}</div>`;
}
/* Икки томони жамланган жадвал: биттасига f1 + f2 */
function ikJ(r, pul) {
  const l = ikL().filter((x) => VR[x.a]); if (!l.length) return "";
  const Z = raY() ? raR() : null, b1 = (k) => { const x = r.rows.find((y) => y.k === k); return x ? fr(x.bir, r.jami) : [0, 1]; }, kas = (f) => f[0] ? f[1] === 1 ? "ҳаммаси" : f.join("/") : "0";
  const zu = (x) => { const e = Object.keys(S.ra || {}).length + ikL().filter((y) => !VR[y.b]).indexOf(x); return fr(Z.m.b[e], Z.m.N); }, rw = l.map((x) => { const a = Z ? fr(Z.m.j, Z.m.N) : b1(x.a), b = VR[x.b] ? b1(x.b) : Z ? zu(x) : [0, 1], j = fadd(a, b); return [`${esc(L(VR[x.a][0]))}<br><small class="mut">${esc(L("айни пайтда " + ikT(x.b)))}</small>`, `${kas(a)} + ${kas(b)}`, L(kas(j)), ...(pul != null ? [son(pul * j[0] / j[1])] : [])]; });
  return `<h3>${L("Икки томони жамланса")}</h3>${hlT(["Ким", "Улушлари", "Жами", ...(pul != null ? ["Мол"] : [])], rw)}<p class="mut">${L(`Пастдаги жадвалда бу киши икки қаторда алоҳида ёзилган, уларни икки одам деб ўйламанг.${Z && !Z.bir ? " Бу ерда Муҳаммад қавли олинди." : ""}${!Z && l.some((x) => !VR[x.b]) ? " Бошқа меросхўр бор, шунинг учун завил арҳомлигидан ҳеч нарса тегмайди." : ""}`)}</p>`;
}
/* Завил арҳом жавоби: икки имом қавли бир хил бўлмаса, ёнма-ён */
function raJ(P) {
  const R = raR(); return `<h3>${L("Завил арҳомга тақсимот")}</h3>${R.bir ? "" : `<p class="mut">${L("Икки имомнинг қавли ҳар хил чиқди. «Мултақо»да фатво Муҳаммад қавли билан, дейилган.")}</p>`}${ikJ(null, P ? P.q : null)}${rhE(R, "kym", P ? P.q : null)}${hlDars((S.ik || []).length ? 76 : 70)}`;
}
const PUL = [["mol", "Бутун мол"], ["kafan", "Кафан ва дафн"], ["qarz", "Қарзлари"], ["vas", "Васияти"]];
/* «1,5» → 1.5; «1.000.000», «1 000 000», «1,000,000» ва «1.500» → минглик ажратгичи; «0,125» → каср */
function pulN(t) {
  t = String(t || "").replace(/[^\d.,]/g, ""); const b = t.match(/[.,]/g) || [], o = Math.max(t.lastIndexOf("."), t.lastIndexOf(","));
  if (!b.length) return +t || 0;
  const ikki = new Set(b).size > 1, kasr = ikki ? b.filter((x) => x === t[o]).length === 1 : b.length === 1 && !/^[1-9]\d{0,2}[.,]\d{3}$/.test(t);
  return +(kasr ? t.slice(0, o).replace(/[.,]/g, "") + "." + t.slice(o + 1) : t.replace(/[.,]/g, "")) || 0;
}
function pulH() { /* тўрт ҳақ тартиби билан */
  const p = (k) => pulN(S.pul[k]), mol = p("mol"); if (!mol) return null;
  const a = Math.max(0, mol - p("kafan")), qz = Math.min(a, p("qarz")), b = a - qz, v = Math.min(p("vas"), b / 3);
  return { mol, b, qz, v, q: b - v, kam: p("qarz") - qz, ort: p("vas") - v };
}
function hisV() {
  const r = hisE(), P = pulH();
  return top_("Ҳисоблагич") + `<main class="wrap"><p class="mut" style="margin-top:16px">${L("Марҳумдан қолганларни белгиланг: ҳисоб дарров чиқади. Ҳанафий мазҳаби бўйича; «озод қилган хожа» ҳисобга кирмайди. Марҳумни ўлдирган ва дини бошқа қариндошни белгиламанг: улар мерос олмайди ва ҳеч кимни тўсмайди.")}</p>
${GUR.map(([t, ks], i) => `<details${i < 4 || ks.some((k) => S.m[k]) ? " open" : ""}><summary>${L(t)}</summary>${ks.map((k) => `<div class="ct"><span>${esc(L(VR[k][0]))}${ar(VR[k][1])}</span><span class="pm"><button data-a="pm" data-k="${k}" data-n="-1" aria-label="−">−</button><i class="${S.m[k] ? "" : "z"}">${S.m[k] || 0}</i><button data-a="pm" data-k="${k}" data-n="1" aria-label="+">+</button></span></div>`).join("")}</details>`).join("")}${uzV()}
<details${P ? " open" : ""}><summary>${L("Мол миқдори (ихтиёрий)")}</summary>${PUL.map(([k, t]) => `<label class="fl"><span>${L(t)}</span><input class="in" inputmode="decimal" data-p="${k}" value="${esc(S.pul[k] || "")}" autocomplete="off"></label>`).join("")}<div style="height:12px"></div></details>
${r || raY() ? `<details data-o="hl"${HL() ? " open" : ""}><summary>${L("Алоҳида ҳолат борми?")}</summary>${hlV(r)}</details>` : ""}
<section class="qd" id="jv">${hisJ(r, P)}</section>${r || raB() || (S.ik || []).length ? `<div class="acts"><button class="btn sec" data-a="toz">${L("Тозалаш")}</button></div>` : ""}</main>` + nav();
}
const hisJ = (r, P) => hisJ0(r, P) + (HL() && (r || raY()) ? hlJ(r, P) : (raY() ? raJ(P) : raB() ? `<p class="mut">${L("Завил арҳомга мерос тегмайди: улардан олдинги меросхўр бор.")}</p>` : r && r.tur === "raddsiz" ? `<p class="mut">${L("Қиз томон невара, тоға, амма, хола каби қариндоши бўлса, «Яна узоқроқ қариндошлар» бўлимида белгиланг.")}</p>` : "") + (!r || raY() ? "" : (S.ik || []).length ? `${ikJ(r, P ? P.q : null)}<h3>${L("Тақсимот")}</h3>${yechim(r, P ? P.q : null)}${ikL().length ? hlDars(76) : ""}` : `<h3>${L("Тақсимот")}</h3>${yechim(r, P ? P.q : null)}`));
const jdF = (r) => { const q = HL() ? brQ() : { h: [], x: [] }, y = [...q.h, ...q.x].map((z) => z[0]); return !!r && [[], ...y.map((k) => [k]), y].some((l) => { const h = mE(); l.forEach((k) => { h[k] = (h[k] || 0) + 1; }); return hisob(h, 1).jd; }); };
const zdT = () => `<p style="margin-top:14px">${L("Бобо ва ака-укалар ҳақида имомлар ихтилоф қилган (9-боб). Кимнинг қавли бўйича?")}</p>${segb("zd", S.zd ? "1" : "0", [["0", "Абу Ҳанифа"], ["1", "Абу Юсуф, Муҳаммад"]])}`;
const hisJ0 = (r, P) => `${!P && PUL.some(([k]) => pulN(S.pul[k])) ? `<p class="red">${L("Аввал «Бутун мол» катагини тўлдиринг.")}</p>` : ""}${P ? `<p>${L("Меросхўрларга қолгани")}: <b>${son(P.q)}</b>${P.kam > 0 ? `<br><span class="red">${L("Қарзга мол етмади")}: ${son(P.kam)}</span>` : ""}${P.ort > 0.005 ? `<br><span class="mut">${L("Васият қолганнинг учдан биридан ошди")}: ${son(P.v)} ${L("берилади, ортиғига меросхўрлар рухсати керак")}.</span>` : ""}</p>` : ""}${jdF(r) ? zdT() : ""}`;
/* ================= Ҳисоблагичдаги алоҳида ҳолатлар =================
   S.hl — танланган ҳолатларнинг ҳарфлари (бир нечтаси бирга ҳам: "hx"): "t" тахоруж, "h" ҳомила, "m" мафқуд, "u" муносаха, "x" хунсо. S.hc — чиққанлар { калит: сони }, S.pul.cq — уларга берилгани; S.hh, S.hm, S.hx — ҳомила, бедарак, хунсо { калит: сони };
   S.hu — кейинги марҳумлар [{ w, r, y }] (MNS), S.ha — биринчи марҳум аёл. Ҳисоби hisob.js да: THJ, EHT, MNS */
const HLT = [["", "Йўқ"], ["t", "Келишиб чиқди"], ["h", "Ҳомила бор"], ["m", "Бедарак кетган"], ["x", "Хунсо бор"], ["u", "Яна бири вафот этди"]];
const HLD = { h: 91, m: 94, u: 63, x: 85 }; /* қоидаси қайси дарсда */
/* Ҳомила: [ўғил туғилса, қиз туғилса, рўйхатда ким бўлиши шарт] */
const HMQ = { ugil: ["ugil", "qiz", "xotin"], nevaU: ["nevaU", "nevaQ"], akaT: ["akaT", "opaT", "ona"], akaO: ["akaO", "opaO"], akaM: ["akaM", "opaM", "ona"], jiyanT: ["jiyanT", null] };
const XMQ = { ugil: "qiz", nevaU: "nevaQ", akaT: "opaT", akaO: "opaO", akaM: "opaM", jiyanT: null, amakiT: null }; /* хунсо: эркак бўлса → аёл бўлса (null — меросхўр эмас) */
const chip = (a, k, t, on) => `<button class="chip" data-a="${a}" data-k="${k}" aria-pressed="${on}">${esc(L(t))}</button>`;
const pmq = (a, k, n, x = "") => `<span class="pm"><button data-a="${a}" data-k="${k}" data-n="-1"${x} aria-label="−">−</button><i class="${n ? "" : "z"}">${n || 0}</i><button data-a="${a}" data-k="${k}" data-n="1"${x} aria-label="+">+</button></span>`;
const hmqs = () => Object.keys(HMQ).filter((k) => !HMQ[k][2] || S.m[HMQ[k][2]]);
const rhK = (k, n) => rhU(k.split("=")[0].split(">"), n) + (k.includes("=") ? " (икки томондан)" : ""), EGN = (k) => EGA[k] || rhK(k), nmR = (x) => VR[x.k] ? nomi(x) : rhK(x.k, x.n); /* калит занжир (завил арҳом) бўлса ҳам */
const HL = () => S.hl || "";
/* Ҳомила, бедарак, хунсо — ҳар бири { калит: сони }: биринчи марҳумники S.hh, S.hm, S.hx (эски сақланган қиймати битта калит эди), кейингисиники S.hu[j].h, .m, .x */
const hzG = (t, j) => { const v = j == null ? S["h" + t] : (S.hu[j] || {})[t]; return typeof v === "string" ? v ? { [v]: 1 } : {} : v || {}; };
const sonB = (k) => S.m[k] || (S.ra || {})[k] || 0, keyB = () => [...VRA.filter((k) => S.m[k]), ...Object.keys(S.ra || {}).filter((k) => S.ra[k])]; /* биринчи марҳумнинг рўйхати */
const hzL = (t, k, j) => t === "m" ? j == null ? sonB(k) - ikL().filter((x) => x.a === k).length : ((S.hu[j] || {}).y || {})[k] || 0 : t === "h" ? 4 : Math.min(4, limK(k)); /* энг кўпи */
const hzE = (t, j) => Object.entries(hzG(t, j)).map(([k, n]) => [k, Math.min(n, hzL(t, k, j))]).filter(([k, n]) => n > 0 && (t === "m" || (t === "x" ? k in XMQ : k in HMQ && (j == null ? hmqs().includes(k) : k !== "ugil" || jinK(((S.hu[j].w || "").split(".")[1]) || "ugil")))));
const hzB = (j) => ["h", "m", "x"].some((t) => hzE(t, j).length), hzV = (t, ks, nm, j) => ks.map((k) => `<div class="ct"><span>${esc(L(nm(k)))}</span>${pmq("hz", k, Math.min(hzG(t, j)[k] || 0, hzL(t, k, j)), ` data-t="${t}"${j == null ? "" : ` data-j="${j}"`}`)}</div>`).join("");
/* BRG керакми? Битта содда ҳолатнинг ўз чизмаси бор */
const kqY = () => { const H = HL(); if (!H || H.length > 1 || ikL().length) return !!H; if (H === "u") return (S.hu || []).some((_, j) => hzB(j)); if (raB()) return true; if (H === "t") return false; const e = hzE(H); return e.length > 1 || !!e[0] && (e[0][1] > 1 || H === "h" && e[0][0] === "jiyanT"); };
const hlDars = (id) => `<button class="lrow" data-a="les" data-id="${id}"><span class="n">${id}</span><span>${L(DR(id).uz)}<small>${L("Қоидаси дарсда")}</small></span><span></span></button>`;
/* Танлов қисми */
const HZT = { h: "Сон — нечта бола кутилаётгани. Аниқ билинмаса, 1 қолдиринг: фатво битта бола ҳисобига.", m: "Кимлар бедарак? Бир гуруҳдагилар бир хил улуш олади, шунинг учун фақат сонини ёзинг.", x: "Хунсо — эркак ёки аёллигини аломатларидан ҳам аниқлаб бўлмаган киши. Аниқланган бўлса, уни оддий рўйхатда белгиланг." };
function hlV(r) {
  let h = `<div class="chips">${HLT.map(([k, t]) => chip("hl", k, t, k ? HL().includes(k) : !HL())).join("")}</div>${HL().length === 1 ? hech("Бир нечтаси бирга бўлса, ҳаммасини белгиланг.") : ""}`;
  const nol = (k) => { const x = r && r.rows.find((y) => y.k === k); return HL().length < 2 && !raB() && x && !x.s; };
  if (HL().includes("t")) h += `<p>${L("Ким бир нарса эвазига меросдан воз кечди? Уни юқоридаги рўйхатдан ўчирманг.")}</p>${keyB().filter((k) => !nol(k)).map((k) => `<div class="ct"><span>${esc(L(nmR({ k, n: sonB(k) })))}</span>${pmq("hc", k, Math.min(sonB(k), (S.hc || {})[k] || 0))}</div>`).join("")}<label class="fl"><span>${L("Унга тарикадан берилгани (қиймати)")}</span><input class="in" inputmode="decimal" data-p="cq" value="${esc(S.pul.cq || "")}" autocomplete="off"></label><div style="height:12px"></div>`;
  if (HL().includes("h")) h += `<p><b>${L("Ким ҳомиладор?")}</b></p>${hzV("h", hmqs(), (k) => TQH[k][0])}${hech(HZT.h)}${hech("Марҳумнинг хотини ёки онаси ҳомиладор бўлса, аввал уни юқорида белгиланг.")}`;
  if (HL().includes("m")) h += `<p><b>${L("Белгиланганлардан қайси бири бедарак?")}</b></p>${hzV("m", keyB(), (k) => nmR({ k, n: sonB(k) }))}${hech(HZT.m)}`;
  if (HL().includes("x")) h += `<p><b>${L("Хунсо марҳумга ким бўлади? Уни рўйхатда белгиламанг.")}</b></p>${hzV("x", Object.keys(XMQ), (k) => TQX[k][0])}${hech(HZT.x)}`;
  if (HL().includes("u")) h += huV();
  return h;
}
/* Бирга келган ҳолатлар учун BRG нинг q си: фақат танлангани тўлиқ бўлганлари */
const XAY = { jiyanT: "akaT>q", amakiT: "ammaT" }; /* хунсо аёл бўлса, завил арҳом */
const hmO = (t, j) => hzE(t, j).map(([k, n]) => t === "h" ? [HMQ[k][0], HMQ[k][1] || XAY[k], n] : [k, XMQ[k] || XAY[k], n]);
const raO = () => { const o = { ...S.ra }; ikL().filter((x) => !VR[x.b]).forEach((x) => { const k = VR[x.a] ? x.b : `${x.a}=${x.b}`; o[k] = (o[k] || 0) + (VR[x.a] ? 1 : x.n || 1); }); return o; };
function brQ() {
  const H = HL(), b = (t, v, y) => H.includes(t) ? v() : y, ob = (e) => Object.fromEntries(e);
  return { zd: S.zd, ayol: S.ha && !S.m.xotin, yu: S.hq, ra: raO(), juft: ikL().filter((x) => VR[x.a]).map((x) => [x.a, x.b]), h: b("h", () => hmO("h"), []), m: b("m", () => ob(hzE("m")), {}), x: b("x", () => hmO("x"), []),
    ch: b("t", () => keyB().some((k) => (S.hc || {})[k]) ? S.hc : null, null), l: b("u", () => (S.hu || []).map((x, j) => ({ w: x.w, r: x.r, y: x.y, h: hmO("h", j), m: ob(hzE("m", j)), x: hmO("x", j) })), []) };
}
const huM = () => kqY() ? BRG(mE(), brQ()) : MNS(S.m, (S.hu || []).map(({ w, r, y }) => ({ w, r, y })), S.zd, S.ha && !S.m.xotin, raY() ? S.ra : null, S.hq);
const huN = (R, p) => { const a = p.id.split("."), t = `${a[0]}‑марҳумнинг `, n = +(a[2].match(/^[hmx](\d+)/) || [0, 1])[1], sn = n > 1 ? `${n}-` : ""; if (p.tg === "h") return `туғиладиган ${sn}бола (${t}${EGN(p.k)} бўлса)`; if (p.tg === "m") return `${t}${sn}бедарак ${EGN(p.k)}`; if (p.tg === "x") return p.xv ? `${sn}хунсо ${p.xv === "e" ? "эркак" : "аёл"} бўлса (${t}${EGN(p.k)})` : a[0] > 1 ? t + TQE(p.k) : TQX[p.k][0]; return `${t}${EGN(p.k)}${R.o.filter((y) => y.m === p.m && y.k === p.k && !y.tg).length > 1 ? ` (${a[2]})` : ""}`; };
function huV() {
  const l = S.hu || []; let R = huM(); if (R.e === "hol") { const q = brQ(); R = BRG(mE(), { ...q, h: [], m: {}, l: q.l.map((x) => ({ ...x, h: [], m: {} })) }); } /* ҳоллар жуда кўп: танлов саҳифаси барибир чиқсин */
  let h = `<p>${L("Мол бўлинмасдан туриб меросхўрлардан бири ҳам вафот этган бўлса, унинг улуши ўз меросхўрларига ўтади.")}</p>${hech("Бирга ҳалок бўлиб, ким олдин ўлгани билинмаса, улар бир-биридан мерос олмайди: уни бу ерда ёзманг, рўйхатда ҳам белгиламанг (98-дарс).")}`;
  if (!S.m.er && !S.m.xotin) h += `<p>${L("Биринчи марҳум ким эди?")}</p>${segb("ha", S.ha ? "1" : "0", [["0", "Эркак"], ["1", "Аёл"]])}`;
  l.forEach((x, j) => { const D = R.d[j + 1]; if (!D) return; const Y = x.y || {}, i = j + 1;
    h += `<h3 style="margin-top:18px">${i + 1}-${L("марҳум")}</h3><select class="in" data-hw="${j}" aria-label="${L("Ким вафот этди?")}"><option value="">${L("Ким вафот этди?")}</option>${D.nz.map((p) => `<option value="${p.id}"${D.w && D.w.id === p.id ? " selected" : ""}>${esc(L(huN(R, p)))}</option>`).join("")}</select>`;
    if (!D.w) return;
    const ks = (e, u) => VRA.filter((k) => !!VR[k][5] === !!u && k !== (D.jn ? "er" : "xotin") && (e == null || VR[k][4] === e));
    if (D.tir.length) h += `<p style="margin-top:14px"><b>${L("Аввалги меросхўрлар унга ким бўлади?")}</b> ${L("Илова оддий оилага қараб ёзиб қўйган, ҳар бирини текширинг.")}</p>${D.tir.map((p) => { const g = D.g[p.id] || "", e = jinK(p.k); return `<label class="fl hrl"><span>${esc(L(huN(R, p)))}</span><select class="in${g === "?" ? " no" : ""}" data-hr="${j}" data-id="${p.id}">${g === "?" ? `<option value="?" selected>${L("танланг")}</option>` : ""}<option value=""${g ? "" : " selected"}>${L("меросхўр эмас")}</option>${ks(e).map((k) => `<option value="${k}"${g === k ? " selected" : ""}>${esc(L(VR[k][0]))}</option>`).join("")}<optgroup label="${L("Узоқроқ")}">${ks(e, 1).map((k) => `<option value="${k}"${g === k ? " selected" : ""}>${esc(L(VR[k][0]))}</option>`).join("")}</optgroup><optgroup label="${L("Завил арҳом")}">${RHQ.flatMap((z) => z[1]).filter((k) => jinK(k) === e).map((k) => `<option value="${k}"${g === k ? " selected" : ""}>${esc(L(rhU(k.split(">"))))}</option>`).join("")}</optgroup></select></label>`; }).join("")}`;
    h += `<details data-o="hy${j}"${Object.keys(Y).length || D.e === "yoq" ? " open" : ""}><summary>${L("Унинг бошқа меросхўрлари")}</summary>${ks().map((k) => `<div class="ct"><span>${esc(L(VR[k][0]))}</span>${pmq("hy", k, Y[k], ` data-j="${j}"`)}</div>`).join("")}<details data-o="hz${j}"${Object.keys(Y).some((k) => !VR[k] || VR[k][5]) ? " open" : ""}><summary>${L("Яна узоқроқлари")}</summary>${ks(null, 1).map((k) => `<div class="ct"><span>${esc(L(VR[k][0]))}</span>${pmq("hy", k, Y[k], ` data-j="${j}"`)}</div>`).join("")}<p style="margin-top:16px"><b>${L("Завил арҳом")}</b><br><span class="mut">${L("Эр-хотиндан бошқа ҳеч бир меросхўр бўлмаса, мерос шуларга ўтади.")}</span></p>${RHQ.map(([t, q], z) => `<details data-o="hz${j}-${z}"${q.some((k) => Y[k]) ? " open" : ""}><summary>${L(t)}</summary>${q.map((k) => `<div class="ct"><span>${esc(L(rhU(k.split(">"))))}</span>${pmq("hy", k, Y[k], ` data-j="${j}"`)}</div>`).join("")}</details>`).join("")}</details></details>`;
    const hk = Object.keys(HMQ).filter((k) => hzG("h", j)[k] || (k !== "ugil" || D.jn) && (!HMQ[k][2] || (D.c || {})[HMQ[k][2]] || Y[HMQ[k][2]])), mk = Object.keys(Y).filter((k) => Y[k]);
    h += `<details data-o="hk${j}"${hzB(j) ? " open" : ""}><summary>${L("Унда ҳам ҳомила, бедарак ёки хунсо борми?")}</summary><p><b>${L("Ким ҳомиладор?")}</b></p>${hzV("h", hk, (k) => TQH[k][0], j)}${hech(HZT.h)}<p><b>${L("Бедарак кетган")}</b></p>${mk.length ? hzV("m", mk, (k) => nmR({ k, n: Y[k] }), j) : hech("Аввал уни «Унинг бошқа меросхўрлари» да белгиланг.")}<p><b>${L("Хунсо (рўйхатда белгиланмайди)")}</b></p>${hzV("x", Object.keys(XMQ).filter((k) => k !== "amakiT" || hzG("x", j)[k]), (k) => TQX[k][0], j)}</details>`;
    if (D.zt) h += hech("Завил арҳоми ҳам белгиланган, лекин уларга мерос тегмайди: олдинги меросхўр бор.");
    else if (D.A) h += hech("Эр-хотиндан бошқа меросхўри йўқ, шунинг учун мерос завил арҳомига ўтади.");
    else if (D.e === "yoq" || D.r && D.r.tur === "raddsiz") h += hech("Бошқа меросхўри бўлмаса, завил арҳомини (қизининг боласи, жияни, тоғаси, аммаси, холаси…) белгиланг: «Унинг бошқа меросхўрлари», «Яна узоқроқлари».");
  });
  const D = R.d[R.d.length - 1], ol = R.o.filter((p) => p.s).length;
  return h + `<div class="acts">${l.length ? `<button class="btn sec" data-a="hu" data-n="-1">${L("Охиргисини олиб ташлаш")}</button>` : ""}${!D.e && ol && l.length < 6 ? `<button class="btn sec" data-a="hu" data-n="1">${L(l.length ? "Яна бири вафот этган" : "Вафот этганни қўшиш")}</button>` : ""}</div>`;
}
/* Жавоб қисми */
const hlT = (h, rw) => `<div class="tw"><table><thead><tr>${h.map((x, i) => `<th${i ? ' class="num"' : ""}>${L(x)}</th>`).join("")}</tr></thead><tbody>${rw.map((x) => `<tr>${x.map((y, i) => x.t ? `<th${i ? ' class="num"' : ""}>${y}</th>` : `<td${i ? ' class="num"' : ""}>${y}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const jamR = (...x) => Object.assign([L("Жами"), ...x], { t: 1 }), stpH = (o) => `<ol class="stp">${o.map((x) => `<li>${mx(x)}</li>`).join("")}</ol>`, hech = (x) => `<p class="mut">${L(x)}</p>`;
const hlJ = (r, P) => (kqY() ? kqJ : { t: thJ, h: ehJ, m: ehJ, u: muJ, x: xuJ }[HL()])(r, P ? P.q : null);
const hlOdA = (D, t) => D.A ? `<details><summary>${L(t)}</summary>${rhE(D.A, "kym", null)}</details>` : hlOd(D.r, null, t);
const hlOd = (r, pul, t) => `<details><summary>${L(t)}</summary>${yechim(r, pul)}</details>`;
function thJ(r, pul) {
  const c = S.hc || {}, t = THJ(S.m, c, S.zd), ch = t.x.filter((x) => x.c && x.bir), l = t.x.filter((x) => x.n && x.bir), cq = pulN(S.pul.cq), N = (k, n) => esc(L(nomi({ k, n })));
  if (!ch.length) return hech("Келишиб чиққан кишини белгиланг.") + `<h3>${L("Тақсимот")}</h3>${yechim(r, pul)}`;
  if (!l.length) return hech("Ҳамма чиқиб кетса, молни оладиган қолмайди: камида битта меросхўр қолсин.");
  if (r.tur === "raddsiz") return hech("Фақат эр ёки хотин қолган: улар билан келишув бу ерда ҳисобланмайди.");
  const ko = pul != null && cq > pul, q = pul == null || ko ? null : pul - cq, g = l.reduce((a, x) => gcd(a, x.bir), t.q);
  return `<h3>${L("Тахоруждан кейинги тақсимот")}</h3>${ko ? `<p class="red">${L("Берилгани меросхўрларга қолган молдан кўп.")}</p>` : ""}${hlT(["Ким", "Улуши", "Саҳм", ...(q != null ? ["Мол"] : [])], [...l.map((x) => [N(x.k, x.n) + (x.n > 1 ? `<br><small class="mut">${L("ҳар бирига")} ${x.bir}${q != null ? " · " + son(q * x.bir / t.q) : ""}</small>` : ""), fr(x.n * x.bir, t.q).join("/").replace("1/1", "1"), x.n * x.bir, ...(q != null ? [son(q * x.n * x.bir / t.q)] : [])]), jamR("", t.q, ...(q != null ? [son(q)] : []))])}${stpH([
    `**Масала ҳаммаси билан ечилади:** ${r.jami} саҳм. Чиққан кишини «йўқ» деб ечиш хато: бошқаларнинг улуши ўзгариб кетади.`,
    `**Чиққаннинг саҳми айирилади:** ${ch.map((x) => `${nomi({ k: x.k, n: x.c })} ${x.c * x.bir}`).join(", ")}. ${r.jami} − ${t.c} = **${t.q}**.${g > 1 ? ` Қисқаси ${t.q / g}: ҳаммаси ${g} га бўлинади.` : ""}`,
    q != null ? `**Қолган мол қолган саҳмга:** ${cq ? `${son(pul)} − ${son(cq)} = ${son(q)}; ` : ""}${son(q)} : ${t.q} = ${son(q / t.q)} бир саҳмга.` : `**Қолган мол ${t.q} саҳмга бўлинади.**`])}${hech("Келишув ҳамманинг розилиги билан бўлади. Бу ҳисоб — чиққан кишига тариканинг ўзидан берилганда.")}${hlOd(r, pul, "Ҳеч ким чиқмаганда")}${hlDars(44)}`;
}
function ehJ(r, pul) {
  const H = HL() === "h", k = (hzE(HL())[0] || [])[0]; if (!k) return hech(H ? "Ҳомила кимники эканини танланг." : "Бедарак кетган кишини танланг.") + `<h3>${L("Тақсимот")}</h3>${yechim(r, pul)}`;
  const h = { ...S.m }; let qs, nm;
  if (H) { const [a, b] = HMQ[k]; qs = [{ [a]: 1 }, b ? { [b]: 1 } : {}, {}]; nm = ["Ўғил туғилса", "Қиз туғилса", "Ўлик туғилса"]; } else { if (!--h[k]) delete h[k]; qs = [{ [k]: 1 }, {}]; nm = ["Тирик экани билинса", "Ўлимига ҳукм қилинса"]; }
  const E = EHT(h, qs, S.zd); if (E.e) return hech(`Рўйхатда «${VR[E.e][0]}» сони энг кўпига етган, яна бирини қўшиб бўлмайди.`);
  const pl = (x) => pul != null ? son(pul * x / E.T) : "", N = (x) => esc(L(nomi(x))), har = (x, v) => x.n > 1 ? `<br><small class="mut">${L("ҳар бирига")} ${v}${pul != null ? " · " + pl(v) : ""}</small>` : "", kim = H ? "ҳомила" : "бедарак " + VR[k][0];
  const sm = (v) => pul != null ? `${v} саҳм (${pl(v)})` : `${v} саҳм`, yn = E.x.filter((x) => !x.j && x.v.some(Boolean));
  const ust = nm.map((t, i) => { const o = E.x.filter((x) => x.d[i]).map((x) => `${VR[x.k][0]}${x.n > 1 ? " (ҳар бири)" : ""} яна ${sm(x.d[i])}`), q = E.q[i], eg = E.R[i] ? E.mav - E.x.reduce((s, x) => s + x.d[i] * x.n, 0) - q.u : E.mav;
    if (q.k && q.u) o.unshift(`${H ? "туғилган " : "топилган "}${VR[q.k][0]} ${sm(q.u)}`); if (eg) o.push(`${sm(eg)} эгасиз: завил арҳом ёки байтулмолга`); return `**${t}:** ${o.length ? o.join("; ") : "қўшимча йўқ"}.`; });
  return `<h3>${L("Ҳозир берилади")}</h3>${hlT(["Ким", "Саҳм", ...(pul != null ? ["Мол"] : [])], [...E.x.map((x) => [N(x) + har(x, x.j), x.j ? x.j * x.n : "—", ...(pul != null ? [x.j ? pl(x.j * x.n) : "—"] : [])]), [`<b class="red">${L("Сақлаб турилади")}</b>`, E.mav, ...(pul != null ? [pl(E.mav)] : [])], jamR(E.T, ...(pul != null ? [son(pul)] : []))])}${E.mav ? "" : `<p>${esc(L(`Бу ерда ${kim} ҳеч кимнинг улушини ўзгартирмайди: мол ҳозироқ тўлиқ бўлинади.`))}</p>`}${yn.length ? `<p class="mut">${esc(L(`${yn.map((x) => VR[x.k][0]).join(", ")}: бирор ҳолда меросдан қуруқ қолиши мумкин, шунинг учун ҳозир берилмайди.`))}</p>` : ""}
<h3 style="margin-top:18px">${L("Маълум бўлгач")}</h3>${stpH(ust)}
<h3 style="margin-top:18px">${L("Қандай чиқди?")}</h3>${stpH([`**Ҳар ҳол алоҳида ечилди:** ${nm.map((t, i) => `${t.toLowerCase()} ${E.N[i]} дан`).join(", ")}. Умумий сон **${E.T}**.`, `**Ҳар бирига энг ками:** ${E.x.map((x) => `${VR[x.k][0]}${x.n > 1 ? " (биттасига)" : ""} ${[...new Set(x.v)].join(" ёки ")}${new Set(x.v).size > 1 ? `, берилади ${x.j}` : ""}`).join("; ")}.`])}${hech(H ? "Битта бола деб ҳисобланди (фатво шундай). Эгизак экани аниқ бўлса, сонини 2 қилинг." : "Мол қози ҳукмигача шундай туради. Яна кимдир бедарак бўлса, уни ҳам белгиланг.")}${nm.map((t, i) => E.R[i] ? hlOd(E.R[i], pul, t) : "").join("")}${hlDars(H ? HLD.h : HLD.m)}`;
}
/* Хунсо: икки ҳолнинг ёмони (Абу Ҳанифа, фатво). Масала шу ҳол бўйича бўлинади */
function xuJ(r, pul) {
  const k = (hzE("x")[0] || [])[0], f = XMQ[k]; if (!k) return hech("Хунсо ким эканини танланг.") + `<h3>${L("Тақсимот")}</h3>${yechim(r, pul)}`;
  const E = EHT(S.m, [{ [k]: 1 }, f ? { [f]: 1 } : {}], S.zd); if (E.e) return hech(`Рўйхатда «${VR[E.e][0]}» сони энг кўпига етган, яна бирини қўшиб бўлмайди.`);
  const q = E.q.map((y) => y.u), zv = !f && E.R[1] && E.R[1].tur === "raddsiz", i = zv || q[0] < q[1] ? 0 : 1, N = E.N[i], s = (v) => v * N / E.T, kim = TQX[k][0], pl = (v) => pul != null ? [v ? son(pul * v / N) : "—"] : [];
  const fq = !zv && q[0] === q[1] && E.x.some((x) => x.v[0] !== x.v[1]), ks = (v) => v ? fr(v, E.T).join("/").replace(/^1\/1$/, "ҳаммаси") : "ҳеч нарса";
  const rw = E.x.map((x) => { const b = s(x.v[i]); return [esc(L(nomi(x))) + (x.n > 1 && b ? `<br><small class="mut">${L("ҳар бирига")} ${b}${pul != null ? " · " + son(pul * b / N) : ""}</small>` : ""), b * x.n || "—", ...pl(b * x.n)]; });
  return `<h3>${L("Тақсимот")}</h3>${hlT(["Ким", "Саҳм", ...(pul != null ? ["Мол"] : [])], [...rw, [`<b class="red">${esc(L(kim))}</b>`, s(q[i]) || "—", ...pl(s(q[i]))], jamR(N, ...(pul != null ? [son(pul)] : []))])}${stpH([
    `**Эркак деб ечилса:** масала ${E.N[0]} дан, хунсога ${ks(q[0])}.`,
    zv ? "**Аёл деб ечилса:** у меросхўр эмас, завил арҳом бўлади. Эр-хотиндан бошқа меросхўр йўқ, шунинг учун қолгани барибир унга тегади." : `**Аёл деб ечилса:** масала ${E.N[1]} дан, хунсога ${ks(q[1])}.${!f ? " Чунки аёл бўлса, у завил арҳом, меросхўр эмас." : ""}`,
    zv || q[0] === q[1] ? "**Хунсога иккаласи баробар.**" : `**Ками берилади:** ${i ? "аёл" : "эркак"} ҳолида камроқ, мол шу ҳол бўйича бўлинади.`])}${fq ? `<p class="red">${L("Хунсога фарқи йўқ, лекин бошқаларнинг улуши икки ҳолда ҳар хил. Жадвалда аёл ҳоли олинди: хунсо эркаклиги камроқ бермаса, аёл ҳисобланади. Бундай масалани олимга кўрсатинг.")}</p>` : ""}${hech("Бу — Абу Ҳанифа қавли, фатво ҳам шу билан: хунсога икки ҳолнинг ёмони.")}${["Эркак бўлса", "Аёл бўлса"].map((t, j) => E.R[j] ? hlOd(E.R[j], pul, t) : "").join("")}${hlDars(HLD.x)}`;
}
const MUE = { kim: "Ким вафот этганини танланг.", sor: "Қизил катакдагиларни танланг: улар марҳумга ким бўлади?", yoq: "унинг меросхўрларини белгиланг.", katta: "Саҳмлар сони жуда катта чиқди, давомини ҳисоблаб бўлмайди." };
/* Бобо ва ака-укалар кейинги марҳумда ёки ноаниқ киши билан бирга чиқса: қавл танлови */
const zdQ = (r, ds) => jdF(r) || !ds.some((D) => { const c = Object.fromEntries(Object.entries(D.c || {}).filter(([k]) => VR[k])); return D.r && Object.keys(c).length && (hisob(c, 1) || {}).jd; }) ? "" : zdT();
const muQ = (R, D, i) => { const ls = D.r.rows.filter((x) => x.s).map((x) => `${nmR(x)} ${x.s}`).join(", ") + (D.A ? ` (завил арҳом${D.A.bir ? "" : S.hq ? ", Абу Юсуф қавли" : ", Муҳаммад қавли"})` : ""); return !i ? `**1-марҳум:** масала ${D.N} дан: ${ls}.` : `**${D.m}-марҳум** (${huN(R, D.w)}): қўлида ${D.q} саҳм, ўз масаласи ${D.N} дан: ${ls}. ${D.z === 1 ? `${D.q} : ${D.N} = ${D.v}, қолдиқсиз. Жами **${D.T}** лигича қолади` : D.g0 > 1 ? `Мувофақа, ${D.g0} га бўлинади: ${D.T0} × ${D.z} = **${D.T}**` : `Мубояна: ${D.T0} × ${D.N} = **${D.T}**`}.`; };
/* Ҳолнинг номи: «Хотини ўғил туғса, бедарак ўғли ўлган бўлса». Ҳомила ёки бедарак битта гуруҳ бўлса, кимлиги айтилмайди */
const HON = { ugil: "хотини", nevaU: "ўғлининг беваси", akaT: "онаси", akaO: "отасининг хотини", akaM: "онаси", jiyanT: "ака-укасининг беваси" };
const TQE = (k) => TQX[k][0].replace(/(фарзанд)$/, "$1и").replace(/(хунсо)$/, "$1си"); /* эгаси айтилганда: «2-марҳумнинг туғишган хунсоси» */
const tar = (k) => { const i = VRA.indexOf(k); return i < 0 ? 99 : i; };
const holN = (h0) => { const kp = (t) => h0.filter((z) => z.t === t).length > 1, m2 = h0.some((z) => z.m > 1); return (h) => { const t = h.map((z) => { const kim = m2 ? `${z.m}‑марҳумнинг ` : "";
  if (z.t === "h") { const b = z.n === 1 ? z.u ? "ўғил" : z.q ? "қиз" : "ўлик" : z.o === z.n ? "ҳаммасини ўлик" : [z.u && `${z.u} ўғил`, z.q && `${z.q} қиз`, z.o && `${z.o} ўлик`].filter(Boolean).join(", "); return m2 || kp("h") ? `${kim}${HON[z.k]} ${b} туғса` : `${b.replace("ҳаммасини", "ҳаммаси")} туғилса`; }
  if (z.n === 1) return `${m2 || kp("m") ? `${kim}бедарак ${EGN(z.k)}` : "бедарак"} ${z.tir ? "тирик чиқса" : "ўлган бўлса"}`; const e = `${kim}${z.n} та бедарак ${m2 || !VR[z.k] ? EGN(z.k) : VR[z.k][0]}дан`; return z.tir ? `${e} ${z.tir} таси тирик чиқса` : `${e} ҳеч бири тирик чиқмаса`; }).join(", "); return t ? t[0].toUpperCase() + t.slice(1) : "Ечими"; }; };
/* Бир нечта ҳолат бирга (BRG): ҳар бир ҳол алоҳида ечилади, ҳар кимга энг ками, қолгани тўхтатилади */
function kqJ(r, pul) {
  const H = HL(), q = brQ(), yet = [H.includes("t") && !q.ch && "Келишиб чиққан кишини белгиланг.", H.includes("h") && !q.h.length && "Ким ҳомиладор эканини танланг.", H.includes("m") && !Object.keys(q.m).length && "Бедарак кетган кишини танланг.", H.includes("x") && !q.x.length && "Хунсо ким эканини танланг.", H.includes("u") && !(S.hu || []).length && "Кейин вафот этган кишини қўшинг."].filter(Boolean);
  if (yet.length) return yet.map((x) => `<p class="red">${L(x)}</p>`).join("") + (H.length > 1 ? "" : raY() ? raJ(pul == null ? null : { q: pul }) : `<h3>${L("Тақсимот")}</h3>${yechim(r, pul)}`);
  const B = BRG(mE(), q), X = B.d[B.d.length - 1], u = q.l.length > 0; if (B.e) return muE(X);
  const k1 = B.sc.length > 1, cq = q.ch ? pulN(S.pul.cq) : 0, ko = pul != null && cq > pul, Q = pul == null || ko ? null : pul - cq, g = [B.mav, ...B.U, ...[...B.x, ...B.q].flatMap((p) => p.v)].reduce((a, x) => gcd(a, x), B.T), T = B.T / g, n = (v) => v / g, pl = (v) => son(Q * v / B.T), ml = (v) => Q != null ? [v ? pl(v) : "—"] : [];
  const sm = (v) => `${n(v)} саҳм${Q != null ? ` (${pl(v)})` : ""}`, hn = holN(B.sc[0].h);
  /* Улуши бир хил кишилар битта қаторда; меросхўр бўлмаганлар (чиқиб кетгани, ҳеч бир ҳолда олмагани) алоҳида айтилади */
  const G = []; B.x.forEach((p) => { if (!p.v.some(Boolean) && (p.tx || u)) return; const z = G.find((y) => y.tg === p.tg && !y.jf && !p.jf && y.m === p.m && y.k === p.k && !y.tx === !p.tx && y.v.join() === p.v.join()); z ? z.l.push(p) : G.push({ ...p, l: [p] }); }); if (!u) G.sort((a, b) => (a.tg ? 1 : 0) - (b.tg ? 1 : 0) || tar(a.k) - tar(b.k));
  const nm = (z) => z.tg ? (z.m > 1 ? `${z.m}‑марҳумнинг ` : "") + (z.l.length > 1 ? z.l.length + " та " : "") + (z.m > 1 ? TQE(z.k) : TQX[z.k][0]) : !u && !z.tx ? nmR({ k: z.k, n: z.l.length }) : (z.l.length > 1 ? `${z.m}‑марҳумнинг ${VR[z.k] ? z.l.length + " та " + EGA[z.k] : rhK(z.k, z.l.length)}` : huN(B, z.l[0])), N = (z) => nm(z) + (z.l.length > 1 ? " (ҳар бири)" : "");
  const tuq = (i) => { const o = []; B.q.filter((p) => p.v[i]).forEach((p) => { const z = o.find((y) => y.tg === p.tg && y.m === p.m && y.k === p.k && y.v[i] === p.v[i]); z ? z.n++ : o.push({ ...p, n: 1 }); }); return o.map((p) => `${p.m > 1 ? `${p.m}‑марҳумнинг ${p.n > 1 ? p.n + " та " : ""}` : ""}${p.tg === "h" ? "туғилган " : "топилган "}${p.m > 1 ? EGN(p.k) : nmR(p)}${p.n > 1 ? " (ҳар бири)" : ""} ${sm(p.v[i])}`); };
  const rw = G.map((z) => { const c = z.l.length, jf = z.jf ? `<br><small class="mut">${esc(L("айни пайтда " + ikT(z.jf)))}</small>` : ""; return [`${z.tg ? `<b class="red">${esc(L(nm(z)))}</b>` : esc(L(nm(z)))}${c > 1 && z.j ? `<br><small class="mut">${L("ҳар бирига")} ${n(z.j)}${Q != null ? " · " + pl(z.j) : ""}</small>` : ""}${jf}`, z.j ? n(z.j * c) : "—", ...ml(z.j * c)]; });
  const yn = G.filter((z) => !z.j && z.v.some(Boolean)), bosh = B.sc.map((z) => z.R.d[0].bosh || z.R.d[0].yum), eg = (i) => `${sm(B.U[i])} ${bosh[i] ? "эгасиз қолади: бу ҳолда бошқа меросхўр йўқ" + (q.ch ? ", воз кечганлар билан келишув қайта кўрилади" : "") : "эгасиз: завил арҳом ёки байтулмолга"}`;
  const ust = B.sc.map((z, i) => { const o = [...tuq(i), ...G.filter((y) => y.v[i] > y.j).map((y) => `${N(y)} яна ${sm(y.v[i] - y.j)}`), ...(B.U[i] ? [eg(i)] : [])]; return `**${hn(z.h)}:** ${o.length ? o.join("; ") : "қўшимча йўқ"}.`; });
  const ks = (f) => f[0] ? f[0] === f[1] ? "ҳаммаси" : f.join("/") : "ҳеч нарса", xs = (D) => (D.xq || []).map((z) => ` ${z.n > 1 || D.xq.length > 1 ? `${z.n > 1 ? z.n + " та " : ""}${TQX[z.k][0]}` : "Хунсо"} ${z.v === "a" ? "аёл" : "эркак"} деб ечилди: эркак бўлса ${ks(z.e)}, аёл бўлса ${ks(z.a)}${z.teng ? ", баробар" : ", ками берилади"}.`.replace(/^ ./, (c) => c.toUpperCase())).join("");
  const qd = (z) => z.R.d.map((D, i) => D.yum ? i ? `**${D.m}-марҳум:** ${D.yum > 1 ? "бу ҳолда унинг меросхўри йўқ, улуши эгасиз қолади" : "бу ҳолда унга мерос тегмаган, қўлида ҳеч нарса йўқ"}.` : "**1-марҳум:** бу ҳолда меросхўр йўқ." : muQ(z.R, D, i) + xs(D) + (D.ch && D.chN ? ` Чиққаннинг саҳми айирилади: ${D.N} − ${D.chN} = **${D.N - D.chN}**.` : "")), L0 = B.sc.map((z) => z.R), ds = L0.flatMap((R) => R.d), cs = [...new Set(ds.filter((D) => D.ch).map((D) => ks(D.ch)))];
  const fq = ds.some((D) => D.A && !D.A.bir) ? `<p style="margin-top:14px">${L("Завил арҳомда икки имомнинг қавли ҳар хил чиқди. «Мултақо»да фатво Муҳаммад қавли билан, дейилган.")}</p>${segb("hq", S.hq ? "1" : "0", [["0", "Муҳаммад"], ["1", "Абу Юсуф"]])}` : "", red = (x) => `<p class="red">${esc(L(x))}</p>`;
  const kop = B.sc.length > 6, yop = (t, x) => kop ? `<details><summary>${L(t)}</summary>${x}</details>` : `<h3 style="margin-top:18px">${L(t)}</h3>${x}`, xl = ds.flatMap((D) => D.xq || []), hr = new Set([...H, ...q.l.flatMap((x) => [x.h.length && "h", Object.keys(x.m).length && "m", x.x.length && "x"]).filter(Boolean)]), hb = [q, ...q.l].flatMap((x) => x.h);
  return `${fq}${zdQ(r, ds)}<h3>${L(k1 ? "Ҳозир берилади" : u ? "Тирикларнинг улуши" : "Тақсимот")}</h3>${ko ? red("Берилгани меросхўрларга қолган молдан кўп.") : ""}${hlT(["Ким", "Саҳм", ...(Q != null ? ["Мол"] : [])], [...rw, ...(k1 || B.mav ? [[k1 ? `<b class="red">${L("Сақлаб турилади")}</b>` : L("эгасиз: завил арҳом ёки байтулмолга"), n(B.mav), ...ml(B.mav)]] : []), jamR(T, ...(Q != null ? [son(Q)] : []))])}${k1 && !B.mav ? `<p>${L("Бу ерда ноаниқ киши ҳеч кимнинг улушини ўзгартирмайди: мол ҳозироқ тўлиқ бўлинади.")}</p>` : ""}${k1 && yn.length ? hechE(`${yn.map(nm).join(", ")}: бирор ҳолда меросдан қуруқ қолиши мумкин, шунинг учун ҳозир берилмайди.`) : ""}
${k1 ? `${yop(`Маълум бўлгач (${ust.length} ҳол)`.replace(kop ? "" : / \(.*/, ""), stpH(ust))}<h3 style="margin-top:18px">${L("Қандай чиқди?")}</h3>${stpH([`**Ҳар ҳол алоҳида ечилди:** ${B.sc.length} та ҳол, умумий сон **${T}**.`, `**Ҳар кимга энг ками берилди,** қолгани ҳол маълум бўлгунча сақлаб турилади.`, ...(xl.length ? ["**Хунсога** ҳар бир ҳолнинг ўзида эркак ва аёллигидан ками олинди (Абу Ҳанифа қавли, фатво)." + (new Set(xl.map((z) => z.g)).size > 1 ? " Хунсолар бир нечта бўлса, ҳаммаси аёл деб олинади, фақат эркаклиги камроқ бергани эркак деб («Мабсут», «Ҳидоя»)." : "")] : []), ...(Q != null && cq ? [`**Бўлинадиган мол:** ${son(pul)} − ${son(cq)} = ${son(Q)}.`] : [])])}${kop ? `<details><summary>${L("Ҳар ҳолнинг ечими")}</summary>` : ""}${B.sc.map((z) => `<details><summary>${esc(L(hn(z.h)))}</summary>${stpH(qd(z))}</details>`).join("")}${kop ? "</details>" : ""}` : stpH([...qd(B.sc[0]), ...(Q != null && cq ? [`**Бўлинадиган мол:** ${son(pul)} − ${son(cq)} = ${son(Q)}.`] : [])])}${cs.length > 1 ? red(`Воз кечганнинг улуши ҳолга қараб ўзгаради: ${cs.join(" ёки ")}. Келишув шуни билиб туриб қилинсин.`) : ""}${ds.some((D) => D.xd) ? red("Бу ерда хунсоларнинг улуши бир-бирига боғлиқ, камини аниқ топиб бўлмади. Жавобга суянманг, олимдан сўранг.") : ""}${xl.some((z) => z.fq) ? red("Хунсога фарқи йўқ, лекин бошқаларнинг улуши икки ҳолда ҳар хил. Аёл ҳоли олинди.") : ""}${hech(`${u ? "Бу — фақат биринчи марҳумдан қолган мол. " : ""}${hb.length && hb.every((x) => x[2] === 1) ? "Ҳар ҳомила битта бола деб ҳисобланди. " : ""}Бундай масалани бўлишдан олдин олимга кўрсатинг.`)}${[...hr].map((k) => hlDars({ t: 44, ...HLD }[k])).join("")}${ds.some((D) => D.A) ? hlDars(70) : ""}${q.juft.length ? hlDars(76) : ""}`;
}
const hechE = (x) => `<p class="mut">${esc(L(x))}</p>`;
const muE = (X) => `<p class="red">${esc(L(X.e === "hol" ? `Ноаниқ кишилар кўп: ҳоллар сони ${HOL} тадан ошди. Камроқ кишини белгиланг.` : X.e === "kop" ? `${X.m}-марҳум: «${VR[X.ek] ? VR[X.ek][0] : EGN(X.ek)}» сони ${limK(X.ek)} дан ошмайди, танловни текширинг.` : `${X.m}-марҳум: ${MUE[X.e][0].toLowerCase() + MUE[X.e].slice(1)}`))}</p>`;
function muJ(r, pul) {
  const R = huM(), l = S.hu || [], ok = R.d.filter((D) => D.r), n = ok.length, X = R.d[R.d.length - 1];
  if (!l.length) return hech("Кейин вафот этган кишини қўшинг.") + (raY() ? raJ(pul == null ? null : { q: pul }) : `<h3>${L("Тақсимот")}</h3>${yechim(r, pul)}`);
  if (R.e) return muE(X);
  const g = R.o.filter((p) => p.s).reduce((a, p) => gcd(a, p.s), gcd(R.T, R.U)), T = R.T / g, G = [];
  R.o.filter((p) => p.s).forEach((p) => { const z = G.find((y) => y.m === p.m && y.k === p.k && y.s === p.s); z ? z.l.push(p) : G.push({ m: p.m, k: p.k, s: p.s, l: [p] }); });
  const gn = (z) => z.l.length > 1 ? `${z.m}‑марҳумнинг ${z.l.length === R.o.filter((y) => y.m === z.m && y.k === z.k).length ? (VR[z.k] ? z.l.length + " та " + EGA[z.k] : rhU(z.k.split(">"), z.l.length)) : `${EGN(z.k)} (${z.l.map((p) => p.id.split(".")[2]).join(", ")})`}` : huN(R, z.l[0]), c = z => z.s * z.l.length / g;
  const qd = ok.map((D, i) => muQ(R, D, i));
  if (g > 1) qd.push(`**Ихтисор:** ҳамма саҳмлар ${g} га бўлинади, шунинг учун ${R.T} ўрнига **${T}** ёзилди.`);
  const fq = ok.some((D) => D.A && !D.A.bir) ? `<p style="margin-top:14px">${L("Завил арҳомда икки имомнинг қавли ҳар хил чиқди. «Мултақо»да фатво Муҳаммад қавли билан, дейилган.")}</p>${segb("hq", S.hq ? "1" : "0", [["0", "Муҳаммад"], ["1", "Абу Юсуф"]])}` : "";
  return `${fq}${zdQ(r, ok)}<h3>${L("Тирикларнинг улуши")}</h3>${hlT(["Ким", "Саҳм", ...(pul != null ? ["Мол"] : [])], [...G.map((z) => [esc(L(gn(z))) + (z.l.length > 1 ? `<br><small class="mut">${L("ҳар бирига")} ${z.s / g}${pul != null ? " · " + son(pul * z.s / R.T) : ""}</small>` : ""), c(z), ...(pul != null ? [son(pul * c(z) / T)] : [])]), ...(R.U ? [[L("эгасиз: завил арҳом ёки байтулмолга"), R.U / g, ...(pul != null ? [son(pul * R.U / R.T)] : [])]] : []), jamR(T, ...(pul != null ? [son(pul)] : []))])}${stpH(qd)}${hech("Бу — фақат биринчи марҳумдан қолган мол. Кейингиларнинг ўз моли, қарзи ва васияти алоҳида ҳисобланади.")}${ok.map((D, i) => hlOdA(D, `${i + 1}-марҳумнинг масаласи`)).join("")}${hlDars(HLD.u)}${ok.some((D) => D.A) ? hlDars(70) : ""}`;
}
function stV() {
  const q = DL.filter((d) => S.d[d.id] && S.d[d.id].q != null), o = DL.filter((d) => S.d[d.id] && S.d[d.id].o).length, m = Object.values(S.ms).reduce((a, x) => [a[0] + x[0], a[1] + x[1]], [0, 0]);
  const a = Object.entries(S.az), k = a.filter((x) => x[1] < 0);
  return top_("Натижа") + `<main class="wrap"><section class="qd">${tbl({ h: ["Нима", "Қанча"], r: [["Ўқилган дарслар", `${o} / ${DL.length}`], ["Саволлари ечилган дарслар", `${q.length} / ${DL.length}`], ["Саволлар бўйича ўртача", q.length ? Math.round(q.reduce((s, d) => s + S.d[d.id].q, 0) / q.length) + "%" : "—"], ["Азҳар машқлари: билдим", `${a.length - k.length} / ${DL.reduce((s, d) => s + azh(d).length, 0)}`], ["Мерос масалалари: хатосиз", `${m[0]} / ${m[1]}`]] })}</section>
${k.length ? `<section class="qd"><h3>${L("Такрорлаш керак")}</h3>${k.map(([x]) => { const [id, i] = x.split(":"), d = DR(+id), z = d && azh(d)[i]; return z ? `<button class="lrow" data-a="les" data-id="${id}" data-tab="mashq"><span class="n">${id}</span><span>${mx(z.Q)}</span><span></span></button>` : ""; }).join("")}</section>` : ""}
<section class="qd"><h3>${L("Манбалар")}</h3><p>${mx("**Матн ва шарҳ:** «شَرْحُ السِّرَاجِيَّةِ», Саййид Шариф Али ибн Муҳаммад Журжоний, Абдулмутаол Саидий нашри (Азҳар ўқувчилари учун, машқлари билан).")} <a href="https://aljam3.com/ar/30068/59562/3" target="_blank" rel="noopener">aljam3.com</a></p><p>${mx("**Матнни солиштириш учун:** «السِّرَاجِيُّ فِي الْمِيرَاثِ», Бушро нашри, 2011.")} <a href="https://aljam3.com/ar/30033" target="_blank" rel="noopener">aljam3.com</a></p><p>${mx("**Оятлар таржимаси:** Алоуддин Мансур.")}</p><p class="mut">${mx("Амалий мерос тақсимотида бу ҳисоб фатво ўрнини босмайди: вазиятни тўлиқ айтиб, олимга мурожаат қилинг.")}</p></section></main>` + nav();
}
const setV = () => top_("Созламалар") + `<main class="wrap"><div class="set"><span>${L("Ёзув")}</span>${segb("lang", S.lang, [["uzc", "Кирилл"], ["uzl", "Lotin"]])}</div><div class="set"><span>${L("Кўриниш")}</span>${segb("theme", S.theme, [["auto", "Авто"], ["light", "Ёруғ"], ["dark", "Тунги"]])}</div><div class="set"><span>${L("Арабча ҳарф ўлчами")}</span>${segb("fs", String(S.fs), [["22", "А"], ["26", "А+"], ["31", "А++"]])}</div><p class="mtn ar" lang="ar" style="margin-top:14px">تَعَلَّمُوا الْفَرَائِضَ وَعَلِّمُوهَا النَّاسَ</p></main>` + nav();
/* ================= Чизиш ва босиш ================= */
function look() {
  const R = document.documentElement; S.theme === "auto" ? delete R.dataset.theme : R.dataset.theme = S.theme; R.style.setProperty("--ar", S.fs + "px"); R.lang = S.lang === "uzl" ? "uz-Latn" : "uz-Cyrl"; document.title = L("Сирожийя");
  if (tgV("6.1")) try { const c = getComputedStyle(document.body).backgroundColor.match(/\d+/g).slice(0, 3).map((x) => (+x).toString(16).padStart(2, "0")).join(""); TG.setHeaderColor("#" + c); TG.setBackgroundColor("#" + c); } catch (e) {}
}
function draw() {
  if (V.v === "les" && !DR(V.id)) V.v = "home"; if (V.v === "home" && !S.lp) V.v = "kir";
  app.innerHTML = { home, kir, qid, syn, xat, les, mas, his: hisV, st: stV, set: setV }[V.v]();
  if (tgV("6.1")) try { TG.BackButton.show(); } catch (e) {}
  sanoq(V.v === "les" ? "dars-" + V.id : V.v === "home" ? "" : V.v);
}
/* Ҳисоблагич қайта чизилганда очиқ пардалар ва варақ ўрни жойида қолади */
function qch() {
  const nom = (x) => x.dataset.o || x.querySelector("summary").textContent, op = Object.fromEntries([...document.querySelectorAll("details")].map((x) => [nom(x), x.open])), y = scrollY; save(); draw();
  document.querySelectorAll("details").forEach((x) => { if (nom(x) in op) x.open = op[nom(x)]; }); scrollTo(0, y);
}
const A = {
  bor: (b) => { go({ v: b.dataset.k, qs: "" }); if (b.dataset.k === "qid") $("#qs").focus(); },
  kl: (b) => { S.lang = b.dataset.k; V.kq = 1; look(); draw(); }, kt: () => { S.lp = 1; V.kq = 0; V.v = "home"; save(); draw(); scrollTo(0, 0); },
  qz2: (b) => { const i = +b.dataset.i, id = +b.dataset.id, tab = b.dataset.tab; S.last = id; if (tab === "sharh") S.sv = "ikki"; save(); go({ v: "les", id, tab }); if (i < 0) return; const e = document.querySelectorAll({ matn: ".sg", sharh: ".sg", qoida: ".qd", mashq: ".azc" }[tab])[i]; if (e) { e.scrollIntoView({ block: "start" }); scrollBy(0, -130); } },
  sn: (b) => { const k = +b.dataset.k, re = () => { qzStart(DL.filter((d) => !k || d.bob === k).flatMap(qs), re); V.q.bk = k; draw(); scrollTo(0, 0); }; re(); },
  xq: () => { const re = () => { const l = Object.keys(S.x).map(savK).filter(Boolean); if (l.length) qzStart(l, re); else V.q = null; draw(); scrollTo(0, 0); }; re(); },
  back, set: () => go({ v: "set" }),
  nav: (b) => { BK.length = 0; go({ v: b.dataset.k }, 1); },
  les: (b) => { const id = +b.dataset.id; S.last = id; save(); go({ v: "les", id, tab: b.dataset.tab || "matn" }, b.dataset.r); },
  tab: (b) => { Object.assign(V, { tab: b.dataset.k, q: null, mz: null, sn: null, mu: null, rh: null, tq: null }); draw(); scrollTo(0, 0); },
  sv: (b) => { S.sv = b.dataset.k; save(); draw(); },
  lang: (b) => { S.lang = b.dataset.k; save(); look(); draw(); }, theme: (b) => { S.theme = b.dataset.k; save(); look(); draw(); }, fs: (b) => { S.fs = +b.dataset.k; save(); look(); draw(); },
  oqi: () => { const k = S.d[V.id] = S.d[V.id] || {}; k.o = k.o ? 0 : 1; save(); draw(); },
  fx: (b) => { const z = b.closest(".shr").nextElementSibling; if (z && z.classList.contains("iz")) z.hidden = !z.hidden; },
  qz: () => { const Q = V.q; if (Q && Q.re) return Q.re(); qzStart(qs(DR(V.id))); draw(); scrollTo(0, 0); }, qx: () => { V.q = null; draw(); },
  qo: (b) => { const Q = V.q, x = Q.l[Q.i]; Q.s = +b.dataset.i; if (x.op[Q.s] === x.o[0]) { Q.ok++; delete S.x[x.k]; } else { (Q.xa = Q.xa || []).push(x); S.x[x.k] = 1; } save(); draw(); const f = $(".fb"); if (f) f.scrollIntoView({ block: "nearest" }); },
  qk: () => { const Q = V.q; Q.i++; Q.s = null; if (!Q.l[Q.i]) { const f = Math.round(Q.ok / Q.l.length * 100), y = (o, k) => o[k] = Math.max(o[k] || 0, f); if (V.v === "les") y(S.d[V.id] = S.d[V.id] || {}, "q"); else if (V.v === "syn") y(S.sy = S.sy || {}, Q.bk); save(); } draw(); scrollTo(0, 0); },
  azo: (b) => { V["a" + b.dataset.k] = 1; draw(); }, az: (b) => { S.az[b.dataset.k] = +b.dataset.n; V["a" + b.dataset.k] = 0; save(); draw(); },
  mzd: () => mzL(0), mzt: (b) => { const k = b.dataset.k; BK.push([{ ...V }, scrollY]); if (TURK[k].sn) return snR(k); if (TURK[k].mu) return muR(k); if (TURK[k].rh != null) return rhR(k); if (TURK[k].tq) return tqR(k); mzT(k); },
  snd: () => snL(0), sno: (b) => { V.sn.o = +b.dataset.i; draw(); }, snx: () => { V.sn = null; if (V.v === "mas") BK.pop(); draw(); scrollTo(0, 0); },
  snn: () => { const N = V.sn; N.tur ? snR(N.tur) : snL((N.i + 1) % N.l.length); },
  snt: () => { const N = V.sn, x = N.x; N.ok = (!x.op || N.o === x.o) && x.f.every((y, i) => +N.f[i] === y[1]);
    if (N.tur) { const s = S.ms[N.tur] = S.ms[N.tur] || [0, 0]; s[1]++; if (N.ok) s[0]++; } else if (N.ok) { const k = S.d[V.id] = S.d[V.id] || {}; k.sm = [...new Set([...(k.sm || []), N.i])]; }
    save(); draw(); const f = $(".fb"); if (f) f.scrollIntoView({ block: "nearest" }); },
  mud: () => muL(0), mus: (b) => { V.mu.f.tur = b.dataset.k; draw(); }, mux: () => { V.mu = null; if (V.v === "mas") BK.pop(); draw(); scrollTo(0, 0); },
  mun: () => { const M = V.mu; M.tur ? muR(M.tur) : muL((M.i + 1) % M.l.length); },
  mut: () => { const M = V.mu, B = M.b[M.st]; M.ok = mukat(M).every((x) => +M.f[x[0]] === x[2]) && (B[1] !== "x" || M.f.tur === M.R.d[B[0]].tur); if (!M.ok) M.xato++;
    if (M.st + 1 === M.b.length) { M.end = 1; if (M.tur) { const s = S.ms[M.tur] = S.ms[M.tur] || [0, 0]; s[1]++; if (!M.xato) s[0]++; } else if (!M.xato) { const k = S.d[V.id] = S.d[V.id] || {}; k.mm = [...new Set([...(k.mm || []), M.i])]; } save(); } draw(); },
  muk: () => { const M = V.mu; M.st++; M.ok = null; M.f = {}; draw(); const q = [...document.querySelectorAll(".qq")].pop(); if (q) q.scrollIntoView({ block: "start" }); scrollBy(0, -120); },
  rhd: () => rhL(0), rhx: () => { V.rh = null; if (V.v === "mas") BK.pop(); draw(); scrollTo(0, 0); }, rhn: () => { const M = V.rh; M.tur ? rhR(M.tur) : rhL((M.i + 1) % M.l.length); },
  rhk: (b) => { const k = "k" + b.dataset.i; V.rh.f[k] = V.rh.f[k] ? 0 : 1; draw(); },
  rht: () => { const M = V.rh, R = M.R; M.ok = M.b[M.st] === "k" ? R.x.every((y) => !!M.f["k" + y.id] === !y.no) : rhKat(M).every((z) => rhOk(M, z)); if (!M.ok) M.xato++;
    if (M.st + 1 === M.b.length) { M.end = 1; if (M.tur) { const s = S.ms[M.tur] = S.ms[M.tur] || [0, 0]; s[1]++; if (!M.xato) s[0]++; } else if (!M.xato) { const k = S.d[V.id] = S.d[V.id] || {}; k.rm = [...new Set([...(k.rm || []), M.i])]; } save(); } draw(); },
  rhc: () => { const M = V.rh; M.st++; M.ok = null; M.f = {}; draw(); const q = [...document.querySelectorAll(".qq")].pop(); if (q) q.scrollIntoView({ block: "start" }); scrollBy(0, -120); },
  tqd: () => tqL(0), tqs: (b) => { V.tq.f.x = +b.dataset.k; draw(); }, tqx: () => { V.tq = null; if (V.v === "mas") BK.pop(); draw(); scrollTo(0, 0); }, tqn: () => { const M = V.tq; M.tur ? tqR(M.tur) : tqL((M.i + 1) % M.l.length); },
  tqt: () => { const M = V.tq; M.ok = M.b[M.st] === "x" ? M.f.x === M.R.ol : tqKat(M).every((z) => +M.f[z[0]] === z[2]); if (!M.ok) M.xato++;
    if (M.st + 1 === M.b.length) { M.end = 1; if (M.tur) { const s = S.ms[M.tur] = S.ms[M.tur] || [0, 0]; s[1]++; if (!M.xato) s[0]++; } else if (!M.xato) { const k = S.d[V.id] = S.d[V.id] || {}; k.tm = [...new Set([...(k.tm || []), M.i])]; } save(); } draw(); },
  tqc: () => { const M = V.tq; M.st++; M.ok = null; M.f = {}; draw(); const q = [...document.querySelectorAll(".qq")].pop(); if (q) q.scrollIntoView({ block: "start" }); scrollBy(0, -120); },
  hr: (b) => { V.mz.on = +b.dataset.i; draw(); },
  ul: (b) => { const M = V.mz, rs = M.r.rows; M.j[rs[M.on].k] = b.dataset.k; const n = rs.findIndex((x) => !M.j[x.k]); M.on = n; draw(); },
  yol: (b) => { V.mz.f.yol = b.dataset.k; draw(); }, zd: (b) => { S.zd = +b.dataset.k; save(); $("#jv").innerHTML = hisJ(hisE(), pulH()); },
  tur: (b) => { V.mz.f.tur = b.dataset.k; draw(); },
  tk: () => { tekshir(); if (V.mz.st + 1 === V.mz.b.length) { V.mz.end = V.mz.b !== "u"; mzYoz(); } draw(); },
  mzk: () => { const M = V.mz; if (M.st + 1 < M.b.length) { M.st++; M.ok = null; M.uok = 1; } else M.end = 1; draw(); const q = [...document.querySelectorAll(".qq,.qd h3")].pop(); if (q) q.scrollIntoView({ block: "center" }); },
  mzn: () => { const M = V.mz; if (M.tur) mzT(M.tur); else mzL((M.i + 1) % M.l.length); },
  mzx: () => { V.mz = null; if (V.v === "mas") BK.pop(); draw(); scrollTo(0, 0); },
  ik: (b) => { S.ik = S.ik || []; if (+b.dataset.n > 0) S.ik.push({}); else S.ik.pop(); qch(); }, ikn: (b) => { const x = S.ik[b.dataset.k]; x.n = Math.max(1, Math.min(10, (x.n || 1) + +b.dataset.n)); qch(); },
  ra: (b) => { const k = b.dataset.k, c = S.ra = S.ra || {}, n = Math.max(0, Math.min(rhU1(k) ? 1 : 10, (c[k] || 0) + +b.dataset.n)); if (n) c[k] = n; else delete c[k]; qch(); },
  pm: (b) => { const k = b.dataset.k, n = Math.max(0, Math.min(VR[k][3], (S.m[k] || 0) + +b.dataset.n)); if (n) S.m[k] = n; else delete S.m[k]; if (n && k === "er") delete S.m.xotin; if (n && k === "xotin") delete S.m.er; qch(); },
  hl: (b) => { const k = b.dataset.k, e = HL(); S.hl = !k ? "" : [..."thmxu"].filter((x) => (x === k) !== e.includes(x)).join(""); if (S.hl.includes("u") && !(S.hu || []).length) S.hu = [{}]; if (S.hl.includes("h") && !hzE("h").length && S.m.xotin) S.hh = { ugil: 1 }; qch(); },
  hz: (b) => { const { k, t } = b.dataset, j = b.dataset.j, o = { ...hzG(t, j) }, n = Math.max(0, Math.min(hzL(t, k, j), (o[k] || 0) + +b.dataset.n)); if (n) o[k] = n; else delete o[k]; if (t === "h" && n && /^aka[TM]$/.test(k)) delete o[k === "akaT" ? "akaM" : "akaT"]; /* она битта */ if (j == null) S["h" + t] = o; else S.hu[j][t] = o; qch(); },
  ha: (b) => { S.ha = +b.dataset.k; qch(); }, hq: (b) => { S.hq = +b.dataset.k; qch(); },
  hc: (b) => { const k = b.dataset.k, c = S.hc = S.hc || {}, n = Math.max(0, Math.min(sonB(k), Math.min(sonB(k), c[k] || 0) + +b.dataset.n)); if (n) c[k] = n; else delete c[k]; qch(); },
  hu: (b) => { S.hu = S.hu || []; document.querySelectorAll("[data-o^=hy]").forEach((x) => { x.open = false; }); if (+b.dataset.n > 0) S.hu.push({}); else S.hu.pop(); qch(); },
  hy: (b) => { const k = b.dataset.k, x = S.hu[b.dataset.j], y = x.y = x.y || {}, n = Math.max(0, Math.min(limK(k), (y[k] || 0) + +b.dataset.n)); if (n) y[k] = n; else delete y[k]; qch(); },
  toz: () => { S.m = {}; S.ra = {}; S.ik = []; S.pul = {}; S.hl = ""; S.hc = {}; S.hu = []; S.hh = {}; S.hm = {}; S.hx = {}; S.ha = S.hq = 0; save(); draw(); scrollTo(0, 0); }
};
const mzT = (k) => { const [r, o] = rasm(k); mzNew(r, TURK[k].b, { tur: k, nom: TURK[k].uz, ...o }); draw(); scrollTo(0, 0); };
function mzL(i) { const d = DR(V.id), l = mms(d), b = d.masalaB || "u"; mzNew(hisob(l[i].h, d.zayd), b, { l, i, t: l[i].t, pul: l[i].pul, bl: l[i].bl, ch: l[i].ch, nom: L("Масала"), sn: `${i + 1} / ${l.length}` }); draw(); scrollTo(0, 0); }
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href^='http']"); if (a && TG) { e.preventDefault(); try { TG.openLink(a.href); } catch (x) { window.open(a.href, "_blank"); } return; }
  const b = e.target.closest("[data-a]"); if (!b || b.disabled) return;
  if (tgV("6.1")) try { TG.HapticFeedback.selectionChanged(); } catch (x) {}
  A[b.dataset.a](b);
});
document.addEventListener("input", (e) => {
  const t = e.target; if (t.id === "qs") { V.qs = t.value; $("#qj").innerHTML = qidJ(); return; } if (t.dataset.f) { V.mz.f[t.dataset.f] = t.value = t.value.replace(/\D/g, ""); $("#tk").disabled = !tolq(V.mz); }
  if (t.dataset.s) { const N = V.sn; N.f[t.dataset.s] = t.value = t.value.replace(/\D/g, ""); $("#tk").disabled = !((!N.x.op || N.o != null) && N.x.f.every((_, i) => N.f[i])); }
  if (t.dataset.u) { V.mu.f[t.dataset.u] = t.value = t.value.replace(/\D/g, ""); $("#tk").disabled = !mutol(V.mu); }
  if (t.dataset.rh) { V.rh.f[t.dataset.rh] = t.value = t.value.replace(/\D/g, ""); $("#tk").disabled = !rhTol(V.rh); }
  if (t.dataset.tq) { V.tq.f[t.dataset.tq] = t.value = t.value.replace(/\D/g, ""); $("#tk").disabled = !tqTol(V.tq); }
  if (t.dataset.p) { S.pul[t.dataset.p] = t.value.replace(/[^\d.,]/g, ""); save(); $("#jv").innerHTML = hisJ(hisE(), pulH()); }
});
document.addEventListener("change", (e) => {
  const t = e.target, d = t.dataset;
  if (d.hw) { S.hu[d.hw] = t.value ? { w: t.value } : {}; S.hu.length = +d.hw + 1; qch(); }
  if (d.ik) { const x = S.ik[d.ik]; if (d.if === "a") S.ik[d.ik] = t.value ? { a: t.value } : {}; else x.b = t.value; qch(); }
  if (d.hr) { const x = S.hu[d.hr]; (x.r = x.r || {})[d.id] = t.value; qch(); }
});
/* Саноқ (Яндекс Метрика) — «Қироат» даги каби kofiya/sanoq.html орқали, фақат тоза йўл кетади: /Qiroat/siroj/<бўлим> */
const sanoq = (() => {
  const H = "https://muslimoff7700-svg.github.io"; let f = null, ok = false, q = [], last = null;
  if (location.origin !== H) return () => {};
  const send = (x) => f.contentWindow.postMessage(x, H);
  return (h) => { const y = "/Qiroat/siroj/" + h; if (y === last) return; last = y; const x = { sanoq: y, nom: "Сирожийя" + (h ? " · " + h : "") };
    if (ok) return send(x);
    if (!q.length) setTimeout(() => { f = document.createElement("iframe"); f.hidden = true; f.src = "/kofiya/sanoq.html"; f.onload = () => { ok = true; q.splice(0).forEach(send); }; document.body.appendChild(f); }, 1500);
    q.push(x); };
})();
/* Юклагич (siroj.html) ҳамма файл келгач чақиради */
function BOSHLA() {
  DL.sort((a, b) => a.id - b.id); look();
  if (TG) { try { TG.ready(); TG.expand(); } catch (e) {} if (tgV("7.7")) try { TG.disableVerticalSwipes(); } catch (e) {} if (tgV("6.1")) TG.BackButton.onClick(back); cloudLoad(); }
  draw();
}
