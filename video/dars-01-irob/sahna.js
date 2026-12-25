// 1-дарс, тўлиқ эъроб: саҳналар (eng.js устига)
SC=[];const AP='font-family:NSf;',RF='#146fd0',NB='#0b7a5c',JR='#b35900',WD=(w)=>`<span style="font-family:Am;font-weight:700;font-size:1.35em;line-height:1;vertical-align:-.06em">${w}</span>`;
const PL={c:'pill',top:1,css:'color:#fff;'};
const dash=(x,y,w,h,t,col=GR)=>{const p=rr(x,y,w,h,col,4);p.setAttribute('stroke-dasharray','14 14');return fade(p,t)};
const arr=(x1,y1,x2,y2,b,t,col=GD)=>{const p=P(`M${x1} ${y1}Q${(x1+x2)/2} ${(y1+y2)/2+b} ${x2} ${y2}`,col,6);st(p,t,t+.5);const a=Math.atan2(y2-(y1+y2)/2-b,x2-(x1+x2)/2),q=(d)=>`${x2-24*Math.cos(a+d)} ${y2-24*Math.sin(a+d)}`,k=P(`M${q(.5)}L${x2} ${y2}L${q(-.5)}`,col,6);st(k,t+.45,t+.6);return [p,k]};
const outs=(L,t)=>L.flat(9).forEach((e)=>out(e,t));
// эъроб қутиси: a — «сўз: эъроб» гапи; сўзлар овозга мос чиқади. Қайтаради: ўчириш учун элементлар
function irBox(a,y,H,col,t0){const k=a.t.indexOf(': '),w=k<0?'':a.t.slice(0,k),b=k<0?a.t:a.t.slice(k+2);let p=k<0?0:k+2;
 const h=(w?`<span style="color:${col};font-weight:700" class=iw data-p=0>${w}:</span> `:'')+b.replace(/\.$/,'').split(' ').map((z)=>{const s=`<span class=iw data-p=${p}>${z}</span>`;p+=z.length+1;return s}).join(' ');
 const bg=document.createElement('div');bg.className='box';bg.style.cssText=`left:60px;top:${y}px;width:960px;height:${H}px;background:#dfe4e0aa`;$('st').prepend(bg);fade(bg,t0);
 const f=st(rr(60,y,960,H,col),t0,t0+.6),l=fade(T('الإعراب',870,y-32,38,{c:'pill',top:1,css:`color:#fff;font-family:Tj;background:${col};`}),t0+.1);
 let sz=66,X;for(;;){X=T(h,540,y,sz,{c:'a',wrap:900,css:'line-height:1.7;text-wrap:balance;'});if(X.offsetHeight<=H-44||sz<40)break;X.remove();sz-=2}
 X.style.top=y+Math.max(24,(H-X.offsetHeight)/2+6)+'px';X.querySelectorAll('.iw').forEach((e)=>{const t=a.st+(a.c?a.c[+e.dataset.p]:0);fade(e,t-.12)});return [bg,f,l,X]}
// тўрт савол катаги: [ёрлиқ, қиймат, чиқиш вақти]
function grid(R,y,col,t0){const E=[],W=470,H=142;['Тури','Мўъраб / мабний','Вазифаси','Ҳолати, аломати'].forEach((n,i)=>{const x=i%2?550:60,yy=y+(i>>1)*(H+16);
  E.push(fade(rr(x,yy,W,H,GR,3),t0+i*.08),fade(T(`${i+1}. ${n}`,x+W/2,yy+12,32,{col:GR}),t0+i*.08));
  if(R[i]){const[v,t]=R[i];E.push(fade(T(v,x+W/2,yy+60,46,{col,mx:W-40}),t),st(rr(x,yy,W,H,col,4),t,t+.4))}});return E}
// сўз турлари: [ранг, сўз остидаги ёрлиқ, тўрт савол жавоби, охирги ҳаракати бўяладими]
const KD={hadha:[RF,'мубтадо',['исм: исми ишора','мабний: сукунга','мубтадо','рафъ ўрнида']],hadhihi:[RF,'мубтадо',['исм: исми ишора','мабний: касрага','мубтадо','рафъ ўрнида']],hadhihiK:[RF,'хабар',['исм: исми ишора','мабний: касрага','хабар','рафъ ўрнида']],ma:[RF,'мубтадо',['исм: сўроқ исми','мабний: сукунга','мубтадо','рафъ ўрнида']],
 ayna:[NB,'хабар (зарф)',['исм: сўроқ исми','мабний: фатҳага','зарф, хабарга боғланган','насб ўрнида']],khabar:[RF,'хабар',['исм','мўъраб','хабар','марфуъ, замма'],1],mub:[RF,'мубтадо',['исм','мўъраб','кечиккан мубтадо','марфуъ, замма'],1],khabarH:[RF,'хабар',['исм','мўъраб','тушган мубтадонинг хабари','марфуъ, замма'],1],
 amr:[GD,'феъл',['феъл: буйруқ (амр)','мабний: сукунга','феъл; фоили яширин','касраси эъроб эмас']],hati:[GD,'феъл',['феъл: буйруқ (амр)','мабний','феъл; фоили яширин',`${WD('ي')} нинг тушиши билан`]],
 maful:[NB,'мафъулун биҳ',['исм','мўъраб','мафъулун биҳ','мансуб, фатҳа'],1],mudaf:[NB,'мафъулун биҳ',['исм','мўъраб','мафъулун биҳ; музоф','мансуб, фатҳа'],1],milayh:[JR,'музофун илайҳ',['исм','мўъраб','музофун илайҳ','мажрур, касра'],1]};
const YB=751,YQ=941,Y1=1286;
// гапнинг умумий кўриниши: сарлавҳа, расм, гап, таржима
function gap(a,o,n,im,uz){head(`Матн эъроби · ${n}/14`);for(let i=0;i<14;i++){const e=document.createElement('div');e.style.cssText=`position:absolute;left:${232+i*44}px;top:270px;width:36px;height:7px;border-radius:4px;background:${i<n?GD:'#d8d2bd'}`;$('st').append(e)}
 pic(im,286,96,a.st);const e=T(words(a.t),540,390,190,{c:'a',mx:1000});e.style.top=390+(361-e.offsetHeight)/2+'px';wr(e,a.st,a.st+Math.max(1,a.d));const w=[...e.querySelectorAll('.wd')],W=w.map(rc),E=rc(e);
 fade(T(uz,540,YB+76,56,{col:BR}),o.st);
 const ey=E.y+E.h*.12,eh=E.h*.8;
 // битта сўзнинг эъроби: рамка, ёрлиқ, тўрт савол, арабча қути. tm — тўрт жавоб вақти
 const soz=(i,k,t0,t1,iv,tm=[],o={})=>{const[col,lb,R,mr]=KD[k];st(rr(W[i].x-3,ey,W[i].w+8,eh,col,5),t0,t0+.5,{hand:1});const v=(j)=>tm[j]??t0+.35+j*.4;
  fade(T(o.lb||lb,Math.max(o.mn||190,Math.min(o.mm||890,W[i].cx)),YB+2,36,{col,mx:o.lw||Math.max(330,W[i].w+60)}),v(2));if(mr)add('gold',w[i].querySelector('.lc'),v(3),v(3)+.4,{col});if(k==='amr')add('gold',w[i].querySelector('.lc'),v(3),v(3)+.4,{});
  const L=[...grid(R.map((r,j)=>[r,v(j)]),YQ,col,t0+.1),...irBox(iv,Y1+20,o.H||500,col,iv.st-.15)];if(t1)outs(L,t1)};
 const tur=(m,f,t1)=>{const t=at(o,m),ft=at(o,f),col=m==='феълия'?GD:NV,r=W[0];out(st(circ(r.cx,E.y+E.h/2,r.w/2+24,E.h*.29,col),ft,ft+.7,{hand:1}),t1-.05);
  const L=[fade(T(m==='феълия'?'Феъл билан бошланди':'Исм билан бошланди',540,YQ+60,58,{css:AP}),ft),wr(T(m==='феълия'?'Феълия жумла':'Исмия жумла',540,YQ+170,92,{css:AP,col}),t,t+.8,{rtl:0}),fade(T(m==='феълия'?'الْجُمْلَةُ الْفِعْلِيَّةُ':'الْجُمْلَةُ الِاسْمِيَّةُ',540,YQ+290,100,{c:'a',col}),t+.7)];outs(L,t1-.05)};
 const jml=(t,y=Y1+530)=>fade(T('وَالْجُمْلَةُ لَا مَحَلَّ لَهَا مِنَ الْإِعْرَابِ',540,y,42,{c:'a',col:GR}),t);
 return{e,w,W,E,soz,tur,jml,bog:(i,j,t)=>link(w[i],w[j],t,E.y+30)}}
// изоҳ ёзувлари: [матн, y, ўлчам, ранг, вақт, арабчами]; t1 да ўчади
const yoz=(R,t1)=>outs(R.map(([h,y,sz,col,t,ar,x])=>fade(T(h,x||540,Y1+y,sz,{col,...(ar?{c:'a'}:{css:AP})}),t)),t1);
const anta=(t,t2,t1)=>outs([dash(290,Y1+75,500,240,t,NV),fade(T('Фоили яширин',540,Y1-15,52,{css:AP}),t),wr(T('(أَنْتَ)',540,Y1+60,140,{c:'a'}),t+.3,t+1,{hand:0}),fade(T('«сен»',540,Y1+335,56,{col:BR}),t2)],t1);
const sr=(n,im,uz,K,ex)=>(v)=>{const[a,o,c,...I]=v,g=gap(a,o,n,im,uz),q=c.st-.1;
 const f=at(o,ex.k||'ўзингиз'),L=[wr(T('Ўзингиз эъроб қилинг',540,YQ+10,76,{css:AP}),f,f+.9,{rtl:0}),dots('Ўйланг',o.st+o.d,o.e,Y1+400)];['Тури?','Мўъраб / мабний?','Вазифаси?','Ҳолати, аломати?'].forEach((z,i)=>L.push(fade(rr(i%2?550:60,YQ+160+(i>>1)*140,470,120,GR,3),f+.5+i*.2),fade(T(`${i+1}. ${z}`,i%2?785:295,YQ+192+(i>>1)*140,42,{col:BR}),f+.5+i*.2)));
 if(ex.f)ex.f(o,c,g,L,I);outs(L,q);
 const t0=(j)=>j||ex.c?I[j].st-.35:c.st+.1;I.forEach((iv,j)=>g.soz(j,K[j],t0(j),j<I.length-1?I[j+1].st-.4:0,iv));if(K[1]==='maful'||1)g.bog(0,1,I[1].st+.8);g.jml(I[1].st+I[1].d)};
Object.assign(B,{
 kirish:([a,u])=>{const WH='#fdf8ea',GG='#f0c14b',bg=document.createElement('div');bg.style.cssText='position:absolute;inset:0;width:1080px;height:1920px;background:radial-gradient(circle at 50% 38%,#17407a,#081a36 72%)';$('st').append(bg);
  const x=T(words(a.t),540,420,215,{c:'a',col:WH});wr(x,a.st,a.st+1,{hand:0});const w=x.querySelectorAll('.wd')[0],r=rc(w),E=rc(x),lc=w.querySelector('.lc'),l=rc(lc),t=at(u,'касра турибди'),n=at(u,'Лекин'),q=at(u,'Унда қаердан'),z=at(u,'Жавобини');
  st(rr(r.x-7,E.y+E.h*.12,r.w+12,E.h*.8,WH,4),at(u,'Биринчи')+.1,at(u,'Биринчи')+.6);add('gold',lc,t,t+.2,{col:GG,from:WH});for(const i of[0,1,2]){const c=circ(l.cx,l.y+l.h*.68,60+i*52,60+i*52,GG,6-i);st(c,t+i*.1,t+.3+i*.1);if(i)out(c,t+.45+i*.15)}
  const k=T('касра',l.cx,E.y+E.h+10,76,{col:GG,css:AP});add('pop',k,t+.1,t+.45);
  add('pop',T('Эъроб аломати эмас!',540,1080,92,{col:'#ff9d8a',css:AP}),n+.3,n+.65);add('pop',T('🔐',540,1245,150,{css:'line-height:1.2;'}),q,q+.4);fade(T('Унда қаердан келди?',540,1445,76,{col:WH,css:AP}),q+.1);
  add('pop',T('1-дарс матнининг тўлиқ эъроби',540,1610,54,{c:'pill',css:`background:${GG};color:#081a36;`}),z,z+.4)},
 savol:([u,m])=>{head('Эъроб қилиш йўли');wr(T('Ҳар сўзга 4 та савол',540,300,80,{css:AP}),u.st+.4,u.st+1.8,{rtl:0});
  [['Биринчи','Тури нима?','исм · феъл · ҳарф',NV],['Иккинчи','Мўърабми ёки мабний?','охири ўзгарадими?',GD],['Учинчи','Гапдаги вазифаси нима?','мубтадо, хабар, мафъулун биҳ …',NV],['Тўртинчи','Ҳолати ва аломати қандай?','рафъ, насб, жарр · замма, фатҳа, касра',GD]].forEach(([k,h,s,col],i)=>{const t=at(u,k)-.05,y=470+i*220;st(rr(60,y,960,196,col),t,t+.7,{hand:1});
   fade(T(`<div style="width:104px;height:104px;border-radius:50%;background:${col};color:#fff;line-height:104px">${i+1}</div>`,146,y+46,58,{css:AP}),t+.1);fade(T(`<div style="width:760px;text-align:left"><div style="font-size:50px;color:${col}">${h}</div><div style="font-size:34px;color:${BR}">${s}</div></div>`,610,y+34,50),t+.25)});
  const t=m.st;dash(60,1390,960,330,t,NV);fade(T('Мабний сўзда:',540,1410,56,{css:AP}),t+.1);fade(T('🔒 охири ўзгармайди',540,1490,42,{col:BR}),at(m,'охири'));fade(T('нимага мабний?',540,1560,48,{col:GD}),at(m,'нимага'));fade(T('қайси ҳолатнинг ўрнида?',540,1632,48,{col:GD}),at(m,'қайси'))},
 g1:([a,o,u1,i1,u2,i2,u3,i3,u4])=>{const g=gap(a,o,1,'book','Бу китоб.');g.tur('исмия','исм билан',u1.st);
  g.soz(0,'hadha',u1.st+.05,u2.st-.15,i1,[at(u1,'исми'),at(u1,'Сукунга'),at(u1,'вазифаси'),at(u1,'рафъда')]);
  yoz([['«бу» — кўрсатиш олмоши',40,60,NV,at(u1,'яъни')],['охири ўзгармайди 🔒',150,50,BR,at(u1,'Сукунга')],['Гап у ҳақда → мубтадо',260,60,RF,at(u1,'Гап у')]],i1.st-.25);
  g.soz(1,'khabar',u2.st+.05,u3.st-.15,i2,[u2.st+.4,at(u2,'мўъраб'),at(u2,'хабар'),at(u2,'марфуъ')]);g.bog(0,1,at(u2,'хабар')+.5);
  yoz([['Мубтадо ҳақида дарак беради',60,56,NV,at(u2,'дарак')],['→ хабар',160,76,RF,at(u2,'хабар')],['охири ўзгаради: <span style="color:#146fd0">замма</span>',300,52,BR,at(u2,'ҳолати')]],i2.st-.25);
  const E=g.E;st(rr(E.x-4,E.y+26,E.w+8,E.h-34,GD,6),u3.st+.2,u3.st+1.1,{hand:1});const L=[fade(T('Жумланинг ўзи-чи?',540,YQ+10,76,{css:AP}),u3.st+.2),fade(T('мустақил гап',540,YQ+140,60,{col:BR}),at(u3,'мустақил')),fade(T('бошқа сўзга боғланмаган',540,YQ+225,50,{col:GR}),at(u3,'бошқа')),fade(T('Эъробда ўрни йўқ',540,YQ+300,80,{css:AP,col:GD}),at(u3,'эъробда'))];
  irBox(i3,Y1+150,270,GD,i3.st-.15);fade(T('Қолган 13 та гапда ҳам шундай',540,Y1+450,50,{col:BR}),u4.st+.3)},
 g2:([a,o,i1,u2,i2])=>{const g=gap(a,o,2,'ruler','Бу чизғич.'),z=at(o,'Чизғич муаннас'),k=at(o,'ҳам муаннас');
  g.soz(0,'hadhihi',z-.1,u2.st-.15,i1,[z+.3,at(o,'касрага'),at(o,'мубтадо'),at(o,'мубтадо')+.4]);
  yoz([['Музаккар',20,48,NV,k,0,800],['هَذَا',70,130,NV,k,1,800],['Муаннас',20,48,GD,k,0,280],['هَذِهِ',70,130,GD,k+.2,1,280],['Чизғич — муаннас: охири '+WD('ة'),380,48,BR,z+.4]],i1.st-.25);
  g.soz(1,'khabar',u2.st+.05,0,i2,[u2.st+.2,u2.st+.5,at(u2,'хабар'),at(u2,'Марфуъ')]);g.bog(0,1,at(u2,'хабар')+.5);g.jml(i2.st+i2.d)},
 g3:([a,o,u1,i1,u2,i2])=>{const g=gap(a,o,3,'board','Доска қаерда?');const h=at(o,'хабар'),A=T('خَبَرٌ مُقَدَّمٌ',g.W[0].cx-10,YQ+40,84,{c:'a',col:NB,mx:440}),M=T('مُبْتَدَأٌ مُؤَخَّرٌ',Math.max(260,g.W[1].cx),YQ+40,84,{c:'a',col:RF,mx:480});fade(A,h);fade(M,h+.6);outs([A,M,arr(300,YQ+30,820,YQ+30,-90,h+.3),fade(T('Хабар олдинга ўтган',540,YQ+250,60,{css:AP}),h)],u1.st-.1);
  g.soz(0,'ayna',u1.st+.05,u2.st-.15,i1,[at(u1,'сўроқ'),at(u1,'фатҳага'),at(u1,'зарфи'),at(u1,'насбда')]);
  const d=at(u1,'Хабарнинг'),b=at(u1,'боғланган'),q=at(u1,'Сўроқ сўзи'),e=i1.st-.25;outs([fade(T('أَيْنَ',800,Y1+60,130,{c:'a',col:NB}),d),dash(110,Y1+85,400,200,d,GR),fade(T('(كَائِنَةٌ)',310,Y1+70,110,{c:'a',col:GR,mx:370}),d+.2),fade(T('тушиб қолган хабар',310,Y1+295,38,{col:GR}),d+.2),fade(T('зарф',800,Y1+295,38,{col:NB}),d),arr(690,Y1+190,530,Y1+190,-60,b-.3),fade(T('боғланган',610,Y1+60,36,{col:GD}),b),fade(T('Сўроқ сўзи гап бошида туради',540,Y1+385,50,{css:AP}),q)],e);
  g.soz(1,'mub',u2.st+.05,0,i2,[u2.st+.2,u2.st+.5,at(u2,'кечиккан'),at(u2,'Марфуъ')]);g.bog(0,1,at(u2,'кечиккан')+.5);g.jml(i2.st+i2.d)},
 g4:sr(4,'well','Сиёҳдон қаерда?',['ayna','mub'],{}),
 g5:([a,o,u1,v1,i1,u2,i2],s)=>{const A1=(z)=>at(u1.t.includes(z)?u1:v1,z);const x=gap(a,o,5,'pen','Қаламни ол.'),E=x.E,yb=E.y+E.h,W=x.w.map(rc);
  const k=at(o,'феълия'),ft=at(o,'феъл билан'),yq=yb+190;
  // жумла тури
  const c0=st(circ(W[0].cx,W[0].y+W[0].h/2,W[0].w/2+24,100,GD),ft,ft+.7,{hand:1});out(c0,u1.st-.1);
  const e1=T('Феъл билан бошланди',540,yq+60,58,{css:AP}),e2=T('Феълия жумла',540,yq+170,92,{css:AP,col:GD}),e3=T('الْجُمْلَةُ الْفِعْلِيَّةُ',540,yq+290,100,{c:'a',col:GD});fade(e1,ft);wr(e2,k,k+.8,{rtl:0});fade(e3,k+.7);outs([e1,e2,e3],u1.st-.05);
  const foc=(i,t,col)=>[st(rr(W[i].x-3,E.y+E.h*.12,W[i].w+8,E.h*.8,col,5),t,t+.5,{hand:1})];
  const role=(i,s2,t,col)=>fade(T(s2,Math.max(200,Math.min(880,W[i].cx)),yb+2,38,{col,mx:440}),t);
  // 1-сўз: хузи
  foc(0,u1.st+.05,GD);role(0,'феъл',A1('буйруқ'),GD);
  const end1=u2.st-.15,fo=A1('Фоили');
  const g1=grid([['феъл: буйруқ (амр)',A1('буйруқ')],['мабний: сукунга',A1('сукунга')],['феъл; фоили яширин',fo],['касраси эъроб эмас',A1('биринчисига касра')]],yq,GD,u1.st+.2);outs(g1,end1);
  const y1=yq+345,q=A1('Бошидаги'),z=A1('Икки сокинни'),ks=A1('биринчисига касра'),eA=fo-.15,L=[];
  add('gold',x.w[0].querySelector('.lc'),q,q+.4,{});
  const h1=T('Сирли касра қаердан келди?',540,y1-22,48,{css:AP});L.push(fade(h1,q));
  const A=T(`<span style="font-weight:700">خُ<span class=s1>ذْ</span></span>`,860,y1+35,112,{c:'a'}),Pl=T('+',690,y1+90,72,{col:GR}),Bb=T(`<span style="color:${GR}">ا</span><span class=s2 style="font-weight:700">لْ</span>قَلَمَ`,450,y1+35,112,{c:'a'});
  const t1=A1('Феълнинг охири'),t2=A1('кейинги сўз');L.push(fade(A,t1-.1),fade(Pl,t2-.1),fade(Bb,t2-.1));
  add('gold',A.querySelector('.s1'),t1+.3,t1+.6,{col:JR});add('gold',Bb.querySelector('.s2'),t2+.4,t2+.7,{col:JR});
  L.push(fade(T('сокин',860,y1+225,38,{col:JR}),t1+.4),fade(T('сокин',450,y1+225,38,{col:JR}),t2+.6));
  L.push(fade(T('Икки сокин кетма-кет ўқилмайди',540,y1+290,44,{col:BR}),z));
  const C=T(`خُ<span style="color:${GD};font-weight:700">ذِ</span> الْقَلَمَ`,540,y1+325,118,{c:'a'});L.push(fade(C,ks));add('pop',C,ks,ks+.35);outs(L,eA);
  // яширин фоил
  const M=[dash(290,y1+75,500,240,fo,NV),fade(T('Фоили яширин',540,y1-15,52,{css:AP}),fo),wr(T('(أَنْتَ)',540,y1+60,140,{c:'a'}),fo+.3,fo+1,{hand:0}),fade(T('«сен»',540,y1+335,56,{col:BR}),A1('«сен»'))];outs(M,i1.st-.25);
  const b1=irBox(i1,y1+20,520,GD,i1.st-.15);outs(b1,end1);
  // 2-сўз: ал-қалама
  foc(1,u2.st+.05,NB);role(1,'мафъулун биҳ',at(u2,'мафъулун'),NB);const mn=at(u2,'Мансуб'),fh=at(u2,'фатҳа');add('gold',x.w[1].querySelector('.lc'),fh,fh+.4,{col:NB});
  grid([['исм',u2.st+.3],['мўъраб',u2.st+.8],['мафъулун биҳ',at(u2,'мафъулун')],['мансуб, фатҳа',mn]],yq,NB,u2.st+.1);
  const nn=at(u2,'нимани'),R=[fade(T('Нимани ол?',540,y1+60,72,{css:AP}),nn),fade(T('Қаламни',540,y1+180,88,{css:AP,col:NB}),at(u2,'Қаламни'))];outs(R,i2.st-.25);
  irBox(i2,y1+20,430,NB,i2.st-.15);
  const jm=T('وَالْجُمْلَةُ لَا مَحَلَّ لَهَا مِنَ الْإِعْرَابِ',540,y1+455,46,{c:'a',col:GR});fade(jm,i2.st+i2.d+.2)},
 g6:([a,o,u1,i1,u2,i2])=>{const g=gap(a,o,6,'nb','Дафтарни келтир.');g.tur('феълия','Яна',u1.st);const y=at(u1,'Охиридаги'),q=at(u1,'тушган'),f=at(u1,'Фоили'),j=at(u1,'фақат');
  g.soz(0,'hati',u1.st+.05,u2.st-.15,i1,[at(u1,'буйруқ'),at(u1,'мабний'),f,q]);
  yoz([['Фақат буйруқ шакли бор',60,58,NV,j],['жомид феъл',160,70,GD,at(u1,'жомид')]],y-.1);
  const X=T('هَاتِ<span class=yo>ي</span>',540,Y1+10,170,{c:'a'}),r=rc(X.querySelector('.yo')),C=P(`M${r.x-14} ${r.y+r.h*.75}L${r.x+r.w+14} ${r.y+r.h*.3}`,JR,9),Z=T('هَاتِ',540,Y1+290,140,{c:'a',col:GD});add('gold',X.querySelector('.yo'),y+.3,y+.6,{col:JR});outs([fade(X,y),st(C,q,q+.4,{hand:1}),fade(T('иллат ҳарфи',r.cx-170,r.y+r.h-14,40,{col:JR}),at(u1,'иллат')),fade(Z,at(u1,'феъл шу'))],f-.1);
  anta(f,at(u1,'«сен»'),i1.st-.25);
  g.soz(1,'maful',u2.st+.05,0,i2,[u2.st+.2,u2.st+.5,at(u2,'мафъулун'),at(u2,'Мансуб')]);g.bog(0,1,at(u2,'мафъулун')+.5);g.jml(i2.st+i2.d)},
 g7:sr(7,'paper','Бу варақ.',['hadha','khabar'],{k:'Ўзингиз'}),
 g8:sr(8,'book','Китобни ол.',['amr','maful'],{k:'Навбат',f:(o,c,g,L)=>L.push(fade(T('Эсланг: касра қаердан келган? Фоили қани?',540,Y1+310,40,{col:GD}),at(o,'Касрани')))}),
 g9:([a,o,u1,i1,u2,i2,u3,u4,hA,u5,hB,u6,i3])=>{const g=gap(a,o,9,'ruler','Бу нима? – Чизғич.'),W=g.W,E=g.E,s=at(o,'савол'),j=at(o,'жавоб'),x0=W[1].x-12,x1=W[0].x+W[0].w+12;
  outs([st(rr(x0,E.y+2,x1-x0,E.h-4,NV,5),s,s+.6,{hand:1}),st(rr(W[2].x-10,E.y+2,W[2].w+24,E.h-4,GD,5),j,j+.6,{hand:1}),fade(T('савол',(x0+x1)/2,YB+2,44),s),fade(T('жавоб',W[2].cx,YB+2,44,{col:GD}),j),fade(T('2 та жумла',540,YQ+90,92,{css:AP}),at(o,'иккита'))],u1.st-.05);
  const lw={lw:230,mm:930,mn:150};g.soz(0,'ma',u1.st+.05,u2.st-.15,i1,[at(u1,'сўроқ'),at(u1,'Сукунга'),at(u1,'мубтадо'),at(u1,'рафъда')],lw);
  g.soz(1,'hadhihiK',u2.st+.05,u3.st-.15,i2,[u2.st+.3,at(u2,'Касрага'),at(u2,'хабар'),at(u2,'рафъда')],lw);
  yoz([['«Нима?» — '+WD('مَا'),80,72,RF,u1.st+.2]],i1.st-.25);yoz([['Мубтадо эмас, хабар',80,72,RF,at(u2,'хабар')]],i2.st-.25);
  const t=u3.st,R=[fade(T('Иккала эъроб ҳам жоиз',540,YQ,66,{css:AP}),t+.2)];[[YQ+130,'мубтадо','хабар',NV,t+.4],[YQ+430,'олдинга ўтган хабар','кечиккан мубтадо',GD,at(u3,'«нима»')]].forEach(([y,p,q,col,z],n)=>R.push(st(rr(60,y,960,270,col),z,z+.6),fade(T(n+1,110,y+14,44,{col}),z),fade(T('مَا',780,y+10,120,{c:'a',col}),z+.1),fade(T('هَذِهِ',330,y+10,120,{c:'a',col}),z+.3),fade(T(p,780,y+205,38,{col:BR}),z+.2),fade(T(q,330,y+205,38,{col:BR}),n?at(u3,'«бу»'):z+.4)));R.push(fade(T('Маъно ўзгармайди',540,YQ+740,54,{col:NV}),at(u3,'Маъно')));outs(R,u4.st-.1);
  st(rr(W[2].x-3,E.y+E.h*.12,W[2].w+8,E.h*.8,RF,5),u4.st+.1,u4.st+.6,{hand:1});
  const end=i3.st-.3,O=[],k2=at(u4,'Тушиб');O.push(fade(T('Мубтадоси тушиб қолган',540,YQ-5,64,{css:AP}),at(u4,'Мубтадоси')),fade(T('саволдан маълум',540,YQ+85,46,{col:GR}),at(u4,'саволдан')));
  [[hA,u5,'هِيَ','у — чизғич',YQ+170,NV],[hB,u6,'هَذِهِ','бу — чизғич',YQ+530,GD]].forEach(([h,u,m,z,y,col],n)=>{const t=n?h.st-.4:k2;O.push(dash(640,y+22,300,190,t,col),fade(T(`(${m})`,790,y,130,{c:'a',col,mx:290}),h.st-.1),fade(T('مِسْطَرَةٌ',350,y,130,{c:'a'}),h.st+.3),fade(T(z,540,y+225,46,{col:BR}),u.st+.1));if(n)O.push(fade(T('ёки',540,y-62,38,{c:'pill',css:'color:#fff;'}),t))});O.push(fade(T('Иккаласи ҳам тўғри ✓',540,Y1+490,54,{css:AP,col:NB}),at(u6,'Иккаласи')));outs(O,end);
  g.soz(2,'khabarH',i3.st-.3,0,i3,[],lw);g.jml(i3.st+i3.d)},
 g10:([a,o,i1,u2,i2,u3,i3])=>{const g=gap(a,o,10,'fpen','Сиёҳли ручкани келтир.'),W=g.W,l3={lw:300,mm:930,mn:170};g.soz(0,'hati',at(o,'«Келтир»'),u2.st-.15,i1,[],{lw:200,mm:930});
  const k=at(u2,'музоф'),q=at(u2,'Шунинг');g.soz(1,'mudaf',u2.st+.05,u3.st-.15,i2,[u2.st+.2,u2.st+.5,at(u2,'мафъулун'),at(u2,'мансуб')],l3);
  outs([fade(T('قَلَمَ',760,Y1+20,140,{c:'a',col:NB}),k-.6),fade(T('الْحِبْرِ',330,Y1+20,140,{c:'a',col:JR}),k-.4),fade(T('музоф',760,Y1+265,46,{col:NB}),k),arr(690,Y1+50,420,Y1+50,-60,k),fade(T('танвин йўқ, «ал» ҳам йўқ',540,Y1+365,56,{col:NV}),q+.6)],i2.st-.25);
  g.soz(2,'milayh',u3.st+.05,0,i3,[u3.st+.2,u3.st+.5,at(u3,'музофун'),at(u3,'Мажрур')],l3);yoz([['Нимага қаратилган? → сиёҳга',90,56,NV,at(u3,'олдинги')],['«сиёҳ қалами»',200,66,JR,at(u3,'олдинги')+.8]],i3.st-.25);g.bog(1,2,at(u3,'музофун')+.4);g.jml(i3.st+i3.d)},
 g11:sr(11,'quill','Перони ол.',['amr','maful'],{k:'Ўзингиз'}),
 g12:sr(12,'nb','Дафтар қаерда?',['ayna','mub'],{k:'Олтинчи',c:1,f:(o,c,g,L,I)=>{const z=at(o,'мансуб'),b=at(o,'Бу ерда');L.push(fade(T(`6-гап: <span style="font-family:Am;font-size:1.6em;color:${NB}">الْكُرَّاسَةَ</span> — мансуб`,540,Y1+130,46,{col:BR}),z),fade(T(`12-гап: <span style="font-family:Am;font-size:1.6em;color:${RF}">الْكُرَّاسَةُ</span> — ?`,540,Y1+230,46,{col:BR}),b));
   const e=I[0].st-.45,m=c.st;outs([fade(T('الْكُرَّاسَةُ',540,YQ+40,200,{c:'a',col:RF}),m),fade(T('марфуъ',540,YQ+440,90,{css:AP,col:RF}),at(c,'марфуъ')),fade(T('чунки вазифаси — мубтадо',540,YQ+570,56,{col:BR}),at(c,'чунки'))],e)}}),
 g13:sr(13,'paper','Варақ қаерда?',['ayna','mub'],{k:'Бу сафар',f:(o,c,g,L)=>L.push(fade(T('арабча, овоз чиқариб 🗣️',540,Y1+320,48,{col:GD}),at(o,'овоз')))}),
 g14:([a,o,i1,u2,i2])=>{const g=gap(a,o,14,'ink','Бу сиёҳ.');outs([fade(T('Бу — тўлиқ гап',540,YQ+90,84,{css:AP}),at(o,'Бу тўлиқ')),fade(T('«бу» — мубтадо',540,YQ+230,60,{col:RF}),at(o,'«бу»')),fade(T('«сиёҳ» — хабар',540,YQ+320,60,{col:RF}),at(o,'«сиёҳ»'))],i1.st-.5);
  g.soz(0,'hadha',i1.st-.45,u2.st-.15,i1);const f=at(u2,'хабар бу'),m=at(u2,'Иккала'),z=at(u2,'олдинда');
  g.soz(1,'khabar',u2.st+.05,0,i2,[u2.st+.2,u2.st+.5,f,at(u2,'марфуъ')]);g.bog(0,1,f+.4);
  yoz([['1-гап',10,42,GR,u2.st+.3,0,800],['كِتَابٌ',40,120,NV,u2.st+.3,1,800],['14-гап',10,42,GR,f,0,290],[`<span style="color:${GD}">الْ</span>حِبْرُ`,40,120,NV,at(u2,'«ал»'),1,290],['Иккала сўз ҳам маърифа (аниқ)',300,50,BR,m],['→ мубтадо олдинда туриши шарт',385,52,RF,z]],i2.st-.25);g.jml(i2.st+i2.d)},
 xulosa:(v)=>{head('Хулоса');const a=v[0],z=v[7];wr(T('Баракалла!',540,300,92,{css:AP}),a.st+.1,a.st+1.1,{rtl:0});fade(T('14 та гапни тўлиқ эъроб қилдингиз',540,430,44,{col:GR}),at(a,'ҳамма'));const c=(x,k)=>`<span style="color:${k}">${x}</span>`;
  [['Мўъраб ва мабний','ҳолати, аломати · нимага мабний, ўрни'],['«Бу» доим мубтадо эмас',`${WD('مَا هَذِهِ؟')} — бу ерда у хабар`],['«Қаерда» — зарф','олдинга ўтган хабарга боғланади'],['Буйруқ феъли','фоили яширин «сен» · «нимани?» — мафъулун биҳ'],['Икки сокин учрашса',`${WD('خُذِ الْقَلَمَ')} — касра эъроб эмас`],['Вазифа ўзгарса, охири ҳам ўзгаради',`${c(WD('الْكُرَّاسَةَ'),NB)} — ${c(WD('الْكُرَّاسَةُ'),RF)}`]].forEach(([h,s],i)=>{const e=v[i+1],y=530+i*176,k=i%2?GD:NV;st(rr(60,y,960,160,k,4),e.st,e.st+.7,{hand:1});
   fade(T(`<div style="width:90px;height:90px;border-radius:50%;background:${k};color:#fff;line-height:90px">${i+1}</div>`,134,y+35,50,{css:AP}),e.st+.1);const X=T(`<div style="width:800px;height:160px;display:flex;flex-direction:column;justify-content:center"><div style="line-height:58px;color:${NV}"><span class=ft style="font-size:44px">${h}</span></div><div style="line-height:56px;color:${BR}"><span class=ft style="font-size:36px">${s}</span></div></div>`,604,y,34);X.querySelectorAll('.ft').forEach((q)=>{const w=q.offsetWidth;if(w>780)q.style.fontSize=parseFloat(q.style.fontSize)*780/w+'px'});fade(X,e.st+.5)});
  fade(T('Матнни ўқинг, ҳар сўзни эъроб қилинг',540,1620,44,{col:BR}),z.st+.3);fade(T('Кейинги дарсда кўришгунча!',540,1705,62,{css:AP,col:GD}),at(z,'Кейинги'))}
});
init=function(ev){EV=ev;let w='';for(let i=0;i<4;i++){w+=`<path d="M430 ${-10-i*9}C640 ${40+i*10} 800 ${40-i*6} 1100 ${190+i*16}"/><path d="M-10 ${1712+i*10}C260 ${1660+i*12} 420 ${1850-i*8} 800 ${1935+i*6}"/>`}$('bg').innerHTML=w;
 const F={1:'kirish',2:'savol',17:'xulosa'};for(let i=1;i<15;i++)F[i+2]='g'+i;for(const s of [...new Set(ev.map(e=>e.s))]){const v=ev.filter(e=>e.s===s);if(!F[s]){console.error('саҳна йўқ '+s);continue}SC.push({f:F[s],v,a:v[0].st,b:v[v.length-1].e})}return SC.map(s=>[s.f,s.a,s.b])}
