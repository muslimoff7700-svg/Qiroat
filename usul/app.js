/* «Ҳанафий усули фиқҳи»: мавзулар, қидирув, китоб ўқиш. Маълумоти: b.json (китоблар, бўлимлар), til/<тил>.json (матнлар, жавоблар),
   j/<мавзу>.json (китоблардаги жойлар), m/ (китоб матнлари), q/ (қидирув индекси). Ҳаммасини tools/usul.js ясайди. */
(() => {
const KEY = "usul.v1", UY = "https://muslimoff7700-svg.github.io/kofiya/tanlov.html";
let S = {}; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const TG = window.Telegram && Telegram.WebApp && Telegram.WebApp.platform && Telegram.WebApp.platform !== "unknown" ? Telegram.WebApp : null;
const tgV = (v) => { try { return !!TG && TG.isVersionAtLeast(v); } catch (e) { return false; } };
const $ = (s) => document.querySelector(s), esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/* ---------- тил ---------- */
const LAT = { "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "е": "e", "ё": "yo", "ж": "j", "з": "z", "и": "i", "й": "y", "к": "k", "л": "l", "м": "m", "н": "n", "о": "o", "п": "p", "р": "r", "с": "s", "т": "t", "у": "u", "ф": "f", "х": "x", "ц": "ts", "ч": "ç", "ш": "ş", "ъ": "ʼ", "ь": "", "э": "e", "ю": "yu", "я": "ya", "ў": "ö", "қ": "q", "ғ": "ğ", "ҳ": "h" };
const CYR = /[а-яёўқғҳ]/i, VOW = /[аеёиоуэюяў]/i;
function lat(s) { /* app.js (қироат) даги lat() нинг ўзи */
  let o = "";
  for (let i = 0; i < s.length; i++) { const c = s[i], lc = c.toLowerCase(); if (!(lc in LAT)) { o += c; continue; }
    let m = LAT[lc]; const prev = s[i - 1] || " ";
    if (lc === "е" && (!CYR.test(prev) || VOW.test(prev) || prev === "ъ" || prev === "ь")) m = "ye";
    if (lc === "ц" && !CYR.test(prev)) m = "s";
    if (c !== lc && m) { const nx = s[i + 1] || ""; m = nx && /[А-ЯЁЎҚҒҲ]/.test(nx) ? m.toUpperCase() : m[0].toUpperCase() + m.slice(1); }
    o += m; }
  return o;
}
const T0 = {
  t: ["Ҳанафий усули фиқҳи", "Ханафитский усуль аль-фикх"], sub: ["14 китоб бир жойда", "14 книг в одном месте"],
  ph: ["Мавзу ёки арабча ибора", "Тема или арабское выражение"], hint: ["Масалан: такрор, қиёс, насх, خبر الواحد", "Например: повторение, кыяс, насх, خبر الواحد"],
  topics: ["Мавзулар", "Темы"], books: ["Китоблар", "Книги"], ready: ["жавоби бор", "есть ответ"], ans: ["Қисқа жавоб", "Краткий ответ"],
  who: ["Китоблар нима дейди", "Что говорят книги"], ex: ["Мисол", "Пример"], nt: ["Изоҳ", "Примечание"], all: ["Китоблардаги жойлари", "Места в книгах"],
  noans: ["Қисқа жавоби ҳали ёзилмаган. Китоблардаги жойлари пастда.", "Краткий ответ ещё не написан. Места в книгах — ниже."],
  auto: ["Жойлар матндан автоматик топилган: мавзуга бевосита тегишли бўлмаган бет ҳам чиқиши мумкин.", "Места найдены в тексте автоматически: может попасться и страница, не относящаяся к теме прямо."],
  disc: ["Бу — усул илми китобларидаги гаплар, фатво эмас. Амалий масалада олимга мурожаат қилинг. Қисқа жавоблар ва таржималарни олим ҳали кўриб чиқмаган: аслини арабча матндан текширинг.", "Это слова книг по усулю, а не фетва. По практическим вопросам обращайтесь к учёному. Краткие ответы и переводы ещё не проверены учёным: сверяйтесь с арабским текстом."],
  src: ["Китоб матнлари «Шомила» кутубхонасидан: фақат муаллиф матни олинган, ношир муқаддимаси ва ҳошиялари кирмаган. Бет рақамлари — ўша нашрники.", "Тексты книг — из библиотеки «Шамиля»: взят только текст автора, без предисловий и сносок издателя. Номера страниц — по тому же изданию."],
  load: ["Юкланяпти…", "Загрузка…"], err: ["Юкланмади. Интернетни текширинг.", "Не загрузилось. Проверьте интернет."], retry: ["Қайта уриниш", "Повторить"],
  none: ["Ҳеч нарса топилмади.", "Ничего не найдено."], nonec: ["Бундай мавзу топилмади. Бошқа сўз билан ёки арабча ёзиб кўринг: арабча сўз ҳамма китоб матнидан изланади.", "Такой темы нет. Попробуйте другое слово или арабское: оно ищется в тексте всех книг."],
  inb: ["Китоб матнларида", "В текстах книг"], pages: ["бет", "стр."], vol: ["ж", "т."], more: ["Яна кўрсатиш", "Показать ещё"], toc: ["Мундарижа", "Оглавление"], prev: ["Олдинги бет", "Предыдущая страница"], next: ["Кейинги бет", "Следующая страница"],
  go: ["Очиш", "Открыть"], volp: ["Жилд", "Том"], pgp: ["Бет", "Страница"], nopg: ["Бундай бет йўқ", "Такой страницы нет"], set: ["Созламалар", "Настройки"], lang: ["Тил", "Язык"], size: ["Арабча ҳарф катталиги", "Размер арабского текста"], back: ["Орқага", "Назад"],
  shm: ["Шомилада очиш", "Открыть в «Шамиле»"], sharh: ["Шарҳ", "Комментарий"], d: ["ваф.", "ум."], h: ["ҳ.", "г. х."], cont: ["Ўқишни давом эттириш", "Продолжить чтение"], clr: ["Тозалаш", "Очистить"], wsx: ["Сўзлар бир бетда келган жойлар. Энг мос жойлари аввал.", "Страницы, где встречаются все слова. Сначала самые подходящие."], tocf: ["Сарлавҳалар", "Заголовки"],
};
const LG = [["uzc", "Ўзбекча"], ["uzl", "Oʻzbekcha"], ["ru", "Русский"]];
if (!LG.some((x) => x[0] === S.lang)) { let l = ""; try { l = JSON.parse(localStorage.getItem("mq.v1")).lang; } catch (e) {} S.lang = LG.some((x) => x[0] === l) ? l : "uzc"; }
const L = (s) => (S.lang === "uzl" ? lat(s) : s), t = (k) => L(T0[k][S.lang === "ru" ? 1 : 0]);

/* ---------- файллар: бир марта юкланса, кешда қолади ---------- */
const MEM = new Map();
function get(f, data) {
  if (MEM.has(f)) return MEM.get(f);
  const u = f + "?v=" + (data ? M : V);
  const p = (async () => { let c = null; try { c = await caches.open("usul"); const r = await c.match(u); if (r) return await r.json(); } catch (e) {}
    const r = await fetch(u); if (r.status === 404) return null; if (!r.ok) throw new Error(r.status); if (c) try { await c.put(u, r.clone()); } catch (e) {} return r.json(); })();
  MEM.set(f, p); p.catch(() => MEM.delete(f)); return p;
}
/* эски нусха файлларини кешдан олиш */
async function sweep() { try { const c = await caches.open("usul"); for (const k of await c.keys()) { const v = new URL(k.url).search.slice(3); if (v !== V && v !== M) c.delete(k); } } catch (e) {} }

let B, X, BK = {}; /* B — b.json, X — тил матни, BK — китоб калити → ёзуви */
const meta = (id) => get(`m/${id}.json`, 1);
async function page(id, i) { const m = await meta(id); let k = 0; while (k + 1 < m.c.length && m.c[k + 1] <= i) k++; return (await get(`m/${id}/${k}.json`, 1))[i - m.c[k]]; }
const volPg = (m, i) => { let r = m.p[0]; for (const x of m.p) { if (x[0] > i) break; r = x; } return [r[1], r[2] + i - r[0]]; };
const sid = (m, i) => { let r = m.i[0]; for (const x of m.i) { if (x[0] > i) break; r = x; } return r[1] + i - r[0]; };
const vols = (m) => new Set(m.p.map((x) => x[1]).filter(Boolean)).size;
const ref = (m, i) => { const [v, p] = volPg(m, i), a = []; if (v && vols(m) > 1) a.push(S.lang === "ru" ? `${t("vol")} ${v}` : `${v}-${t("vol")}.`); if (p) a.push(S.lang === "ru" ? `${t("pages")} ${p}` : `${p}-${t("pages")}`); return a.join(", ") || "#" + (i + 1); };
const headAt = (m, i) => { let h = ""; for (const x of m.t) { if (x[0] > i) break; h = x[1]; } return h; };
const bn = (id) => L(X.k[id][0]), bm = (id) => L(X.k[id][1]);
const dth = (id) => (BK[id].v ? `${t("d")} ${BK[id].v} ${t("h")}` : "");
const ar = (s) => esc(QD.lig(s));
/* сўзларни белгилаш (Q — ибора сўзлари) */
function hl(s, Q, gap) { if (!Q || !Q.length) return ar(s); const W = QD.toks(s); let r = Q.length > 1 ? QD.find(W, Q, gap || 0) : []; if (!r.length) r = W.filter((x) => Q.some((w) => x[2].includes(w))); let o = "", p = 0; for (const [a, e] of r) { o += ar(s.slice(p, a)) + "<mark>" + ar(s.slice(a, e)) + "</mark>"; p = e; } return o + ar(s.slice(p)); }

/* ---------- саҳифалар ---------- */
const IC = { back: '<path d="M15 5l-7 7 7 7"/>', set: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', find: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', toc: '<path d="M4 6h16M4 12h16M4 18h10"/>' };
const ic = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const ST = [{ v: "home" }]; let H = ST[0], run = 0;
const top = (title, x = "") => `<header class="top"><div class="topin"><button class="ib" data-back aria-label="${t("back")}">${ic("back")}</button><b>${title}</b>${x}<button class="ib" data-set aria-label="${t("set")}">${ic("set")}</button></div></header>`;
const sform = (q) => `<form class="sf" role="search">${ic("find")}<input id="q" type="search" enterkeyhint="search" autocomplete="off" aria-label="${t("ph")}" placeholder="${t("ph")}" value="${esc(q || "")}">${q ? `<button type="button" data-clr aria-label="${t("clr")}">${ic("x")}</button>` : ""}</form>`;
const AR = new Map(); /* мавзу → арабчаси */
const trow = (k) => `<button class="row" data-m="${k}"><span class="t">${esc(L(X.m[k][0]))}${X.j[k] ? `<br><span class="ok">${t("ready")}</span>` : ""}</span><span class="ar">${AR.get(k)}</span></button>`;
const draw = (h) => { $("#app").innerHTML = h; };

function home() {
  const last = S.last && BK[S.last[0]] ? `<button class="chip" data-p="${S.last.join(":")}">${t("cont")}: ${esc(bn(S.last[0]))}</button>` : "";
  draw(top(esc(t("t"))) + `<main class="wrap"><div class="hero"><div class="ar">أُصُولُ الْفِقْهِ الْحَنَفِيِّ</div><p>${t("sub")}</p></div>${sform("")}<p class="hint">${t("hint")}</p>${last ? `<div class="chips">${last}</div>` : ""}
<h2 class="h">${t("topics")}</h2>${B.s.map(([s, l]) => `<details class="b" data-sec="${s}"${(H.open || []).includes(s) ? " open" : ""}><summary>${esc(L(X.s[s]))}<span class="n">${l.length}</span></summary>${l.map((x) => trow(x[0])).join("")}</details>`).join("")}
<h2 class="h">${t("books")}</h2><div class="card">${B.k.map((b) => `<button class="row" data-b="${b.id}"><span class="t">${esc(bn(b.id))}<small>${esc(bm(b.id))}${b.v ? " · " + dth(b.id) : ""}</small></span><span class="ar">${b.ar}</span></button>`).join("")}</div>
<p class="note">${t("disc")}</p><p class="note">${t("src")}</p></main>`);
}

async function topic(k, n) {
  const a = X.j[k], head = top(esc(L(X.m[k][0]))), ti = `<div class="tt"><div class="ar">${AR.get(k)}</div></div>`;
  draw(head + `<main class="wrap">${ti}<div class="load">${t("load")}</div></main>`);
  const ids = new Set(a ? a.t.map((x) => x[0]) : []); if (a) for (const z of [a.m, a.n]) if (z && z[1]) ids.add(z[1][0]);
  const G = await get(`j/${k}.json`); G.forEach((g) => ids.add(g[0]));
  const M2 = {}; await Promise.all([...ids].map(async (id) => { M2[id] = await meta(id); })); if (n !== run) return;
  const sb = (id, i, q) => `<button class="src" data-p="${id}:${i}"${q ? ` data-q="${esc(q)}"` : ""}>${esc(bn(id))}, ${ref(M2[id], i)} ›</button>`;
  const A = a ? `<div class="ans"><h3>${t("ans")}</h3>${esc(L(a.q))}</div>
<h2 class="h">${t("who")}</h2>${a.t.map(([id, i, q, up, x]) => `<section class="q"><h3>${esc(up ? L(X.k[id][2]) : bm(id).split(";")[0])}</h3><small>${esc(bn(id))}${!up && dth(id) ? " · " + dth(id) : ""}</small><div class="ar">${ar(q)}</div><p>${esc(L(x))}</p>${sb(id, i, q)}</section>`).join("")}
${a.m ? `<div class="ans"><h3>${t("ex")}</h3>${esc(L(a.m[0]))}<br>${sb(a.m[1][0], a.m[1][1])}</div>` : ""}${a.n ? `<div class="ans"><h3>${t("nt")}</h3>${esc(L(a.n[0]))}${a.n[1] ? "<br>" + sb(a.n[1][0], a.n[1][1]) : ""}</div>` : ""}` : `<p class="hint">${t("noans")}</p>`;
  draw(head + `<main class="wrap">${ti}${A}<h2 class="h">${t("all")}</h2>${G.map(([id, l], x) => `<details class="b" data-sec="${id}"${(H.open ? H.open.includes(id) : !a && !x) ? " open" : ""}><summary><span>${esc(bn(id))}</span><span class="n">${l.length}</span></summary>${l.map(([i, s]) => plc(M2[id], id, i, ar(s))).join("")}</details>`).join("")}<p class="note">${t("auto")}</p><p class="note">${t("disc")}</p></main>`);
}
const plc = (m, id, i, html, q) => { const h = headAt(m, i); return `<button class="pl" data-p="${id}:${i}"${q ? ` data-q="${esc(q)}"` : ""}><span class="ar">${html}</span><small>${ref(m, i)}${h ? ` · <span class="ar">${ar(h)}</span>` : ""}</small></button>`; };

/* ---------- қидирув ---------- */
const UZS = new Set("ва билан учун нима нимадир керакми керак кандаи качон кимлар ким кими нега нечта бу шу у и в на о об что такое ли как когда по из для это с к ми му дир деган дегани".split(" "));
/* мавзулар: ўз тилидаги номи, бошқа номлари ва жавоби */
function topicsBy(q) {
  const W = QD.cyr(q).split(" ").filter((w) => w.length > 1), R = W.filter((w) => !UZS.has(w)), Z = R.length ? R : W, o = [];
  const eq = (a, b) => (a === b ? 1 : a.length > 2 && b.startsWith(a) ? 0.9 : b.length > 3 && a.startsWith(b) ? 0.9 : (() => { let n = 0; while (n < a.length && a[n] === b[n]) n++; return n >= 5 && n >= Math.min(a.length, b.length) - 2 ? 0.6 : 0; })());
  for (const k in X.m) { const f = [[X.m[k][0], 3], [X.m[k][1], 2], [X.j[k] ? X.j[k].q : "", 0.7]].map(([s, w]) => [QD.cyr(s).split(" "), w]); let n = 0, hit = 0;
    for (const w of Z) { let m = 0; for (const [l, x] of f) for (const y of l) m = Math.max(m, eq(w, y) * x); if (m) hit++; n += m; }
    if (hit && hit >= Z.length / 2) o.push([k, n * (hit / Z.length) + (X.j[k] ? 0.1 : 0)]); }
  o.sort((a, b) => b[1] - a[1]); return o.filter((x) => x[1] >= o[0][1] * 0.45).slice(0, 12).map((x) => x[0]);
}
/* арабча сўров: мавзунинг арабча номида, бўлмаса излаш ибораларидан бирида (b.json) ҳамма сўзи бўлса */
function topicsAr(Q) { const o = [], has = (s) => { const W = QD.toks(s); return Q.every((w) => W.some((x) => x[2].includes(w))) ? W.length : 0; };
  for (const [, l] of B.s) for (const [k, a, ib] of l) { const n = has(a) || Math.min(...ib.split(";").map((x) => has(x) || 99)) + 10; if (n < 99) o.push([k, n]); }
  return o.sort((a, b) => a[1] - b[1]).slice(0, 6).map((x) => x[0]); }
/* индексдан: ҳамма сўзи бор бетлар. {китоб: [[тартиб, балл], …]} */
async function lookup(Q) {
  const P = await Promise.all(Q.map(async (w) => { for (const x of QD.vars(w)) { if (x.length < 2) continue; const s = await get(`q/${QD.fname(QD.key(x))}.json`, 1); if (s && Object.hasOwn(s, x)) return [x, s[x]]; } return null; }));
  if (P.some((x) => !x)) return null;
  const D = P.map(([, s]) => { const m = new Map(); let d = -1; for (const x of s.split(" ")) { const [a, b] = x.split("."); d += parseInt(a, 36); m.set(d, b ? parseInt(b, 36) : 1); } return m; });
  D.sort((a, b) => a.size - b.size); const R = {};
  for (const [d] of D[0]) { let n = 0, ok = true; for (const m of D) { const f = m.get(d); if (!f) { ok = false; break; } n += (f / (f + 1.5)) * Math.log(1 + 12800 / m.size); } if (!ok) continue;
    const b = B.k.find((x) => d >= x.o && d < x.o + x.n); (R[b.id] = R[b.id] || []).push([d - b.o, n]); }
  return { w: P.map((x) => x[0]), R };
}
const snipAt = (s, a) => { let b = Math.max(0, a - 70), e = Math.min(s.length, a + 260); while (b && !/\s/.test(s[b])) b--; while (e < s.length && !/\s/.test(s[e])) e++; return [(b ? "… " : "") + s.slice(b, e).replace(/\n=\n/g, " ").replace(/[{}]/g, "").trim() + (e < s.length ? " …" : "")][0]; };
const RES = {};
async function hits(id, n) { /* китобнинг навбатдаги n та жойи: балли юқорилари юкланиб, сўзлар яқинлигига қараб қайта тартибланади */
  const r = RES[id]; if (!r.ord) { const m = await meta(id), T = new Map(); m.t.forEach((x) => { const W = QD.toks(x[1]); if (RES.w.every((w) => W.some((y) => y[2].includes(w)))) T.set(x[0], 1); });
    r.l.forEach((x) => { if (T.has(x[0])) x[1] += 6; }); r.l.sort((a, b) => b[1] - a[1]); r.m = m; r.ord = []; r.p = 0; }
  while (r.ord.length < n && r.p < r.l.length) { const part = r.l.slice(r.p, r.p + 6); r.p += 6; const c = await Promise.all(part.map(async ([i, sc]) => { const s = await page(id, i), W = QD.toks(s), nr = RES.w.length > 1 ? QD.near(W, RES.w) : [0, (W.find((x) => x[2].includes(RES.w[0])) || [0])[0]]; return [i, sc - Math.min(8, (nr[0] - RES.w.length + 1) * 0.4), snipAt(s, nr[1])]; })); c.sort((a, b) => b[1] - a[1]); r.ord.push(...c); }
  return r.ord.slice(0, n);
}
async function bookRes(id, n) { const l = await hits(id, n), r = RES[id]; return l.map(([i, , s]) => plc(r.m, id, i, hl(s, RES.w, 1), RES.q)).join("") + (r.l.length > l.length ? `<button class="more" data-more="${id}:${n + 5}">${t("more")} (${r.l.length - l.length})</button>` : ""); }

async function search(q, n) {
  const A = /[\u0621-\u064a]/.test(q); let Q = A ? QD.words(q) : []; const W = Q.filter((w) => !QD.STOP.has(w) && w.length > 1);
  const tp = A ? topicsAr(W.length ? W : Q) : topicsBy(q), tb = tp.length ? `<h2 class="h">${t("topics")}</h2><div class="card">${tp.map(trow).join("")}</div>` : "";
  const sh = (x) => draw(top(esc(t("t"))) + `<main class="wrap"><div style="padding-top:14px">${sform(q)}</div>${tb}${x}</main>`);
  if (!A) { sh(tp.length ? "" : `<p class="load">${t("nonec")}</p>`); return; }
  sh(`<div class="load">${t("load")}</div>`); Q = [...new Set(W)];
  const r = Q.length ? await lookup(Q) : null; if (n !== run) return;
  const ids = r ? B.k.filter((b) => r.R[b.id]).map((b) => b.id) : []; if (!ids.length) { sh(`<p class="load">${t("none")}</p>`); return; }
  for (const k in RES) delete RES[k]; RES.w = r.w; RES.q = q; let tot = 0; ids.forEach((id) => { RES[id] = { l: r.R[id] }; tot += r.R[id].length; });
  const op = H.open || ids.slice(0, 1), sh2 = H.show || {};
  sh(`<h2 class="h">${t("inb")}: ${tot} ${t("pages")}</h2>${Q.length > 1 ? `<p class="hint" style="margin:-4px 0 10px">${t("wsx")}</p>` : ""}${ids.map((id) => `<details class="b" data-sec="${id}" data-res="${id}"${op.includes(id) ? " open" : ""}><summary><span>${esc(bn(id))}</span><span class="n">${r.R[id].length}</span></summary><div data-in="${id}"><div class="load">${t("load")}</div></div></details>`).join("")}`);
  await Promise.all(op.filter((id) => RES[id]).map((id) => fill(id, sh2[id] || 3)));
}
async function fill(id, n) { const el = $(`[data-in="${id}"]`); if (!el) return; (H.show = H.show || {})[id] = n; try { const h = await bookRes(id, n); if (el.isConnected) { el.innerHTML = h; el.dataset.ok = 1; } } catch (e) { if (el.isConnected) el.innerHTML = fail(); } }
const fail = () => `<div class="load">${t("err")}<br><button class="chip" data-re>${t("retry")}</button></div>`;

/* ---------- китоб ---------- */
async function read(id, i, q, n) {
  const hb = `<button class="ib" data-toc aria-label="${t("toc")}">${ic("toc")}</button>`;
  if (!$(".pg") || H.fresh) draw(top(esc(bn(id)), hb) + `<main class="wrap"><div class="load">${t("load")}</div></main>`);
  const m = await meta(id), s = await page(id, i); if (n !== run) return;
  const Q = q ? QD.words(q) : null, X2 = s.split("\n=\n");
  const P = (x) => x.split("\n").filter(Boolean).map((p) => p.split(/(\{[^{}]*\})/).filter((y) => y.trim()).map((y) => (y[0] === "{" ? `<p class="hd">${hl(y.slice(1, -1), Q, 1)}</p>` : `<p>${hl(y.trim(), Q, 1)}</p>`)).join("")).join("");
  draw(top(esc(bn(id)), hb) + `<main class="wrap"><p class="hint">${ref(m, i)}${headAt(m, i) ? ` · <span class="ar" style="font-size:17px">${ar(headAt(m, i))}</span>` : ""}</p><article class="pg" lang="ar" dir="rtl">${X2.length > 1 ? `${X2[0] ? `<div class="lay" dir="auto">${esc(L(X.k[id][2]))}</div>${P(X2[0])}` : ""}<div class="lay" dir="auto">${t("sharh")}: ${esc(bm(id).split(";")[0])}</div>${P(X2[1])}` : P(s)}</article><p class="note"><a href="https://shamela.ws/book/${BK[id].s}/${sid(m, i)}" target="_blank" rel="noopener">${t("shm")} ↗</a></p></main>
<nav class="nav"><div><button data-st="-1" aria-label="${t("prev")}"${i ? "" : " disabled"}>‹</button><button class="m" data-toc>${ref(m, i)} · ${t("toc")}</button><button data-st="1" aria-label="${t("next")}"${i < m.n - 1 ? "" : " disabled"}>›</button></div></nav>`);
  S.last = [id, i]; (S.pos = S.pos || {})[id] = i; save(); if (H.y == null) { const k = $(".pg mark"); if (k) k.scrollIntoView({ block: "center" }); }
}
async function tocSheet() {
  const id = H.id, m = await meta(id), V2 = vols(m) > 1; let cur = -1; m.t.forEach((x, k) => { if (x[0] <= H.i) cur = k; });
  sheet(`<h3>${t("toc")}</h3><form class="go" data-goto>${V2 ? `<input name="v" inputmode="numeric" placeholder="${t("volp")}" aria-label="${t("volp")}" value="${volPg(m, H.i)[0]}">` : ""}<input name="p" inputmode="numeric" placeholder="${t("pgp")}" aria-label="${t("pgp")}"><button>${t("go")}</button></form><div class="card">${m.t.map((x, k) => `<button class="row" data-i="${x[0]}"${k === cur ? ' aria-current="true" style="background:var(--redbg)"' : ""}><span class="t mut" style="flex:none;max-width:38%;font-size:13.5px">${ref(m, x[0])}</span><span class="ar" style="flex:1;max-width:none;color:inherit;padding-right:${x[2] * 14}px">${ar(x[1])}</span></button>`).join("")}</div>`);
  const c = $("#sheet [aria-current]"); if (c) c.scrollIntoView({ block: "center" });
}

/* ---------- юриш ---------- */
function sheet(h) { const s = $("#sheet"); s.innerHTML = `<button class="sc" data-cl aria-label="${t("back")}"></button><div class="bx">${h}</div>`; s.classList.add("open"); sync(); }
function shut() { $("#sheet").classList.remove("open"); $("#sheet").innerHTML = ""; sync(); }
const keep = () => { H.y = scrollY; const d = document.querySelectorAll("details[data-sec]"); if (d.length) H.open = [...d].filter((x) => x.open).map((x) => x.dataset.sec); };
function nav(o, rep) { keep(); if (rep) ST[ST.length - 1] = o; else { ST.push(o); try { history.pushState(ST.length, ""); } catch (e) {} } H = o; show(); }
function back() { if ($("#sheet.open")) return shut(); if (ST.length > 1) { try { history.back(); } catch (e) { pop(); } } else location.replace(UY); }
function pop() { if (ST.length < 2) return; ST.pop(); H = ST[ST.length - 1]; show(); }
addEventListener("popstate", () => { if ($("#sheet.open")) { shut(); try { history.pushState(ST.length, ""); } catch (e) {} return; } pop(); });
async function show() {
  const n = ++run, y = H.y; if (y == null) scrollTo(0, 0); sync();
  try { if (H.v === "m") await topic(H.k, n); else if (H.v === "q") await search(H.q, n); else if (H.v === "p") await read(H.id, H.i, H.q, n); else home(); }
  catch (e) { if (n !== run) return; console.warn(e); draw(top(esc(t("t"))) + `<main class="wrap">${fail()}</main>`); }
  if (n === run && y != null) scrollTo(0, y); sanoq();
}
function sync() { if (!tgV("6.1")) return; try { TG.BackButton.show(); } catch (e) {} }
/* Саноқ — қироатдаги каби: Метрика бу ерда эмас, kofiya/sanoq.html да. Манзилга location.hash берилмайди (унда ўқувчининг Telegram маълумоти бор), қидирилган сўз ҳам юборилмайди */
const SN = { f: null, ok: false, q: [], last: "" };
function sanoq() {
  const O = "https://muslimoff7700-svg.github.io"; if (location.origin !== O) return;
  const h = H.v === "m" ? "mavzu-" + H.k.replace(/_/g, "-") : H.v === "p" ? "kitob-" + H.id : H.v === "q" ? "qidiruv" : "", y = "/Qiroat/usul/" + h; if (y === SN.last) return; SN.last = y;
  const x = { sanoq: y, nom: "Ҳанафий усули фиқҳи" + (h ? " · " + h : "") }; if (SN.ok) return SN.f.contentWindow.postMessage(x, O);
  SN.q.push(x); if (!SN.f) { SN.f = document.createElement("iframe"); SN.f.hidden = true; SN.f.src = "/kofiya/sanoq.html"; SN.f.onload = () => { SN.ok = true; SN.q.splice(0).forEach((z) => SN.f.contentWindow.postMessage(z, O)); }; setTimeout(() => document.body.appendChild(SN.f), 1500); }
}
function setSheet() { sheet(`<h3>${t("lang")}</h3><div class="seg">${LG.map(([k, x]) => `<button data-lang="${k}" aria-pressed="${S.lang === k}">${x}</button>`).join("")}</div><h3 style="margin-top:18px">${t("size")}</h3><div class="seg">${[20, 24, 28, 34].map((x) => `<button data-size="${x}" aria-pressed="${(S.ar || 24) === x}" class="ar" style="font-size:${x}px">أصول</button>`).join("")}</div>`); }
async function texts() { X = await get(`til/${S.lang === "ru" ? "ru" : "uz"}.json`); document.documentElement.lang = S.lang === "ru" ? "ru" : S.lang === "uzl" ? "uz-Latn" : "uz-Cyrl"; document.title = t("t"); }

document.addEventListener("click", async (e) => {
  const a = e.target.closest("a[href^=http]"); if (a && TG) { e.preventDefault(); try { TG.openLink(a.href); } catch (x) { open(a.href, "_blank"); } return; }
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if ("back" in d) back(); else if ("cl" in d) shut(); else if ("set" in d) setSheet(); else if ("re" in d) show();
  else if (d.m) nav({ v: "m", k: d.m });
  else if (d.b) { keep(); const z = S.pos && S.pos[d.b]; nav({ v: "p", id: d.b, i: z || 0 }); }
  else if (d.p) { const [id, i] = d.p.split(":"); nav({ v: "p", id, i: +i, q: d.q, fresh: 1 }); }
  else if (d.st) { nav({ v: "p", id: H.id, i: H.i + +d.st }, 1); } else if ("toc" in d) tocSheet();
  else if (d.i) { shut(); nav({ v: "p", id: H.id, i: +d.i }, 1); }
  else if (d.more) { const [id, n] = d.more.split(":"); b.disabled = true; fill(id, +n); }
  else if ("clr" in d) { const q = $("#q"); q.value = ""; q.focus(); }
  else if (d.lang) { S.lang = d.lang; save(); shut(); try { await texts(); } catch (x) {} keep(); show(); }
  else if (d.size) { S.ar = +d.size; save(); size(); setSheet(); }
});
document.addEventListener("submit", async (e) => { e.preventDefault();
  if (e.target.matches("[data-goto]")) { const f = e.target, m = await meta(H.id), v = f.v ? +f.v.value : 0, p = +f.p.value; let r = -1; for (let i = 0; i < m.n && p; i++) { const [a, b] = volPg(m, i); if (b === p && (!f.v || a === v)) { r = i; break; } } if (r < 0) { f.p.value = ""; f.p.placeholder = t("nopg"); return; } shut(); nav({ v: "p", id: H.id, i: r }, 1); return; }
  const i = $("#q"), q = i.value.trim(); i.blur(); if (q) nav({ v: "q", q }, H.v === "q"); });
document.addEventListener("toggle", (e) => { const id = e.target.dataset && e.target.dataset.res; if (id && e.target.open && RES[id]) { const x = $(`[data-in="${id}"]`); if (x && !x.dataset.ok) fill(id, 3); } }, true);
const size = () => document.documentElement.style.setProperty("--ar", (S.ar || 24) + "px");

(async () => {
  size(); if (TG) { try { TG.ready(); TG.expand(); } catch (e) {} if (tgV("6.1")) { TG.BackButton.onClick(back); } }
  try { [B] = await Promise.all([get("b.json"), texts()]); } catch (e) { $("#app").innerHTML = `<div class="wrap">${fail()}</div>`; $("[data-re]").onclick = () => location.reload(); return; }
  B.k.forEach((b) => { BK[b.id] = b; }); B.s.forEach((s) => s[1].forEach(([k, a]) => AR.set(k, a)));
  const m = /[?&]mavzu=([a-z_]+)/.exec(location.search); if (m && X.m[m[1]]) { H = { v: "m", k: m[1] }; ST.push(H); try { history.pushState(2, ""); } catch (e) {} }
  await show(); setTimeout(sweep, 4000);
})();
})();
