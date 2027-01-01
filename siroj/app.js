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
  { id: 6, ar: "مَخَارِجُ الْفُرُوضِ وَالْعَوْلُ", uz: "Масаланинг асли ва авл", bet: "87–100" },
  { id: 7, ar: "التَّصْحِيحُ", uz: "Тасҳиҳ ва тарикани бўлиш", bet: "101–131" },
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
const V = { v: "home", id: 0, tab: "matn", q: null, mz: null, his: 0 }, BK = [], $ = (s) => document.querySelector(s), app = $("#app");
const DR = (id) => DL.find((d) => d.id === id);
const go = (o, tr) => { if (!tr) BK.push([{ ...V }, scrollY]); Object.assign(V, { q: null, mz: null }, o); draw(); scrollTo(0, 0); };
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
  if (V.tab === "sharh") h = segb("sv", S.sv, [["ikki", "Иккаласи"], ["ar", "Арабча"], ["uz", "Ўзбекча"]]) + seg(d).map((s) => `<div class="sg">${s.h ? (([a, u]) => `<h3>${ar(a)}<span>${esc(L(u || ""))}</span></h3>`)(s.h[0].split(" // ")) : ""}${s.m ? `<p class="mtn ar red" lang="ar">${esc(s.m.join(" "))}</p>` : ""}${s.m && S.sv === "uz" ? `<p class="tar">${mx(s.t.join(" "))}</p>` : ""}${S.sv !== "uz" && s.s ? `<div class="shr ar" lang="ar">${s.s.map((x) => `<p>${shr(x)}</p>`).join("")}</div>${izoh(s.i)}` : ""}${S.sv !== "ar" && s.b ? `<div class="byn"><small>${L("Баён")}</small>${baz(s.b)}</div>` : ""}</div>`).join("") + `<div class="acts"><button class="btn" data-a="oqi">${S.d[d.id] && S.d[d.id].o ? "✓ " + L("Ўқилган") : L("Ўқиб чиқдим")}</button><button class="btn sec" data-a="tab" data-k="mashq">${L("Машқларга")}</button></div>`;
  if (V.tab === "qoida") h = d.qoida.map((q) => `<section class="qd"><h3>${mx(q.h)}</h3>${q.tb ? tbl(q.tb) : ""}${q.t ? `<p style="margin-top:10px">${mx(q.t)}</p>` : ""}</section>`).join("");
  if (V.tab === "mashq") h = mashq(d);
  return top_(`${d.id}-дарс`) + `<main class="wrap"><div class="lh">${ar(d.ar)}<h1>${esc(L(d.uz))}</h1><small>${L("китобда")} ${d.bet}-${L("бет")}</small></div>
<div class="stk">${segb("tab", V.tab, [["matn", "Матн"], ["sharh", "Шарҳ"], ["qoida", "Қоида"], ["mashq", "Машқ"]])}</div>${h}
${V.q || V.mz ? "" : `<div class="acts">${pr ? `<button class="btn sec" data-a="les" data-id="${pr.id}" data-r="1">← ${pr.id}-${L("дарс")}</button>` : ""}${nx ? `<button class="btn sec" data-a="les" data-id="${nx.id}" data-r="1">${nx.id}-${L("дарс")} →</button>` : ""}</div>`}</main>` + nav();
}
/* ================= Дарс машқлари ================= */
const qs = (d) => d._q || (d._q = (d.savol || "").trim().split("\n").filter(Boolean).map((x, i) => { const [q, o, w] = x.split(" // "); return { q, o: o.split(" | "), w, k: d.id + ":" + i }; }));
const azh = (d) => d._a || (d._a = d.azhar ? parts(d.azhar).map((a) => { const m = a.q[0].match(/^(\d+)\|(\d*)\|(\d+) (.*)$/); return { bet: m[1], t: m[2], n: m[3], q: [m[4], ...a.q.slice(1)].join(" "), Q: a.Q.join(" "), a: a.a && a.a.join(" "), A: (a.A || a.o).join(" "), i: a.i, oz: !a.a }; }) : []);
const mms = (d) => (d.masala || "").trim().split("\n").filter(Boolean).map((x) => { const [h, t] = x.split(" // "); return { h: VP(h), t }; });
const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function mashq(d) {
  if (V.q) return quiz();
  if (V.mz) return solver();
  const a = azh(d), m = mms(d), k = S.d[d.id] || {};
  return `<div class="card"><h3>${L("Саволлар")}</h3><small>${qs(d).length} ${L("та савол, жавоби изоҳи билан")}${k.q != null ? ` · ${L("энг яхши натижа")} ${k.q}%` : ""}</small><div class="acts"><button class="btn" data-a="qz">${L("Бошлаш")}</button></div></div>
${m.length ? `<div class="card"><h3>${L("Мерос масалалари")}</h3><small>${m.length} ${L("та масала: улушларни ўзингиз топасиз")}${k.m ? ` · ${L("ечилгани")} ${k.m.length}` : ""}</small><div class="acts"><button class="btn" data-a="mzd">${L("Ечиш")}</button></div></div>` : ""}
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
const ulush = (r) => r.st === "mahjub" ? "mj" : r.st === "asaba" ? "as" : r.st === "fardasaba" ? "fa" : r.bq ? "bq" : r.f.join("/");
const ulTx = (k) => (ULX.find((x) => x[0] === k) || [0, k])[1];
const nomi = (r) => (r.n > 1 ? r.n + " та " : "") + VR[r.k][0];
const arN = { 2: "", 3: "ثَلَاثُ", 4: "أَرْبَعُ", 5: "خَمْسُ", 6: "سِتُّ", 7: "سَبْعُ", 8: "ثَمَانِي", 9: "تِسْعُ" }, arM = { 3: "ثَلَاثَةُ", 4: "أَرْبَعَةُ", 5: "خَمْسَةُ", 6: "سِتَّةُ", 7: "سَبْعَةُ", 8: "ثَمَانِيَةُ", 9: "تِسْعَةُ" };
const TSN = { xotin: "زَوْجَتَانِ", ugil: "ابْنَانِ", qiz: "بِنْتَانِ", nevaU: "ابْنَا ابْنٍ", nevaQ: "بِنْتَا ابْنٍ", akaT: "أَخَوَانِ لِأَبٍ وَأُمٍّ", opaT: "أُخْتَانِ لِأَبٍ وَأُمٍّ", akaO: "أَخَوَانِ لِأَبٍ", opaO: "أُخْتَانِ لِأَبٍ", akaM: "أَخَوَانِ لِأُمٍّ", opaM: "أُخْتَانِ لِأُمٍّ", jiyanT: "ابْنَا أَخٍ لِأَبٍ وَأُمٍّ", jiyanO: "ابْنَا أَخٍ لِأَبٍ", amakiT: "عَمَّانِ لِأَبٍ وَأُمٍّ", amakiO: "عَمَّانِ لِأَبٍ", amakivT: "ابْنَا عَمٍّ لِأَبٍ وَأُمٍّ", amakivO: "ابْنَا عَمٍّ لِأَبٍ" };
const arNom = (r) => r.n === 1 ? VR[r.k][1] : r.n === 2 ? TSN[r.k] : `${(VR[r.k][4] ? arM : arN)[r.n]} ${VR[r.k][2]}`;
/* Масала турлари: shart(r) — тасодифий таркиб шу турга мосми; b — босқичлар (u улуш, a асл, s саҳмлар) */
const TURK = {
  ulush: { uz: "Улушини топ", i: "Ҳар бир меросхўрга қанча тегишини белгиланг", b: "u", k: [2, 4], sh: (r) => r.tur === "odil" || r.tur === "avl" },
  hajb: { uz: "Ким тўсилади?", i: "Ичида албатта тўсилган меросхўр бор", b: "u", k: [3, 5], sh: (r) => r.rows.some((x) => x.st === "mahjub") },
  asl: { uz: "Масаланинг асли", i: "Улуш, асл ва саҳмлар: авлсиз ва раддсиз", b: "uas", k: [2, 4], sh: (r) => r.tur === "odil" && r.zarb === 1 && r.rows.some((x) => x.f) && r.rows.length > 1 },
  avl: { uz: "Авл", i: "Улушлар аслдан ошиб кетади", b: "uas", k: [3, 5], sh: (r) => r.tur === "avl" && r.zarb === 1 },
  radd: { uz: "Радд", i: "Мол ортиб қолади, асаба йўқ", b: "uas", k: [2, 4], sh: (r) => r.tur === "radd" && r.zarb === 1 },
  tash: { uz: "Тасҳиҳ", i: "Саҳмлар бош сонига бўлинмайди", b: "uas", k: [2, 4], sh: (r) => r.zarb > 1 && r.jami <= 360 && r.tur !== "raddsiz" }
};
const YAQ = { er: 5, xotin: 5, ugil: 4, qiz: 6, nevaU: 2, nevaQ: 3, ota: 5, ona: 7, bobo: 2, buviO: 2, buviT: 2, akaT: 4, opaT: 5, akaO: 2, opaO: 3, akaM: 3, opaM: 3, jiyanT: 1, jiyanO: 1, amakiT: 2, amakiO: 1, amakivT: 1, amakivO: 0 };
function rasm(t) { /* тасодифий масала */
  const T = TURK[t], W = VRK.flatMap((k) => Array(YAQ[k]).fill(k));
  for (let z = 0; z < 4000; z++) {
    const n = T.k[0] + (Math.random() * (T.k[1] - T.k[0] + 1) | 0), h = {};
    while (Object.keys(h).length < n) { const k = W[Math.random() * W.length | 0]; if (h[k] || k === "er" && h.xotin || k === "xotin" && h.er) continue; h[k] = VR[k][3] === 1 ? 1 : k === "xotin" ? (Math.random() < .7 ? 1 : 2 + (Math.random() * 3 | 0)) : 1 + (Math.random() * (t === "tash" ? 5 : 3) | 0); }
    const r = hisob(h); if (T.sh(r)) return r;
  }
  return hisob({ er: 1, ona: 1, opaT: 2 });
}
const mzNew = (r, b, o) => { V.mz = Object.assign({ r, b, j: {}, on: 0, st: 0, ok: null, xato: 0, f: {} }, o); };
function solver() {
  const M = V.mz, r = M.r, rs = r.rows, er = r.h.er, B = M.b[M.st], tek = M.ok != null;
  const sar = er ? "Марҳума вафот этди, меросхўрлари:" : r.h.xotin ? "Марҳум вафот этди, меросхўрлари:" : "Бир киши вафот этди, меросхўрлари:";
  let h = `<div class="qn"><span>${esc(L(M.nom || ""))}</span><span>${M.sn || ""}</span></div>${M.t ? `<p>${mx(M.t)}</p>` : ""}<p class="qq">${L(sar)}</p>`;
  const row = (x, i, yop) => { const j = M.j[x.k], t = ulush(x), ok = j === t; const bor = yop || M.uok;
    return `<button class="hr${bor ? " ok" : tek ? (ok ? " ok" : " no") : M.on === i ? " on" : ""}" data-a="hr" data-i="${i}"${bor || tek ? " disabled" : ""}><span>${esc(L(nomi(x)))}</span>${ar(arNom(x))}${bor ? `<span class="v g">${L(ulTx(t))}</span>` : j ? `<span class="v ${tek ? (ok ? "g" : "b") : ""}">${L(ulTx(j))}${tek && !ok ? " → " + L(ulTx(t)) : ""}</span>` : ""}${tek && B === "u" ? `<span class="y">${mx(x.why)}</span>` : ""}</button>${!tek && !bor && M.on === i ? `<div class="chips">${ULX.map(([k, u]) => `<button class="chip" data-a="ul" data-k="${k}" aria-pressed="${j === k}">${L(u)}</button>`).join("")}</div>` : ""}`; };
  h += rs.map((x, i) => row(x, i)).join("");
  const inp = (k, lb, t) => { const v = M.f[k], ok = tek && +v === t; return `<label class="fl"><span>${mx(lb)}</span><input class="in${tek ? (ok ? " ok" : " no") : ""}" inputmode="numeric" data-f="${k}" value="${v == null ? "" : esc(v)}"${tek ? " disabled" : ""} autocomplete="off"></label>${tek && !ok ? `<div class="red" style="text-align:end">${t}</div>` : ""}`; };
  if (B === "a") h += `<p class="qq">${L("Масаланинг асли нечадан?")}</p>${inp("asl", "Асли", r.asl)}<div class="chips">${[["odil", "Тенг чиқди ёки асаба олди"], ["avl", "Авл"], ["radd", "Радд"]].map(([k, u]) => `<button class="chip${tek ? (k === r.tur ? " ok" : k === M.f.tur ? " no" : "") : ""}" data-a="tur" data-k="${k}" aria-pressed="${M.f.tur === k}"${tek ? " disabled" : ""}>${L(u)}</button>`).join("")}</div>`;
  if (B === "s") h += `<p class="qq">${L(r.zarb > 1 ? "Тасҳиҳдан кейин неча бўлади ва ҳар кимга неча саҳм?" : r.tur === "avl" ? "Авлдан кейин неча бўлади ва ҳар кимга неча саҳм?" : r.tur === "radd" ? "Раддан кейин неча бўлади ва ҳар кимга неча саҳм?" : "Ҳар кимга неча саҳм?")}</p>${r.jami !== r.asl ? inp("jami", "Жами", r.jami) : `<p class="mut">${L("Жами")}: ${r.jami}</p>`}${rs.filter((x) => x.st !== "mahjub").map((x) => inp(x.k, nomi(x) + (x.n > 1 ? " (ҳаммасига)" : ""), x.s)).join("")}`;
  if (M.end) { h += `<section class="qd"><h3>${L("Тўлиқ ечими")}</h3>${yechim(r)}</section>`; }
  else if (tek) h += `<div class="fb" role="status"><b class="${M.ok ? "g" : "b"}">${L(M.ok ? "Тўғри" : "Хатоси бор: тўғриси кўрсатилди")}</b></div>`;
  const tol = B === "u" ? rs.every((x) => M.j[x.k]) : B === "a" ? M.f.asl && M.f.tur : rs.every((x) => x.st === "mahjub" || M.f[x.k]) && (r.jami === r.asl || M.f.jami);
  h += `<div class="acts">${M.end ? `<button class="btn sec" data-a="mzx">${L("Тугатиш")}</button><button class="btn" data-a="mzn">${L(M.l && M.i + 1 >= M.l.length ? "Бошидан" : "Кейинги масала")}</button>`
    : tek ? `<button class="btn" data-a="mzk">${L(M.st + 1 < M.b.length ? "Кейинги босқич" : "Тўлиқ ечими")}</button>` : `<button class="btn" id="tk" data-a="tk"${tol ? "" : " disabled"}>${L("Текшириш")}</button>`}</div>`;
  return h;
}
function tekshir() {
  const M = V.mz, r = M.r, B = M.b[M.st];
  M.ok = B === "u" ? r.rows.every((x) => M.j[x.k] === ulush(x)) : B === "a" ? +M.f.asl === r.asl && M.f.tur === r.tur : (r.jami === r.asl || +M.f.jami === r.jami) && r.rows.every((x) => x.st === "mahjub" || +M.f[x.k] === x.s);
  if (!M.ok) M.xato++;
}
function mzYoz() { /* натижани ёзиш: бир марта */
  const M = V.mz; if (M.tur) { const s = S.ms[M.tur] = S.ms[M.tur] || [0, 0]; s[1]++; if (!M.xato) s[0]++; }
  else if (!M.xato) { const k = S.d[V.id] = S.d[V.id] || {}; k.m = [...new Set([...(k.m || []), M.i])]; }
  save();
}
/* ================= Ечим: жадвал ва қадамлар ================= */
const son = (x) => (Math.round(x * 100) / 100).toLocaleString("ru-RU");
function qadam(r) {
  const o = [], F = r.G.filter((g) => g.f), nom = (g) => g.ks.map((k) => VR[k][0]).join(" ва ");
  const Mj = r.rows.filter((x) => x.st === "mahjub");
  if (Mj.length) o.push(`**Тўсилганлар:** ${Mj.map((x) => VR[x.k][0] + (x.by ? ` (${VR[x.by][0]} тўсади)` : "")).join(", ")}.`);
  if (F.length) o.push(`**Фарз улушлар:** ${F.map((g) => `${nom(g)} — ${r.rows.find((x) => x.k === g.ks[0]).bq ? `қолганининг 1/3, яъни ҳамманинг ${g.f.join("/")}` : g.f.join("/")}`).join("; ")}.${r.res.length ? ` Қолгани: ${r.res.map((k) => VR[k][0]).join(" ва ")}.` : ""}`);
  if (!F.length) o.push(`**Масаланинг асли ${r.asl}:** фарз улуш йўқ, асл — асабаларнинг бош сони (эркак 2, аёл 1 деб саналади${r.rows.some((x) => x.st === "asaba" && !VR[x.k][4]) && r.res.some((k) => VR[k][4]) ? "" : "; ҳаммаси бир жинсдан бўлса, бошлар сони"}).`);
  else o.push(`**Масаланинг асли ${r.asl}:** ${F.length > 1 ? `махражлари ${F.map((g) => g.f[1]).join(", ")}, ҳаммасига бўлинадиган энг кичик сон` : "ягона улушнинг махражи"}. Саҳмлар: ${F.map((g) => `${nom(g)} ${r.asl / g.f[1] * g.f[0]}`).join(", ")}.`);
  if (r.tur === "avl") o.push(`**Авл:** саҳмлар йиғиндиси ${r.sum}, аслдан (${r.asl}) ортиқ. Энди мол ${r.sum} га бўлинади, ҳамманинг улуши мутаносиб камаяди.`);
  else if (r.tur === "radd") { const j = r.rows.find((x) => x.k === "er" || x.k === "xotin"); o.push(`**Радд:** ${r.sum} саҳм берилди, ${r.asl - r.sum} ортди, асаба йўқ. ${j ? `${VR[j.k][0][0].toUpperCase() + VR[j.k][0].slice(1)}га радд йўқ: у ўз улушини олади, қолгани бошқаларга улушлари нисбатида. Масала ${r.base} дан бўлди.` : `Ортгани улушлари нисбатида ўзларига қайтади, масала ${r.base} дан бўлди.`}`); }
  else if (r.tur === "raddsiz") o.push(`**Қолгани (${r.asl - r.sum}/${r.asl})** кейинги мартабага ўтади: завил арҳом, мавлал мувалот… байтулмол. Эр-хотинга радд йўқ. Кейинги ҳанафий олимлари байтулмол тартибли бўлмаган замонда уларга ҳам қайтариш мумкин, дейишган.`);
  else if (r.res.length && F.length) o.push(r.qolgan ? `**Асабага** қолгани: ${r.asl} − ${r.sum} = ${r.qolgan}.` : "**Асабага** ҳеч нарса қолмади: фарз улушлар молни тўлиқ олди.");
  if (r.zarb > 1) o.push(`**Тасҳиҳ:** ${r.kas.map((g) => `${nom(g)}нинг ${g.s} саҳми ${g.bosh} бошга бўлинмайди (${gcd(g.s, g.bosh) > 1 ? `тавофуқ: бош сонининг вафқи ${g.k}` : `табоюн: ${g.k}`})`).join("; ")}. Масала ${r.zarb} га кўпайтирилади: ${r.base} × ${r.zarb} = ${r.jami}.`);
  return `<ol class="stp">${o.map((x) => `<li>${mx(x)}</li>`).join("")}</ol>`;
}
function yechim(r, pul) {
  return `<div class="tw"><table><thead><tr><th>${L("Ким")}</th><th>${L("Улуши")}</th><th class="num">${L("Саҳм")}</th>${pul != null ? `<th class="num">${L("Мол")}</th>` : ""}</tr></thead><tbody>${r.rows.map((x) => `<tr><td>${esc(L(nomi(x)))}${x.n > 1 && x.bir ? `<br><small class="mut">${L("ҳар бирига")} ${x.bir}${pul != null ? " · " + son(pul * x.bir / r.jami) : ""}</small>` : ""}</td><td>${L(ulTx(ulush(x)))}</td><td class="num">${x.st === "mahjub" ? "—" : x.s}</td>${pul != null ? `<td class="num">${x.st === "mahjub" ? "—" : son(pul * x.s / r.jami)}</td>` : ""}</tr>`).join("")}<tr><th>${L("Жами")}</th><th></th><th class="num">${r.jami}</th>${pul != null ? `<th class="num">${son(pul)}</th>` : ""}</tr></tbody></table></div>${qadam(r)}<details><summary>${L("Ҳар бирининг сабаби")}</summary>${r.rows.map((x) => `<p><b>${esc(L(nomi(x)))}:</b> ${mx(x.why)}</p>`).join("")}</details>`;
}
/* ================= Масалалар, ҳисоблагич, натижа, созлама ================= */
const mas = () => top_("Масалалар") + `<main class="wrap">${V.mz ? solver() : `<p class="mut" style="margin-top:16px">${L("Ҳар сафар янги масала тузилади, жавобни илова ўзи ҳисоблаб текширади. Тугамайди.")}</p>${Object.entries(TURK).map(([k, t]) => { const s = S.ms[k]; return `<button class="lrow" style="grid-template-columns:minmax(0,1fr) auto" data-a="mzt" data-k="${k}"><span>${L(t.uz)}<small>${L(t.i)}</small></span><span class="pc">${s ? `${s[0]} / ${s[1]}` : ""}</span></button>`; }).join("")}`}</main>` + nav();
const GUR = [["Эр-хотин", ["er", "xotin"]], ["Фарзандлар", ["ugil", "qiz", "nevaU", "nevaQ"]], ["Ота-она, бобо, буви", ["ota", "ona", "bobo", "buviO", "buviT"]], ["Ака-ука, опа-сингил", ["akaT", "opaT", "akaO", "opaO", "akaM", "opaM"]], ["Узоқроқ асабалар", ["jiyanT", "jiyanO", "amakiT", "amakiO", "amakivT", "amakivO"]]];
const PUL = [["mol", "Бутун мол"], ["kafan", "Кафан ва дафн"], ["qarz", "Қарзлари"], ["vas", "Васияти"]];
function pulH() { /* тўрт ҳақ тартиби билан */
  const p = (k) => Math.max(0, +S.pul[k] || 0), mol = p("mol"); if (!mol) return null;
  const a = Math.max(0, mol - p("kafan")), qz = Math.min(a, p("qarz")), b = a - qz, v = Math.min(p("vas"), b / 3);
  return { mol, b, qz, v, q: b - v, kam: p("qarz") - qz, ort: p("vas") - v };
}
function hisV() {
  const r = hisob(S.m), P = pulH();
  return top_("Ҳисоблагич") + `<main class="wrap"><p class="mut" style="margin-top:16px">${L("Марҳумдан қолганларни белгиланг: ҳисоб дарров чиқади. Ҳанафий мазҳаби бўйича; «озод қилган хожа» ва завил арҳом ҳисобга кирмайди.")}</p>
${GUR.map(([t, ks], i) => `<details${i < 4 || ks.some((k) => S.m[k]) ? " open" : ""}><summary>${L(t)}</summary>${ks.map((k) => `<div class="ct"><span>${esc(L(VR[k][0]))}${ar(VR[k][1])}</span><span class="pm"><button data-a="pm" data-k="${k}" data-n="-1" aria-label="−">−</button><i class="${S.m[k] ? "" : "z"}">${S.m[k] || 0}</i><button data-a="pm" data-k="${k}" data-n="1" aria-label="+">+</button></span></div>`).join("")}</details>`).join("")}
<details${P ? " open" : ""}><summary>${L("Мол миқдори (ихтиёрий)")}</summary>${PUL.map(([k, t]) => `<label class="fl"><span>${L(t)}</span><input class="in" inputmode="decimal" data-p="${k}" value="${esc(S.pul[k] || "")}" autocomplete="off"></label>`).join("")}<div style="height:12px"></div></details>
<section class="qd" id="jv">${hisJ(r, P)}</section>${r ? `<div class="acts"><button class="btn sec" data-a="toz">${L("Тозалаш")}</button></div>` : ""}</main>` + nav();
}
const hisJ = (r, P) => `${P ? `<p>${L("Меросхўрларга қолгани")}: <b>${son(P.q)}</b>${P.kam > 0 ? `<br><span class="red">${L("Қарзга мол етмади")}: ${son(P.kam)}</span>` : ""}${P.ort > 0.005 ? `<br><span class="mut">${L("Васият қолганнинг учдан биридан ошди")}: ${son(P.v)} ${L("берилади, ортиғига меросхўрлар рухсати керак")}.</span>` : ""}</p>` : ""}${r ? `<h3>${L("Тақсимот")}</h3>${yechim(r, P ? P.q : null)}` : ""}`;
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
const A = {
  bor: (b) => { go({ v: b.dataset.k, qs: "" }); if (b.dataset.k === "qid") $("#qs").focus(); },
  kl: (b) => { S.lang = b.dataset.k; V.kq = 1; look(); draw(); }, kt: () => { S.lp = 1; V.kq = 0; V.v = "home"; save(); draw(); scrollTo(0, 0); },
  qz2: (b) => { const i = +b.dataset.i, id = +b.dataset.id, tab = b.dataset.tab; S.last = id; if (tab === "sharh") S.sv = "ikki"; save(); go({ v: "les", id, tab }); if (i < 0) return; const e = document.querySelectorAll({ matn: ".sg", sharh: ".sg", qoida: ".qd", mashq: ".azc" }[tab])[i]; if (e) { e.scrollIntoView({ block: "start" }); scrollBy(0, -130); } },
  sn: (b) => { const k = +b.dataset.k, re = () => { qzStart(DL.filter((d) => !k || d.bob === k).flatMap(qs), re); V.q.bk = k; draw(); scrollTo(0, 0); }; re(); },
  xq: () => { const re = () => { const l = Object.keys(S.x).map(savK).filter(Boolean); if (l.length) qzStart(l, re); else V.q = null; draw(); scrollTo(0, 0); }; re(); },
  back, set: () => go({ v: "set" }),
  nav: (b) => { BK.length = 0; go({ v: b.dataset.k }, 1); },
  les: (b) => { const id = +b.dataset.id; S.last = id; save(); go({ v: "les", id, tab: b.dataset.tab || "matn" }, b.dataset.r); },
  tab: (b) => { Object.assign(V, { tab: b.dataset.k, q: null, mz: null }); draw(); scrollTo(0, 0); },
  sv: (b) => { S.sv = b.dataset.k; save(); draw(); },
  lang: (b) => { S.lang = b.dataset.k; save(); look(); draw(); }, theme: (b) => { S.theme = b.dataset.k; save(); look(); draw(); }, fs: (b) => { S.fs = +b.dataset.k; save(); look(); draw(); },
  oqi: () => { const k = S.d[V.id] = S.d[V.id] || {}; k.o = k.o ? 0 : 1; save(); draw(); },
  fx: (b) => { const z = b.closest(".shr").nextElementSibling; if (z && z.classList.contains("iz")) z.hidden = !z.hidden; },
  qz: () => { const Q = V.q; if (Q && Q.re) return Q.re(); qzStart(qs(DR(V.id))); draw(); scrollTo(0, 0); }, qx: () => { V.q = null; draw(); },
  qo: (b) => { const Q = V.q, x = Q.l[Q.i]; Q.s = +b.dataset.i; if (x.op[Q.s] === x.o[0]) { Q.ok++; delete S.x[x.k]; } else { (Q.xa = Q.xa || []).push(x); S.x[x.k] = 1; } save(); draw(); const f = $(".fb"); if (f) f.scrollIntoView({ block: "nearest" }); },
  qk: () => { const Q = V.q; Q.i++; Q.s = null; if (!Q.l[Q.i]) { const f = Math.round(Q.ok / Q.l.length * 100), y = (o, k) => o[k] = Math.max(o[k] || 0, f); if (V.v === "les") y(S.d[V.id] = S.d[V.id] || {}, "q"); else if (V.v === "syn") y(S.sy = S.sy || {}, Q.bk); save(); } draw(); scrollTo(0, 0); },
  azo: (b) => { V["a" + b.dataset.k] = 1; draw(); }, az: (b) => { S.az[b.dataset.k] = +b.dataset.n; V["a" + b.dataset.k] = 0; save(); draw(); },
  mzd: () => mzL(0), mzt: (b) => { const k = b.dataset.k; BK.push([{ ...V }, scrollY]); mzNew(rasm(k), TURK[k].b, { tur: k, nom: TURK[k].uz }); draw(); scrollTo(0, 0); },
  hr: (b) => { V.mz.on = +b.dataset.i; draw(); },
  ul: (b) => { const M = V.mz, rs = M.r.rows; M.j[rs[M.on].k] = b.dataset.k; const n = rs.findIndex((x) => !M.j[x.k]); M.on = n; draw(); },
  tur: (b) => { V.mz.f.tur = b.dataset.k; draw(); },
  tk: () => { tekshir(); if (V.mz.st + 1 === V.mz.b.length) { V.mz.end = V.mz.b !== "u"; mzYoz(); } draw(); },
  mzk: () => { const M = V.mz; if (M.st + 1 < M.b.length) { M.st++; M.ok = null; M.uok = 1; } else M.end = 1; draw(); const q = [...document.querySelectorAll(".qq,.qd h3")].pop(); if (q) q.scrollIntoView({ block: "center" }); },
  mzn: () => { const M = V.mz; if (M.tur) mzNew(rasm(M.tur), M.b, { tur: M.tur, nom: M.nom }); else return mzL((M.i + 1) % M.l.length); draw(); scrollTo(0, 0); },
  mzx: () => { V.mz = null; if (V.v === "mas") BK.pop(); draw(); scrollTo(0, 0); },
  pm: (b) => { const k = b.dataset.k, n = Math.max(0, Math.min(VR[k][3], (S.m[k] || 0) + +b.dataset.n)); if (n) S.m[k] = n; else delete S.m[k]; if (n && k === "er") delete S.m.xotin; if (n && k === "xotin") delete S.m.er; save(); const op = [...document.querySelectorAll("details")].map((x) => x.open); draw(); document.querySelectorAll("details").forEach((x, i) => { if (i < op.length) x.open = op[i]; }); },
  toz: () => { S.m = {}; S.pul = {}; save(); draw(); scrollTo(0, 0); }
};
function mzL(i) { const d = DR(V.id), l = mms(d), b = d.masalaB || "u"; mzNew(hisob(l[i].h), b, { l, i, t: l[i].t, nom: L("Масала"), sn: `${i + 1} / ${l.length}` }); draw(); scrollTo(0, 0); }
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href^='http']"); if (a && TG) { e.preventDefault(); try { TG.openLink(a.href); } catch (x) { window.open(a.href, "_blank"); } return; }
  const b = e.target.closest("[data-a]"); if (!b || b.disabled) return;
  if (tgV("6.1")) try { TG.HapticFeedback.selectionChanged(); } catch (x) {}
  A[b.dataset.a](b);
});
document.addEventListener("input", (e) => {
  const t = e.target; if (t.id === "qs") { V.qs = t.value; $("#qj").innerHTML = qidJ(); return; } if (t.dataset.f) { V.mz.f[t.dataset.f] = t.value = t.value.replace(/\D/g, ""); const M = V.mz, r = M.r, B = M.b[M.st]; $("#tk").disabled = !(B === "a" ? M.f.asl && M.f.tur : r.rows.every((x) => x.st === "mahjub" || M.f[x.k]) && (r.jami === r.asl || M.f.jami)); }
  if (t.dataset.p) { S.pul[t.dataset.p] = t.value.replace(/[^\d.]/g, ""); save(); $("#jv").innerHTML = hisJ(hisob(S.m), pulH()); }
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
