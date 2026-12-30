#!/usr/bin/env node
/* «Қуръонда неча марта» маълумотини ясовчи.  node tools/quron.js [--rev]
   Натижа (қўлда таҳрир қилинмайди):
     quron/x.js — саноқлар ва иловадаги сўз → Қуръондаги сўз боғланиши (илова очилгандан кейин юкланади);
     quron/t.js — оятлар матни ва ҳар сўзнинг ўринлари (фақат тугма босилганда юкланади).
   Манбалар (биринчи марта юкланиб, вақтинчалик папкада туради):
     матн — quran.com (усмоний, Ҳафс), сўзма-сўз морфология — Quranic Arabic Corpus нинг mustafa0x/quran-morphology нусхаси.
   Иловадаги сўзлар рўйхати Playwright билан илованинг ўзидан олинади: data.js, наҳв ёки сарф ўзгарса, шу скриптни қайта ишлат.
   --rev — шубҳали мосликларни чиқаради. Хато чиқса, пастдаги DROP / MAP / SPLIT / MERGE га ёз. */
const fs = require("fs"), path = require("path"), os = require("os"), ROOT = path.join(__dirname, ".."), REV = process.argv.includes("--rev");
const TMP = path.join(os.tmpdir(), "qiroat-quron"), OUT = path.join(ROOT, "quron");
const SRC = { "morph.txt": "https://raw.githubusercontent.com/mustafa0x/quran-morphology/master/quran-morphology.txt", "text.json": "https://api.quran.com/api/v4/quran/verses/uthmani" };

/* ---- Меъёрий ёзув ---- */
const H = "\u064B-\u0652";
const N = (s, keep) => { s = s.replace(/ًى$/, "َى").replace(/ى(?=[\u064B-\u0652].)/g, "ي").replace(/ـ|[\u06D6-\u06ED]/g, "").replace(/[ٰ]/g, "ا").replace(/ٱ/g, "ا").replace(/آ/g, "ءا").replace(/^ا[َُِ]/, "ا").replace(/[أإؤئ]/g, "ء").replace(/ْ/g, "").replace(/([ًٌٍَُِ])ّ/g, "ّ$1")
  .replace(/َ([اىة])/g, "$1").replace(/اا+/g, "ا").replace(/ِي(?![ًٌٍَُِّ])/g, "ي").replace(/ُو(?![ًٌٍَُِّ])/g, "و");
  return keep ? s : s.replace(/ًا$/, "").replace(/[ًٌٍَُِ]+$/, ""); };
const N0 = (s) => N(s.replace(/([^\u064B-\u0650])ٰ/g, "$1َ").replace(/ٰ/g, "")).replace(/ى$/, "ي");               /* ханжар алифисиз: هَٰذَا = هَذَا */
const NZ = (s) => N(s.replace(/[\u06D6-\u06EDٰٓ]/g, "").replace(/ى(?=[َُِ]?$)/, "ي").replace(/ِيَ$/, "ِي").replace(/لَآ/g, "لَا").replace(/^(.)ّ/, "$1").replace(/^لَّا/, "لَا"), 1).replace(/ًا$/, "َن").replace(/(?<!أَنت|ءَنت)[َُِ]$/, "");
const so = (s) => s.replace(/([\u064B-\u0650])\u0651/g, "\u0651$1");
const NW = (s) => N(so(s).replace(/^الْ(?=.{2})/, "").replace(/^ال(.)ّ/, "$1").replace(/^اَلْ?(?=.{2})/, ""));  /* ال сиз */
const rn = (s) => (s || "").replace(/[\s،]/g, "").replace(/[أإآؤئء]/g, "ء").replace(/ا$/, "و"), rw = (r) => rn(r).replace(/و/g, "ي");

/* ---- Ишора, мавсул, алоҳида замир: ўзаги йўқ, шунинг учун шакллари битта оилага йиғилади (илдизи "@…"; иловада «Шакллари» бўлими).
   Манбадаги белгиларидан аниқланади (ёзувидан эмас: لِلَّذِينَ, بِٱلَّذِينَ, لَهُمْ адаштиради). Код: жинс m/f + сон s/d/p; шахс олдида 1/2/3; «>» дан кейин — كَ нинг мухотаби; иккинчиси — Қуръонда келмаган, лекин иловада бор шакллар ---- */
const FAM = { "@ishq": ["هَذَا ms,هَذِهِ fs,هَذَانِ md,هَاتَانِ fd,هَؤُلَاءِ p,ذَا ms,أُولَاءِ p", "هَاتَا,هَذِي"], "@ishb": ["ذَلِكَ ms,ذَلِكِ ms>fs,ذَلِكُمَا ms>d,ذَلِكُمْ ms>mp,ذَلِكُنَّ ms>fp,تِلْكَ fs,تِلْكُمَا fs>d,تِلْكُمْ fs>mp,ذَانِكَ md,أُولَئِكَ p,أُولَئِكُمْ p>mp", "ذَاكَ,هَاتِيكَ,تَانِكَ,كَذَاكَ"],
  "@ishm": ["هَاهُنَا -,هُنَالِكَ -", "هُنَا,هُنَاكَ,هَهُنَا"], "@mws": ["الَّذِي ms,الَّتِي fs,اللَّذَانِ md,الَّذِينَ mp,اللَّاتِي fp,اللَّائِي fp", "اللَّتَانِ,اللَّوَاتِي"], "@ayy": ["أَيُّهَا m,أَيَّتُهَا f", ""],
  "@dmr": ["هُوَ 3ms,هِيَ 3fs,هُمَا 3d,هُمْ 3mp,هُنَّ 3fp,أَنْتَ 2ms,أَنْتُمَا 2d,أَنْتُمْ 2mp,أَنَا 1s,نَحْنُ 1p", "أَنْتِ,أَنْتُنَّ"], "@iyy": ["إِيَّاهُ 3ms,إِيَّاهُمْ 3mp,إِيَّاكَ 2ms,إِيَّاكُمْ 2mp,إِيَّايَ 1s,إِيَّانَا 1p", "إِيَّاهَا,إِيَّاهُمَا,إِيَّاهُنَّ,إِيَّاكِ,إِيَّاكُمَا,إِيَّاكُنَّ"] };
const wid = (w) => "W|" + (/كِ$/.test(w) && !/^كَذَ/.test(w) ? NZ(w) + "ِ" : NZ(w)), FMI = {}, FMX = {}; for (const f in FAM) { FAM[f][0].split(",").forEach((x) => { const [w, c] = x.split(" "); FMI[wid(w)] = [f, w, c]; }); FAM[f][1].split(",").forEach((w) => { if (w) FMX[wid(w)] = f; }); }
[["هَذَيْنِ", "هَذَانِ"], ["هَاتَيْنِ", "هَاتَانِ"], ["اللَّذَيْنِ", "اللَّذَانِ"], ["مَنِ", ""]].forEach(([a, b]) => { FMX[wid(a)] = b && wid(b); }); FMX[wid("اللَّتَيْنِ")] = "@mws";
/* Токендаги бўлаклардан шу шаклнинг номи */
const fmOf = (a) => { const g = (s) => ([...s.t].find((x) => /^[123]?[MF]?[SDP]$/.test(x)) || ""), i = a.findIndex((s) => s.t.has("DEM") || s.t.has("REL") && /^ال/.test(s.lem) || s.lem === "هُنالِك"), pr = (n) => a.slice(0, n);
  if (i >= 0) { const s = a[i], x = g(s), p = a[i - 1], ha = p && p.t.has("ATT"), ad = a.slice(i + 1).find((y) => y.t.has("ADDR"));
    if (s.lem === "هُنالِك") return "هُنَالِكَ"; if (s.lem === "هُنا") return "هَاهُنَا"; if (s.t.has("REL")) return { MS: "الَّذِي", FS: "الَّتِي", MD: "اللَّذَانِ", MP: "الَّذِينَ", FP: /ت/.test(s.w) ? "اللَّاتِي" : "اللَّائِي" }[x];
    if (ha) return { MS: "هَذَا", FS: "هَذِهِ", MD: "هَذَانِ", FD: "هَاتَانِ", P: "هَؤُلَاءِ" }[x]; if (p && i > 1 && a[i - 2].t.has("ATT")) return null;   /* هَكَذَا */
    if (!ad) return x === "P" ? "أُولَاءِ" : "ذَا"; const e = ["MP", "D", "FP", "F", "M"].find((y) => ad.t.has(y)); return ({ MS: "ذَلِ", FS: "تِلْ", MD: "ذَانِ", P: "أُولَئِ" }[x]) + { M: "كَ", F: "كِ", D: "كُمَا", MP: "كُمْ", FP: "كُنَّ" }[e]; }
  const y = a.findIndex((s) => s.lem === "أَيّ"); if (y >= 0) return a[y + 1] && a[y + 1].t.has("ATT") ? (/ت/.test(a[y].w) ? "أَيَّتُهَا" : "أَيُّهَا") : null;
  const j = a.findIndex((s) => s.t.has("PRON") && !s.t.has("SUFF")); if (j < 0 || pr(j).some((s) => !s.t.has("PREF") || s.t.has("P"))) return null;   /* لَهُمْ, بِهِ: уланган замир */
  const x = g(a[j]); return /إِيّا/.test(a[j].lem) ? { "3MS": "إِيَّاهُ", "3MP": "إِيَّاهُمْ", "2MS": "إِيَّاكَ", "2MP": "إِيَّاكُمْ", "1S": "إِيَّايَ", "1P": "إِيَّانَا" }[x] : { "3MS": "هُوَ", "3FS": "هِيَ", "3D": "هُمَا", "3MP": "هُمْ", "3FP": "هُنَّ", "2MS": "أَنْتَ", "2D": "أَنْتُمَا", "2MP": "أَنْتُمْ", "1S": "أَنَا", "1P": "نَحْنُ" }[x]; };

/* ---- Манбадаги тузатишлар ---- */
/* Феъл боби манбада 1 деб хато ёзилган жойлар: [ўзак, сиртдаги шакл, тўғриси] */
const VFIX = [["صبر", /أَصْبَرَ/, 4], ["رأي", /^أَرَىٰ/, 4, ["3:152", "79:20", "8:43"]], ["غني", /^أَغْنَىٰ/, 4], ["جيأ", /^أَجَ/, 4], ["عمي", /^أَعْمَىٰ/, 4], ["بقي", /^أَبْقَىٰ/, 4], ["هوي", /^أَهْوَىٰ/, 4, ["53:53"]], ["طوع", /^يُطَ/, 4],
  ["ضرع", /^تَضَرَّ/, 5], ["جلو", /^تَجَلَّ/, 5], ["مني", /^تَمَنَّ/, 5], ["لبث", /^تَلَبَّ/, 5], ["دلو", /^تَدَلَّ/, 5], ["حري", /^تَحَرَّ/, 5], ["لهو", /^تَلَهَّ/, 5], ["فطر", /^يَتَفَطَّ/, 5],
  ["دلو", /^دَلَّ/, 2], ["سوي", /^تُسَوَّ/, 2], ["رسو", /^أَرْسَ/, 4], ["لظي", /^تَلَظَّ/, 5], ["فري", /^يَفْتَ|^فْتَ|^ٱفْتَ|^تَفْتَ|^نَفْتَ/, 8], ["صدد", /^صُدُّ/, 1],
  ["عطو", /^تَعَا/, 6], ["مري", /^تَمَ|^تَتَمَ/, 6], ["ندي", /^تَنَا/, 6], ["جفو", /^تَتَجَ/, 6], ["مري", /^تُمَ/, 3]];
/* Манбада бир луғавий сўзга қўшилиб кетган, аслида бошқа сўзлар: [тур, ўзак, луғавий шакл ёки "", шарт (сирт шакли ё жойлар), янги ном] */
const SPLIT = [["N", "ليل", "لَيْل", /لَيَال/, "=لَيْلَة"], ["N", "مثل", "مَثَل", ["6:38", "6:160", "7:194", "47:10", "47:38", "56:23", "56:61", "76:28"], "=مِثْل"], ["V", "كبر", "", /^يَكْبَرُ/, "كَبِرَ"], ["V", "حزن", "", /حْزُن/, "حَزَنَ"], ["V", "لبس", "", /لْبِس|^لَبَس/, "لَبَسَ"], ["V", "هوي", "", /هْوَى/, "هَوِيَ"], ["V", "بلو", "", /بْلَىٰ/, "بَلِيَ"], ["V", "فرق", "", /فْرَق/, "فَرِقَ"], ["V", "نصب", "", /نصَبْ/, "نَصِبَ"], ["V", "قدم", "", /قْدُم/, "قَدَمَ"], ["V", "برأ", "", /بْرَأ/, "بَرَأَ"],
  ["N", "هوي", "هَواء", ["14:43"], "هَوَاءٌ"], ["N", "أنس", "إِنسان", /أُنَاس/, "أُنَاسٌ"], ["N", "شعر", "شِعْر", /أَشْعَار/, "شَعْرٌ"], ["N", "حرم", "حَرام", /^حَرَمًا/, "حَرَمٌ"], ["N", "دعو", "دُعاء", /أَدْعِيَآء/, "دَعِيٌّ"], ["N", "برر", "بَرّ", ["3:193", "3:198", "19:14", "19:32", "52:28", "76:5", "80:16", "82:13", "83:18", "83:22"], "بَرٌّ²"],
  ["N", "", "ذُو", /^ذَاتَ?[ُِ]?$|^ذَوَات|^أُو۟لَٰت/, "ذَاتُ"], ["N", "رجل", "رِجال", ["2:239", "22:27"], "رَاجِلٌ"], ["N", "سفر", "أَسْفار", ["62:5"], "سِفْرٌ"], ["N", "حول", "حَوْل", ["2:233", "2:240"], "حَوْلٌ"], ["N", "قعد", "قَواعِد", ["2:127", "16:26"], "قَاعِدَةٌ"], ["N", "بني", "بُنَىّ", /^بُنَىَّ/, "بُنَيٌّ"],
  ["N", "ثلث", "ثَلاث", /^ثَلَٰثُ?و?ن|^ثَلَٰثِين/, "ثَلَاثُونَ"], ["N", "ربع", "أَرْبَع", /^أَرْبَعِين/, "أَرْبَعُونَ"], ["N", "سبع", "سَبْع", /^سَبْع[ُِ][وي]ن/, "سَبْعُونَ"], ["N", "تسع", "تِسْع", /^تِسْعُون/, "تِسْعُونَ"], ["N", "قوم", "قائِم", ["4:5", "5:97", "51:45"], "قِيَامٌ"], ["N", "ثني", "ثانِي", ["22:9"], "ثَانٍ²"]];
/* Кўплиги манбада алоҳида сўз қилиб ёзилганлари: асосий <= кўплиги */
const MERGE = [["غمر", "غَمْرَة", "غَمَرَة"], ["رضع", "مُرْضِعَة", "مَراضِع"], ["أخو", "أَخ", "إِخْوَة"], ["أبو", "أَب", "آباء أَبَوان"], ["صحب", "صاحِب", "أَصْحاب"], ["رجل", "رَجُل", "رِجال"], ["ودي", "واد", "أَوْدِيَة"], ["عظم", "عَظْم", "عِظام"], ["خبر", "خَبَر", "أَخْبار"], ["لدد", "أَلَدّ", "لُدّ"], ["حجر", "حِجْر", "حُجُور"], ["رفق", "مِرْفَق", "مَرافِق"], ["سفر", "سَفَر", "أَسْفار"], ["خضر", "أَخْضَر", "خُضْر"], ["فكه", "فاكِهَة", "فَواكِه"], ["حمل", "حَمْل", "أَحْمال"], ["حكم", "حاكِم", "حُكّام"], ["جري", "جارِيَة", "جَوار"], ["فجر", "فاجِر", "فُجّار"], ["غيب", "غَيْب", "غُيُوب"], ["رجم", "رَجْم", "رُجُوم"], ["بني", "ابْن", "بُنَىّ"], ["بني", "بِنْت", "ابْنَت"], ["مرأ", "امْرَأ", "امْرِئ"], ["كتب", "كِتاب", "كِتابِي"], ["عصو", "عَصا", "عِصِيّ"], ["هوي", "هَواء", "أَهْواء"], ["فتي", "فَتًى", "فِتْيَة فَتَيان"], ["علو", "أَعْلَى", "أَعْلَون"], ["أنث", "أُنثَى", "أُنثَيَيْن"], ["كفف", "كَفّ", "كَفَّي"], ["أون", "آن", ""], ["سنو", "سَنَة", "سِنِين"], ["كمل", "كامِلَة", "كامِلَين"], ["رعي", "راعي", "رِعاء"]];
/* Вазифаси ҳар хил ҳарфлар: белгисига қараб ажратилади */
const CLS = { "ما": "REL NEG PREV SUB SUP INTG COND", "مَن": "REL COND INTG", "لا": "PRO NEG", "إِن": "COND NEG CERT", "إِذا": "SUR T", "لَمّا": "T NEG EXP", "ل": "DIST PRP IMPV EMPH P", "و": "P CONJ REM CIRC SUP COM" };

/* ---- Иловадаги сўзлар: қўлда ---- */
/* Шакли бир хил, маъноси бутунлай бошқа: тугма чиқмасин */
const DROP = new Set(("v_hawaj v_aqiba_z v_hami u_ayn_j u_ankar_af u_tazahara u_qasara_an u_hama_v u_khaluqa u_hawa_2 u_uyun u_marra_t u_qala_f u_asil u_rafiq_s u_mulqa u_sadr_k u_ajuz u_qadh u_yani u_aqala_l u_fasl u_ayn_k u_haddu u_hadd_s u_ada_m u_nazaa_a u_khassa u_jariha musa_alat q_hayy b_hayya b_khalisa b_nashr b_nashr_t b_bayn futur qitt sharib b_insan_a q3e_ayn_t b_ayn_dh b_bayt_sh b_shatr b_kaf b_nun q_nusb hijr q3b_uff q3b_tasrih q3e_maqsura q3c_jariya q3e_jariya p_sayr2 b_salam_sh muharram ahad_d jadd q2f_tayr_m q3d_hawl_q b_amm_n b_qasr b_qalb_n u_qalb u_ana_v u_amalla u_dhakka u_farsh u_baliya u_khalla u_labab u_rikab u_sufr_n u_aslama_t u_muslim_n u_taha_k " +
  "q2c_hasan_n b_fadl_n b_walid_n q_ma_taajjub p_ma_ibh b_lam_ist b_ayy_kamal q2c_rubba q2c_anna b_fasl_b q3d_nahw_tarz b_sabt q_sabata p_ha_sawt q3e_ay b_ay_n b_khal_z q2f_awa q_hawa_v b_sayyara q2c_hara q2e_ana p_qaruba q3d_hasaba q2f_aqala_b q2c_kamil_n q_halan q2d_bikhayr iqd q2b_qaida qima").split(" "));
/* Кўплиги бор, лекин Қуръондаги кўплик унинг эмас */
/* Наҳв/сарф сўзини излашда олинмайди: шакли китобдаги бошқа сўз билан бир хил (كَادَ «макр қилди», سَاقٍ «косагул») */
const NWS = new Set("v_kada_m v_akram_t v_saqi".split(" "));
const NPL = new Set("q_manzila q3d_mawqia q_nisab b_alam_n q3e_alam".split(" "));
/* Калит → манбадаги сўз (id) */
const NN = (r, l) => `N|${r}|${N(l)}`;
/* Луғатда ўзаги ёзилмаганлар: ўзаги (фақат ўзакдошлари чиқади) */
const RTX = Object.fromEntries("p_mirar مرر,p_wast وسط,mamluhan ملح,p_shaqiq شقق,p_jiddan جدد,q2e_li_yaslama سلم,q2e_li_tuhdira حضر,q2b_bil_hila حول,q2c_li_ajl أجل,ifhamna فهم,badalaha بدل,q_halan حول".split(",").map((x) => x.split(" ")));
const MAP = Object.assign({ u_fia: NN("فأي", "فِئَة"), u_rahman: "N|رحم|رَحمان", q_nujaza: "V|جزي|3", taktubu: "V|كتب|1", taktubina: "V|كتب|1", yaktubna: "V|كتب|1", liyaktuba: "V|كتب|1", taqrau: "V|قرأ|1", taqrana: "V|قرأ|1", liyaqraa: "V|قرأ|1", dhahabna: "V|ذهب|1", rajatunna: "V|رجع|1", tusawi: "V|سوي|3", atakahu: "V|عطو|4", atatha: "V|طوع|4", p_khallini: "V|خلو|2", p_takdhibuni: "V|كذب|1", p_yuadd: "V|عدد|1", q_sara: "V|صير|1",
  q2b_zahruhu: "N|ظهر|ظَهر", sayyidi: "N|سود|سَيِّد", p_azim_x: "N|عظم|عَظيم", q_rubbama: "W|رُبَما", q3e_larubbama: "W|رُبَما", b_dha_ish: "W|ذا", p_man: "P|من|*", b_ura: "V|رأي|4", b_nuzzila: "V|نزل|2", taala: "V|علو|4", taalay: "V|علو|4", hati: "V|هات|1", hati_yi: "V|هات|1", ibriq: NN("برق", "أَبارِيق"), q_dhat: "N||+ذَاتُ", q_ashya: NN("شيأ", "شَىْء"), q2c_hasan_n: undefined, indi: NN("عند", "عِند"), indaka: NN("عند", "عِند"), indahu: NN("عند", "عِند"), indana: NN("عند", "عِند"), ayy: NN("أيي", "أَيّ"), q_dhu: NN("", "ذُو"),  q3d_baliya: "V|بلو|1|+بَلِيَ", allah: NN("أله", "اللَّه"), p_laysa: "V|ليس|1", b_nima_v: "V|نعم|1", ma: "P|ما|INTG", q_ma_z: "P|ما|SUP", q_ma_m: "P|ما|REL", p_ma_n: "P|ما|NEG", b_ma_ist: "P|ما|INTG", b_ma_mws: "P|ما|REL", b_ma_shart: "P|ما|COND", b_ma_msd: "P|ما|SUB",
  man: "P|من|INTG", b_man_ist: "P|من|INTG", b_man_mws: "P|من|REL", b_man_sh: "P|من|COND", q_la: "P|لا|NEG", p_la_n: "P|لا|PRO", p_la_nj: "P|لا|NEG", p_in: "P|ءِن|COND", q_idha_f: "P|ءِذا|SUR", p_idha: "P|ءِذا|T", p_lamma: "P|لَمّا|T", b_lamma_j: "P|لَمّا|NEG",
  q_li: "P|ل|P", lam_milk: "P|ل|P", p_lam_kay: "P|ل|PRP", b_lam_amr: "P|ل|IMPV", q_lam_t: "P|ل|EMPH", p_hamza: "P|ء|", q_idh: "P|ءِذ|", b_idh: "P|ءِذ|", p_naam: "P|نَعَم|", ya: "P|ي|", q_wa: "P|و|", q_fa: "P|ف|", p_ka: "P|ك|", bi: "P|ب|", p_sa: "P|س|", b_ta_qasam: "P|ت|", ala: "P|عَلى|", q_ala: "P|عَلى|", b_dha_ish: null },
  Object.fromEntries(`q_sabih سبح سابِحَة|q2f_sabih_s سبح سابِحَة|p_nahr نهر نَهَر|p_shughl شغل شُغُل|q_rub ربع رُبُع|q2c_juma جمع جُمُعَة|imraa مرأ امْرَأَت|q_baqiyya بقي بَقِيَّت|q_mawla ولي مَوْلَى|q_wilaya ولي وَلايَت|q_mawa أوي مَأْوَى|q3d_withaq وثق وَثاق|q_walidan ولد والِد|ithnan ثني اثْنَيْن|b_ukhar أخر آخَر|q_akabir كبر أَكْبَر|q_ikhwan أخو أَخ|q3d_alwan لون لَوْن|q3d_diyar دور دار|b_anam_n نعم نَعَم|b_alamun علم عالَم|q_qird قرد قِرَدَة|q3d_murdi رضع مُرْضِعَة|q_kamil كمل كامِلَة|q3b_qasir قصر قاصِرَة|q2c_shakhis شخص شاخِصَة|q_naim نعم ناعِمَة|p_muallaq علق مُعَلَّقَة|b_mabni بني مَبْنِيَّة|q3e_mudaaf ضعف مُضاعَفَة|q3d_muallaf ألف مُؤَلَّفَة|q3c_mushayyad شيد مُشَيَّدَة|b_khass خصص خاصَّة|b_hammala حمل حَمّالَة|b_arabi عرب عَرَبِيّ|b_kufu كفأ كُفُو|b_musannad سند مُسَنَّدَة|q_jamid جمد جامِدَة|b_imra مرأ امْرَأ|ibna بني بِنْت|bint بني بِنْت|p_ibn بني ابْن|q_majra جري مَجْرى|q_ihda أحد إِحْدَى|q_ihda_n أحد إِحْدَى|p_alan أون آن|q3a_rahim رحم أَرْحام|dirham درهم دَراهِم|b_nas أنس ناس|b_awwalan أول أَوَّل|b_ahad_w أحد أَحَد|b_ula أول أَوَّل|q_ukhra أخر آخَر|b_ukhra_j أخر آخَر|sulaiman - سُلَيْمان|b_zayd - زَيْد|q2c_ayd أيد أَيْيد|q2e_iqama قوم إِقامَت|b_iqama قوم إِقامَت|q_mudda مدد مُدَّت|lihya لحي لِحْيَت|p_sira سير سِيرَت|q_riaya رعي رِعايَت|b_riaya رعي رِعايَت|q_mia مأي مِائَة|hujra حجر حُجُرَة|q3c_fasila فصل فَصِيلَت|q2f_hurma حرم حُرُمَة|q3d_ahali أهل أَهْل|q2e_kilab كلب كَلْب|b_zulma ظلم ظُلُمَة|saha_s سوح ساحَت|p_asa عصو عَصا|q3e_hawa هوي هَواء|b_hawan هوي هَواء|khamsun خمس خَمْسِين|thamanun ثمن ثَمانِين|q_sittun ستت سِتِّين|q_khams خمس خَمْسَة|khamis_o خمس خامِسَة|q2b_thamani ثمن ثَمانِي|thani ثني ثانِي|q_ithnatani ثني اثْنَتَيْن|kab كعب كَعْبَيْن|q_rai رعي راعي|q_taghi طغي طاغي|b_sahi سهو ساهي|b_muntahin نهي مُنتَهي|b_qalin قلي قالي|b_amin_n عمي عَمي|q2f_khali_z خلو خالِيَة|q3d_khawin خوي خاوِيَة|b_qasin قسو قاسِيَة|b_mani منع مانِعَت|q2e_malk ملك مَلِك|q_duf ضعف ضَعْف|q_diq ضيق ضَيْق|q_abu أبو أَب|q3c_sahib_e صحب صاحِب`.split("|").map((x) => { const [k, r, l] = x.split(" "); return [k, l === "-" ? undefined : NN(r === "-" ? "" : r, l)]; }).filter((x) => x[1])),
  { q3a_unas: "N|أنس|+أُنَاسٌ", p_shar: "N|شعر|+شَعْرٌ", b_haram_m: "N|حرم|+حَرَمٌ", b_barr: "N|برر|+بَرٌّ²", b_qaida_b: "N|قعد|+قَاعِدَةٌ", b_hawiya: "V|هوي|1|+هَوِيَ", q_hawa: "N|هوي|+هَوَاءٌ", thalathun: "N|ثلث|+ثَلَاثُونَ", arbaun: "N|ربع|+أَرْبَعُونَ", sabun: "N|سبع|+سَبْعُونَ", tisun: "N|تسع|+تِسْعُونَ", b_qiyam_n: "N|قوم|+قِيَامٌ", b_qiyam_t: "N|قوم|+قِيَامٌ", q3a_qiyam: "N|قوم|+قِيَامٌ", q2b_ana_v: undefined, b_munada: undefined, q3b_mulqan: undefined, q2e_jany: undefined });

/* Шадда ва ҳаракатнинг тартиби манбада ҳар хил: солиштиришдан олдин бир хил қилинади */
for (const a of [VFIX, SPLIT]) a.forEach((y) => y.forEach((x, i) => { if (x instanceof RegExp) y[i] = new RegExp(so(x.source)); }));
const s0 = (s) => /^[وفأسلي]/.test(s.w) && s.t.has("PREF");
const strip = (s) => s.replace(/[\u064B-\u0652]/g, "");
const strip2 = (s) => s.replace(/²/g, "");
/* Феълнинг боби: «мозий، музореъ …» ва ўзагидан */
function VF(f, r) { let [m, d] = f.split("،").map((x) => x.trim().replace(/\s*\(.*$/, "")); r = r.replace(/\s/g, ""); d = d || ""; const mu = /^يُ/.test(d);
  if (r.length === 4) return /^تَ/.test(m) ? 2 : /^ا/.test(m) ? 4 : 1;
  if (/^تَ/.test(m) && /^يَتَ/.test(d)) return /^تَ.َا|^تَآ/.test(m) ? 6 : 5;
  if (/^[اٱ]ِ?سْت/.test(m) && (r[0] !== "س" || /^[اٱ]ِ?سْتَ.ْ|^[اٱ]ِ?سْتَ.َا/.test(m))) return 10;
  if (/^[اٱ]ِ?ن[ْ]?[^ت]/.test(m) && r[0] !== "ن") return 7;
  if (/^[اٱ]/.test(m)) return /^[اٱ]ِ?.ْ.َ.َّ$/.test(m) && /^[اٱ]ِ?.ْ[^تطد]/.test(m) ? 9 : 8;
  if (mu && /^آ/.test(m)) return /^يُؤَا/.test(d) ? 3 : 4;
  if (mu && /^أَ/.test(m) && !/^يُؤَ/.test(d)) return 4;
  if (mu) return /^.َ?ا/.test(m) ? 3 : /^.َ.ّ|^.َ.َّ/.test(m) ? 2 : 1; return 1; }

async function load() { fs.mkdirSync(TMP, { recursive: true });
  for (const f in SRC) { const p = path.join(TMP, f); if (!fs.existsSync(p)) require("child_process").execFileSync("curl", ["-sSf", "-m", "120", SRC[f], "-o", p], { stdio: "inherit" }); } }

/* Илова сўзлари: луғат, феъл шакллари, наҳв ва сарф саҳифаларидаги ҳамма босиладиган сўз */
async function appWords() {
  const { chromium } = require("playwright"), b = await chromium.launch(), p = await b.newPage();
  const src = fs.readFileSync(path.join(ROOT, "app.js"), "utf8").replace("const NREG = {}", "const NREG = globalThis.__NREG = {}");
  if (!src.includes("__NREG")) throw new Error("app.js да NREG топилмади");
  await p.route("**telegram.org/**", (r) => r.abort()); await p.route("**/app.js*", (r) => r.fulfill({ contentType: "text/javascript", body: src })); await p.route("**/quron/**", (r) => r.abort());
  await p.addInitScript(() => localStorage.setItem("mq.v1", '{"lang":"uzc","lp":1,"lpb":1,"lpu":1}'));
  await p.goto("file://" + ROOT + "/index.html"); await p.waitForSelector(".bnav");
  await p.addScriptTag({ path: path.join(ROOT, "unvon.js") }); /* «Унвонул баён» луғати (u_*) ўз файлида */
  const o = await p.evaluate(() => { const vb = {}; for (const k in D) { if (!D[k].f) continue; const a = new Set(); for (const t of ["madi", "mud", "amr", "nsb", "jhd", "madi.p", "mud.p"]) try { (vbF(k, t) || []).forEach((y) => typeof y === "string" && a.add(y)); } catch (e) {} vb[k] = [...a]; }
    return { vb, D: Object.entries(D).map(([k, x]) => ({ k, ar: x.ar || "", f: x.f || "", r: x.s && x.s.r || "", t: x.s && x.s.t || "", pl: x.pl || "", uz: x.uz || "" })), nl: NAHV.lessons.length, sl: SARF.lessons.length }; });
  const jw = new Set();
  for (const [bk, n] of [["nahv", o.nl], ["sarf", o.sl]]) for (let i = 1; i <= n; i++) {
    await p.evaluate((h) => { const x = document.createElement("button"); x.dataset.go = h; document.body.append(x); x.click(); x.remove(); }, `${bk}-${i}`); await p.waitForTimeout(90);
    (await p.evaluate(() => [...document.querySelectorAll("[data-jw]")].map((e) => e.dataset.jw))).forEach((x) => jw.add(x)); }
  Object.assign(o, await p.evaluate(() => ({ nt: [...new Set(Object.values(__NREG).flat().filter((t) => typeof t === "string" && t.includes("|")).map((t) => t.split("|").slice(0, 2).join("|")))], ni: Object.fromEntries(Object.entries(NI).map(([k, v]) => [k, (v.ar || "").slice(0, 40)])) })));
  o.jw = [...jw]; await b.close(); return o; }

(async () => {
  await load();
  /* 1. Қуръон сўзлари → гуруҳлар */
  const G = {}, W = new Map(), segs = [];
  for (const l of fs.readFileSync(path.join(TMP, "morph.txt"), "utf8").split("\n")) { if (!l) continue; const [loc, w, p, f] = l.split("\t"), t = f.split("|"), g = (x) => { const y = t.find((z) => z.startsWith(x + ":")); return y ? y.slice(x.length + 1) : ""; }, q = loc.split(":");
    const s = { ay: q[0] + ":" + q[1], wd: +q[2], w, p, t: new Set(t), lem: g("LEM"), r: g("ROOT"), vf: g("VF") }, k = s.ay + ":" + s.wd; segs.push(s); if (!W.has(k)) W.set(k, []); W.get(k).push(s); }
  const add = (o, k, v) => { (o[k] = o[k] || new Set()).add(v); };
  const pnN = {}, lN = {}; segs.forEach((s) => { const k = s.r + "|" + N(s.lem); if (s.p === "N") { lN[k] = (lN[k] || 0) + 1; if (s.t.has("PN")) pnN[k] = (pnN[k] || 0) + 1; } });
  const mrg = {}; MERGE.forEach(([r, a, b]) => b.split(" ").filter(Boolean).forEach((x) => { mrg[NN(r, x)] = NN(r, a); })); mrg[NN("أني", "آن")] = null;
  /* Музофлик, тасния, жамъ шакллари манбада алоҳида луғавий сўз бўлиб қолган: باقي → باق، والِدَي → والِد */
  { const br = {}; segs.forEach((s) => { if (s.p === "N" && s.r && s.lem) add(br, s.r, N(s.lem)); }); for (const r in br) for (const l of br[r]) { const m = l.match(/^(.*?)(َين|َي|وا|ي|و)$/); if (!m || strip(m[1]).length < 3 || !br[r].has(m[1])) continue; const a = `N|${r}|${l}`, b = `N|${r}|${m[1]}`; if (a in mrg || b in mrg) continue; mrg[a] = b; if (REV) console.log("қўшилди", a, "→", b); } }
  const gid = (s, nx) => { if (!s.lem && !s.r) return null;
    if (s.t.has("PRON") && !/إِيّا/.test(s.lem) || s.t.has("DEM") || s.t.has("DIST") || s.t.has("ADDR") || s.t.has("REL") && /^ال/.test(s.lem) || s.lem === "هُنالِك" || s.lem === "ال") return null;
    if (s.p === "V") { let v = s.vf; const x = VFIX.find((y) => y[0] === s.r && v !== String(y[2]) && y[1].test(so(s.w)) && (!y[3] || y[3].includes(s.ay))); if (x) v = String(x[2]); const sp = v === "1" && SPLIT.find((y) => y[0] === "V" && y[1] === s.r && y[3].test(so(s.w))); return `V|${s.r}|${v}` + (sp ? "|+" + sp[4] : ""); }
    if (CLS[s.lem]) { const c = CLS[s.lem].split(" ").find((x) => s.t.has(x)) || ""; return c === "DIST" ? null : `P|${s.lem === "مَن" ? "من" : N(s.lem)}|` + (s.lem === "و" ? (c === "P" ? "P" : "") : c); }
    if (!s.r && (s.p === "P" || /^(إِذ|أ|عَلَى)$/.test(s.lem))) return `P|${N(s.lem)}|`;
    if (s.lem === "أَيّ" && nx && nx.t.has("ATT")) return null;
    const sp = SPLIT.find((y) => y[0] === "N" && y[1] === s.r && N(y[2]) === N(s.lem) && (Array.isArray(y[3]) ? y[3].includes(s.ay) : y[3].test(so(s.w)))); if (sp) return sp[4][0] === "=" ? (s.lem = sp[4].slice(1), `N|${s.r}|${N(s.lem)}`) : `N|${s.r}|+${sp[4]}`;
    const id = `N|${s.r}|${N(s.lem)}`; if (id in mrg) return mrg[id] || null; const k = s.r + "|" + N(s.lem);
    return s.t.has("PN") && pnN[k] / lN[k] < 0.6 ? id + "|PN" : id; };
  /* Манбада сони хато белгиланган: يَا صَاحِبَيِ السِّجْنِ — тасния, بِرَادِّي رِزْقِهِمْ — кўплик */
  const NUMX = { "12:39:صحب": "d", "12:41:صحب": "d", "16:71:ردد": "p", "4:5:قوم": "s", "5:97:قوم": "s", "51:45:قوم": "s",
    "26:198:عجم": "p", "7:144:رسل": "p", "42:45:أهل": "p", "48:11:أهل": "p", "48:12:أهل": "p", "66:6:أهل": "p", "30:50:أثر": "p", "39:23:ثني": "p", "34:13:رسو": "p", "13:2:عمد": "p", "31:10:عمد": "p",
    "4:159:قوم": "s", "57:21:جنن": "s", "56:89:جنن": "s", "80:14:طهر": "s", "80:14:رفع": "s", "66:4:صلح": "s", "3:14:خيل": "s", "69:7:نخل": "s", "105:3:طير": "s", "89:2:عشر": "s", "75:15:عذر": "p", "22:29:نذر": "p",
    "4:23:حجر": "p", "5:6:رفق": "p", "67:5:رجم": "p", "76:15:أني": "p", "88:5:أني": "p", ...Object.fromEntries("12:43 12:46 18:31 55:76 76:21".split(" ").map((x) => [x + ":خضر", "p"])), ...Object.fromEntries("5:109 5:116 9:78 34:48".split(" ").map((x) => [x + ":غيب", "p"])) };
  const num = (s) => { const t = [...s.t]; return s.p === "N" && NUMX[s.ay + ":" + s.r] || (s.p === "V" ? (s.t.has("PERF") ? "m" : s.t.has("IMPV") ? "a" : "u") : t.some((x) => /^[MF]?P$/.test(x)) ? "p" : t.some((x) => /^[MF]?D$/.test(x)) ? "d" : "s"); };
  const pre = (s) => s.t.has("PREF") && !s.t.has("DET") && !s.t.has("ATT");
  for (const [k, a] of W) { a.forEach((s, i) => { const id = gid(s, a[i + 1]); if (!id) return; const g = G[id] = G[id] || { id, p: id[0], r: s.r, lem: {}, sf: {}, pn: 0, oc: [] }; g.lem[s.lem] = (g.lem[s.lem] || 0) + 1; const z = N(s.w).replace(/^([^ءا])ّ/, "$1"); g.sf[z] = (g.sf[z] || 0) + 1; if (s.t.has("PN")) g.pn++; if (/[ًٌٍ][\u0600-\u0605اىٰۖ-ۭ]*$/.test(s.w) && z === N(s.lem)) g.tn = 1;
      g.oc.push([s.ay, s.wd, num(s)]); });
    /* Алоҳида замир, ишора, мавсул (олдига ҳарф қўшилгани ҳам) ва фақат ҳарфдан тузилган қўшма сўз (إِنَّمَا, كَمَا, كَذَلِكَ, لَكِنَّ) */
    const j = (x) => x.map((s) => s.w).join(""), sfx = (s) => s.t.has("SUFF"), ks = new Set(), fm = fmOf(a); if (fm) ks.add(wid(fm));
    if (!a.some((s) => s.r)) { let i = 0; while (i < a.length - 1 && sfx(a[i]) === false && s0(a[i]) && !(a[i].t.has("P") || a[i].t.has("ATT") || a[i].t.has("PRP"))) i++; const w = wid(j(a.slice(i))); if (!FMI[w] && !FMX[w]) ks.add(w); if (i < 1 || !(w in FMX)) { const v = wid(j(a.slice(i - 1))); if (i && a[i - 1].t.has("EMPH") && a[i].lem === "إِن") ks.add(v); } }
    const [x, y, z] = k.split(":"); for (const id of ks) { const q = id.slice(2); (G[id] = G[id] || { id, p: "W", r: FMI[id] ? FMI[id][0] : "", lem: { [q]: 1 }, sf: {}, pn: 0, oc: [] }).oc.push([x + ":" + y, +z, "s"]); } }
  { const u = Object.values(G).filter((g) => /^P\|من\|/.test(g.id)); G["P|من|*"] = { id: "P|من|*", p: "P", r: "", lem: { "مَن": 1 }, sf: {}, pn: 0, oc: u.flatMap((g) => g.oc) }; }
  ["ذو", "+ذَاتُ"].forEach((x) => { G["N||" + x].r = "@dhu"; });   /* ذُو — ذَاتُ: битта оила */
  const byN = {}, byN0 = {}, byRV = {}, byRW = {}, byR = {}, byRw = {};
  for (const id in G) { const g = G[id]; if (g.p === "W") { if (g.r) add(byR, g.r, id); continue; } if (g.r) { add(byR, rn(g.r), id); add(byRw, rw(g.r), id); } if (g.p === "V") { if (!id.includes("+")) { add(byRV, rn(g.r) + id.split("|")[2], id); add(byRW, rw(g.r) + id.split("|")[2], id); } continue; } if (id.includes("|+")) continue; for (const l in g.lem) { add(byN, N(l), id); add(byN0, N0(l), id); } }

  /* 2. Луғат калити → гуруҳ ёки ўзак */
  const A = await appWords(), K = {}, KR = {}, rev = [], rootOf = {};
  A.D.forEach((d) => { if (RTX[d.k]) d.r = RTX[d.k]; });
  A.D.forEach((d) => { const m = d.f.split("،")[0].trim(); if (d.r && m) rootOf[m] = d.r; });
  for (const d of A.D) { const m = d.f.split("،")[0].replace(/\s*\(.*$/, "").trim(), r0 = d.r || rootOf[m] || "", r = rn(r0), w = m || d.ar.replace(/\s*\(.*$/, "").trim();
    if (!w || /ـ/.test(w) && !MAP[d.k] || DROP.has(d.k)) continue;
    if (r && !/\s/.test(w)) KR[d.k] = byR[r] ? r : byRw[rw(r)] ? [...byRw[rw(r)]].map((i) => rn(G[i].r))[0] : undefined;
    if (d.k in MAP) { const x = MAP[d.k]; if (x && !G[x]) { console.log("MAP: топилмади", d.k, x); continue; } if (x) K[d.k] = x; continue; }
    if (/\s/.test(w)) continue;
    if (d.f) { if (!r) continue; const v = VF(d.f, r0), a = byRV[r + v] || byRW[rw(r) + v]; if (a) K[d.k] = [...a][0]; continue; }
    let c = [...(byN[NW(w)] || byN[N(w)] || byN0[N0(w)] || [])]; if (r) { const e = c.filter((i) => rn(G[i].r) === r), e2 = c.filter((i) => rw(G[i].r) === rw(r)), e3 = c.filter((i) => !G[i].r && G[i].pn); c = e.length ? e : e2.length ? e2 : e3; }
    if (c.length > 1 && d.t === "alam") c = c.filter((i) => i.endsWith("|PN") || G[i].pn === G[i].oc.length); else if (c.length > 1) c = c.filter((i) => !i.endsWith("|PN"));
    if (c.length > 1) { rev.push(["кўп", d.k, w, d.uz.slice(0, 30), c.join(" ")]); continue; }
    if (c.length) { if (d.t === "alam" && !G[c[0]].pn) continue; K[d.k] = c[0]; continue; }
    const wj = wid(w), wi = /^W/.test(FMX[wj]) ? FMX[wj] : wj; if (r && d.pl && !NPL.has(d.k)) { const p = new Set(); d.pl.replace(/\([^)]*\)/g, "").split(/[،,/]/).forEach((x) => { x = x.trim(); if (x && !/\s/.test(x)) [...(byN[N(x)] || byN0[N0(x)] || [])].forEach((i) => rw(G[i].r) === rw(r) && p.add(i)); }); if (p.size === 1) { K[d.k] = [...p][0]; if (REV) rev.push(["кўплигидан", d.k, w, d.pl, K[d.k]]); continue; } }
    if (/^(harf|mabni|)$/.test(d.t) && !r && G[wi]) K[d.k] = wi; else if (/^@/.test(FMX[wi])) KR[d.k] = FMX[wi]; else if (REV) rev.push(["W йўқ", d.k, w, wi]); }
  A.D.forEach((d) => { if (d.t === "alam") delete KR[d.k]; if (K[d.k] && G[K[d.k]].r) KR[d.k] = rn(G[K[d.k]].r); });

  /* 3. Наҳв ва сарф сўзлари: сўз шакли → калит ёки гуруҳ */
  const FI = {}, fadd = (s, v, x) => { const k = N(s); if (k) (FI[k] = FI[k] || []).push([v, x]); };
  for (const d of A.D) { if (NWS.has(d.k) || DROP.has(d.k) && !d.f) continue; if (d.t === "alam" && !K[d.k]) { (FI[N(d.ar)] = FI[N(d.ar)] || []).push(["N", "-" + d.k]); continue; } if (d.t === "harf" || /ـ/.test(d.ar)) continue; if (d.f) (A.vb[d.k] || []).forEach((s) => fadd(s, "V", d.k)); else if (!/\s/.test(d.ar)) { FI[NW(d.ar)] = FI[NW(d.ar)] || []; FI[NW(d.ar)].push(["N", d.k]); d.pl.replace(/\([^)]*\)/g, "").split(/[،,/]/).forEach((x) => x.trim() && !/\s/.test(x.trim()) && fadd(x.trim(), "N", d.k)); } }
  const SF = {}; for (const id in G) { const g = G[id]; if (g.p === "N" || g.p === "V") for (const s in g.sf) add(SF, g.p + s, id); }
  const val = (k) => K[k] ? "g" + K[k] : KR[k] ? "r" + KR[k] : "-";
  const res = (w, cl) => { if (!w || /\s|ـ/.test(w) || w.length < 3) return null; const wz = wid(w); if (w !== "ذَا" && FMI[wz] && G[wz]) return "g" + wz; if (/^@/.test(FMX[wz])) return "r" + FMX[wz]; const f = [...new Set([N(w), NW(w)])]; let a = []; if (!cl && /[ًٌٍ]|^الْ|^ال.ّ/.test(w)) cl = "N"; for (const z of f) (FI[z] || []).forEach((x) => { if (!cl || x[0] === cl) a.push(x[1][0] === "-" ? "-" : val(x[1])); });
    a = [...new Set(a)]; if (a.length > 1) { const g = a.filter((x) => x[0] === "g"); /* бир ўзакдан: аниқ гуруҳ устун */ const rs = new Set(a.map((x) => x === "-" ? "-" : x[0] === "r" ? x.slice(1) : rn(G[x.slice(1)].r))); if (g.length === 1 && rs.size === 1) return g[0]; return "?"; }
    if (a.length) { const v = a[0]; /* кўплиги Қуръонда алоҳида сўз (نِسَاءٌ, نَمْلٌ): ўзиники */ if (v.startsWith("gN") && !f.some((z) => G[v.slice(1)].sf[z])) { const c = new Set(f.flatMap((z) => [...(SF["N" + z] || byN[z] || [])])); if (c.size === 1 && ![...c][0].includes("|+") && !f.some((z) => Object.keys(G[v.slice(1)].lem).some((x) => N(x) === z))) return "g" + [...c][0]; } if (!cl && /َ$/.test(w) && (v[0] === "g" && v[1] === "N" && strip(w).length < 4 || /^أَ.ْ.َ.َ$/.test(w) && v.endsWith("|1"))) return null; return v; }
    if (strip(w).length < 3) return null; const c = new Set(); for (const z of f) for (const p of cl ? [cl] : ["N", "V"]) (SF[p + z] || []).forEach((i) => c.add(i)); return c.size === 1 ? "g" + [...c][0] : c.size ? "?" : null; };
  const WM = {}, amb = new Set(), hrf = {}; A.D.forEach((d) => { if (d.t === "harf" && K[d.k] && G[K[d.k]].p === "P" && !CLS[Object.keys(G[K[d.k]].lem)[0]]) hrf[N(d.ar.replace(/ـ/g, ""))] = K[d.k]; });
  A.nt.forEach((t) => { const [w, c] = t.split("|"), cs = c.split("+"); w.split("+").forEach((s, i) => { const x = A.ni[cs[i]] || ""; let v; if (/^فِعْل/.test(x)) v = res(s, "V"); else if (/^حَرْف/.test(x)) { if (hrf[N(s)]) v = "g" + hrf[N(s)]; } else if (/^ضَمِير|^اسْمُ إِشَارَة|^اسْمٌ مَوْصُول/.test(x) || /^(ds|dp)/.test(cs[i])) { const z = wid(s), y = FMX[z]; if (w.split("+").length === 1) v = y === "" ? "gP|من|*" : y ? (y[0] === "@" ? "r" : "g") + y : G[z] ? "g" + z : undefined; } else v = res(s, "N"); if (!v || v === "-") return; if (v === "?") { amb.add(s); return; } if (WM[s] && WM[s] !== v) { amb.add(s); return; } WM[s] = v; }); });
  A.jw.forEach((s) => { if (WM[s] || amb.has(s)) return; const v = res(s); if (v === "?") amb.add(s); else if (v && v !== "-") WM[s] = v; }); amb.forEach((s) => delete WM[s]);

  /* 4. Номи: луғатда бўлса — ўшандан, йўқ бўлса — манбадан */
  const nm = {}; for (const d of A.D) { const i = K[d.k]; if (!i || /\s/.test(d.ar) && !d.f) continue; const a = (d.f ? d.f.split("،")[0] : d.ar).replace(/\s*\(.*$/, "").trim(), s = (d.t === "alam" ? 2 : 0) + (/^ال|^اَل/.test(a) ? 1 : 0) + (N(a) === i.split("|")[2] ? 0 : 1) + (/ًا$/.test(a) ? 1 : 0); if (!nm[i] || s < nm[i][1]) nm[i] = [a, s]; }
  const RAD = (r) => [...r.replace(/[أإآؤئ]/g, "أ")], show = (l) => l.replace(/[\u06D6-\u06ED]/g, "").replace(/ٱ/g, "ا").replace(/([^\u064B-\u0652\u0670اآ])(?=[اٰ])/g, (m, c, i) => c + "َ").replace(/([^\u064B-\u0652])ّ(?=[اٰ])/g, "$1َّ").replace(/^ا(?=[^ل])/, "اِ").replace(/ىّ/g, "يّ").replace(/ي(?=[ّ]?$)/, "ي").replace(/([^\u064B-\u0652\u0670])(?=ى$)/, "$1َ").replace(/ن(?=[تثجدذزسشصضطظفقك])/g, "نْ").replace(/ْْ/g, "ْ").replace(/َََ?/g, "َ").replace(/[ُِ]$/, "");
  const vname = (g) => { const [, r, v, x] = g.id.split("|"); if (x) return strip2(x.slice(1)); const l = Object.keys(g.lem)[0], a = RAD(r); if (VN[r + v]) return VN[r + v]; if (/[َ]$|ى$|ا$/.test(l) && !/^[يتن]َ.ْ|^[يتن]ُ/.test(l)) return show(l).replace(/([^\u064B-\u0652])$/, (m, c) => /[اى]/.test(c) ? c : c + "َ");
    const [f, m, e] = a, S = "ّ"; if (a.length === 4) return v === "1" ? `${f}َ${m}ْ${e}َ${a[3]}َ` : l; const hol = /[وي]/.test(m), def = /[وي]/.test(e), dbl = m === e, A3 = def ? "ى" : e + "َ";
    const w = { 2: `${f}َ${m}${S}َ${A3}`, 3: hol && !def ? `${f}َا${m}َ${e}َ` : dbl ? `${f}َا${m}${S}َ` : `${f}َا${m}َ${A3}`, 4: dbl ? `أَ${f}َ${m}${S}َ` : hol && !def ? `أَ${f}َا${e}َ` : f === "أ" ? `آ${m}َ${A3}` : `أَ${f}ْ${m}َ${A3}`, 5: `تَ${f}َ${m}${S}َ${A3}`, 6: `تَ${f}َا${m}َ${A3}`, 7: dbl ? `اِنْ${f}َ${m}${S}َ` : `اِنْ${f}َ${m}َ${A3}`, 8: dbl ? `اِ${f}ْتَ${m}${S}َ` : hol && !def ? `اِ${f}ْتَا${e}َ` : `اِ${f}ْتَ${m}َ${A3}`, 9: `اِ${f}ْ${m}َ${e}${S}َ`, 10: dbl ? `اِسْتَ${f}َ${m}${S}َ` : hol && !def ? `اِسْتَ${f}َا${e}َ` : `اِسْتَ${f}ْ${m}َ${A3}` }[v]; return w || l; };
  const name = (g) => { const x = name0(g); return g.p === "N" && g.tn && /[ء-غفقكلمنهوة]$/.test(x) && !/ا$/.test(x) ? x + "ٌ" : x; };   /* عَلِيم → عَلِيمٌ: Қуръонда танвин олган исм */
  const name0 = (g) => FMI[g.id] ? FMI[g.id][1] : nm[g.id] ? nm[g.id][0] : g.id.includes("|+") && g.p === "N" ? strip2(g.id.split("|+")[1]) : g.p === "V" ? vname(g) : NNM[g.id.split("|").slice(1, 3).join("|")] || show(Object.keys(g.lem).sort((a, b) => g.lem[b] - g.lem[a])[0]).replace(/َت$/, (m) => /ت$/.test(g.r) ? m : "َة").replace(/^(.َا.|مُ[^ّ]*?)ِ?ي?$/, (m, a) => /[وي]$/.test(g.r) && !/[ًَُ]$/.test(a) && (/ي$/.test(m) || !/ِ$/.test(a)) && g.r !== "عود" ? a + "ٍ" : m);

  /* 5. Ёзиш: фақат иловадаги сўзлар ва уларнинг ўзакдошлари */
  const used = new Set(), roots = new Set(); for (const k in K) used.add(K[k]); for (const k in KR) KR[k] && roots.add(KR[k]); for (const s in WM) { if (WM[s][0] === "g") { used.add(WM[s].slice(1)); G[WM[s].slice(1)].r && roots.add(rn(G[WM[s].slice(1)].r)); } else roots.add(WM[s].slice(1)); }
  roots.forEach((r) => (byR[r] || []).forEach((i) => used.add(i)));
  const FMO = Object.keys(FMI), L = [...used].sort((a, b) => (G[a].r < G[b].r ? -1 : G[a].r > G[b].r ? 1 : (FMI[a] && FMI[b] ? FMO.indexOf(a) - FMO.indexOf(b) : G[b].oc.length - G[a].oc.length))), ix = Object.fromEntries(L.map((x, i) => [x, i])), RL = [...roots].filter((r) => byR[r]).sort(), rx = Object.fromEntries(RL.map((x, i) => [x, i]));
  const V = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(TMP, "text.json"), "utf8")).verses.map((v) => [v.verse_key, v.text_uthmani.trim()])), VK = Object.keys(V), vi = Object.fromEntries(VK.map((k, i) => [k, i]));
  if (VK.length !== 6236) throw new Error("Оятлар сони 6236 эмас: " + VK.length);
  /* Матндаги сўз рақами: вақф белгилари саналмайди; матнда икки бўлак, манбада битта бўлган 4 жой (بَعْدَ مَا، إِلْ يَاسِينَ) */
  const wc = {}, sk = (s) => s.replace(/ى/g, "").replace(/[^\u0621-\u063A\u0641-\u064Aٱ]/g, "").replace(/[ءأإؤئآٱ]/g, "ا").replace(/ا/g, ""); for (const k of W.keys()) { const [a, b, c] = k.split(":"); wc[a + ":" + b] = Math.max(wc[a + ":" + b] || 0, +c); }
  let bad = 0; const mapW = {}; for (const k of VK) { const T = V[k].split(/\s+/).filter((x) => !/^[\u06D6-\u06ED\u200F]+$/.test(x)), m = [0]; let i = 0; for (let c = 1; c <= wc[k]; c++) { const w = sk(W.get(k + ":" + c).map((s) => s.w).join("")); m[c] = i; let t = sk(T[i] || ""); i++; while (t !== w && t.length < w.length && w.startsWith(t) && i < T.length) t += sk(T[i++]); if (t !== w) { bad++; if (bad < 9) console.log("мос эмас", k, c, T[m[c]], w); } } if (i !== T.length) { bad++; console.log("узунлиги", k, i, T.length); } mapW[k] = m; }
  if (bad) throw new Error("Матн ва морфология мос келмади: " + bad);
  const CNT = (g) => g.p === "P" && g.oc.length > 300;    /* ҳарфлар: фақат сони */
  const g36 = (n) => n.toString(36), oc = L.map((id) => { const g = G[id]; if (CNT(g)) return ""; let p = 0; return g.oc.map(([a, w, f]) => { const v = vi[a], d = v - p; p = v; return g36(d) + "." + g36(mapW[a][w]) + f; }).join(","); });
  const c3 = (g) => { const c = {}; g.oc.forEach((x) => { c[x[2]] = (c[x[2]] || 0) + 1; }); return g.p === "V" ? [c.m || 0, c.u || 0, c.a || 0] : g.p === "N" && (c.d || c.p) ? [c.s || 0, c.d || 0, c.p || 0] : FMI[g.id] ? FMI[g.id][2] : 0; };
  const enc = (v) => v[0] === "g" ? ix[v.slice(1)] : -1 - rx[v.slice(1)];
  const X = { g: L.map((id) => { const g = G[id], c = c3(g), a = [name(g), g.p, g.oc.length, g.r && rn(g.r) in rx ? rx[rn(g.r)] : -1]; if (c) a.push(c); else if (CNT(g)) a.push(1); return a; }), r: RL,
    k: Object.fromEntries(A.D.filter((d) => K[d.k] || KR[d.k] && rx[KR[d.k]] != null).map((d) => [d.k, K[d.k] ? ix[K[d.k]] : -1 - rx[KR[d.k]]])), w: Object.fromEntries(Object.keys(WM).filter((s) => WM[s][0] === "g" || rx[WM[s].slice(1)] != null).sort().map((s) => [s, enc(WM[s])])) };
  const HEAD = "/* tools/quron.js ясаган: қўлда таҳрир қилинмайди. Матн: quran.com. Морфология: Quranic Arabic Corpus (corpus.quran.com, GNU GPL), github.com/mustafa0x/quran-morphology */\n";
  fs.mkdirSync(OUT, { recursive: true });
  const rows = (a) => "[\n" + a.map((x) => JSON.stringify(x)).join(",\n") + "\n]";
  fs.writeFileSync(path.join(OUT, "x.js"), `${HEAD}var QNX = {\ng: ${rows(X.g)},\nr: ${JSON.stringify(X.r)},\nk: ${JSON.stringify(X.k)},\nw: ${JSON.stringify(X.w)}\n};\n`);
  const sn = Array(114).fill(0); VK.forEach((k) => sn[k.split(":")[0] - 1]++);
  fs.writeFileSync(path.join(OUT, "t.js"), `${HEAD}var QNT = {\ns: ${JSON.stringify(sn)},\nt: ${rows(VK.map((k) => V[k]))},\no: ${rows(oc)}\n};\n`);
  require("./nusxa")();
  const kn = Object.values(X.k); console.log(`луғат: ўзи бор ${kn.filter((x) => x >= 0).length}, фақат ўзакдоши ${kn.filter((x) => x < 0).length}, йўқ ${A.D.length - kn.length}; наҳв/сарф сўзлари ${Object.keys(X.w).length}, ноаниқ ${amb.size}; гуруҳ ${L.length}, ўзак ${RL.length}`);
  for (const f of ["x.js", "t.js"]) { const b = fs.readFileSync(path.join(OUT, f)); console.log(`quron/${f} ${(b.length / 1e6).toFixed(2)} MB (gzip ${(require("zlib").gzipSync(b).length / 1e3).toFixed(0)} KB)`); }
  if (REV) { fs.writeFileSync(path.join(TMP, "rev.json"), JSON.stringify({ rev, amb: [...amb], K, KR, WM, nmV: L.filter((i) => G[i].p === "V" && !nm[i]).map((i) => [i, Object.keys(G[i].lem)[0], name(G[i])]), nmN: L.filter((i) => G[i].p === "N" && !nm[i]).map((i) => [i, Object.keys(G[i].lem)[0], name(G[i])]), vb: A.vb, D: A.D, sf: Object.fromEntries(L.map((i) => [i, [G[i].oc.length, G[i].sf]])) })); console.log("Текширув: " + path.join(TMP, "rev.json")); }
})().catch((e) => { console.error(e); process.exit(1); });

/* Манбада фақат музореъ ёки амри келган феълларнинг мозийси (ўзакдошлар рўйхати учун) */
var VN = Object.fromEntries("أثر1 أَثَرَ,أجر1 أَجَرَ,أخذ3 آخَذَ,أسو1 أَسِيَ,ألم1 أَلِمَ,أمر8 اِئْتَمَرَ,أني1 أَنَى,بشر2 بَشَّرَ,بصر1 بَصُرَ,بلع1 بَلِعَ,بيد1 بَادَ,ثقل1 ثَقُلَ,ثقل6 اِثَّاقَلَ,ثني1 ثَنَى,ثوب2 ثَوَّبَ,جرم1 جَرَمَ,جفو6 تَجَافَى,جلد1 جَلَدَ,جنب1 جَنَبَ,جنح1 جَنَحَ,جهل1 جَهِلَ,جوب1 جَابَ,جيأ4 أَجَاءَ,حبر1 حَبَرَ,حجج6 تَحَاجَّ,حرص1 حَرَصَ,حسس1 حَسَّ,حصر1 حَصِرَ,حطم1 حَطَمَ,حيض1 حَاضَ,حيف1 حَافَ,خذل1 خَذَلَ,خفف1 خَفَّ,خلد1 خَلَدَ,خون1 خَانَ,دلو2 دَلَّى,دنو4 أَدْنَى,دين1 دَانَ,ذرو1 ذَرَا,ذلل1 ذَلَّ,رأي3 رَاءَى,رأي6 تَرَاءَى,رجج1 رَجَّ,رجع6 تَرَاجَعَ,رجم1 رَجَمَ,رحب1 رَحُبَ,ردي1 رَدِيَ,رقب1 رَقَبَ,ركع1 رَكَعَ,ركم1 رَكَمَ,ركن1 رَكَنَ,زجر8 اِزْدَجَرَ,سأل6 تَسَاءَلَ,سأم1 سَئِمَ,سبت1 سَبَتَ,سحب1 سَحَبَ,سطح1 سَطَحَ,سطر1 سَطَرَ,سطو1 سَطَا,سلب1 سَلَبَ,سلق1 سَلَقَ,سوم1 سَامَ,سيح1 سَاحَ,شخص1 شَخَصَ,صبر8 اِصْطَبَرَ,صبر4 أَصْبَرَ,صبو1 صَبَا,صحب1 صَحِبَ,صرخ8 اِصْطَرَخَ,صكك1 صَكَّ,صلي1 صَلِيَ,صلي8 اِصْطَلَى,صمم1 صَمَّ,صنع8 اِصْطَنَعَ,صور1 صَارَ,ضحو1 ضَحِيَ,طعم1 طَعِمَ,طهر1 طَهُرَ,طوف5 تَطَوَّفَ,ظمأ1 ظَمِئَ,عدو5 تَعَدَّى,عرج1 عَرَجَ,عرش1 عَرَشَ,عزب1 عَزَبَ,عزل1 عَزَلَ,عشو1 عَشَا,عصم1 عَصَمَ,عضل1 عَضَلَ,عمر1 عَمَرَ,عمي4 أَعْمَى,عوذ1 عَاذَ,عول1 عَالَ,عيب1 عَابَ,غشو10 اِسْتَغْشَى,غفل1 غَفَلَ,غلو1 غَلَا,غنم1 غَنِمَ,غيظ1 غَاظَ,فتن1 فَتَنَ,فجر1 فَجَرَ,فرج1 فَرَجَ,فرش1 فَرَشَ,فرط1 فَرَطَ,فسد1 فَسَدَ,فشل1 فَشِلَ,فضح1 فَضَحَ,فضل5 تَفَضَّلَ,فيض1 فَاضَ,قرر1 قَرَّ,قسو1 قَسَا,قفو1 قَفَا,قنت1 قَنَتَ,كره4 أَكْرَهَ,كيد1 كَادَ,كيل1 كَالَ,لجج1 لَجَّ,لغو1 لَغِيَ,لفت1 لَفَتَ,لفظ1 لَفَظَ,لمس1 لَمَسَ,لوي2 لَوَّى,لين4 أَلَانَ,مرد1 مَرَدَ,مري6 تَمَارَى,مسخ1 مَسَخَ,مسس6 تَمَاسَّ,مطو5 تَمَطَّى,مهد1 مَهَدَ,ميد1 مَادَ,ميز1 مَازَ,نحت1 نَحَتَ,ندي6 تَنَادَى,نذر1 نَذَرَ,نسخ1 نَسَخَ,نسل1 نَسَلَ,نصح1 نَصَحَ,نعق1 نَعَقَ,نقص1 نَقَصَ,نقم1 نَقَمَ,نكس1 نَكَسَ,نهي6 تَنَاهَى,هبط1 هَبَطَ,هجر1 هَجَرَ,هشش1 هَشَّ,هلل4 أَهَلَّ,هود1 هَادَ,هوي4 أَهْوَى,وتر1 وَتَرَ,وجل1 وَجِلَ,ودد3 وَادَّ,وزر1 وَزَرَ,وزع1 وَزَعَ,وسط1 وَسَطَ,وسم1 وَسَمَ,وصي6 تَوَاصَى,وطأ1 وَطِئَ,وعظ1 وَعَظَ,وكأ8 اِتَّكَأَ,وني1 وَنَى".split(",").map((x) => x.split(" ")));
/* Ўзакдошлар рўйхатида манбадаги ёзуви нотўғри чиқадиган отлар */
var NNM = Object.fromEntries("رضو|تَراض تَرَاضٍ,هور|هار هَارٍ,ربو|رِبا الرِّبَا,ربو|رِب رِبًا,مرأ|مَريء مَرِيءٌ,هنأ|هَنيء هَنِيءٌ,نسو|نِساء نِسَاءٌ,بسط|بَصطة بَصْطَةٌ,مرأ|امرُءٌا اِمْرُؤٌ,ربب|رَبّانِيِّن رَبَّانِيٌّ,ذوق|ذاءِقوا ذَائِقٌ,دأب|داءِبَين دَائِبٌ,نسك|ناسِكو نَاسِكٌ,نكس|ناكِسوا نَاكِسٌ,وقع|مواقِعو مُوَاقِعٌ,هلك|مُهلِكي مُهْلِكٌ,نجو|مُنَجّو مُنَجٍّ,وفي|مُوَفّو مُوَفٍّ,لقي|مُلاقوا مُلَاقٍ,لقي|مُتَلَقّيان مُتَلَقٍّ,قرر|قَواريرا قَوَارِيرُ,حضر|حاضِري حَاضِرٌ,عبر|عابِري عَابِرٌ,قنع|مُقنِعي مُقْنِعٌ,كمل|كامِلَين كَامِلٌ,وتر|تَترا تَتْرَى,قصو|ءَقصا أَقْصَى,صلي|صالوا صَالٍ,شفه|شَفَتَين شَفَةٌ,ثني|اثنَتَين اِثْنَتَانِ,ثمن|ثَماني ثَمَانٍ,ثمن|ثَمانين ثَمَانُونَ,خمس|خَمسين خَمْسُونَ,ستت|سِتّين سِتُّونَ,رجو|مُرجَون مُرْجًى,صفو|مُصطَفَين مُصْطَفًى,ردد|رادّي رَادٌّ,نعل|نَعلَي نَعْلٌ,كعب|كَعبَين كَعْبٌ,قوس|قَوسَين قَوْسٌ,نجد|نَجدَين نَجْدٌ,صدف|صَدَفَين صَدَفٌ,تبع|مُتَتابِعَين مُتَتَابِعٌ,بسط|مَبسوطَتان مَبْسُوطَةٌ,دهم|مُدهامَّتان مُدْهَامَّةٌ,حسن|حُسنَيَين حُسْنَى,فوه|فا فُو,غلي|غَلى غَلْيٌ,وحي|وَحى وَحْيٌ,وفي|مُتَوَفّي مُتَوَفٍّ,ولي|مُوَلّي مُوَلٍّ,حلل|مُحِلّي مُحِلٌّ,صلو|مُصَلّي مُصَلٍّ".split(",").map((x) => { const i = x.indexOf(" "); return [x.slice(0, i), x.slice(i + 1)]; }));
