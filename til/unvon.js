/* tools/til.js ясаган: қўлда таҳрир қилинмайди. Манба — илдиздаги data.js, balogat.js ва unvon.js */
/* «Унвонул баён» («عنوان البيان وبستان الأذهان») дарслари: part 8, id 801–892. Алоҳида илова (?kitob=unvon), index.html уни data.js дан кейин юклайди.
   Бу файл фақат data.js даги номларга таянади (balogat.js бу иловада юкланмайди). Луғат ва эъроб калитлари — u_*.
   Нуқтали эъроб кодлари — data.js даги bGen; уларни охирдаги uGen() яратади. app.js даги жадвалларга қўшимчалар (JMX, ALTX, LNT, GMA) — UNX да.
   Ўзгартирилгандан кейин: node tools/til.js. Режа — docs/unvon.md */
Object.assign(SRC, {
  umt: { uz: $u(), ru: $r() },
  uash: { uz: $u(), ru: $r() }
});
Object.assign(K, {
  u_wabadu: { s: "umt", p: "179", u: "https://shamela.ws/book/3863/56",
    ar: "فالواو نائبة عن (أمّا)، وهي نائبة عن (مهما)؛ ولذا لزمت الفاء بعدها",
    uz: $u(),
    ru: $r() },
  u_qat: { s: "aql", p: "3/204", u: "https://shamela.ws/book/9904/879",
    ar: "إذا قطع النعت عن المنعوت رفع على إضمار مبتدأ أو نصب على إضمار فعل نحو مررت بزيد الكريم أو الكريم أي هو الكريم أو أعني الكريم",
    uz: $u(),
    ru: $r() },
  u_al_mudaf: { s: "aql", p: "3/47", u: "https://shamela.ws/book/9904/726",
    ar: "ولكن لما كانت الإضافة فيه على نية الانفصال اغتفر ذلك بشرط أن تدخل الألف واللام على المضاف إليه ك الجعد الشعر والضارب الرجل أو على ما أضيف إليه المضاف إليه ك زيد الضارب رأس الجانى",
    uz: $u(),
    ru: $r() },
  u_fail_madi: { s: "aql", p: "3/45", u: "https://shamela.ws/book/9904/724",
    ar: "فإن كان المضاف غير وصف أو وصفا غير عامل فالإضافة محضة كالمصدر نحو عجبت من ضرب زيد واسم الفاعل بمعنى الماضي نحو هذا ضارب زيد أمس",
    uz: $u(),
    ru: $r() },
  u_qat_tartib: { s: "uash", p: "2/327", u: "https://shamela.ws/book/11742/854",
    ar: "إذا قطع بعض النعوت دون بعض قُدِّم المتبع على المقطوع، ولا يعكس، وفيه خلاف",
    uz: $u(),
    ru: $r() }
});
Object.assign(D, {
  u_rahman: DQ("الرَّحْمَنُ", $u(), $r(), { s: { r: "ر ح م", w: "فَعْلَانُ" } }),
  u_maknun: DQ("مَكْنُونٌ", $u(), $r(), { pl: "مَكْنُونَاتٌ", s: { r: "ك ن ن", w: "مَفْعُولٌ", t: "maful" } }),
  u_kanz: DQ("كَنْزٌ", $u(), $r(), { pl: "كُنُوزٌ", s: { r: "ك ن ز", w: "فَعْلٌ" } }),
  u_daqiqa: DQ("دَقِيقَةٌ", $u(), $r(), { pl: "دَقَائِقُ", s: { r: "د ق ق", w: "فَعِيلَةٌ" } }),
  u_sun: DQ("صُنْعٌ", $u(), $r(), { s: { r: "ص ن ع", w: "فُعْلٌ", t: "msd" } }),
  u_safwa: DQ("صَفْوَةٌ", $u(), $r(), { s: { r: "ص ف و", w: "فَعْلَةٌ" } }),
  u_khalq: DQ("خَلْقٌ", $u(), $r(), { s: { r: "خ ل ق", w: "فَعْلٌ", t: "msd" } }),
  u_ramz: DQ("رَمْزٌ", $u(), $r(), { pl: "رُمُوزٌ", s: { r: "ر م ز", w: "فَعْلٌ", t: "msd" } }),
  u_salat: DQ("صَلَاةٌ", $u(), $r(), { pl: "صَلَوَاتٌ", s: { r: "ص ل و", w: "فَعَلَةٌ" } }),
  u_dithar: DQ("دِثَارٌ", $u(), $r(), { pl: "دُثُرٌ", s: { r: "د ث ر", w: "فِعَالٌ" } }),
  u_ikhtasara: DQ("اِخْتَصَرَ", $u(), $r(), { f: "اِخْتَصَرَ، يَخْتَصِرُ، اِخْتَصِرْ، اِخْتِصَارٌ", s: { r: "خ ص ر", w: "اِفْتَعَلَ", bab: "iftial" } }),
  u_muntaqa: DQ("مُنْتَقًى", $u(), $r(), { s: { r: "ن ق ي", w: "مُفْتَعَلٌ", t: "maful" } }),
  u_adnan: DQ("عَدْنَانُ", $u(), $r(), { s: { t: "alam" } }),
  u_haiz: DQ("حَائِزٌ", $u(), $r(), { s: { r: "ح و ز", w: "فَاعِلٌ", t: "fail" } }),
  u_qasaba: DQ("قَصَبَةٌ", $u(), $r(), { pl: "قَصَبَاتٌ", s: { r: "ق ص ب", w: "فَعَلَةٌ" } }),
  u_midmar: DQ("مِضْمَارٌ", $u(), $r(), { pl: "مَضَامِيرُ", s: { r: "ض م ر", w: "مِفْعَالٌ" } }),
  u_al: DQ("آلٌ", $u(), $r(), { s: { r: "أ و ل" } }),
  u_sahb: DQ("صَحْبٌ", $u(), $r(), { s: { r: "ص ح ب", w: "فَعْلٌ" } }),
  u_ulu: DQ("أُولُو", $u(), $r(), { s: { t2: { uz: $u(), ru: $r() } } }),
  u_dhawu: DQ("ذَوُو", $u(), $r(), { s: { t2: { uz: $u(), ru: $r() } } }),
  u_azima: DQ("عَزِيمَةٌ", $u(), $r(), { pl: "عَزَائِمُ", s: { r: "ع ز م", w: "فَعِيلَةٌ" } }),
  u_ib: DQ("عِبْءٌ", $u(), $r(), { pl: "أَعْبَاءٌ", s: { r: "ع ب أ", w: "فِعْلٌ" } }),
  u_ikhtalasa: DQ("اِخْتَلَسَ", $u(), $r(), { f: "اِخْتَلَسَ، يَخْتَلِسُ، اِخْتَلِسْ، اِخْتِلَاسٌ", s: { r: "خ ل س", w: "اِفْتَعَلَ", bab: "iftial" } }),
  u_nashit: DQ("نَاشِطٌ", $u(), $r(), { pl: "نَوَاشِطُ", s: { r: "ن ش ط", w: "فَاعِلٌ", t: "fail" } }),
  u_ghazala: DQ("غَزَالَةٌ", $u(), $r(), { s: { r: "غ ز ل", w: "فَعَالَةٌ" } }),
  u_hibala: DQ("حِبَالَةٌ", $u(), $r(), { pl: "حَبَائِلُ", s: { r: "ح ب ل", w: "فِعَالَةٌ" } }),
  u_ujala: DQ("عُجَالَةٌ", $u(), $r(), { s: { r: "ع ج ل", w: "فُعَالَةٌ" } }),
  u_iqtatafa: DQ("اِقْتَطَفَ", $u(), $r(), { f: "اِقْتَطَفَ، يَقْتَطِفُ، اِقْتَطِفْ، اِقْتِطَافٌ", s: { r: "ق ط ف", w: "اِفْتَعَلَ", bab: "iftial" } }),
  u_haim: DQ("حَائِمٌ", $u(), $r(), { pl: "حَوَائِمُ", s: { r: "ح و م", w: "فَاعِلٌ", t: "fail" } }),
  u_dhikr: DQ("ذِكْرٌ", $u(), $r(), { pl: "أَذْكَارٌ", s: { r: "ذ ك ر", w: "فِعْلٌ", t: "msd" } }),
  u_nazama: DQ("نَظَمَ", $u(), $r(), { f: "نَظَمَ، يَنْظِمُ، اِنْظِمْ، نَظْمٌ", s: { r: "ن ظ م", w: "فَعَلَ", bab: "daraba" } }),
  u_silk: DQ("سِلْكٌ", $u(), $r(), { pl: "أَسْلَاكٌ", s: { r: "س ل ك", w: "فِعْلٌ" } }),
  u_mutamazziq: DQ("مُتَمَزِّقٌ", $u(), $r(), { s: { r: "م ز ق", w: "مُتَفَعِّلٌ", t: "fail" } }),
  u_kasad: DQ("كَسَادٌ", $u(), $r(), { s: { r: "ك س د", w: "فَعَالٌ", t: "msd" } }),
  u_shaml: DQ("شَمْلٌ", $u(), $r(), { s: { r: "ش م ل", w: "فَعْلٌ" } }),
  u_mutafarriq: DQ("مُتَفَرِّقٌ", $u(), $r(), { s: { r: "ف ر ق", w: "مُتَفَعِّلٌ", t: "fail" } }),
  u_lubb: DQ("لُبٌّ", $u(), $r(), { pl: "أَلْبَابٌ", s: { r: "ل ب ب", w: "فُعْلٌ" } }),
  u_irtaha: DQ("اِرْتَاحَ", $u(), $r(), { f: "اِرْتَاحَ، يَرْتَاحُ، اِرْتَحْ، اِرْتِيَاحٌ", s: { r: "ر و ح", w: "اِفْتَعَلَ", bab: "iftial" } }),
  u_ibtahaja: DQ("اِبْتَهَجَ", $u(), $r(), { f: "اِبْتَهَجَ، يَبْتَهِجُ، اِبْتَهِجْ، اِبْتِهَاجٌ", s: { r: "ب ه ج", w: "اِفْتَعَلَ", bab: "iftial" } }),
  u_tirs: DQ("طِرْسٌ", $u(), $r(), { pl: "طُرُوسٌ", s: { r: "ط ر س", w: "فِعْلٌ" } }),
  u_rattaba: DQ("رَتَّبَ", $u(), $r(), { f: "رَتَّبَ، يُرَتِّبُ، رَتِّبْ، تَرْتِيبٌ", s: { r: "ر ت ب", w: "فَعَّلَ", bab: "tafil" } }),
  u_aqaba: DQ("أَعْقَبَ", $u(), $r(), { f: "أَعْقَبَ، يُعْقِبُ، أَعْقِبْ، إِعْقَابٌ", s: { r: "ع ق ب", w: "أَفْعَلَ", bab: "ifal" } }),
  u_darb: DQ("ضَرْبٌ", $u(), $r(), { s: { r: "ض ر ب", w: "فَعْلٌ", t: "msd" } }),
  u_mathal: DQ("مَثَلٌ", $u(), $r(), { pl: "أَمْثَالٌ", s: { r: "م ث ل", w: "فَعَلٌ" } }),
  u_kamal: DQ("كَمَالٌ", $u(), $r(), { pl: "كَمَالَاتٌ", s: { r: "ك م ل", w: "فَعَالٌ", t: "msd" } }),
  u_rafi: DQ("رَافِعٌ", $u(), $r(), { s: { r: "ر ف ع", w: "فَاعِلٌ", t: "fail" } }),
  u_muruwwa: DQ("مُرُوءَةٌ", $u(), $r(), { pl: "مُرُوءَاتٌ", s: { r: "م ر أ", w: "فُعُولَةٌ" } }),
  u_hadd: DQ("حَضٌّ", $u(), $r(), { s: { r: "ح ض ض", w: "فَعْلٌ", t: "msd" } }),
  u_hazm: DQ("حَزْمٌ", $u(), $r(), { s: { r: "ح ز م", w: "فَعْلٌ", t: "msd" } }),
  u_akhdh: DQ("أَخْذٌ", $u(), $r(), { s: { r: "أ خ ذ", w: "فَعْلٌ", t: "msd" } }),
  u_sadis: DQ("سَادِسٌ", $u(), $r(), { s: { r: "س د س", w: "فَاعِلٌ" } }),
  u_tafwid: DQ("تَفْوِيضٌ", $u(), $r(), { s: { r: "ف و ض", w: "تَفْعِيلٌ", t: "msd" } }),
  u_qada: DQ("قَضَاءٌ", $u(), $r(), { s: { r: "ق ض ي", w: "فَعَالٌ", t: "msd" } }),
  u_taslim: DQ("تَسْلِيمٌ", $u(), $r(), { s: { r: "س ل م", w: "تَفْعِيلٌ", t: "msd" } }),
  u_rida: DQ("رِضَاءٌ", $u(), $r(), { s: { r: "ر ض و", w: "فِعَالٌ", t: "msd" } }),
  u_takhallaqa: DQ("تَخَلَّقَ", $u(), $r(), { f: "تَخَلَّقَ، يَتَخَلَّقُ، تَخَلَّقْ، تَخَلُّقٌ", s: { r: "خ ل ق", w: "تَفَعَّلَ", bab: "tafaul" } })
});
Object.assign(IR, {
  u_basm: IP("majrur", true, "jr", ["harf_jarr", "idafa"], "الْبَاءُ حَرْفُ جَرٍّ، وَ(اسْمِ) اسْمٌ مَجْرُورٌ وَعَلَامَةُ جَرِّهِ الْكَسْرَةُ، وَهُوَ مُضَافٌ، وَالْجَارُّ وَالْمَجْرُورُ مُتَعَلِّقَانِ بِفِعْلٍ مَحْذُوفٍ تَقْدِيرُهُ ({tq})", $u(), $r()),
  u_mjt_pr: IP("majrur", true, "jr", ["harf_jarr", "atf"], "اسْمٌ مَجْرُورٌ وَعَلَامَةُ جَرِّهِ الْكَسْرَةُ، وَهُوَ مُضَافٌ، وَالْهَاءُ ضَمِيرٌ مُتَّصِلٌ فِي مَحَلِّ جَرٍّ مُضَافٌ إِلَيْهِ؛ وَالْجَارُّ وَالْمَجْرُورُ مُتَعَلِّقَانِ بِمَحْذُوفٍ خَبَرٌ، مَعْطُوفٌ عَلَى ({tq})", $u(), $r()),
  u_nt_jms: IP("nat", true, "jr", ["nat", "u_fail_madi"], "نَعْتٌ لِـ({tq}) مَجْرُورٌ وَعَلَامَةُ جَرِّهِ الْيَاءُ لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ، وَهُوَ مُضَافٌ، وَحُذِفَتِ النُّونُ لِلْإِضَافَةِ", $u(), $r()),
  u_wa_amma: IP(null, false, null, ["u_wabadu"], "الْوَاوُ نَائِبَةٌ عَنْ (أَمَّا)، مَبْنِيَّةٌ عَلَى الْفَتْحِ", $u(), $r()),
  u_badu: IP("zarf", false, "ns", ["maful_fihi", "mabni", "u_wabadu"], "ظَرْفُ زَمَانٍ مَبْنِيٌّ عَلَى الضَّمِّ لِقَطْعِهِ عَنِ الْإِضَافَةِ لَفْظًا لَا مَعْنًى، فِي مَحَلِّ نَصْبٍ، مُتَعَلِّقٌ بِفِعْلٍ مَحْذُوفٍ تَقْدِيرُهُ ({tq})", $u(), $r()),
  u_fa_amma: IP(null, false, null, ["u_wabadu"], "الْفَاءُ وَاقِعَةٌ فِي جَوَابِ (أَمَّا) الَّتِي نَابَتْ عَنْهَا الْوَاوُ، مَبْنِيَّةٌ عَلَى الْفَتْحِ", $u(), $r())
});
LESSONS.push(
{ id: 801, part: UNVP, n: 1, ar: "خُطْبَةُ الْكِتَابِ", page: 11, pages: "11–12",
  topic: { uz: $u(), ru: $r() },
  info: { uz: $u(),
    ru: $r() },
  text: [
    QS("بِسْمِ|ism|u_basm|(أَبْتَدِئُ) اللهِ|allah|mi.n الرَّحْمَنِ|u_rahman|nti.n|اللهِ الرَّحِيمِ|rahim|nti.n|اللهِ .",
      $u(), $r()),
    QS("الْحَمْدُ|q_hamd|mb.n لِلَّهِ|allah|l:mjk.n الَّذِي|q_alladhi|mw.s.nti|اللهِ أَظْهَرَ|q3e_azhara|vm.f.hw.sl مِنْ|q_min|q_hj مَكْنُونَاتِ|u_maknun|mj.n.m|(أَظْهَرَ) أَسْرَارِهِ|q3c_sirr|mi.n.p كُنُوزًا|u_kanz|mf.n ، وَ+|q_wa|q_wa أَبْرَزَ|p_abraza|vm.f.hw مِنْ|q_min|q_hj دَقَائِقِ|u_daqiqa|mj.n.m|(أَبْرَزَ) صُنْعِهِ|u_sun|mi.n.p لِ+|q_li|q_hj صَفْوَةِ|u_safwa|mj.n.m|(أَبْرَزَ) خَلْقِهِ|u_khalq|mi.n.p رُمُوزًا|u_ramz|mf.n ،",
      $u(), $r()),
    QS("وَ+|q_wa|q_wa_ist الصَّلَاةُ|u_salat|mb.n وَ+|q_wa|q_wa السَّلَامُ|q_salam|mtr.n|الصَّلَاةُ عَلَى|q_ala|q_hj مَنْ|b_man_mws|mw.s.mjk كَانَتْ|p_kana|vmnq.t.-.sl لَهُ|q_li|jdh|شِعَارًا الْبَلَاغَةُ|b_balagha|ki.n|كَانَتْ شِعَارًا|q3b_shiar|kk.n|كَانَتْ وَ+|q_wa|q_wa الْفَصَاحَةُ|b_fasaha|mtr.n|الْبَلَاغَةُ دِثَارًا|u_dithar|mta.n|شِعَارًا ، وَ+|q_wa|q_wa اخْتُصِرَ|u_ikhtasara|vmps.f لَهُ|q_li|jd|(اخْتُصِرَ) الْكَلَامُ|p_kalam|nb.n اخْتِصَارًا|b_ikhtisar|mq.n ،",
      $u(), $r()),
    QS("الْمُنْتَقَى|u_muntaqa|bdi.A|مَنْ مِنْ|q_min|q_hj صَفْوَةِ|u_safwa|mj.n.m|(الْمُنْتَقَى) عَدْنَانَ|u_adnan|mi.g ، الْحَائِزُ|u_haiz|khh.n|هُوَ قَصَبَاتِ|u_qasaba|mfi.t.m|الْحَائِزُ السَّبْقِ|q3d_sabq|mi.n فِي|q_fi|q_hj مِضْمَارِ|u_midmar|mj.n.m|(السَّبْقِ) الْبَيَانِ|b_bayan|mi.n ،",
      $u(), $r()),
    QS("وَ+|q_wa|q_wa عَلَى|q_ala|q_hj آلِهِ|u_al|u_mjt_pr|(عَلَى مَنْ) وَ+|q_wa|q_wa صَحْبِهِ|u_sahb|mti.n.p|آلِهِ أُولِي|u_ulu|nti.J.m|صَحْبِهِ الْعَزَائِمِ|u_azima|mi.n وَ+|q_wa|q_wa الْهِمَمِ|q3a_himma|mti.n|الْعَزَائِمِ ، حَامِلِي|p_hamil|u_nt_jms|صَحْبِهِ أَعْبَاءِ|u_ib|mi.n.m الْآدَابِ|q_adab|mi.n وَ+|q_wa|q_wa الْحِكَمِ|q_hikma|mti.n|الْآدَابِ .",
      $u(), $r()),
    QS("وَ+|q_wa|u_wa_amma بَعْدُ|q_badu|u_badu|(يَكُنْ) : فَ+|q_fa|u_fa_amma هَذِهِ|hadhihi|is.k.mb فُرْصَةٌ|p_fursa|kh.n انْتَهَزَتْهَا|q2d_intahaza|vm.t.-.nr.o|فُرْصَةٌ يَدُ|p_yad|fa.n.m الْإِمْكَانِ|q3d_imkan|mi.n ، وَ+|q_wa|q_wa دُرَّةٌ|b_durra|mtr.n|فُرْصَةٌ اخْتَلَسَتْهَا|u_ikhtalasa|vm.t.-.nr.o|دُرَّةٌ نَوَاشِطُ|u_nashit|fa.n.m الْأَزْمَانِ|q_zaman|mi.n ،",
      $u(), $r()),
    QS("وَ+|q_wa|q_wa غَزَالَةٌ|u_ghazala|mtr.n|فُرْصَةٌ اقْتَنَصَتْهَا|q_iqtanasa|vm.t.-.nr.o|غَزَالَةٌ حَبَائِلُ|u_hibala|fa.n.m الْأَفْكَارِ|q_fikr|mi.n ، وَ+|q_wa|q_wa عُجَالَةٌ|u_ujala|mtr.n|غَزَالَةٌ اقْتَطَفَتْهَا|u_iqtatafa|vm.t.-.nr.o|عُجَالَةٌ حَوَائِمُ|u_haim|fa.n.m الْأَذْكَارِ|u_dhikr|mi.n ،",
      $u(), $r()),
    QS("نَظَمْتُ|u_nazama|vm.T.- سِلْكَهَا|u_silk|mf.n.p الْمُتَمَزِّقَ|u_mutamazziq|nta.n|سِلْكَهَا لِ+|q_li|q_hj كَسَادِ|u_kasad|mj.n.m|(الْمُتَمَزِّقَ) الْآدَابِ|q_adab|mi.n ، وَ+|q_wa|q_wa جَمَعْتُ|p_jamaa|vm.T.- شَمْلَهَا|u_shaml|mf.n.p الْمُتَفَرِّقَ|u_mutafarriq|nta.n|شَمْلَهَا لِ+|q_li|q_hj ذَوِي|u_dhawu|mj.J.m|(جَمَعْتُ) الْأَلْبَابِ|u_lubb|mi.n ،",
      $u(), $r()),
    QS("ضَمَّنْتُهَا|b_dammana|vm.T.-.-.o حِكَمًا|q_hikma|mf2.n تَرْتَاحُ|u_irtaha|vu.n.-.na|حِكَمًا لَهَا|q_li|jd|(تَرْتَاحُ) النُّفُوسُ|p_nafs|fa.n ، وَ+|q_wa|q_wa تَبْتَهِجُ|u_ibtahaja|vu.n.- بِهَا|bi|jd|(تَبْتَهِجُ) الطُّرُوسُ|u_tirs|fa.n ،",
      $u(), $r()),
    QS("وَ+|q_wa|q_wa رَتَّبْتُهَا|u_rattaba|vm.T.-.-.o عَلَى|q_ala|q_hj سَبْعَةِ|sabaa|mj.n.m|(رَتَّبْتُ) أَسَالِيبَ|q3b_uslub|q_b_tamyiz_mj_gm وَ+|q_wa|q_wa خَاتِمَةٍ|b_khatima|mti.n|سَبْعَةِ ، وَ+|q_wa|q_wa أَعْقَبْتُ|u_aqaba|vm.T.- كُلَّ|p_kull|mf.n.m أُسْلُوبٍ|q3b_uslub|mi.n بِ+|bi|q_hj ضَرْبِ|u_darb|mj.n.m|(أَعْقَبْتُ) مَثَلٍ|u_mathal|mi.n يَدْفَعُ|b_dafaa_d|vu.n.hw.ni|مَثَلٍ عَنْهُ|p_an|jd|(يَدْفَعُ) الْمَلَلَ|q2d_malal|mf.n :",
      $u(), $r()),
    QS("الْأُسْلُوبُ|q3b_uslub|mb.n الْأَوَّلُ|p_awwal|ntr.n|الْأُسْلُوبُ : فِي|q_fi|q_hj الْكَمَالَاتِ|u_kamal|mjk.n الرَّافِعَةِ|u_rafi|nti.n|الْكَمَالَاتِ لِ+|q_li|q_hj ذَوِي|u_dhawu|mj.J.m|(الرَّافِعَةِ) الْمُرُوءَاتِ|u_muruwwa|mi.n .",
      $u(), $r()),
    QS("الثَّانِي|thani|mb.Y : فِي|q_fi|q_hj حِفْظِ|q_hifz|mjk.n.m اللِّسَانِ|p_lisan|mi.n وَ+|q_wa|q_wa مَا|b_ma_mws|mw.s.mti|حِفْظِ يَحْسُنُ|p_hasuna|vu.n.-.sl نُطْقُهُ|q2f_nutq|fa.n.p مِنَ|q_min|q_hj الْإِنْسَانِ|p_insan|mj.n|(نُطْقُهُ) .",
      $u(), $r()),
    QS("الثَّالِثُ|p_thalith|mb.n : فِي|q_fi|q_hj وَصَايَا|q_wasiyya|mjk.G نَافِعَةٍ|q_nafi|nti.n|وَصَايَا ، وَ+|q_wa|q_wa مَزَايَا|q_maziyya|mti.G|وَصَايَا رَافِعَةٍ|u_rafi|nti.n|مَزَايَا .",
      $u(), $r()),
    QS("الرَّابِعُ|q3a_rabi|mb.n : فِي|q_fi|q_hj الْحَضِّ|u_hadd|mjk.n عَلَى|q_ala|q_hj الْحَزْمِ|u_hazm|mj.n|(الْحَضِّ) ، وَ+|q_wa|q_wa الْأَخْذِ|u_akhdh|mti.n|الْحَضِّ بِ+|bi|q_hj الْعَزْمِ|q2f_azm|mj.n|(الْأَخْذِ) .",
      $u(), $r()),
    QS("الْخَامِسُ|khamis_o|mb.n : فِي|q_fi|q_hj الْحَذَرِ|b_hadhar|mjk.n مِمَّا|q_min|mw.s.mj|(الْحَذَرِ) يُورِثُ|p_awratha|vu.n.hw.sl الضَّرَرَ|q_darar|mf.n .",
      $u(), $r()),
    QS("السَّادِسُ|u_sadis|mb.n : فِي|q_fi|q_hj التَّفْوِيضِ|u_tafwid|mjk.n لِلْقَضَاءِ|u_qada|l:mj.n|(التَّفْوِيضِ) بِ+|bi|q_hj التَّسْلِيمِ|u_taslim|mj.n|(التَّفْوِيضِ) وَ+|q_wa|q_wa الرِّضَاءِ|u_rida|mti.n|التَّسْلِيمِ .",
      $u(), $r()),
    QS("السَّابِعُ|sabi|mb.n : فِي|q_fi|q_hj ذَمِّ|b_dhamm|mjk.n.m مَا|b_ma_mws|mw.s.mi يَتَخَلَّقُ|u_takhallaqa|vu.n.-.sl بِهِ|bi|jd|(يَتَخَلَّقُ) الْإِنْسَانُ|p_insan|fa.n مِنَ|q_min|q_hj الْعُدْوَانِ|q3c_udwan|mjh.n .",
      $u(), $r()),
    QS("الْخَاتِمَةُ|b_khatima|mb.n : فِي|q_fi|q_hj حِكَمٍ|q_hikma|mjk.n مُنْتَشِرَةٍ|q3a_muntashir|nti.n|حِكَمٍ ، مِنَ|q_min|q_hj الِاثْنَيْنِ|ithnan|mjn.6|حِكَمٍ إِلَى|q_ila|q_hj الْعَشَرَةِ|q_ashara|mjn.n|حِكَمٍ .",
      $u(), $r()),
    QS("وَ+|q_wa|q_wa_ist سَمَّيْتُهُ|q_samma|vm.T.-.-.o : عُنْوَانَ|q_unwan|mf2.n.m الْبَيَانِ|b_bayan|mi.n ، وَ+|q_wa|q_wa بُسْتَانَ|bustan|mta.n.m|عُنْوَانَ الْأَذْهَانِ|b_dhihn|mi.n ،",
      $u(), $r()),
    QS("وَ+|q_wa|q_wa عَلَى|q_ala|q_hj اللهِ|allah|mjm.n اعْتِمَادِي|q3e_itimad|mbm.M.p ، وَ+|q_wa|q_wa هُوَ|huwa|dm.f.mb حَسْبِي|q3c_hasb|kh.M.p فِي|q_fi|q_hj مَبْدَئِي|b_mabda|mj.M.p|(حَسْبِي) وَ+|q_wa|q_wa مَعَادِي|b_maad|mti.M.p|مَبْدَئِي .",
      $u(), $r())
  ],
  bal: [
    { w: "الْحَمْدُ لِلَّهِ الَّذِي أَظْهَرَ مِنْ مَكْنُونَاتِ أَسْرَارِهِ كُنُوزًا", t: "kh_istihlal", uz: $u(), ru: $r(), k: ["db_ibtida"] },
    { w: "رُمُوزًا", t: "sj_mutawazi", uz: $u(), ru: $r(), k: ["db_saj"] },
    { w: "كَانَتْ لَهُ الْبَلَاغَةُ شِعَارًا وَالْفَصَاحَةُ دِثَارًا", t: "tashbih_b", uz: $u(), ru: $r() },
    { w: "انْتَهَزَتْهَا يَدُ الْإِمْكَانِ", t: "makniyya", uz: $u(), ru: $r() },
    { w: "اقْتَنَصَتْهَا حَبَائِلُ الْأَفْكَارِ", t: "makniyya", uz: $u(), ru: $r() },
    { w: "نَافِعَةٍ، وَمَزَايَا رَافِعَةٍ", si: 12, t: "sj_mutawazi", uz: $u(), ru: $r(), k: ["db_saj"] },
    { w: "الْحَزْمِ، وَالْأَخْذِ بِالْعَزْمِ", si: 13, t: "jn_mudari", uz: $u(), ru: $r(), k: ["db_jinas_2"] },
    { w: "عَلَى اللهِ اعْتِمَادِي", t: "taqdim", uz: $u(), ru: $r() }
  ],
  vocab: "u_maknun u_kanz u_daqiqa u_sun u_safwa u_khalq u_ramz u_salat q3b_shiar u_dithar b_fasaha u_ikhtasara u_muntaqa u_adnan u_haiz u_qasaba q3d_sabq u_midmar u_al u_sahb u_ulu u_azima q3a_himma u_ib p_fursa q2d_intahaza b_durra u_ikhtalasa u_nashit u_ghazala q_iqtanasa u_hibala u_ujala u_iqtatafa u_haim u_dhikr u_nazama u_silk u_mutamazziq u_kasad u_shaml u_mutafarriq u_dhawu u_lubb b_dammana u_irtaha u_ibtahaja u_tirs u_rattaba q3b_uslub b_khatima u_aqaba u_darb u_mathal q2d_malal u_kamal u_rafi u_muruwwa q_wasiyya q_maziyya u_hadd u_hazm u_akhdh q2f_azm b_hadhar p_awratha u_sadis u_tafwid u_qada u_taslim u_rida b_dhamm u_takhallaqa q3c_udwan q3a_muntashir b_dhihn q3e_itimad q3c_hasb b_mabda b_maad".split(" "),
  ex: { n: 1, own: 1, items: [
    QX($u(), $r(), ["الْحَمْدُ لِلَّهِ."]),
    QX($u(), $r(), ["هَذِهِ خَاتِمَةُ الْكِتَابِ."]),
    QX($u(), $r(), ["رَتَّبْتُ الْكِتَابَ عَلَى سَبْعَةِ أَسَالِيبَ."]),
    QX($u(), $r(), ["جَمَعْتُ الْحِكَمَ لِذَوِي الْأَلْبَابِ.", "جَمَعْتُ الْحِكَمَ لِأُولِي الْأَلْبَابِ."]),
    QX($u(), $r(), ["تَرْتَاحُ النُّفُوسُ لِلْحِكْمَةِ.", "النُّفُوسُ تَرْتَاحُ لِلْحِكْمَةِ."]),
    QX($u(), $r(), ["الْمَثَلُ يَدْفَعُ الْمَلَلَ.", "يَدْفَعُ الْمَثَلُ الْمَلَلَ."]),
    QX($u(), $r(), ["حِفْظُ اللِّسَانِ نَافِعٌ."]),
    QX($u(), $r(), ["يَحْذَرُ الْإِنْسَانُ مِمَّا يُورِثُ الضَّرَرَ.", "الْإِنْسَانُ يَحْذَرُ مِمَّا يُورِثُ الضَّرَرَ.", "يَحْذَرُ الْإِنْسَانُ مَا يُورِثُ الضَّرَرَ.", "الْإِنْسَانُ يَحْذَرُ مَا يُورِثُ الضَّرَرَ."])
  ] },
  corr: [
    { n: "u-01a", t: "nahw", uz: $u(), ru: $r() },
    { n: "u-01b", t: "nahw", uz: $u(), ru: $r() },
    { n: "u-01c", t: "new", uz: $u(), ru: $r() },
    { n: "u-01d", t: "nahw", uz: $u(), ru: $r() },
    { n: "u-01e", t: "note", uz: $u(), ru: $r() }
  ] }
);
/* app.js жадвалларига қўшимчалар (фақат шу иловада) */
const UNX = {
  jmx: "801:1:10>3 801:2:15>6 801:7:8>0 801:8:7>2 801:9:1>p0 801:9:9>1 801:5:4>jx 801:7:0>is 801:8:0>is 801:10:0>is 801:11:0>is 801:12:0>is 801:13:0>is 801:14:0>is 801:15:0>is 801:16:0>is 801:17:0>is", /* жумланинг ўрни: JMX форматида */
  gma: { an: "u_adnan" }, /* ғайри мунсариф атоқли отлар: GMA форматида */
  alt: [ /* иккинчи эъроб: at — жойлари, h — сарлавҳа */
    { at: "801:3:6", h: NT($u(), $r()), ar: "مُضَافٌ إِلَيْهِ مَجْرُورٌ وَعَلَامَةُ جَرِّهِ الْكَسْرَةُ، مِنْ إِضَافَةِ اسْمِ الْفَاعِلِ إِلَى مَفْعُولِهِ",
      uz: $u(),
      ru: $r(), k: ["u_al_mudaf"] },
    { at: "801:4:10", h: NT($u(), $r()), ar: "حَالٌ مَنْصُوبٌ وَعَلَامَةُ نَصْبِهِ الْيَاءُ لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ، وَهُوَ مُضَافٌ",
      uz: $u(),
      ru: $r(), k: ["u_fail_madi", "idafa_lafz", "hal"] }
  ],
  lnt: { 801: [
    { at: "801:5:1", h: NT($u(), $r()), go: ["nahv", 21], k: ["u_wabadu"],
      uz: $u(),
      ru: $r() },
    { at: "801:3:5", h: NT($u(), $r()), go: ["nahv", 31], k: ["u_qat", "u_qat_tartib"],
      uz: $u(),
      ru: $r() }
  ] } /* дарс остидаги изоҳлар: LNT форматида */
};
function uGen() { LESSONS.forEach((l) => { if (l.part !== UNVP) return; l.text.forEach((s) => s.a.forEach((w) => { const c = w.split("|")[2]; if (c && !IR[c] && /\.|^jd/.test(c)) { const x = bGen(c); if (x) IR[c] = x; } })); }); }
uGen();
irEnd();
