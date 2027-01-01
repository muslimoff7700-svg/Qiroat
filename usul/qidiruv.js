/* Қидирув ядроси: браузерда ҳам (usul/app.js), матн тайёрлашда ҳам (tools/usul.js) айнан шу файл ишлайди.
   Бу ерда бирор қоида ўзгарса, `node tools/usul.js --matn` ни қайта ишлат: индекс (usul/q/) шу қоидалар билан ясалган. */
(function (G) {
  const HAR = /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g;
  const TOK = /[\u0621-\u063a\u0641-\u064a\u0671\u0610-\u061a\u064b-\u065f\u0670\u0640\u06d6-\u06ed]+/g;
  /* ёзувни бирлаштириш: ҳаракатсиз, ҳамзасиз алиф, ى = ي, ة = ه */
  const norm = (s) => s.replace(HAR, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي");
  /* ال ва унга қўшилган ҳарфлар: والـ، فالـ، بالـ، كالـ، للـ */
  const base = (w) => { const m = /^(?:[وف]?(?:[بك]?ال|لل))(.{2,})$/.exec(w); return m ? m[1] : w; };
  /* сўзнинг олди (و ف ب ل ك) ва охиридаги (ه ها هم هما) қўшимчасиз шакллари, ўзи билан */
  const vars = (b) => {
    const o = [b], p = /^[وفبلك](.{3,})$/.exec(b); if (p) o.push(p[1]);
    for (const x of o.slice()) { const s = /^(.{2,}?)(?:هما|ها|هم|ه)$/.exec(x); if (s && s[1].length > 1) { o.push(s[1]); if (/ت$/.test(s[1])) o.push(s[1].slice(0, -1) + "ه"); } }
    return o;
  };
  const STOP = new Set(("من في علي الي عن ان انه لا ما هذا هذه ذلك هو هي او ثم قد كان يكون لم لو كما به له فيه عليه منه التي الذي وهو وهي ولا فلا وان فان بان لان لانه حتي اذا وقد فقد كل غير بين قال وقال يقال قوله اي وما كانت تكون عند بعد قبل مع ايضا الا انما اما بل ولو لكن هل انها فيها منها عليها بها لها اليه عنه وكذا كذا وكذلك كذلك تعالي الله").split(" "));
  const words = (s) => (s.match(TOK) || []).map((x) => base(norm(x))).filter(Boolean);
  const key = (b) => b.slice(0, 2);                       /* индекс файли: биринчи икки ҳарф */
  const fname = (k) => [...k].map((c) => c.charCodeAt(0).toString(16)).join("");
  /* матндан ибора излаш: q — сўзлар рўйхати (base), ораси кўпи билан gap сўз. [[бошланиши, охири], …] — матндаги ўрни */
  function toks(t) { const o = []; let m; TOK.lastIndex = 0; while ((m = TOK.exec(t))) o.push([m.index, m.index + m[0].length, vars(base(norm(m[0])))]); return o; }
  function find(T, q, gap) {
    const o = [];
    for (let i = 0; i < T.length; i++) { if (!T[i][2].includes(q[0])) continue; let j = i, ok = true;
      for (let k = 1; k < q.length && ok; k++) { let f = -1; for (let d = 1; d <= gap + 1; d++) if (T[j + d] && T[j + d][2].includes(q[k])) { f = j + d; break; } if (f < 0) ok = false; else j = f; }
      if (ok) { o.push([T[i][0], T[j][1], i, j]); i = j; } }
    return o;
  }
  /* ҳамма сўз бирга келган энг тор жой (тартибсиз): [узунлиги, бошланиши] */
  function near(T, q) {
    const last = q.map(() => -1); let best = [1e9, 0];
    T.forEach((t, i) => { q.forEach((w, k) => { if (t[2].includes(w)) last[k] = i; }); const lo = Math.min(...last); if (lo >= 0 && i - lo < best[0]) best = [i - lo, T[lo][0]]; });
    return best;
  }
  /* ўзбекча ва русча қидирув: ёзувдаги фарқлар олиб ташланади; лотин → кирилл */
  const L2C = [["sh", "ш"], ["ş", "ш"], ["ch", "ч"], ["ç", "ч"], ["yo", "ё"], ["yu", "ю"], ["ya", "я"], ["ye", "е"], ["ts", "ц"]], L1 = { a: "а", b: "б", v: "в", g: "г", ğ: "г", d: "д", e: "е", j: "ж", z: "з", i: "и", y: "й", k: "к", l: "л", m: "м", n: "н", o: "о", ö: "у", p: "п", r: "р", s: "с", t: "т", u: "у", f: "ф", x: "х", q: "к", h: "х", c: "с", w: "в" };
  const cyr = (s) => { s = s.toLowerCase().replace(/[o][ʻʼ'‘’`]/g, "у").replace(/g[ʻʼ'‘’`]/g, "г"); if (/[a-zğşçö]/.test(s)) { for (const [a, b] of L2C) s = s.split(a).join(b); s = s.replace(/[a-zğö]/g, (c) => L1[c] || c); }
    return s.replace(/[ʻʼ'‘’`ъь]/g, "").replace(/ҳ/g, "х").replace(/қ/g, "к").replace(/ғ/g, "г").replace(/ў/g, "у").replace(/ё/g, "е").replace(/э/g, "е").replace(/й/g, "и").replace(/[^а-я0-9]+/g, " ").trim(); };
  /* дуо белгилари (ярим шрифтда йўқ): матнда белги, кўрсатишда сўз билан */
  const LIG = { "﵀": "رحمه الله", "﵁": "رضي الله عنه", "﵂": "رضي الله عنها", "﵃": "رضي الله عنهم", "﵄": "رضي الله عنهما", "﵅": "رضي الله عنهن", "﵇": "عليه السلام", "﵈": "عليهم السلام", "﵉": "عليهما السلام", "﵊": "عليه الصلاة والسلام", "﵌": "صلى الله عليه وآله وسلم", "﵍": "عليها السلام", "﵎": "تبارك وتعالى", "﵏": "رحمهم الله", "﷿": "عز وجل", "﷾": "سبحانه وتعالى" };
  const lig = (s) => s.replace(/[\ufd40-\ufd4f\ufdfe\ufdff]/g, (c) => LIG[c] || c);
  const api = { lig, norm, base, vars, STOP, words, key, fname, toks, find, near, cyr };
  if (typeof module !== "undefined") module.exports = api; else G.QD = api;
})(this);
