/* Мерос ҳисоблагичи (ҳанафий мазҳаби, «Сирожийя» бўйича). Интерфейсга боғлиқ эмас: node да ҳам ишлайди (tools/siroj.js синайди).
   hisob({ er: 1, qiz: 2, ona: 1 }) → { rows, asl, sum, tur, base, zarb, jami, steps }.
   Бобо масаласида асосий қавл — Абу Ҳанифаники: бобо ака-ука ва опа-сингилларни тўсади.
   hisob(h, 1) — Абу Юсуф ва Муҳаммад қавли (Зайд ибн Собит усули): бобо улар билан бўлишади, ечим hisobZ дан, r.jd да. Бундай меросхўрлар бўлмаса, оддий ҳисоб. */
"use strict";
/* k: [ўзбекча, арабча бирлик, арабча жамъ, кўпи билан, жинси (1 эркак, 0 аёл), 1 — узоқроқ авлод: фақат ҳисоблагичда, VRK да йўқ] */
const VR = {
  er: ["эр", "زَوْجٌ", "", 1, 1],
  xotin: ["хотин", "زَوْجَةٌ", "زَوْجَاتٍ", 4, 0],
  ugil: ["ўғил", "ابْنٌ", "أَبْنَاءٍ", 10, 1],
  qiz: ["қиз", "بِنْتٌ", "بَنَاتٍ", 10, 0],
  nevaU: ["ўғилнинг ўғли", "ابْنُ ابْنٍ", "أَبْنَاءِ ابْنٍ", 10, 1],
  nevaQ: ["ўғилнинг қизи", "بِنْتُ ابْنٍ", "بَنَاتِ ابْنٍ", 10, 0],
  chevU: ["чевара: ўғилнинг ўғлининг ўғли", "ابْنُ ابْنِ ابْنٍ", "", 10, 1, 1],
  chevQ: ["чевара: ўғилнинг ўғлининг қизи", "بِنْتُ ابْنِ ابْنٍ", "", 10, 0, 1],
  ota: ["ота", "أَبٌ", "", 1, 1],
  ona: ["она", "أُمٌّ", "", 1, 0],
  bobo: ["бобо (отанинг отаси)", "جَدٌّ", "", 1, 1],
  boboB: ["бобонинг отаси", "أَبُو أَبِي أَبٍ", "", 1, 1, 1],
  buviO: ["буви (онанинг онаси)", "أُمُّ أُمٍّ", "", 1, 0],
  buviT: ["буви (отанинг онаси)", "أُمُّ أَبٍ", "", 1, 0],
  buviOO: ["катта буви (онанинг онасининг онаси)", "أُمُّ أُمِّ أُمٍّ", "", 1, 0, 1],
  buviTO: ["катта буви (отанинг онасининг онаси)", "أُمُّ أُمِّ أَبٍ", "", 1, 0, 1],
  buviBB: ["катта буви (бобонинг онаси)", "أُمُّ أَبِي أَبٍ", "", 1, 0, 1],
  akaT: ["туғишган ака-ука", "أَخٌ لِأَبٍ وَأُمٍّ", "إِخْوَةٍ لِأَبٍ وَأُمٍّ", 10, 1],
  opaT: ["туғишган опа-сингил", "أُخْتٌ لِأَبٍ وَأُمٍّ", "أَخَوَاتٍ لِأَبٍ وَأُمٍّ", 10, 0],
  akaO: ["ота бир ака-ука", "أَخٌ لِأَبٍ", "إِخْوَةٍ لِأَبٍ", 10, 1],
  opaO: ["ота бир опа-сингил", "أُخْتٌ لِأَبٍ", "أَخَوَاتٍ لِأَبٍ", 10, 0],
  akaM: ["она бир ака-ука", "أَخٌ لِأُمٍّ", "إِخْوَةٍ لِأُمٍّ", 10, 1],
  opaM: ["она бир опа-сингил", "أُخْتٌ لِأُمٍّ", "أَخَوَاتٍ لِأُمٍّ", 10, 0],
  jiyanT: ["туғишган ака-уканинг ўғли", "ابْنُ أَخٍ لِأَبٍ وَأُمٍّ", "أَبْنَاءِ أَخٍ لِأَبٍ وَأُمٍّ", 10, 1],
  jiyanO: ["ота бир ака-уканинг ўғли", "ابْنُ أَخٍ لِأَبٍ", "أَبْنَاءِ أَخٍ لِأَبٍ", 10, 1],
  jiyan2T: ["туғишган ака-уканинг ўғлининг ўғли", "ابْنُ ابْنِ أَخٍ لِأَبٍ وَأُمٍّ", "", 10, 1, 1],
  jiyan2O: ["ота бир ака-уканинг ўғлининг ўғли", "ابْنُ ابْنِ أَخٍ لِأَبٍ", "", 10, 1, 1],
  amakiT: ["амаки (отанинг туғишгани)", "عَمٌّ لِأَبٍ وَأُمٍّ", "أَعْمَامٍ لِأَبٍ وَأُمٍّ", 10, 1],
  amakiO: ["амаки (отанинг ота бир укаси)", "عَمٌّ لِأَبٍ", "أَعْمَامٍ لِأَبٍ", 10, 1],
  amakivT: ["амакининг ўғли (туғишган)", "ابْنُ عَمٍّ لِأَبٍ وَأُمٍّ", "أَبْنَاءِ عَمٍّ لِأَبٍ وَأُمٍّ", 10, 1],
  amakivO: ["амакининг ўғли (ота бир)", "ابْنُ عَمٍّ لِأَبٍ", "أَبْنَاءِ عَمٍّ لِأَبٍ", 10, 1],
  amakiv2T: ["амакининг ўғлининг ўғли (туғишган)", "ابْنُ ابْنِ عَمٍّ لِأَبٍ وَأُمٍّ", "", 10, 1, 1],
  amakiv2O: ["амакининг ўғлининг ўғли (ота бир)", "ابْنُ ابْنِ عَمٍّ لِأَبٍ", "", 10, 1, 1],
  oamakiT: ["отанинг амакиси (туғишган)", "عَمُّ أَبٍ لِأَبٍ وَأُمٍّ", "", 10, 1, 1],
  oamakiO: ["отанинг амакиси (ота бир)", "عَمُّ أَبٍ لِأَبٍ", "", 10, 1, 1],
  oamakivT: ["отанинг амакисининг ўғли (туғишган)", "ابْنُ عَمِّ أَبٍ لِأَبٍ وَأُمٍّ", "", 10, 1, 1],
  oamakivO: ["отанинг амакисининг ўғли (ота бир)", "ابْنُ عَمِّ أَبٍ لِأَبٍ", "", 10, 1, 1]
};
const VRA = Object.keys(VR), VRK = VRA.filter((k) => !VR[k][5]);
const gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a / gcd(a, b) * b;
/* Каср: [сурат, махраж] */
const fr = (a, b) => { const g = gcd(a, b); return [a / g, b / g]; };
const fadd = (x, y) => fr(x[0] * y[1] + y[0] * x[1], x[1] * y[1]);

/* Зайд усули: бобо + туғишган ё ота бир ака-ука, опа-сингиллар. Оддий ҳисобнинг (R) фарз улушлари олинади, қолгани шу ерда бўлинади.
   jd: { f фарзлар, D умумий сон, q қолгани, v: { mu, s3, s6 } бобога учта йўлда қанча (D дан), a афзал йўллар, k танлангани, bosh бошлар сони, ak Акдария, uz — туғишган сингил ярмигача олгани } */
function hisobZ(r0) {
  const h = r0.h, SB = ["akaT", "opaT", "akaO", "opaO"].filter((k) => h[k]);
  if (!h.bobo || !SB.length || h.ota || h.ugil || h.nevaU || h.chevU) return null;
  const sub = (x, y) => { const z = fadd(x, [-y[0], y[1]]); return z[1] < 0 ? [-z[0], -z[1]] : z; }, mul = (x, a, b) => fr(x[0] * a, x[1] * b), cmp = (x, y) => x[0] * y[1] - y[0] * x[1];
  const rows = r0.rows.map((x) => ({ ...x })), R = Object.fromEntries(rows.map((x) => [x.k, x])), F = r0.G.filter((g) => g.f && g.id !== "bobo" && !SB.includes(g.id)).map((g) => ({ id: g.id, ks: g.ks, f: g.f }));
  const sum = F.reduce((s, g) => fadd(s, g.f), [0, 1]), q = sub([1, 1], sum), nT = (h.akaT || 0) + (h.opaT || 0), nO = (h.akaO || 0) + (h.opaO || 0);
  const bosh = 2 + 2 * (h.akaT || 0) + 2 * (h.akaO || 0) + (h.opaT || 0) + (h.opaO || 0), kam = q[0] < 0, Q = kam ? [0, 1] : q;
  const w = { mu: mul(Q, 2, bosh), s3: mul(Q, 1, 3) }; if (F.length) w.s6 = [1, 6];
  const mx = Object.values(w).reduce((m, x) => cmp(x, m) > 0 ? x : m), D = [...F.map((g) => g.f), Q, ...Object.values(w)].reduce((m, x) => lcm(m, x[1]), 1), v = {}; for (const k in w) v[k] = w[k][0] * D / w[k][1];
  const a = Object.keys(w).filter((k) => !cmp(w[k], mx)), ak = !!(h.er && h.ona && nT + nO === 1 && !h.akaT && !h.akaO && !cmp(Q, [1, 6]) && F.length === 2), J = a.includes("mu") ? "mu" : a[0];
  const jd = { f: F, D, q: Q[0] * D / Q[1], v, a: ak ? ["ak"] : a, k: ak ? "ak" : J, bosh, ak, yol: w, fsum: sum }, u = {}; let tur = "odil", asl = F.reduce((m, g) => lcm(m, g.f[1]), 1), S = asl;
  const put = (k, st, why, z) => { const x = R[k]; Object.assign(x, { st, why, f: null, by: null, z: z || null }); };
  const bol = (ks, x) => { const n = ks.reduce((s, k) => s + h[k] * (VR[k][4] ? 2 : 1), 0); ks.forEach((k) => { u[k] = mul(x, VR[k][4] && ks.length > 1 ? 2 : ks.length > 1 ? 1 : VR[k][4] ? 2 : 1, n); }); };
  F.forEach((g) => { const n = g.ks.reduce((s, k) => s + h[k], 0); g.ks.forEach((k) => { u[k] = mul(g.f, 1, n); }); });
  const yoq = (ks, t) => ks.forEach((k) => { u[k] = [0, 1]; put(k, "asaba", t, "yq"); });
  if (ak) { /* ўн олтидан: 3 + 2 + 1 + 3 = 9; бобо ва сингил қўшиб, 2 : 1 */
    tur = "avl"; asl = 6; S = 9; const k = SB[0]; u.er = [3, 9]; u.ona = [2, 9]; u.bobo = [8, 27]; u[k] = [4, 27];
    put("bobo", "asaba", "Акдария: аввал 1/6 берилади, кейин сингилнинг улушига қўшиб, иккови 2 : 1 бўлишади.", "ak"); put(k, "asaba", "Акдария: қуруқ қолмаслиги учун аввал ярим ёзилади, кейин бобонинг улушига қўшилиб, 2 : 1 бўлинади.", "ak2"); }
  else {
    const ot = { mu: "Муқосама афзал: битта ака каби бўлишади.", s3: F.length ? "Қолганининг учдан бири афзал." : "Бутун молнинг учдан бири афзал.", s6: "Бутун молнинг олтидан бири афзал." }[J];
    put("bobo", "asaba", (a.length > 1 ? "Йўллар тенг чиқди: " + a.map((k) => ({ mu: "муқосама", s3: F.length ? "қолганининг 1/3" : "1/3", s6: "1/6" })[k]).join(" ва ") + "." : ot), J === "s3" && F.length ? "tb" : J); u.bobo = mx;
    const t = fadd(sum, mx);
    if (cmp(t, [1, 1]) > 0) { tur = "avl"; asl = lcm(asl, 6); S = t[0] * asl / t[1]; for (const k in u) u[k] = mul(u[k], asl, S); }
    const qs = tur === "avl" ? [0, 1] : sub([1, 1], t), TT = SB.filter((k) => /T$/.test(k)), OO = SB.filter((k) => /O$/.test(k));
    if (!qs[0]) yoq(SB, "Фарзлар ва бобонинг улушидан кейин ҳеч нарса қолмади.");
    else if (!TT.length || !OO.length) { bol(SB, qs); SB.forEach((k) => put(k, "asaba", "Бобонинг улушидан кейин қолгани" + (SB.length > 1 ? ": эркакка икки ҳисса." : "."))); }
    else if (h.opaT === 1 && !h.akaT && cmp(qs, [1, 2]) > 0) { u.opaT = [1, 2]; put("opaT", "asaba", "Ёлғиз туғишган сингил: бободан кейин бутун молнинг ярмигача олади.", "yr"); bol(OO, sub(qs, [1, 2])); OO.forEach((k) => put(k, "asaba", "Туғишган сингил ярмини олгач, ортиб қолгани.")); jd.uz = 1; }
    else { bol(TT, qs); TT.forEach((k) => put(k, "asaba", "Бобонинг улушидан кейин қолганининг ҳаммаси: ота бирларга берилмайди.")); yoq(OO, "Ҳисобга кирди, бобонинг улушини камайтирди, лекин ўзига ҳеч нарса тегмади: қолганини туғишганлар олади."); }
    jd.qs = qs;
  }
  let jami = 1; for (const k in u) jami = lcm(jami, u[k][1]);
  rows.forEach((x) => { const y = u[x.k] || [0, 1]; x.bir = y[0] * jami / y[1]; x.s = x.bir * x.n; });
  return { h, rows, G: [], asl, sum: S, tur, base: S, qolgan: 0, zarb: 1, kas: [], jami, res: ["bobo", ...SB], rd: null, jd };
}
/* Бобонинг отаси бобо йўқлигида унинг ўрнида туради: ҳисоб «бобо» номи билан юради, охирида номи алмашади */
function hisob(h0, zd) {
  const kb = h0.boboB > 0 && !(h0.ota > 0) && !(h0.bobo > 0), r0 = hisobA(kb ? { ...h0, boboB: 0, bobo: 1 } : h0, kb), r = zd && r0 && hisobZ(r0) || r0; if (!kb) return r;
  const a = (k) => k === "bobo" ? "boboB" : k; r.rows.forEach((x) => { x.k = a(x.k); x.by = a(x.by); x.why = x.why.replace(VR.bobo[0], VR.boboB[0]); }); new Set([...r.G, ...(r.jd ? r.jd.f : [])]).forEach((g) => { g.id = a(g.id); g.ks = g.ks.map(a); });
  r.res = r.res.map(a); r.h = { ...r.h, boboB: 1 }; delete r.h.bobo; return r;
}
/* kop — сони чекланмайди (завил арҳомда опа-сингиллар фарзандларининг сонича саналади) */
function hisobA(h0, kb, kop) {
  const h = {}; for (const k of VRA) { const n = Math.floor(+h0[k] || 0); if (n > 0) h[k] = kop ? n : Math.min(n, VR[k][3]); }
  if (h.er && h.xotin) delete h.xotin;
  const has = (...a) => a.find((k) => h[k]), R = {}, steps = [];
  const ks = VRA.filter((k) => h[k]);
  if (!ks.length) return null;
  const set = (k, st, f, why, by) => { R[k] = { k, n: h[k], st, f: f || null, why, by: by || null }; };
  const far = has("ugil", "qiz", "nevaU", "nevaQ", "chevU", "chevQ"), farU = has("ugil", "nevaU", "chevU"), farQ = !farU && has("qiz", "nevaQ", "chevQ");
  const sib = ["akaT", "opaT", "akaO", "opaO", "akaM", "opaM"].reduce((s, k) => s + (h[k] || 0), 0);
  /* «Ғайри билан асаба» бўлган опа-сингил: кейингиларни ака-укадек тўсади */
  const usul = has("ugil", "nevaU", "chevU", "ota", "bobo");
  const opaTm = h.opaT && !h.akaT && farQ && !usul, opaOm = h.opaO && !h.akaO && !h.akaT && !h.opaT && farQ && !usul;
  /* Асабалар навбати: бориларининг биринчиси қолганини олади */
  const NV = ["ugil", "nevaU", "chevU", "ota", "bobo", "akaT", "opaTm", "akaO", "opaOm", "jiyanT", "jiyanO", "jiyan2T", "jiyan2O", "amakiT", "amakiO", "amakivT", "amakivO", "amakiv2T", "amakiv2O", "oamakiT", "oamakiO", "oamakivT", "oamakivO"];
  const bor = (x) => x === "opaTm" ? opaTm : x === "opaOm" ? opaOm : h[x], asaba = NV.find(bor), nk = (x) => x.replace(/m$/, "");
  const before = (k) => { const i = NV.indexOf(k); const x = NV.slice(0, i).find(bor); return x ? nk(x) : null; };
  const nom = (k) => VR[k][0];
  const mah = (k, by, why) => set(k, "mahjub", null, why || `Уни ${nom(by)} тўсади.`, by);

  if (h.er) set("er", "fard", far ? [1, 4] : [1, 2], far ? "Марҳуманинг фарзанди (ёки ўғлининг фарзанди) бор: эрга чорак." : "Марҳуманинг фарзанди йўқ: эрга ярим.");
  if (h.xotin) set("xotin", "fard", far ? [1, 8] : [1, 4], (far ? "Марҳумнинг фарзанди (ёки ўғлининг фарзанди) бор: хотинга саккиздан бир." : "Марҳумнинг фарзанди йўқ: хотинга чорак.") + (h.xotin > 1 ? " Хотинлар шу улушни тенг бўлишади." : ""));
  if (h.ugil) set("ugil", "asaba", null, h.qiz ? "Ўғил ўзи билан қизни ҳам асаба қилади: ўғилга икки қизнинг улуши." : "Ўғил — энг яқин асаба: қолганини олади.");
  if (h.qiz) h.ugil ? set("qiz", "asaba", null, "Ўғил билан асаба бўлди: ўғилга икки ҳисса, қизга бир ҳисса.") : set("qiz", "fard", h.qiz > 1 ? [2, 3] : [1, 2], h.qiz > 1 ? "Ўғил йўқ, қизлар икки ва ундан ортиқ: учдан икки." : "Ўғил йўқ, қиз битта: ярим.");
  if (h.nevaU) h.ugil ? mah("nevaU", "ugil") : set("nevaU", "asaba", null, h.nevaQ ? "Ўғил йўқ: ўғилнинг ўғли унинг ўрнида, ўзи билан ўғилнинг қизини ҳам асаба қилади." : "Ўғил йўқ: ўғилнинг ўғли унинг ўрнида асаба.");
  if (h.nevaQ) {
    if (h.ugil) mah("nevaQ", "ugil");
    else if (h.nevaU) set("nevaQ", "asaba", null, h.qiz > 1 ? "Икки қиз туфайли тўсилар эди, лекин ўғилнинг ўғли уни асаба қилади." : "Ўғилнинг ўғли билан асаба бўлди.");
    else if (h.qiz > 1 && h.chevU) set("nevaQ", "asaba", null, "Икки қиз туфайли тўсилар эди, лекин ўзидан пастдаги чевара ўғил уни асаба қилади.");
    else if (h.qiz > 1) mah("nevaQ", "qiz", "Қизлар икки ва ундан ортиқ: учдан иккини тўлиқ олишди, ўғилнинг қизига ҳеч нарса қолмайди.");
    else if (h.qiz) set("nevaQ", "fard", [1, 6], "Битта қиз билан: учдан иккини тўлдириш учун олтидан бир.");
    else set("nevaQ", "fard", h.nevaQ > 1 ? [2, 3] : [1, 2], h.nevaQ > 1 ? "Қиз йўқ: ўғилнинг қизлари унинг ўрнида, икки ва ундан ортиғига учдан икки." : "Қиз йўқ: ўғилнинг қизи унинг ўрнида, биттасига ярим.");
  }
  if (h.chevU) { const b = has("ugil", "nevaU"); b ? mah("chevU", b) : set("chevU", "asaba", null, "Ўғил ҳам, ўғилнинг ўғли ҳам йўқ: чевара ўғил уларнинг ўрнида асаба."); }
  if (h.chevQ) {
    const b = has("ugil", "nevaU"), q = (h.qiz || 0) + (h.nevaQ || 0);
    if (b) mah("chevQ", b);
    else if (h.chevU) set("chevQ", "asaba", null, "Чевара ўғил билан асаба бўлди: эркакка икки ҳисса.");
    else if (q > 1) mah("chevQ", h.nevaQ ? "nevaQ" : "qiz", "Юқоридаги қизлар учдан иккини тўлиқ олишди, чевара қизга ҳеч нарса қолмайди.");
    else if (q) set("chevQ", "fard", [1, 6], "Юқорида битта қиз бор: учдан иккини тўлдириш учун олтидан бир.");
    else set("chevQ", "fard", h.chevQ > 1 ? [2, 3] : [1, 2], h.chevQ > 1 ? "Юқорироқда қиз йўқ: чевара қизлар улар ўрнида, икки ва ундан ортиғига учдан икки." : "Юқорироқда қиз йўқ: чевара қиз улар ўрнида, биттасига ярим.");
  }
  const ota = (k) => farU ? set(k, "fard", [1, 6], "Ўғил (ёки ўғилнинг ўғли) бор: фақат олтидан бир.")
    : farQ ? set(k, "fardasaba", [1, 6], "Фақат қиз (ёки ўғилнинг қизи) бор: олтидан бир ва яна қолгани (асаба).")
    : set(k, "asaba", null, "Фарзанд йўқ: фақат асаба, қолганининг ҳаммасини олади.");
  if (h.ota) ota("ota");
  if (h.bobo) h.ota ? mah("bobo", "ota") : ota("bobo");
  if (h.boboB) mah("boboB", h.ota ? "ota" : "bobo");
  if (h.ona) {
    const jz = has("er", "xotin");
    if (far) set("ona", "fard", [1, 6], "Фарзанд (ёки ўғилнинг фарзанди) бор: онага олтидан бир.");
    else if (sib > 1) set("ona", "fard", [1, 6], "Ака-ука, опа-сингиллар икки ва ундан ортиқ (ўзлари тўсилган бўлса ҳам): онага олтидан бир.");
    else if (jz && h.ota) { set("ona", "fard", h.er ? [1, 6] : [1, 4], `Ота билан ${nom(jz)} бор: ${nom(jz)}нинг улушидан кейин қолганининг учдан бири.`); R.ona.bq = 1; }
    else set("ona", "fard", [1, 3], "Фарзанд ҳам, икки ака-ука ёки опа-сингил ҳам йўқ: онага учдан бир." + (jz && h.bobo ? " Ота ўрнида бобо турса, учдан бири бутун молдан олинади." : ""));
  }
  const bv = ["buviO", "buviT", "buviOO", "buviTO", "buviBB"].filter((k) => h[k]);
  if (bv.length) {
    if (h.ona) bv.forEach((k) => mah(k, "ona", "Она бор: буви ҳеч нарса олмайди."));
    else {
      if (h.buviT && h.ota) mah("buviT", "ota", "Отанинг онасини ота тўсади.");
      const yb = has("buviO", "buviT"); /* яқин буви узоғини тўсади, ўзи тўсилган бўлса ҳам */
      if (h.buviTO && h.ota) mah("buviTO", "ota"); if (h.buviBB && (h.ota || h.bobo && !kb)) mah("buviBB", h.ota ? "ota" : "bobo");
      if (yb) bv.forEach((k) => { if (VR[k][5] && !R[k]) mah(k, yb, "Яқинроқ буви узоқроғини тўсади, қайси томондан бўлса ҳам."); });
      const q = bv.filter((k) => !R[k]);
      q.forEach((k) => { set(k, "fard", [1, 6], q.length > 1 ? `Бувиларга ҳаммасига битта олтидан бир: ${q.length > 2 ? "ҳаммаси" : "иккаласи"} тенг бўлишади.` : "Бувига олтидан бир."); R[k].gr = "buvi"; });
    }
  }
  const T = ["akaM", "opaM"].filter((k) => h[k]);
  if (T.length) {
    const by = far || has("ota", "bobo"), nT = T.reduce((s, k) => s + h[k], 0);
    T.forEach((k) => { if (by) return mah(k, by, `Она бирларни ${nom(by)} тўсади.`);
      set(k, "fard", nT > 1 ? [1, 3] : [1, 6], nT > 1 ? "Она бирлар икки ва ундан ортиқ: ҳаммасига учдан бир, эркак ва аёл тенг олади." : "Она бир биттагина: олтидан бир."); R[k].gr = "onabir"; });
  }
  const kim = (k) => { const b = before(k); return b && b !== k ? b : null; };
  if (h.akaT) { const b = kim("akaT"); b ? mah("akaT", b) : set("akaT", "asaba", null, h.opaT ? "Асаба, туғишган опа-сингилни ҳам асаба қилади: эркакка икки ҳисса." : "Асаба: қолганини олади."); }
  if (h.opaT) {
    if (usul) mah("opaT", usul);
    else if (h.akaT) set("opaT", "asaba", null, "Туғишган ака-ука билан асаба бўлди.");
    else if (opaTm) set("opaT", "asaba", null, "Қиз (ёки ўғилнинг қизи) билан бирга: «ғайри билан асаба», қолганини олади.");
    else set("opaT", "fard", h.opaT > 1 ? [2, 3] : [1, 2], h.opaT > 1 ? "Икки ва ундан ортиқ: учдан икки." : "Биттагина: ярим.");
  }
  if (h.akaO) { const b = kim("akaO"); b ? mah("akaO", b, b === "opaT" ? "Туғишган опа-сингил қиз билан асаба бўлиб, уни тўсади." : null) : set("akaO", "asaba", null, h.opaO ? "Асаба, ота бир опа-сингилни ҳам асаба қилади: эркакка икки ҳисса." : "Асаба: қолганини олади."); }
  if (h.opaO) {
    const b = usul || (h.akaT ? "akaT" : opaTm ? "opaT" : null);
    if (b) mah("opaO", b, b === "opaT" ? "Туғишган опа-сингил қиз билан асаба бўлиб, уни тўсади." : null);
    else if (h.akaO) set("opaO", "asaba", null, h.opaT > 1 ? "Икки туғишган опа-сингил туфайли тўсилар эди, лекин ота бир ака-ука уни асаба қилади." : "Ота бир ака-ука билан асаба бўлди.");
    else if (opaOm) set("opaO", "asaba", null, "Қиз (ёки ўғилнинг қизи) билан бирга: «ғайри билан асаба», қолганини олади.");
    else if (h.opaT > 1) mah("opaO", "opaT", "Туғишган опа-сингиллар икки ва ундан ортиқ: учдан иккини тўлиқ олишди.");
    else if (h.opaT) set("opaO", "fard", [1, 6], "Битта туғишган опа-сингил билан: учдан иккини тўлдириш учун олтидан бир.");
    else set("opaO", "fard", h.opaO > 1 ? [2, 3] : [1, 2], h.opaO > 1 ? "Туғишган опа-сингил йўқ: икки ва ундан ортиғига учдан икки." : "Туғишган опа-сингил йўқ: биттасига ярим.");
  }
  for (const k of NV.slice(NV.indexOf("jiyanT"))) if (h[k]) { const b = before(k); b ? mah(k, b) : set(k, "asaba", null, "Энг яқин асаба шу: қолганини олади."); }

  /* Гуруҳлар: улушни бирга бўлишадиганлар (хотинлар, қизлар, ўғил + қиз, бувилар, она бирлар) */
  const rows = ks.map((k) => R[k]), G = [];
  const gq = (id, f) => G.find((g) => g.id === id) || (G.push({ id, f, ks: [], s: 0 }), G[G.length - 1]);
  rows.forEach((r) => { if (r.st === "fard" || r.st === "fardasaba") gq(r.gr || r.k, r.f).ks.push(r.k); });
  const res = rows.filter((r) => r.st === "asaba" || r.st === "fardasaba").map((r) => r.k);
  const F = G.slice(), heads = (k) => h[k] * (VR[k][4] ? 2 : 1);
  const akr = (g) => g.asb && g.ks.length > 1 ? g.ks.reduce((s, k) => s + heads(k), 0) : g.ks.reduce((s, k) => s + h[k], 0);
  let asl, tur = "odil", sum, base, qolgan = 0, rd = null; /* rd — радд: { j эр ёки хотин гуруҳи, m махражи, r қолгани, q қолганларнинг масаласи, bir — битта жинс } */
  if (!F.length) { const g = { id: "asaba", ks: res, asb: 1, s: 0 }; G.push(g); asl = akr(g); g.s = asl; sum = asl; base = asl; }
  else {
    asl = F.reduce((m, g) => lcm(m, g.f[1]), 1);
    F.forEach((g) => { g.s = asl / g.f[1] * g.f[0]; });
    sum = F.reduce((s, g) => s + g.s, 0); base = asl; qolgan = asl - sum;
    if (sum > asl) { tur = "avl"; base = sum; }
    else if (res.length) { const fa = rows.find((r) => r.st === "fardasaba"); if (fa) { const g = G.find((x) => x.id === fa.k); g.fs = g.s; g.as = qolgan; g.s += qolgan; } else G.push({ id: "asaba", ks: res, asb: 1, s: qolgan }); }
    else if (sum < asl) {
      tur = "radd";
      const j = F.find((g) => g.id === "er" || g.id === "xotin"), B = F.filter((g) => g !== j);
      if (!B.length) { tur = "raddsiz"; } /* фақат эр ёки хотин: қолгани эгасиз */
      else if (!j) { if (B.length === 1) { base = akr(B[0]); B[0].s = base; } else { const g0 = B.reduce((d, g) => gcd(d, g.s), 0); B.forEach((g) => { g.s /= g0; }); base = sum / g0; }
        rd = { j: null, q: base, bir: B.length === 1 }; }
      else {
        const m = j.f[1], r = m - j.f[0]; rd = { j: j.id, m, r, q: akr(B[0]), bir: B.length === 1, u: [] };
        if (B.length === 1) { base = m; j.s = j.f[0]; B[0].s = r; }
        else { const g0 = B.reduce((d, g) => gcd(d, g.s), 0); B.forEach((g) => { g.s /= g0; }); const q = B.reduce((s, g) => s + g.s, 0); rd.q = q; rd.u = B.map((g) => g.s);
          if (r % q === 0) { base = m; j.s = j.f[0]; B.forEach((g) => { g.s *= r / q; }); }
          else { base = m * q; j.s = j.f[0] * q; B.forEach((g) => { g.s *= r; }); } }
      }
    }
  }
  /* Тасҳиҳ: улуши бош сонига бўлинмаган гуруҳлар */
  let zarb = 1; const kas = [];
  G.forEach((g) => { g.bosh = akr(g); if (g.s % g.bosh) { const d = gcd(g.s, g.bosh); g.k = g.bosh / d; kas.push(g); zarb = lcm(zarb, g.k); } });
  const jami = base * zarb;
  rows.forEach((r) => { r.s = 0; r.bir = 0; });
  G.forEach((g) => { g.S = g.s * zarb; const b = g.S / g.bosh;
    g.ks.forEach((k) => { const w = g.asb && g.ks.length > 1 && VR[k][4] ? 2 : 1; R[k].bir = b * w; R[k].s = b * w * h[k]; }); });
  return { h, rows, G, asl, sum, tur, base, qolgan, zarb, kas, jami, res, rd };
}
/* Ёзув: "er, qiz 2, ona" → { er: 1, qiz: 2, ona: 1 } */
const VP = (s) => Object.fromEntries(s.split(",").map((x) => x.trim().split(/\s+/)).map(([k, n]) => { if (!VR[k]) throw new Error("номаълум меросхўр: " + k); return [k, +(n || 1)]; }));
/* Дарс масаласи: "er, ona, amakiT = 60 млн - er // изоҳ" → { h, t, pul, bl, ch: [калит, нечтаси чиқди] } */
const MP = (x) => { const [a, t] = x.split(" // "), [m, p] = a.split(" = "), h = VP(m), o = { h, t }; if (p) { const [q, c] = p.split(" - "), s = q.split(" "); o.pul = +s[0]; o.bl = s[1] || "млн"; if (c) { const y = c.split(" "); if (!h[y[0]]) throw new Error("чиқиб кетган меросхўр йўқ: " + x); o.ch = [y[0], +(y[1] || h[y[0]])]; } } return o; };
/* Муносаха (10-боб): мол бўлинмасдан туриб меросхўрлардан бири ҳам вафот этган.
   MUN("er, qiz, ona; er: xotin, ota, ona; qiz: ugil 2, qiz, buviO=ona; ona: er, akaT 2 // изоҳ")
   «;» — кейинги марҳум. «qiz:» — 1-масаладаги қиз (бир нечта бўлса, биттаси), 2-масаладаги киши — «2.xotin:». «buviO=ona» — бу меросхўр олдиндан бор киши (1-масаладаги она).
   → { o: одамлар [{ id, m масала, k, n нечта қолган, b биттасига }], d: марҳумлар [{ w ким, kop, r ечими, x меросхўрлари [{ k, n, b, id, eski }], q қўлида, N ўз масаласи, g, tur ist|tav|tab, z нечага кўпаяди, v қўлининг вафқи, T жами, s: { id: биттасига }, c: { id: нечта } }], T, t изоҳи } */
function MUN(txt) {
  const [a, t] = txt.split(" // "), o = [], d = [], err = (x) => { throw new Error(`муносаха: ${x}: ${txt}`); }, top = (x) => o.find((y) => y.id === (/^\d/.test(x) ? x : "1." + x)) || err("топилмади " + x);
  let T = 1;
  a.split(";").forEach((p, i) => {
    const m = i + 1, c = p.split(":"), w = i ? top(c[0].trim()) : null, L = {}, ls = c[c.length - 1].split(",").map((x) => x.trim());
    const h = VP(ls.map((x) => { const y = x.split("="); if (y[1]) L[y[0].split(" ")[0]] = y[1]; return y[0]; }).join(", ")), r = hisob(h);
    if (!r || r.tur === "raddsiz") err("эгасиз қолди");
    const N = r.jami, kop = w && w.n > 1, q = w ? w.b : 0; if (w && (!q || !w.n)) err("марҳумнинг улуши йўқ");
    const g = w ? gcd(q, N) : 1, z = w ? N / g : 1, v = w ? q / g : 1; T = w ? T * z : N;
    if (w) { w.n--; o.forEach((y) => { y.b *= z; }); }
    const x = r.rows.map((y) => { const e = L[y.k] ? top(L[y.k]) : null;
      if (e) { if (e.n !== y.n) err(`сони тўғри келмади ${y.k} ${y.n} = ${e.id} ${e.n}`); if (VR[e.k][4] !== VR[y.k][4]) err("жинси бошқа " + y.k); e.b += y.bir * v; }
      else o.push({ id: m + "." + y.k, m, k: y.k, n: y.n, b: y.bir * v });
      return { k: y.k, n: y.n, b: y.bir, id: e ? e.id : m + "." + y.k, eski: !!e }; });
    d.push({ w: w && w.id, kop, qol: w ? w.n + 1 : 0, r, x, q, N, g, tur: !w ? "" : z === 1 ? "ist" : g > 1 ? "tav" : "tab", z, v, T, s: Object.fromEntries(o.filter((y) => y.n).map((y) => [y.id, y.b])), c: Object.fromEntries(o.filter((y) => y.n).map((y) => [y.id, y.n])) });
  });
  return { o, d, T, t };
}
/* Завил арҳом (11-боб): ARH("er, q>u>q 2, q>q>u // изоҳ"). Қариндош — марҳумдан бошланган занжир:
   q қизи, u ўғли (1-тоифа); o онаси, t отаси (2-тоифа: o>t — онасининг отаси); akaT…opaM (3-тоифа); amaki/amma/toga/xola + T O M (4-тоифа ва болалари).
   «=» — икки томондан қариндош: "q>q>q=q>u>q 2". er ё xotin бўлса, улушини олади, қолгани бўлинади.
   → { j, jf, x: [{ id, n, e (эркак), p занжирлари, s тоифаси, no: тўсилиш сабаби }], sn, tr, y, m: { N, b: биттасига, q: қадамлар }, bir (икки қавл бир хил), t }
   y — Абу Юсуф (баданлар бўйича), m — Муҳаммад (аслларнинг сифати, фаръларнинг сони). 2-тоифада иккаласи бир хил бўлинади (Ибн Обидин, 6/794). */
const AEK = ["u", "t"], AR1 = /^(aka|opa|amaki|amma|toga|xola)([TOM])$/;
const arE = (k) => { const m = AR1.exec(k); return m ? ["aka", "amaki", "toga"].includes(m[1]) : AEK.includes(k); };
function ARH(txt) {
  const [a, t] = txt.split(" // "), err = (x) => { throw new Error(`завил арҳом: ${x}: ${txt}`); }, x = []; let j = null, jn = 0;
  a.split(",").map((s) => s.trim()).forEach((s) => {
    const [w, c] = s.split(/\s+/), n = +(c || 1);
    if (w === "er" || w === "xotin") { j = w; jn = n; return; }
    const p = w.split("=").map((y) => y.split(">")), S = p.map((q) => { const m = AR1.exec(q[0]), r = q.slice(1);
      if (!m) { const up = "ot".includes(q[0]); if (!q.every((k) => (up ? "ot" : "qu").includes(k))) err("занжир " + q);
        if (up) { if (q.indexOf("o") < 0 || q.lastIndexOf("t") < q.indexOf("o")) err("завил арҳом эмас " + q); return 2; }
        if (q.length < 2 || !q.slice(0, -1).includes("q")) err("завил арҳом эмас " + q); return 1; }
      if (!r.every((k) => "qu".includes(k))) err("занжир " + q);
      if (m[1] === "aka" || m[1] === "opa") { if (!r.length || (m[1] === "aka" && m[2] !== "M" && !r.includes("q"))) err("завил арҳом эмас " + q); return 3; }
      if (m[1] === "amaki" && m[2] !== "M" && !r.includes("q")) err("завил арҳом эмас " + q); return 4; });
    const e = arE(p[0][p[0].length - 1]); if (p.some((q) => arE(q[q.length - 1]) !== e || q.length !== p[0].length) || new Set(S).size > 1) err("занжирлар мос эмас");
    x.push({ id: x.length, n, e, p, s: S[0], no: null });
  });
  if (!x.length) err("қариндош йўқ");
  /* Келишилган саралаш: тоифа, даража, ворис фарзанди, 4-тоифада томон ичидаги куч */
  const on = () => x.filter((y) => !y.no), out = (f, no) => { const l = on(), b = l.filter((y) => !f(y)); if (b.length && b.length < l.length) b.forEach((y) => { y.no = no; }); };
  const sn = Math.min(...x.map((y) => y.s)), len = (y) => y.p[0].length, KU = { T: 0, O: 1, M: 2 }, ku = (q) => KU[AR1.exec(q[0])[2]];
  out((y) => y.s === sn, "sinf"); const d = Math.min(...on().map(len)); out((y) => len(y) === d, "daraja");
  const ota = (q) => q.slice(0, -1); /* занжирдаги бевосита ота ё она меросхўрми? */
  const vq = (q) => { const r = ota(q), z = r.slice(1); if (sn === 1) return r.slice(0, -1).every((k) => k === "u"); if (sn === 2) return false; const m = AR1.exec(q[0]); return r.length > 0 && ["aka", "amaki"].includes(m[1]) && m[2] !== "M" && z.every((k) => k === "u"); }, vor = (y) => y.p.some(vq);
  const tom = (q) => q[0] === "t" || /^am/.test(q[0]) ? "t" : "o"; /* ота томонми, она томонми (2- ва 4-тоифа) */
  if (sn === 1 || (sn === 3 && d > 2)) out(vor, "voris");
  let tr = sn === 2 || sn === 4 ? ["t", "o"].filter((z) => on().some((y) => y.p.some((q) => tom(q) === z))) : ["t"];
  /* 4-тоифа: ҳар томон ичида куч, кейин асабанинг фарзанди. Икки томондан қариндошнинг ҳар йўли алоҳида қаралади (pn — тўсилган йўллари) */
  if (sn === 4) for (const z of tr) { const l = on().flatMap((y) => y.p.filter((q) => tom(q) === z).map((q) => ({ y, q }))), tos = (w, no) => { const y = w.y; (y.pn = y.pn || []).push(w.q); if (y.pn.length === y.p.length) y.no = no; w.x = 1; };
    const k = Math.min(...l.map((w) => ku(w.q))); l.forEach((w) => { if (ku(w.q) > k) tos(w, "kuch"); }); const v = l.filter((w) => !w.x && vq(w.q)); if (d > 1 && v.length) l.forEach((w) => { if (!w.x && !vq(w.q)) tos(w, "asaba"); }); }
  const jf = j ? (j === "er" ? [1, 2] : [1, 4]) : null, R0 = jf ? fr(jf[1] - jf[0], jf[1]) : [1, 1], mul = (f, p, q) => fr(f[0] * p, f[1] * q);
  const ish = (yu) => {
    const u = {}, q = [], add = (i, f) => { u[i] = u[i] ? fadd(u[i], f) : f; }, L = on().flatMap((y) => y.p.filter((p) => !(y.pn || []).includes(p)).map((p) => ({ y, n: y.n, p }))), S = (l) => l.reduce((s, z) => s + z.n, 0);
    /* l — бир тоифа (гуруҳ), A — улуши, k — қайси бўғиндан қаралади */
    const bol = (l, A, k) => { const M = l.filter((z) => arE(z.p[k])), F = l.filter((z) => !arE(z.p[k])), end = k === d - 1;
      if (!end && (!M.length || !F.length)) return bol(l, A, k + 1);
      const m = S(M), f = S(F), W = 2 * m + f;
      if (end) { q.push({ t: "oxir", A, m, f, l }); l.forEach((z) => add(z.y.id, mul(A, (arE(z.p[k]) ? 2 : 1) * z.n, W))); return; }
      const a1 = mul(A, 2 * m, W), a2 = mul(A, f, W); q.push({ t: "bol", A, k: k + 1, m, f, a1, a2, l }); bol(M, a1, k + 1); bol(F, a2, k + 1); };
    if (sn === 3) {
      const g = (z) => z.p[0];
      if (yu) { const k = Math.min(...L.map((z) => ku(z.p))), l = L.filter((z) => ku(z.p) === k); q.push({ t: "kuch", k, hm: l.length === L.length, l }); bol(l, R0, d - 1); }
      else { const c = {}; L.forEach((z) => { c[g(z)] = (c[g(z)] || 0) + z.n; });
        const r = hisobA(c, 0, 1), sh = Object.fromEntries(r.rows.map((z) => [z.k, fr(z.s, r.jami)])); q.push({ t: "ukalar", c, r, sh, R0 });
        for (const k of ["akaT", "opaT", "akaO", "opaO"]) if (c[k] && sh[k][0]) bol(L.filter((z) => g(z) === k), mul(R0, ...sh[k]), 1);
        const l = L.filter((z) => /M$/.test(g(z))); if (l.length) { const A = ["akaM", "opaM"].reduce((s, k) => sh[k] ? fadd(s, sh[k]) : s, [0, 1]), Q = mul(R0, ...A); q.push({ t: "teng", A: Q, n: S(l), l }); l.forEach((z) => add(z.y.id, mul(Q, z.n, S(l)))); } }
    } else for (const z of tr) { const A = tr.length > 1 ? mul(R0, z === "t" ? 2 : 1, 3) : R0; if (tr.length > 1) q.push({ t: "tom", z, A }); const l = L.filter((w) => sn === 1 || tom(w.p) === z); bol(l, A, yu && sn !== 2 ? d - 1 : 0); }
    const B = {}; x.forEach((y) => { B[y.id] = u[y.id] ? mul(u[y.id], 1, y.n) : [0, 1]; }); const J = jf ? mul(jf, 1, jn) : null;
    const N = Object.values(B).reduce((s, f) => lcm(s, f[1]), J ? J[1] : 1); return { N, b: Object.fromEntries(Object.entries(B).map(([k, f]) => [k, f[0] * N / f[1]])), j: J ? J[0] * N / J[1] : 0, q };
  };
  const y = ish(1), m = ish(0);
  return { j, jn, jf, x, sn, d, tr, y, m, bir: y.N === m.N && x.every((z) => y.b[z.id] === m.b[z.id]), t };
}
/* Икки тақдир (12-боб): «тур: меросхўрлар | 1-тақдир | 2-тақдир // изоҳ». Тур: x хунсо (эркак | аёл), h ҳомила (ўғил | қиз), m мафқуд (тирик | ўлик, иккинчиси ёзилмайди).
   «-» — бу тақдирда ҳеч ким қўшилмайди. Хунсога кам чиққан тақдир олинади (ol: 0 | 1 | -1 фарқи йўқ), ҳомила ва мафқудда ҳар бирига ками берилиб, қолгани (mav) тўхтатилади.
   x: [{k, n, a, b, c — ўша тақдирдаги саҳм (Na, Nb, Nc дан), j — ҳозир, da, db, dc — мавқуфдан кейин қўшиладигани (T дан)}], q: қўшилган киши {a, b} */
const TQD = (txt) => {
  const [l, t] = txt.split(" // "), m = l.match(/^([xhm]): (.+)$/); if (!m) throw new Error("тақдир: " + txt);
  const [b, p, r] = m[2].split(" | "), y = m[1], h = VP(b), P = (z) => !z || z === "-" ? {} : VP(z), A = P(p), B = P(r);
  const qo = (q) => { const o = { ...h }; for (const k in q) o[k] = (o[k] || 0) + q[k]; return hisob(o); }, R = [qo(A), qo(B), y === "h" ? qo({}) : null], N = R.map((z) => z && z.jami);
  const bir = (z, k) => { const w = z && z.rows.find((v) => v.k === k); return w && w.s ? w.bir : 0; }, e = [A, B].map((q) => Object.keys(q)[0] || null);
  const T = lcm(N[0], N[1]), tc = !!N[2] && T % N[2] === 0, x = VRK.filter((k) => h[k]).map((k) => { const s = R.map((z) => bir(z, k)), u = s.map((v, i) => N[i] ? v * T / N[i] : 0), j = Math.min(u[0], u[1]); return { k, n: h[k], a: s[0], b: s[1], c: s[2], j, d: u.map((v) => v - j) }; });
  const q = [0, 1].map((i) => ({ k: e[i], n: e[i] ? [A, B][i][e[i]] : 0, b: bir(R[i], e[i]), u: bir(R[i], e[i]) * T / N[i] }));
  const mav = T - x.reduce((s, z) => s + z.j * z.n, 0), f = q[0].b * N[1] - q[1].b * N[0];
  return { y, t, h, A, B, R, N, T, tc, x, q, mav, ol: y !== "x" ? null : f < 0 ? 0 : f > 0 ? 1 : -1 };
};
/* ================= «Ҳисоблагич»даги алоҳида ҳолатлар: THJ, EHT, MNS ================= */
/* Тахоруж: c — { калит: нечтаси чиқди } → { r, c чиққан саҳм, q қолган саҳм, x: [{ k, n қолгани, bir }] } */
function THJ(h, c, zd) {
  const r = hisob(h, zd); if (!r) return null;
  const x = r.rows.map((y) => ({ k: y.k, n: y.n - Math.min(y.n, c[y.k] || 0), c: Math.min(y.n, c[y.k] || 0), bir: y.bir })), ch = x.reduce((s, y) => s + y.c * y.bir, 0);
  return { r, c: ch, q: r.jami - ch, x };
}
/* Ҳомила ва мафқуд: h — аниқ меросхўрлар, qs — тақдирлар, ҳар бирида қўшиладиган киши ([{ ugil: 1 }, { qiz: 1 }, {}]).
   Ҳар бирига ҳамма тақдирнинг энг ками берилади (j), қолгани тўхтатилади (mav). TQD дан фарқи — ўлик туғилиш ҳам ҳисобга киради: баъзан энг ками ўшанда чиқади (er, ona, opaT + ота бир ҳомила).
   x: [{ k, n, v: ҳар тақдирда биттасига (T дан), j, d: кейин қўшиладигани }], q: [{ k, u }] қўшилган киши, e: сони кўпайиб кетган калит */
function EHT(h, qs, zd) {
  const e = qs.flatMap((q) => Object.keys(q).filter((k) => (h[k] || 0) + q[k] > VR[k][3]))[0]; if (e) return { e };
  const R = qs.map((q) => { const o = { ...h }; for (const k in q) o[k] = (o[k] || 0) + q[k]; return hisob(o, zd); }), N = R.map((r) => r ? r.jami : 1), T = N.reduce(lcm, 1);
  const b = (i, k) => { const y = R[i] && R[i].rows.find((z) => z.k === k); return y ? y.bir * T / N[i] : 0; };
  const x = VRA.filter((k) => h[k]).map((k) => { const v = qs.map((_, i) => b(i, k)), j = Math.min(...v); return { k, n: h[k], v, j, d: v.map((y) => y - j) }; });
  return { R, N, T, x, q: qs.map((q, i) => { const k = Object.keys(q)[0] || null; return { k, u: k ? b(i, k) : 0 }; }), mav: T - x.reduce((s, y) => s + y.j * y.n, 0) };
}
/* Муносаха: ҳар киши алоҳида (MUN да гуруҳ билан). SHJ[марҳумнинг асосий марҳумга қариндошлиги][бошқасиники] → унга ким бўлади.
   ^ — асосий марҳум эркак бўлса; «а|б» — эркак|аёл; * — хотин бир нечта бўлса, номаълум; ? — номаълум, ўқувчидан сўралади; ёзилмагани — меросхўр эмас */
const shT = () => { const o = {}; return [o, (ds, s) => ds.split(" ").forEach((d) => { o[d] = o[d] || {}; s.split(" ").forEach((x) => { const i = x.indexOf(">"), a = i < 0 ? x : x.slice(0, i), k = i < 0 ? "" : x.slice(i + 1); a.split(",").forEach((y) => { o[d][y] = k || y; }); }); })]; };
const SHJ = (() => {
  const [o, t] = shT();
  t("ugil qiz", "er>ota xotin>ona* ugil>akaT* qiz>opaT* ota>bobo^ ona>buviT|buviO akaT>amakiT^ akaO>amakiO^ jiyanT>amakivT^ jiyanO>amakivO^ bobo>boboB^ buviO>buviTO|buviOO buviT>buviBB^ amakiT>oamakiT^ amakiO>oamakiO^ amakivT>oamakivT^ amakivO>oamakivO^");
  t("ugil", "nevaU,nevaQ>?"); t("qiz", "nevaU>jiyanT*");
  t("nevaU nevaQ", "nevaU,nevaQ>? er>bobo xotin>buviT* ugil>amakiT* ota>boboB^ ona>buviBB|buviTO akaT>oamakiT^ akaO>oamakiO^ jiyanT>oamakivT^ jiyanO>oamakivO^");
  t("er xotin", "ugil>ugil* qiz>qiz* nevaU>nevaU* nevaQ>nevaQ*");
  t("ota", "ugil>nevaU^ qiz>nevaQ^ akaT,akaO>ugil opaT,opaO>qiz ona>xotin bobo>ota buviT>ona jiyanT,jiyanO>nevaU amakiT>akaT amakiO>akaO amakivT>jiyanT amakivO>jiyanO nevaU>chevU^ nevaQ>chevQ^");
  t("ona", "ugil>nevaU^ qiz>nevaQ^ nevaU>chevU^ nevaQ>chevQ^ akaT,akaM>ugil opaT,opaM>qiz ota>er buviO>ona jiyanT>nevaU");
  t("bobo", "ota>ugil akaT,akaO>nevaU opaT,opaO>nevaQ amakiT,amakiO>ugil amakivT,amakivO>nevaU buviT>xotin");
  t("buviT", "ota>ugil akaT,akaO>nevaU opaT,opaO>nevaQ amakiT>ugil amakivT>nevaU bobo>er"); t("buviO", "ona>qiz");
  t("bobo buviT", "ugil>chevU^ qiz>chevQ^"); t("buviT", "jiyanT,jiyanO>chevU");
  t("akaT opaT", "akaT opaT akaO opaO akaM opaM ota ona bobo buviO buviT jiyanO amakiT amakiO amakivT amakivO ugil>jiyanT^"); t("akaT", "jiyanT>?"); t("opaT", "jiyanT");
  t("akaO opaO", "akaT>akaO opaT>opaO akaO,opaO>? ota bobo buviT amakiT amakiO amakivT amakivO ugil>jiyanO^ jiyanT>jiyanO jiyanO>?");
  t("akaM opaM", "akaT>akaM opaT>opaM akaM,opaM>? ona buviO");
  t("jiyanT jiyanO", "jiyanT,jiyanO,akaT,akaO>?");
  t("jiyanT", "ona>buviT buviT>buviBB buviO>buviTO"); t("jiyanO", "buviT>buviBB");
  t("amakiT", "amakiT>akaT amakiO>akaO amakivT>? amakivO>jiyanO bobo>ota buviT>ona akaT,akaO>jiyanT"); t("amakiO", "amakiT>akaO amakiO,amakivO>? amakivT>jiyanO bobo>ota akaT,akaO>jiyanO");
  t("amakivT amakivO", "amakivT,amakivO,amakiT,amakiO>?"); t("amakivT", "akaT,akaO>amakivT buviT"); t("amakivO", "akaT,akaO>amakivO");
  return o;
})();
/* Завил арҳомлиги (ARH занжири). Фақат марҳумнинг эр-хотиндан бошқа меросхўри чиқмаганда қаралади; SHJ да бори бу ерга етмайди */
const SHZ = (() => {
  const [o, t] = shT();
  t("ugil qiz", "akaT>togaT akaO>togaO akaM>amakiM|togaM opaT>ammaT|xolaT opaO>ammaO|xolaO opaM>ammaM|xolaM ota>o>t bobo>o>t>t buviT>o>t>o jiyanT>togaT>u jiyanO>togaO>u"); t("qiz", "nevaQ>akaT>q*");
  t("nevaU nevaQ", "qiz>ammaT* ota>t>o>t");
  t("ota ona", "ugil>q>u qiz>q>q nevaU>q>u>u nevaQ>q>u>q"); t("bobo buviT", "ugil>u>q>u qiz>u>q>q"); t("buviO", "akaT,akaM>q>u opaT,opaM>q>q ugil>q>u>u|q>q>u qiz>q>u>q|q>q>q jiyanT>q>u>u");
  t("akaT opaT", "ugil>opaT>u qiz>akaT>q|opaT>q nevaQ>akaT>u>q^"); t("akaO opaO", "ugil>opaO>u qiz>akaO>q|opaO>q nevaQ>akaO>u>q^"); t("akaM opaM", "ugil>akaM>u|opaM>u qiz>akaM>q|opaM>q jiyanT>akaM>u");
  t("jiyanT", "opaT>ammaT opaO>ammaO opaM>ammaM akaM>amakiM qiz>amakiT>q|ammaT>q"); t("jiyanO", "opaT>ammaO opaO>? qiz>amakiO>q|ammaO>q");
  t("amakiT", "opaT,opaO>akaT>q qiz>akaT>u>q^"); t("amakiO", "opaT,opaO>akaO>q qiz>akaO>u>q^"); t("amakivT", "opaT,opaO>amakiT>q"); t("amakivO", "opaT,opaO>amakiO>q");
  return o;
})();
/* Калитнинг (VR ёки занжир) энг кўп сони ва жинси */
const limK = (k) => VR[k] ? VR[k][3] : /^[ot>]+$/.test(k) ? 1 : 10, jinK = (k) => VR[k] ? VR[k][4] : +arE(k.split(">").pop());
/* MNS(h, [{ w: вафот этган киши id, r: { id: унга ким бўлади ("" — меросхўр эмас) }, y: { калит: янги меросхўрлар }, sp, x }], zd, ayol — биринчи марҳум аёл, ra — унинг завил арҳоми { занжир (икки йўллиси «a=b»): сони }, yu — Абу Юсуф қавли, бўлмаса Муҳаммадники)
   → { o: одамлар [{ id: "1.ugil.2", k, m: қайси марҳумдан кирди, s саҳм, v вафот этган навбати, rel: { марҳум: қариндошлиги } }], d: ҳар марҳум, T, U эгасиз саҳм, e }. d[i]: w (вафот этган), nz (кимлигини танлаш мумкин), tir (бошқа тириклар), g (улар унга ким, "?" — номаълум), c, r, N ўз масаласи, q қўлидаги, g0 муштарак, z кўпайтма, v бир саҳмга, T0 → T, A (завил арҳом ечими).
   e: "kim" — вафот этгани танланмаган, "sor" — кимлиги номаълум, "yoq" — меросхўри йўқ, "kop" — сони кўп (ek), "katta" — сон жуда катта.
   q (BRG дан): ch тахоруж, sp қўшимча одамлар (ҳомила, бедарак), x хунсолар [[эркак, аёл, сони]], juft икки томондан қариндошлар [[a, b]] (иккинчиси битта одамга жамланади), yum — улуши йўқ марҳум ташлаб кетилади. l[i].sp ва l[i].x — кейинги марҳумнинг ўзиники.
   Хунсолар: бир турдагиси — битта гуруҳ (xg). Ҳаммаси аёл деб олинади («الخَناثى إناث», «Мабсут» 30/95, Ҳиндия 6/458), эркаклиги камроқ берган гуруҳ эркак деб олинади («Ҳидоя» 4/548); ўзгариш қолмагунча такрорланади. */
function MNS(h, l, zd, ayol, ra, yu, q) {
  q = q || {}; const uz = (k) => !VR[k] || VR[k][5], ej = (k) => k === "er" || k === "xotin", bir1 = (k) => k.split("=")[0], kam = (a, b) => a[0] * b[1] < b[0] * a[1];
  const o = [], d = [], jin = {}; let T = 1, U = 0;
  const taxmin = (w, p, J) => { for (const m in w.rel) if (p.rel[m]) { let k = (J[w.rel[m]] || {})[p.rel[m]]; if (!k) { if (uz(w.rel[m]) || uz(p.rel[m])) return "?"; continue; } if (k.endsWith("^")) { if (!jin[m]) continue; k = k.slice(0, -1); } if (k.includes("|")) k = k.split("|")[jin[m] ? 0 : 1]; if (k.endsWith("*")) k = o.filter((y) => y.rel && y.rel[m] === "xotin").length > 1 ? "?" : k.slice(0, -1); return k; } return ""; };
  /* Хунсонинг эркак ёки аёл ҳоли: қариндошлиги ҳар бирида ўзиники */
  const hol = (p, v) => p.rx ? { id: p.id + v, k: p.xk[v], m: p.m, s: p.s, tg: "x", xg: p.xg, xv: v, rel: p.rx[v], asl: p } : p;
  for (const [i, x] of [null, ...l].entries()) {
    const m = i + 1, tir = o.filter((p) => !p.v), w0 = i ? tir.find((p) => p.id === x.w) : null, w = w0 && w0.s ? w0 : null, D = { m, w: w && { ...w }, nz: tir.filter((p) => p.s && !p.tg).map((p) => ({ ...p })), tir: tir.filter((p) => p !== w0).flatMap((p) => p.rx ? ["e", "a"].map((v) => hol(p, v)) : [{ ...p }]), g: {}, T0: T };
    d.push(D); if (i && !w) { if (q.yum) { D.yum = 1; if (w0) w0.v = m; continue; } D.e = "kim"; break; }
    jin[m] = D.jn = i ? jinK(w.k) : ayol || h.er ? 0 : 1;
    const yn = i ? x.y || {} : { ...h, ...ra }, yo = (k) => k === (D.jn ? "er" : "xotin"), ay = (p) => x.r ? x.r[p.id] : null, ysp = (i ? x : q).sp || [], yx = (i ? x : q).x || [], xo = {};
    const gr = [...new Set([...tir.filter((p) => p.rx && p !== w).map((p) => p.xg), ...yx.map((z) => `${m}.${z[0]}`)])];
    /* st — ҳар хунсо гуруҳининг ҳоли. Шу ҳолдаги меросхўрлар ва ечими */
    const qur = (st) => {
      const kl = gr.map((g) => st[g]).join(""); if (xo[kl]) return xo[kl];
      const Q = xo[kl] = { c: {}, old: [], y: {} }, c = Q.c, za = [], qo = (p, k) => { c[k] = (c[k] || 0) + 1; Q.old.push([p, k]); }, qz = (p, k) => { if (k) VR[k] ? qo(p, k) : za.push([p, k]); }, ls = tir.filter((p) => p !== w).map((p) => hol(p, st[p.xg]));
      if (i) for (const p of ls) { const a = ay(p), k = D.g[p.id] = a != null ? a : taxmin(w, p, SHJ); if (k !== "?" && !yo(k)) qz(p, k); }
      for (const z of ysp) qz({ ...z, m, s: 0, rel: {}, yn: 1 }, z.k); for (const z of yx) { const g = `${m}.${z[0]}`; for (let j = 0; j < z[2]; j++) qz({ tg: "x", xg: g, xn: 1 }, z[st[g] === "e" ? 0 : 1]); }
      const yq = (k) => { Q.y[k] = yn[k]; c[k] = (c[k] || 0) + yn[k]; }, zy = Object.keys(yn).filter((k) => !VR[k] && yn[k] > 0); for (const k of VRA) if (yn[k] > 0 && !(i && yo(k))) yq(k);
      const sor = () => ls.some((p) => D.g[p.id] === "?");
      /* Завил арҳом: эр-хотиндан бошқа меросхўр бўлмаса */
      if (Object.keys(c).some((k) => !ej(k))) { if (za.length + zy.length) { Q.zt = true; Q.tq = [za, zy]; } }
      else if (!sor()) { if (i) for (const p of ls) if (!D.g[p.id] && ay(p) == null) { const k = D.g[p.id] = taxmin(w, p, SHZ); if (k && k !== "?") za.push([p, k]); } za.forEach((z) => qo(...z)); zy.forEach(yq); }
      Q.ek = Object.keys(c).find((k) => c[k] > limK(k)); Q.e = Q.ek ? "kop" : sor() ? "sor" : !Object.keys(c).length ? "yoq" : null; if (Q.e) return Q;
      if (Object.keys(c).some((k) => !VR[k])) { const R = Q.A = ARH(Object.entries(c).map(([k, n]) => `${k} ${n}`).join(", ")), Y = yu ? R.y : R.m, ro = (k, n, bir) => ({ k, n, bir, s: bir * n }); Q.r = { jami: Y.N, tur: "arhom", rows: [...(R.j ? [ro(R.j, R.jn, Y.j)] : []), ...R.x.map((z) => ro(z.p.map((u) => u.join(">")).join("="), z.n, Y.b[z.id]))] }; }
      else Q.r = hisob(c, zd);
      Q.bir = Object.fromEntries(Q.r.rows.map((a) => [a.k, a.bir])); const ul = (p, k) => fr(Q.bir[k], Q.r.jami);
      Q.xu = {}; for (const g of gr) { const b = Q.old.filter(([p]) => p.xg === g); Q.xu[g] = b.reduce((s, z) => fadd(s, ul(...z)), [0, 1]); }
      Q.ul = (g) => JSON.stringify([...Q.old.filter(([p]) => p.xg !== g).map(([p, k]) => [p.asl ? p.asl.id : p.id || p.xg, ul(p, k)]), ...Object.keys(Q.y).map((k) => [k, ul(0, k)])].sort());
      return Q;
    };
    const hm = (v) => Object.fromEntries(gr.map((g) => [g, v])), st = hm("a"); let bad = gr.length ? [qur(hm("e")), qur(st)].find((Q) => Q.e === "sor") : null, oz = gr.length > 0;
    for (let n = 0; oz && !bad && n < 2 * gr.length + 2; n++) { oz = false; for (const g of gr) { const A = qur({ ...st, [g]: "e" }), B = qur({ ...st, [g]: "a" }); bad = [A, B].find((Q) => Q.e); if (bad) break; const v = kam(A.xu[g], B.xu[g]) ? "e" : kam(B.xu[g], A.xu[g]) ? "a" : st[g]; /* баробар бўлса, ҳоли ўзгармайди */ if (v !== st[g]) { st[g] = v; oz = true; } } }
    /* Баробар гуруҳ — аёл, агар шунда бошқа гуруҳларнинг ками ўзгариб қолмаса */
    if (!bad && !oz) for (const g of gr) if (st[g] === "e") { const s2 = { ...st, [g]: "a" }; if (gr.every((x) => { const A = qur({ ...s2, [x]: "e" }), B = qur({ ...s2, [x]: "a" }); return !A.e && !B.e && !(s2[x] === "e" ? kam(B.xu[x], A.xu[x]) : kam(A.xu[x], B.xu[x])); })) st[g] = "a"; }
    const Q = bad || qur(st); if (!bad && !Q.e && gr.length) { D.xd = oz; D.xq = gr.map((g) => { const A = qur({ ...st, [g]: "e" }), B = qur({ ...st, [g]: "a" }), a = A.xu[g], b = B.xu[g], t = !kam(a, b) && !kam(b, a), [gm, k] = g.split("."); return A.e || B.e || ![A, B].some((z) => z.old.some(([p]) => p.xg === g)) ? null : { g, m: +gm, k, n: Math.max(...[A, B].map((z) => z.old.filter(([p]) => p.xg === g).length)), e: a, a: b, v: st[g], teng: t, fq: t && A.ul(g) !== B.ul(g) }; }).filter(Boolean); }
    D.c = Q.c; D.ek = Q.ek; D.zt = !!Q.zt;
    if (Q.e === "yoq" && q.yum) { D.yum = i ? 2 : 1; if (i) { U += w.s; w.s = 0; w.v = m; } else T = D.T = U = 1; continue; } /* бу ҳолда меросхўр йўқ: улуши эгасиз */
    if (Q.e) { D.e = Q.e; break; }
    D.A = Q.A; const r = D.r = Q.r, bir = Q.bir, N = D.N = r.jami, qo = D.q = w ? w.s : 0, g = D.g0 = w ? gcd(qo, N) : 1, z = D.z = w ? N / g : 1, v = D.v = w ? qo / g : 1, T1 = w ? T * z : N;
    if (!Number.isSafeInteger(T1 * 10)) { D.e = "katta"; break; }
    T = D.T = T1; U *= z; o.forEach((p) => { p.s *= z; }); if (w) { w.v = m; w.s = 0; }
    for (const P of Object.values(xo)) for (const [p, k] of P.old) if (p.asl) p.rel[m] = k;
    for (const [p, k] of Q.old) if (p.asl) p.asl.s += bir[k] * v; else if (p.yn) { const { yn: _, ...u } = p; o.push({ ...u, s: bir[k] * v, rel: { [m]: bir1(k) } }); } else if (!p.xn) { p.s += bir[k] * v; p.rel[m] = bir1(k); }
    for (const e of yx) { const xg = `${m}.${e[0]}`, k = e[st[xg] === "e" ? 0 : 1]; for (let j = 1; j <= e[2]; j++) o.push({ id: `${xg}.x${j > 1 ? j : ""}`, k: e[0], m, tg: "x", xg, s: k && Q.old.some(([p]) => p.xg === xg) ? bir[k] * v : 0, xk: { e: e[0], a: e[1] }, rx: { e: { [m]: e[0] }, a: { [m]: e[1] } } }); }
    for (const k in Q.y) for (let j = 1; j <= Q.y[k]; j++) o.push({ id: `${m}.${k}.${j}`, k, m, s: bir[k] * v, rel: { [m]: bir1(k) } });
    /* Тўсилган завил арҳом ҳам рўйхатда қолади (улуши 0): бошқа ҳолда ёки кейинги марҳумдан мерос олиши мумкин */
    if (q.yum && Q.tq) { for (const [p, k] of Q.tq[0]) if (p.yn) { const { yn: _, ...u } = p; o.push({ ...u, s: 0, rel: { [m]: bir1(k) } }); } else if (!p.tg) p.rel[m] = bir1(k); for (const k of Q.tq[1]) for (let j = 1; j <= yn[k]; j++) o.push({ id: `${m}.${k}.${j}`, k, m, s: 0, rel: { [m]: bir1(k) } }); }
    U += (N - r.rows.reduce((s, a) => s + a.s, 0)) * v;
    /* Икки томондан қариндош: иккинчи қаторидаги улуши ўзига қўшилади (гуруҳнинг охирги кишиси) */
    if (!i) { const oxr = (k) => o.filter((p) => p.k === k && !p.tg && !p.jf && !p.jo).pop(); for (const [a, b] of q.juft || []) { const A = oxr(a), B = oxr(b); if (A) { A.jf = b; if (B) { A.s += B.s; B.jo = 1; } } } for (let j = o.length; j--;) if (o[j].jo) o.splice(j, 1); }
    /* Тахоруж: чиққанларнинг саҳми айирилади, улар тирик қолади (кейинги марҳумга меросхўр бўлиши мумкин) */
    if (!i && q.ch) { let c = 0; o.forEach((p) => { if (!p.tg && +p.id.split(".")[2] <= (q.ch[p.k] || 0)) { c += p.s; p.s = 0; p.tx = 1; } }); D.ch = fr(c, N); D.chN = c; T = D.T = N - c; if (!T) { D.bosh = 1; T = D.T = U = 1; } }
  }
  return { o, d, T, U, e: d[d.length - 1].e || null };
}
/* Алоҳида ҳолатлар бирга ва бир нечтадан. q: { ch: тахоруж { калит: сони }, h: ҳомила [[ўғил, қиз, нечта бола]], m: бедарак { калит: сони } (h ёки ra да ҳам саналган), x: хунсо [[эркак, аёл, сони]], l: муносаха [{ w, r, y, h, m, x — ўша марҳумнинг ўзиники }], zd, ayol, yu, ra, juft }.
   Ҳар ҳомила (ўғил, қиз, ўлик) ва ҳар гуруҳ бедарак (нечтаси тирик) ҳолларининг кўпайтмаси (HOL тагача) MNS билан алоҳида ечилади, хунсога ҳар масалада ками. Ҳар кишига ҳамма ҳолнинг энг ками (j), қолгани тўхтатилади (mav).
   → { sc: [{ h: [{ t "h"|"m", m, k, n, u, q, o | tir }], R }], T, x: [{ id, k, m, tg, v: ҳар ҳолда, j }], q: ҳомила ва бедарак [{ id, k, tg, v }], U: ҳар ҳолда эгасиз, mav, e, o, d — MNS даги каби, ҳамма ҳолнинг йиғиндиси (танлов саҳифаси учун) } */
const HOL = 96;
function BRG(h, q) {
  const l = q.l || [], uz = [], id = (m, k, t, j) => `${m}.${k}.${t}${j ? j + 1 : ""}`;
  [q, ...l].forEach((z, i) => { const m = i + 1; for (const [a, b, n] of z.h || []) { const w = []; for (let u = n; u >= 0; u--) for (let g = n - u; g >= 0; g--) w.push({ t: "h", m, k: a, kq: b, n, u, q: g, o: n - u - g }); uz.push(w); }
    for (const k in z.m || {}) if (z.m[k] > 0) uz.push(Array.from({ length: z.m[k] + 1 }, (_, j) => ({ t: "m", m, k, n: z.m[k], tir: z.m[k] - j }))); });
  if (uz.reduce((s, w) => s * w.length, 1) > HOL) return { sc: [], o: [], d: [{ m: 1, e: "hol", nz: [], tir: [], g: {} }], e: "hol" };
  const ayr = (b, m) => { const c = { ...b }; for (const k in m || {}) if (c[k] && !((c[k] -= m[k]) > 0)) delete c[k]; return c; };
  const h1 = ayr(h, q.m), ra = ayr(q.ra, q.m), ch = {}; for (const k in q.ch || {}) { const n = h1[k] || ra[k]; if (n && q.ch[k] > 0) ch[k] = Math.min(n, q.ch[k]); }
  const sc = uz.reduce((s, w) => s.flatMap((a) => w.map((b) => [...a, b])), [[]]).map((hl) => {
    const sp = (m) => hl.filter((z) => z.m === m).flatMap((z) => z.t === "m" ? Array.from({ length: z.tir }, (_, j) => ({ id: id(m, z.k, "m", j), k: z.k, tg: "m" })) : [...Array.from({ length: z.u }, (_, j) => ({ id: id(m, z.k, "h", j), k: z.k, tg: "h" })), ...(z.kq ? Array.from({ length: z.q }, (_, j) => ({ id: id(m, z.kq, "h", j), k: z.kq, tg: "h" })) : [])]);
    return { h: hl, R: MNS(h1, l.map((z, i) => ({ ...z, y: ayr(z.y, z.m), sp: sp(i + 2) })), q.zd, q.ayol || h.er, ra, q.yu, { ch: q.ch ? ch : null, sp: sp(1), x: q.x, juft: q.juft, yum: 1 }) };
  });
  const uni = (ls) => { const o = new Map(); ls.flat().forEach((p) => { const a = o.get(p.id); if (!a) o.set(p.id, { ...p }); else { a.s = Math.max(a.s, p.s); if (p.v) a.v = p.v; } }); return [...o.values()]; }, d = []; let e = null;
  for (let i = 0; i <= l.length && !e; i++) {
    const ds = sc.map((z) => z.R.d[i]), bor = ds.filter((D) => !D.yum), x = l[i - 1], nz = uni(ds.map((D) => D.nz)), w = i ? nz.find((p) => p.id === x.w) || null : null, E = bor.find((D) => D.e), b2 = ds.filter((D) => D.yum !== 1);
    d.push({ ...(E || bor.find((D) => D.r) || b2[0] || ds[0]), w, nz, tir: uni(b2.map((D) => D.tir)), g: Object.assign({}, ...ds.map((D) => D.g)), zt: bor.some((D) => D.zt), A: (bor.find((D) => D.A) || {}).A, e: e = i && !w ? "kim" : E ? E.e : i && b2.length && !bor.length ? "yoq" : null });
  }
  const o = uni(sc.map((z) => z.R.o)); if (e) return { sc, o, d, e };
  const T = sc.reduce((a, z) => a && Number.isSafeInteger(lcm(a, z.R.T) * 10) ? lcm(a, z.R.T) : 0, 1); if (!T) { d[d.length - 1].e = "katta"; return { sc, o, d, e: "katta" }; }
  const ul = (id) => sc.map(({ R }) => { const p = R.o.find((y) => y.id === id); return p ? p.s * T / R.T : 0; }), all = o.filter((p) => !p.v).map((p) => ({ id: p.id, k: p.k, m: p.m, tg: p.tg, tx: p.tx, jf: p.jf, v: ul(p.id) }));
  const x = all.filter((p) => p.tg !== "h" && p.tg !== "m").map((p) => ({ ...p, j: Math.min(...p.v) }));
  return { sc, o, d, e, T, x, q: all.filter((p) => p.tg === "h" || p.tg === "m"), U: sc.map(({ R }) => R.U * T / R.T), mav: T - x.reduce((s, p) => s + p.j, 0) };
}
if (typeof module !== "undefined") module.exports = { VR, VRA, VRK, hisob, VP, MP, MUN, ARH, TQD, THJ, EHT, MNS, BRG, SHJ, SHZ, limK, jinK, gcd, lcm, fr, fadd };
