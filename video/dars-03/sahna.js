// 3-дарс (14 сийға, амр, янги таркиблар): саҳналар (umumiy/qoida.js устига)
Object.assign(IM,{kursi:'🪑',oqish:'📖',sinf:'🧑‍🏫'});
const PF='#b35900',SF='#0b7a5c';
// мезон ҳарфлари ажратилган шакл: «[» боши «]» ўзак «{» охири «}» → рангли бўлаклар
const sg=(s)=>s.replace(/\[(.*?)\]/g,'<span class=pf>$1</span>').replace(/\{(.*?)\}/g,'<span class=sf>$1</span>').replace(/<(.*?)>/g,(m,x)=>/^(span|\/span)/.test(x)?m:`<span class=k3>${x}</span>`);
const col=(e,c,t,k)=>e.querySelectorAll('.'+c).forEach(z=>add('gold',z,t,t+.35,{col:k}));
const pill=(s,x,y,sz,bg,t,o={})=>add('pop',T(s,x,y,sz,{c:'pill',css:`background:${bg};color:#fff;`,...o}),t,t+.4);
const strike=(e,t)=>{const r=rc(e);st(P(`M${r.x-8} ${r.y+r.h*.72}L${r.x+r.w+8} ${r.y+r.h*.42}`,'#c0392b',7),t,t+.35)};
Object.assign(B,{
 q1:([u])=>{const bg=document.createElement('div');bg.style.cssText='position:absolute;inset:0;width:1080px;height:1920px;background:radial-gradient(circle at 50% 38%,#17407a,#081a36 72%)';$('st').append(bg);
  wr(T('Қуръонда',540,210,104,{css:AP,col:GG}),-.5,.7,{rtl:0});fade(T('гап бошида келган амр феъли',540,360,56,{col:WH}),at(u,'гап бошида'));fade(T('сулосий мужаррадда',540,440,52,{col:'#9fd0ff'}),at(u,'сулосий'));
  const w=T(`<span class=pf>ا</span>قْرَأْ`,500,520,330,{c:'a',col:WH}),x=at(u,'амр');wr(w,x,x+.9);const q=at(u,'қандай'),l=rc(w.querySelector('.pf'));col(w,'pf',q,GG);st(circ(l.cx,l.y+l.h*.52,l.w/2+46,170,GG,7),q,q+.5);add('pop',T('؟',905,600,170,{c:'a',col:'#ff9d8a'}),q+.3,q+.7);
  fade(T('қандай ҳаракат билан ўқилади?',540,1140,58,{col:WH}),q+.4);[[830,'اُ','замма'],[540,'اَ','фатҳа'],[250,'اِ','касра']].forEach(([X,a,n],i)=>{const t=at(u,'ҳаракат')+.3+i*.3;ar(a,X,1215,150,t,{raw:1,col:GG});fade(T(n,X,1478,42,{col:'#c9d6ea'}),t+.15,{nh:1})});
  const d=at(u,'Жавоби');add('pop',T('🔐 Жавоби — шу дарсда!',540,1590,58,{c:'pill',css:`background:${GG};color:#081a36;`}),d+.1,d+.5)},

 q2:([u])=>{head('Нимани ўрганамиз');ttl3('Матнда 24 та гап бор',300,u.st);const nw=[5,10,11,13,14,15,16,17,18,20],y0=430,t1=at(u,'фақат янгиларини');
  for(let i=1;i<=24;i++){const c=(i-1)%6,r=Math.floor((i-1)/6),x=75+c*158,y=y0+r*128,N=nw.includes(i),b=rr(x,y,138,108,GR,3);fade(b,u.st+.2+i*.03,{nh:1});const e=T(i,x+69,y+20,50,{col:GR});fade(e,u.st+.2+i*.03,{nh:1});
   if(N){const t=t1+nw.indexOf(i)*.07;const g=document.createElement('div');g.className='box';g.style.cssText=`left:${x}px;top:${y}px;width:138px;height:108px;background:${GG}aa`;$('st').prepend(g);fade(g,t);st(rr(x,y,138,108,GD,5),t,t+.3,{nh:1});add('gold',e,t,t+.3,{col:NV,from:GR})}}
  fade(T(`<span style="color:${GD}">■</span> 10 та гапда янгилик бор`,540,y0+530,46,{col:BR}),t1+.8);
  [['Аввал','Феълни туслаймиз: 14 сийға',NV],['буйруқ','Буйруқ феъли ясаймиз',GD],['кейин','Янги таркибларни эъроб қиламиз',GN]].forEach(([k,s,c],i)=>{const t=at(u,k),y=y0+650+i*165;st(rr(60,y,960,140,c),t,t+.7,{hand:1});fade(T(`${i+1}. ${s}`,540,y+36,50,{col:c,mx:900}),t+.3)})},

 q3:([u1,u2,a1,a2,u3,a3,a4,u4,a5,u5,u6])=>{head('Музореъ феълнинг 14 сийғаси');
  const X=(i)=>640-i*300,C={};['бир киши','икки киши','кўпчилик'].forEach((s,i)=>fade(T(s,X(i)+145,262,32,{col:GR}),at(u2,['Бир киши','икки киши','кўпчилик'][i])));
  const row=(y,A,F,M,lb)=>{const W=A.t.split('، ');F.forEach((f,i)=>{const x=X(i);fade(rr(x,y,290,196,'#b9ad90',3),u1.st+.3);const e=T(sg(f),x+145,y-14,90,{c:'a',mx:270}),t=at(A,W[i]);wr(e,t,t+.7,{hand:i===0});fade(T(M[i],x+145,y+144,31,{col:BR,mx:270}),t+.45);C[y+'.'+i]=e});
   if(lb)fade(T(lb,990,y+76,32,{col:GR,css:'transform:translateX(-50%) rotate(90deg);'}),A.st-.2)};
  const grp=(y,n,ar_,k,c,t)=>{fade(T(`${n} ${AS(ar_,c,1.35)}`,470,y,40,{col:c}),t);return y+74};
  let y=grp(318,'Ғоиб: «у», «улар»','غَائِبٌ','ғоиб',NV,at(u1,'ғоиб'));const Y1=y;
  row(y,a1,['[يَ]كْتُبُ','[يَ]كْتُبَ{انِ}','[يَ]كْتُب{ُونَ}'],['у ёзади','улар иккови ёзади','улар ёзади'],'эркак');row(y+208,a2,['[تَ]كْتُبُ','[تَ]كْتُبَ{انِ}','[يَ]كْتُبْ{نَ}'],['у ёзади','улар иккови ёзади','улар ёзади'],'аёл');
  y=grp(y+412,'Мухотаб: «сен», «сизлар»','مُخَاطَبٌ','',GD,at(u1,'мухотаб'));const Y2=y;
  row(y,a3,['[تَ]كْتُبُ','[تَ]كْتُبَ{انِ}','[تَ]كْتُب{ُونَ}'],['сен ёзасан','иккингиз ёзасиз','сизлар ёзасиз'],'эркак');row(y+208,a4,['[تَ]كْتُب{ِينَ}','[تَ]كْتُبَ{انِ}','[تَ]كْتُبْ{نَ}'],['сен ёзасан','иккингиз ёзасиз','сизлар ёзасиз'],'аёл');
  y=grp(y+412,'Мутакаллим: «мен», «биз»','مُتَكَلِّمٌ','',GN,at(u1,'мутакаллим'));row(y,a5,['[أَ]كْتُبُ','[نَ]كْتُبُ'],['мен ёзаман','биз ёзамиз']);const Y3=y;
  const n=at(u1,'ўн тўртта'),big=T('14',195,Y3+16,110,{col:GD,css:AP});add('pop',big,n,n+.4);fade(T('6 + 6 + 2',195,Y3+140,32,{col:GR}),at(u1,'иккитаси'));
  const b=at(u5,'Феълнинг боши'),all=Object.values(C),cl_=(s,t,x0)=>{const e=T(s,540,Y3+215,44,{mx:1000,col:NV,...x0});fade(e,t);return e};all.forEach((e,i)=>col(e,'pf',b+i*.04,PF));
  const z1=cl_(`Боши — <span style="color:${PF}">ким</span>: ${AS('أ، ن، ي، ت',PF,1.5)}`,b);const c=at(u5,'Охири эса');out(z1,c-.1);
  const z2=cl_(`Охири — <span style="color:${SF}">сони ва жинси</span>`,c);const d=[['алиф',['انِ'],'икки киши'],['вов',['ُونَ'],'кўпчилик эркак'],['ёлғиз',['نَ'],'кўпчилик аёл']];out(z2,at(u5,'алиф')-.1);let pr=null;
  d.forEach(([k,f,m])=>{const t=at(u5,k);all.forEach(e=>{const q=e.querySelector('.sf');if(q&&q.textContent===f[0])add('gold',q,t,t+.35,{col:SF})});if(pr)out(pr,t-.1);pr=cl_(`${AS(f[0].replace('ُونَ','ـُونَ').replace(/^نَ$/,'ـنَ').replace('انِ','ـانِ'),SF,1.6)} — ${m}`,t)});
  const g=at(u6,'Масалан');out(pr,u6.st-.1);const z3=cl_('Баъзи шакллар бир хил кўринади',u6.st);out(z3,g-.1);
  [[Y1+205,at(u6,'«у аёл')],[Y2-3,at(u6,'«сен')]].forEach(([y_,t])=>{st(rr(X(0)-4,y_,298,202,'#c0392b',6),t,t+.5,{hand:1})});
  cl_(`«у аёл ёзади» = «сен ёзасан»: маъносидан ажратамиз`,g+.2,{col:'#c0392b'})},

 q4:([u1,a1,u2,u3,a2])=>{head('Буйруқ феъли ясаш');ttl3('Мухотабдан амр ясаймиз',285,u1.st);
  const R=[[u1,'Мухотаб','«сен ёзасан»','[تَ]كْتُبُ',NV,at(u1,'мухотабдан'),a1.st],[u2,'1-қадам','музореъ ҳарфи туширилади','كْتُبُ',GD,at(u2,'Биринчи'),at(u2,'туширилади')],[u2,'2-қадам','охирига сукун','كْتُب{ْ}',GD,at(u2,'Иккинчи'),at(u2,'сукун')],[u3,'3-қадам','бошига ҳамзаи васл','[اُ]كْ<تُ>بْ',GN,at(u3,'Учинчи қадам'),a2.st]];const E=[];
  R.forEach(([,n,s,f,c,t,tw],i)=>{const y=400+i*232;st(rr(60,y,960,200,c),t,t+.7,{hand:1});fade(T(n,290,y+38,50,{col:c,css:AP}),t+.3);fade(T(s,290,y+112,36,{col:BR,mx:430}),t+.5);const e=T(sg(f),765,y-16,132,{c:'a',mx:470});wr(e,tw,tw+.8);E.push(e);if(i)arr(765,y-34,765,y+2,0,t,GR)});
  strike(E[0].querySelector('.pf'),at(u2,'туширилади')-.2);col(E[2],'sf',at(u2,'сукун')+.6,JR);const k=at(u2,'Энди сўз');const r=rc(E[2]);const w=fade(T('сокин ҳарф билан бошланди: ўқиб бўлмайди ❌',540,1345,42,{col:'#c0392b'}),k);out(w,u3.st-.1);
  const q=at(u3,'бошига алиф'),g=T(AS('اُ',GN,1),765,1096+34,120,{col:GN});fade(g,q);out(g,a2.st-.35);
  const y=1350,z=at(u3,'Учинчи ҳарфда'),f=at(u3,'Фатҳа');fade(T('Учинчи ҳарфга қаранг:',540,y,48,{col:NV,css:AP}),z);
  [[z+.4,560,AS('ـُ',JR,2.2),AS('اُ',GN,1.9),'замма','замма'],[f,80,AS('ـَ ـِ',JR,2.2),AS('اِ',GN,1.9),'фатҳа, касра','касра']].forEach(([t,x,a,b,n,m])=>{st(rr(x,y+84,440,250,NV),t,t+.6,{hand:1});fade(T(a,x+325,y+104,46),t+.2);fade(T(n,x+315,y+248,34,{col:JR,mx:210}),t+.2,{nh:1});fade(T('←',x+205,y+150,64,{col:GR}),t+.5);fade(T(b,x+110,y+110,46),t+.6);fade(T(m,x+110,y+248,34,{col:GN}),t+.6,{nh:1})});
  col(E[3],'pf',a2.st+.8,GN);col(E[3],'k3',a2.st+.8,JR);const v=rc(E[3].querySelector('.k3'));st(circ(v.cx,v.y+v.h*.5,v.w/2+24,82,JR),a2.st+.9,a2.st+1.4,{hand:1})},

 q4b:([a,b])=>{head('Буйруқ феъли ясаш');ttl3('Учинчи ҳарф ҳал қилади',300,a.st-.2);
  [[a,430,'Учинчи ҳарф заммали — алиф ҳам замма',[['[اُ]دْ<خُ>لْ','кир','اُدْخُلْ'],['[اُ]قْ<عُ>دْ','ўтир','اُقْعُدْ']],NV],[b,1060,'Учинчи ҳарф фатҳали — алиф касра',[['[اِ]قْ<رَ>أْ','ўқи','اِقْرَأْ'],['[اِ]فْ<هَ>مْ','тушун','اِفْهَمْ']],GD]].forEach(([A,y,s,W,c])=>{st(rr(60,y,960,560,c),A.st-.1,A.st+.8);fade(T(s,540,y+30,44,{col:c,mx:900}),A.st);
   W.forEach(([f,m,w],i)=>{const t=at(A,w),e=T(sg(f),i?300:780,y+110,170,{c:'a',mx:430});wr(e,t,t+.7);col(e,'pf',t+.7,GN);col(e,'k3',t+.7,JR);const r=rc(e.querySelector('.k3'));st(circ(r.cx,r.y+r.h*.5,r.w/2+26,100,JR),t+.75,t+1.2,{hand:1});fade(T(m,i?300:780,y+455,50,{col:BR}),t+.5)})})},

 q4s:([u])=>{head('Сир очилди 🔓');ttl3('Қуръонда ҳам шундай',290,at(u,'Қуръонда'));fade(T('сулосий мужаррад — асли уч ҳарфли феъл',540,386,38,{col:GR}),at(u,'сулосий'));
  const k=at(u,'учинчи'),z=at(u,'Замма'),f=at(u,'Фатҳа ёки'),n=at(u,'Фатҳа билан');
  // оятлар — фойдаланувчи рухсати билан, фақат арабчаси ва сураси (матни quranenc.com ва quron/t.js билан солиштирилган)
  [[462,NV,'[اُ]دْ<خُ>لْ','кир','3-ҳарф замма','алиф замма билан',z,'билан ўқилади','[ا]دْ<خُ>لُوهَا بِسَلَامٍ آمِنِينَ','Ҳижр сураси'],[1010,GD,'[اِ]قْ<رَ>أْ','ўқи','3-ҳарф фатҳа ёки касра','алиф касра билан',f,'касра билан','[ا]قْ<رَ>أْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ','Алақ сураси']].forEach(([Y,c,w,m,a,b,t,q,o,su],i)=>{st(rr(60,Y,960,536,c),at(u,'гап бошида')+i*.4,at(u,'гап бошида')+.5+i*.4);
   const e=T(sg(w),790,Y+6,150,{c:'a',mx:400}),s=at(u,'алиф билан')+i*.5;wr(e,s,s+.6);fade(T(m,790,Y+238,42,{col:BR}),s+.6,{nh:1});const r=rc(e.querySelector('.k3'));col(e,'k3',k+i*.4,JR);st(circ(r.cx,r.y+r.h*.5,r.w/2+22,95,JR),k+i*.4,k+.4+i*.4);
   fade(T(a,310,Y+50,42,{col:JR,mx:440}),t);fade(T('↓',310,Y+110,54,{col:GR}),t+.1);const y=at(u,q);col(e,'pf',y,GN);fade(T(b,310,Y+190,48,{col:GN,mx:440}),y);
   const g=T(`﴿${sg(o)}﴾`,540,Y+302,88,{c:'a',mx:900,col:c});wr(g,y+.2,y+1.6);col(g,'pf',y+1,GN);col(g,'k3',y+1,JR);fade(T(su,205,Y+466,38,{col:GR}),y+1.7)});
  st(rr(160,1572,700,120,'#c0392b'),n,n+.5);fade(T(`${AS('اَ','#c0392b',1.6)} Фатҳа билан ўқилмайди`,510,1596,46,{col:'#c0392b',mx:660}),n+.4)},

 q4c:([u,a,b])=>{head('Буйруқ феъли ясаш');ttl3('Мухотаб → амр: олти шакл',285,u.st);fade(T('Мухотаб',790,392,44,{col:NV}),u.st+.2);fade(T('Амр',290,392,44,{col:GN}),at(u,'амрники'));
  const M=['[تَ]كْتُبُ','[تَ]كْتُبَا{نِ}','[تَ]كْتُبُو{نَ}','[تَ]كْتُبِي{نَ}','[تَ]كْتُبَا{نِ}','[تَ]كْتُبْ{نَ}'],W=[...a.t.split('، ').map(w=>[a,w]),...b.t.split('، ').map(w=>[b,w])],UZ=['ёз','иккингиз<br>ёзинг','ёзинглар','ёз','иккингиз<br>ёзинг','ёзинглар'],t0=at(u,'нун тушади'),q=at(u,'фақат');
  M.forEach((m,i)=>{const y=455+i*212+(i>2?30:0),c=i<3?NV:GD,e=T(sg(m),790,y-12,112,{c:'a',mx:430});fade(rr(560,y,460,190,c,4),u.st+.2);fade(e,u.st+.3+i*.1,{nh:1});fade(rr(60,y,420,190,c,4),at(u,'амрники')+i*.06);arr(548,y+95,492,y+95,0,at(u,'амрники')+.2+i*.06,GR);IT.slice(-2).forEach(z=>z.nh=1);
   const s=e.querySelector('.sf');if(s){if(i<5)strike(s,t0+i*.12);else{const r=rc(s);add('gold',s,q,q+.3,{col:GN});st(circ(r.cx,r.y+r.h*.55,r.w/2+22,70,GN),q,q+.5,{hand:1})}}
   const[A,w]=W[i],t=i>2?at(A,w):at(A,w),z=T(words(w),345,y-12,112,{c:'a',mx:250,col:GN});wr(z,t,t+.7,{hand:i%3===0});fade(T(UZ[i],145,y+(UZ[i].includes('<')?55:75),30,{col:BR,mx:150}),t+.4)});
  fade(T('эркак',1046,740,32,{col:GR,css:'transform:translateX(-50%) rotate(90deg);'}),u.st+.4,{nh:1});fade(T('аёл',1046,1400,32,{col:GR,css:'transform:translateX(-50%) rotate(90deg);'}),u.st+.4,{nh:1})},

 q4d:([u,a,o])=>{head('Ўзингизни синанг');wr(T('Ўзингиз ясанг',540,320,84,{css:AP}),u.st,u.st+1,{rtl:0});const s=at(u,'«сен'),m=at(u,'«тушун»');
  st(rr(560,520,440,470,NV),s,s+.7,{hand:1});fade(T('«сен тушунасан»',780,870,44,{col:BR,mx:400}),s);st(rr(80,520,440,470,GN),m,m+.7,{hand:1});fade(T('«тушун»',300,870,44,{col:BR}),m,{nh:1});
  const q=T('؟',300,600,190,{c:'a',col:GR});fade(q,m+.3,{nh:1});out(q,at(a,'اِفْهَمْ')-.3);out(dots('Ўйланг',u.st+u.d,u.e,1120),a.st);
  const x=T(sg('[تَ]فْ<هَ>مُ'),780,560,165,{c:'a',mx:420}),y=T(sg('[اِ]فْ<هَ>مْ'),300,560,165,{c:'a',mx:420,col:NV}),t=at(a,'اِفْهَمْ');wr(x,s+.3,s+1);wr(y,t,t+.7);fade(T('←',540,725,40,{col:GR}),t-.3);
  const f=at(o,'фатҳа'),k=at(o,'касра');col(y,'k3',f,JR);col(x,'k3',f,JR);const r=rc(y.querySelector('.k3'));st(circ(r.cx,r.y+r.h*.5,r.w/2+24,95,JR),f,f+.5,{hand:1});col(y,'pf',k,GN);
  fade(T(`Учинчи ҳарф: ${AS('هَ',JR,1.7)} фатҳа`,540,1130,56,{col:JR}),f);fade(T(`Алиф: ${AS('اِ',GN,1.7)} касра`,540,1260,56,{col:GN}),k)},

 q5:([u,a,o])=>{head('«Кирмоқ» феълидан кейинги жой');const z=at(u,'зарф дейилади'),d=at(u,'доим насбда'),m=at(u,'зарфи макон'),k=at(u,'«Кирмоқ»');
  st(rr(60,290,960,400,NS_),u.st,u.st+.9,{hand:1});fade(T('Иш қаерда? Қачон?',540,310,52,{col:BR}),at(u,'қаерда'));fade(T(`→ зарф <span style="color:${GR};font-size:.8em">(ظَرْفٌ)</span>`,540,388,58,{col:NS_,css:AP}),z);fade(T('доим насбда 🔒',250,486,42,{col:NS_}),d);fade(T('жой номи — зарфи макон',715,486,42,{col:NV,mx:530}),m);
  fade(T(`«Кирмоқ» ${AS('دَخَلَ',GD)} + жой номи = зарфи макон`,540,580,46,{col:GD,mx:900}),k);
  const s=sent(a.t,705,170,a.st,a.st+Math.max(1,a.d)),E=rc(s.e),yb=E.y+E.h;fade(T('Даҳлизга кир.',540,yb+66,52,{col:BR}),o.st);const n=at(o,'мансуб'),w=at(o,'зарфи макон'),q=at(o,'«қаерга?»'),f=at(o,'«Кир»');
  bx(s.e,s.w[1],at(o,'«Даҳлиз»'),NS_);rang(s.w[1],at(o,'фатҳа'),NS_);oxr(s.w[1],at(o,'фатҳа'),NS_);lb(s.w[1],w,'зарфи макон',NS_,yb+6,42);bx(s.e,s.w[0],f,GD);lb(s.w[0],f+.2,'феъл',GD,yb+6,42);
  const y=yb+190;irq({t:'الرَّدْهَةَ: ظَرْفُ مَكَانٍ مَنْصُوبٌ وَعَلَامَةُ نَصْبِهِ الْفَتْحَةُ الظَّاهِرَةُ، مُتَعَلِّقٌ بِالْفِعْلِ قَبْلَهُ'},y,300,NS_,n-.2);
  fade(T('қаерга? → даҳлизга',540,y+318,46,{col:NS_}),q);const A=rc(s.w[1]),F=rc(s.w[0]);arr(A.cx,E.y+22,F.cx,E.y+22,-70,f+.3,GD,1);fade(T('«кир» феълига боғланган',540,y+388,42,{col:GD}),f+.4);const j=at(o,'Уни мафъулун');fade(T('Мафъулун биҳ дейиш ҳам жоиз',540,y+462,42,{col:GR}),j)},

 qs:([a,u],s)=>{head('Ўзингизни синанг');const x=sent(a.t,330,175,a.st,a.st+Math.max(1,a.d)),E=rc(x.e),yb=E.y+E.h;fade(T(s.uz,540,yb+80,54,{col:BR}),u.st);const t=u.st+u.d,R=t+4.8;
  wr(T(s.q,540,yb+230,66,{css:AP}),at(u,s.k),at(u,s.k)+.8,{rtl:0});out(dots('Ўйланг',t,R,yb+420),R);s.L.forEach(([w,l,c,r],i)=>{const z=R+.1+i*.35,A=rc(x.w[w]),Z=rc(x.w[r||w]);st(rr(Z.x-6,E.y+E.h*.12,A.x+A.w-Z.x+12,E.h*.8,c,4),z,z+.5,{hand:1});fade(T(l,Math.min(930,(Z.x+A.x+A.w)/2),yb+8,42,{col:c}),z+.2);if(c===NS_)rang(x.w[w],z+.3,c)});
  if(s.I)irq({t:s.I},yb+400,s.H||330,s.c,R+.3);if(s.J)s.J.forEach(([h,c],i)=>fade(T(h,540,yb+420+i*110,52,{col:c}),R+.7+i*.4))},

 q6:([a,b,u])=>{head('Сукун қачон касра бўлади');const s=sent(a.t,290,170,a.st,a.st+Math.max(1,a.d)),x=sent(b.t,1085,160,b.st,b.st+Math.max(1.2,b.d)),E=rc(s.e),F=rc(x.e),y1=E.y+E.h,y2=F.y+F.h;
  const m=at(u,'сукунга мабний'),k=at(u,'касра турибди'),al=at(u,'алиф лом'),ik=at(u,'икки сокин'),v=at(u,'вақтинча'),g=at(u,'Иккинчи гапда'),h=at(u,'ҳаракатли'),q=at(u,'сукун ўз');
  lb(s.w[0],m,'сукунга мабний',GD,y1+2,40,400);fade(T('сукунга мабний',850,y2+2,40,{col:GD}),m+.2);oxr(s.w[0],k,JR);rang(s.w[0],k,JR);bx(s.e,s.w[1],al,NV);
  const Y=y1+80;st(rr(60,Y,960,290,NV),al-.2,al+.6);const L=T(`خُذ<span class=pf>ْ</span>`,760,Y-4,130,{c:'a'}),P2=T(`الْقَلَمَ`,360,Y-4,130,{c:'a'});P2.innerHTML=`<span style="color:${GR}">ا</span><span class=pf>لْ</span>قَلَمَ`;fade(L,al,{nh:1});fade(P2,al+.1,{nh:1});fade(T('+',580,Y+60,80,{col:GR}),al);
  col(L,'pf',ik,'#c0392b');col(P2,'pf',ik,'#c0392b');fade(T('💥 икки сокин учрашди',540,Y+214,44,{col:'#c0392b'}),ik);fade(T(`биринчисига вақтинча касра: ${AS('خُذِ',JR,1.6)}`,540,Y+306,46,{col:JR,mx:960}),v);
  const e=fade(P(`M120 ${F.y+14}H960`,'#b9ad90',3,0,'2 14'),b.st-.2);bx(x.e,x.w[1],h,NS_);oxr(x.w[0],q,GD);fade(T(`${AS('عَ',NS_,1.7)} ҳаракатли → сукун ўз ҳолида`,540,y2+78,50,{col:NS_,mx:960}),h+.3)},

 q6b:([u,o],s)=>{head('Янги ҳарфи жар: «устида»');const x=sent('اُقْعُدْ عَلَى الْكُرْسِيِّ.',280,165,u.st-.1,u.st+1),E=rc(x.e),yb=E.y+E.h;fade(T('Курсига ўтир.',540,yb+74,50,{col:BR}),u.st);const a=at(u,'«Ўтир»');bx(x.e,x.w[0],a,GD);lb(x.w[0],at(u,'феъли амр'),'феъли амр',GD,yb+4,42);
  const y=yb+185;irq({t:'اُقْعُدْ: فِعْلُ أَمْرٍ مَبْنِيٌّ عَلَى السُّكُونِ، وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ وُجُوبًا تَقْدِيرُهُ أَنْتَ'},y,230,GD,a+.3);
  const k=at(o,'Бу — иккинчиси'),m=at(o,'«устида»'),c=at(o,'сукунга'),z=at(o,'«Курси»'),q=at(o,'Жор-мажрур'),d=at(o,'«ичида»');
  const p=T(`${AS('فِي',GR,1.7)} — «ичида»`,800,y+250,46,{col:GR});fade(p,at(o,'битта ҳарфи'));fade(T(`${AS('عَلَى',NS_,1.7)} — «устида»`,300,y+250,46,{col:NS_}),k);bx(x.e,x.w[1],k,NS_);lb(x.w[1],k+.3,'ҳарфи жар',NS_,yb+4,42,250);
  irq({t:'عَلَى: حَرْفُ جَرٍّ مَبْنِيٌّ عَلَى السُّكُونِ'},y+380,150,NS_,c-.2);bx(x.e,x.w[2],z,JR);lb(x.w[2],at(o,'мажрур'),'мажрур',JR,yb+4,42);rang(x.w[2],at(o,'касра'),JR);
  irq({t:'الْكُرْسِيِّ: اِسْمٌ مَجْرُورٌ وَعَلَامَةُ جَرِّهِ الْكَسْرَةُ الظَّاهِرَةُ، وَالْجَارُّ وَالْمَجْرُورُ مُتَعَلِّقَانِ بِالْفِعْلِ قَبْلَهُمَا'},y+580,290,JR,z+.2);const A=rc(x.w[1]),F=rc(x.w[0]);arr(A.cx,E.y+22,F.cx,E.y+22,-60,q+.2,GD,1)},

 q7:([a,u,i])=>{head('Мажрур исм музоф бўлганда');const[q,j]=a.t.split(' – '),x=sent(q,275,130,a.st,at(a,'عَلَى')-.5),t=at(a,'عَلَى'),y0=rc(x.e).y+rc(x.e).h,s=sent(j,y0-6,165,t,a.st+a.d+.1),E=rc(s.e),yb=E.y+E.h;fade(T('Бўр қаерда? — Ўқитувчининг столи устида.',540,yb+124,46,{col:BR}),u.st);
  const k=at(u,'«Стол»'),m=at(u,'мажрур'),z=at(u,'музоф'),q2=at(u,'Жор-мажрур'),h=at(u,'тушиб');bx(s.e,s.w[1],k,JR);lb(s.w[1],m,'мажрур',JR,yb+4,42);lb(s.w[1],z,'музоф',NV,yb+62,42);rang(s.w[1],at(u,'касра'),JR);bx(s.e,s.w[0],at(u,'ҳарфи жар'),NS_);lb(s.w[0],at(u,'ҳарфи жар')+.2,'ҳарфи жар',NS_,yb+4,42,250);
  const y=yb+225;irq({t:'مَكْتَبِ: اِسْمٌ مَجْرُورٌ وَعَلَامَةُ جَرِّهِ الْكَسْرَةُ الظَّاهِرَةُ، وَهُوَ مُضَافٌ، وَالْجَارُّ وَالْمَجْرُورُ مُتَعَلِّقَانِ بِمَحْذُوفٍ خَبَرٍ لِمُبْتَدَإٍ مَحْذُوفٍ تَقْدِيرُهُ هِيَ'},y,360,JR,k+.2);
  const Y=y+385,g=(w,x,c,l,t,wd)=>{dash(x-wd/2,Y+20,wd,130,t,c);ar(w,x,Y-4,92,t+.1,{col:c,raw:1});fade(T(l,x,Y+158,36,{col:c}),t+.2)};g('(هِيَ)',870,RF,'мубтадо',h,210);g('(كَائِنَةٌ)',590,GD,'хабар',at(u,'хабарига'),270);ar('عَلَى مَكْتَبِ',240,Y-4,92,q2,{col:JR});arr(330,Y+24,570,Y+22,-34,at(u,'боғланган')-.2,GD,1);
  bx(s.e,s.w[2],i.st-.2,JR);lb(s.w[2],i.st,'музофун илайҳ',JR,yb+4,42,330);irq(i,Y+264,210,JR)},

 q8:([a,b,u])=>{head('«Ким» ва «нима»');ttl3('Икки сўроқ исми',290,a.st-.2);
  [[a,560,'🪑',NV,'«нима»','Нарса','Нарса ҳақида','Бу нима? Стул.'],[b,80,'🧑‍🏫',GD,'«ким»','Одам','одам ҳақида','Бу ким? Муаллим.']].forEach(([A,x,im,c,k,n,k2,uz])=>{const[q,j]=A.t.split(' – '),z=at(A,j.slice(0,4));card(x,410,440,900,c,A.st-.2);const e=T(words(q),x+220,420,130,{c:'a',mx:410});wr(e,A.st,z-.5);add('gold',e.querySelector('.wd'),A.st+1,A.st+1.3,{col:JR});const w=T(words(j),x+220,640,130,{c:'a',mx:410});wr(w,z,z+.7);
   add('pop',T(im,x+220,870,170,{css:'line-height:1.2;'}),z+.2,z+.6);fade(T(uz,x+220,1100,40,{col:BR,mx:410}),at(u,k==='«ким»'?'Бу ким':'Бу нима'));fade(T(`${n} → ${AS(q.split(' ')[0],JR,1.5)}`,x+220,1180,50,{col:c}),at(u,k2))});
  [['Иккаласи','Сўроқ исми',NV],['сукунга','Сукунга мабний 🔒',NV],['гап бошида','Гап бошида туради',NV]].forEach(([k,s,c],i)=>{const t=at(u,k);fade(T('✓ '+s,540,1370+i*92,52,{col:c}),t+(i?0:.5))})},

 q9:([u])=>{head('Фоилнинг ўрни');ttl3('Фоил — ишни бажарган киши',290,u.st);const d=at(u,'У доим'),e=at(u,'Ишни бажарган киши фе'),m=at(u,'мубтадо');
  const mk=(y,W,t,C)=>{st(rr(60,y,960,505,C[2]),t,t+.8,{hand:1});const s=T(words(W),540,y+30,165,{c:'a',mx:900});wr(s,t+.2,t+1.2,{hand:0});return{e:s,w:[...s.querySelectorAll('.wd')]}};
  const a=mk(420,'يَقْرَأُ عَبْدُ اللهِ',d,[0,0,GN]),Ea=rc(a.e),ya=Ea.y+Ea.h;bx(a.e,a.w[0],d+.9,GD);fade(T('феъл',rc(a.w[0]).cx,ya,46,{col:GD}),d+1,{nh:1});const r=rc(a.w[1]),q=rc(a.w[2]);st(rr(q.x-8,Ea.y+Ea.h*.12,r.x+r.w-q.x+14,Ea.h*.8,RF,4),d+1.3,d+1.8);fade(T('фоил',(q.x+r.x+r.w)/2,ya,46,{col:RF}),d+1.5);fade(T('феълдан кейин → фоил ✓',540,ya+68,44,{col:GN}),at(u,'кейин'));
  const b=mk(985,'عَبْدُ اللهِ يَقْرَأُ',e,[0,0,NV]),Eb=rc(b.e),yb=Eb.y+Eb.h,r2=rc(b.w[0]),q2=rc(b.w[1]);st(rr(q2.x-8,Eb.y+Eb.h*.12,r2.x+r2.w-q2.x+14,Eb.h*.8,NV,4),e+1.3,e+1.8);fade(T('мубтадо',(q2.x+r2.x+r2.w)/2,yb,46,{col:NV}),m);bx(b.e,b.w[2],e+1,GD);fade(T('феъл',rc(b.w[2]).cx,yb,46,{col:GD}),e+1.2,{nh:1});fade(T('феълдан олдин → фоил эмас, мубтадо',540,yb+68,44,{col:NV,mx:880}),m+.2);fade(T('Абдуллоҳ ўқияпти',540,1520,50,{col:BR}),e+1.4,{nh:1})},

 q9b:([a,u,i])=>{head('«Ким» мубтадо бўлганда');const[q,j]=a.t.split(' – '),t=at(a,'عَبْدُ'),x=sent(q,280,140,a.st,t-.6),E=rc(x.e),yb=E.y+E.h;const z=T(words(j),540,yb+118,120,{c:'a',col:GD});wr(z,t,t+.8);fade(T('Синфда ким китоб ўқияпти?',540,yb+66,46,{col:BR}),u.st);
  const k=at(u,'«Ким»'),m=at(u,'мубтадо'),h=at(u,'Кейинги');bx(x.e,x.w[0],k,RF);lb(x.w[0],m,'мубтадо',RF,yb+2,42);const r=rc(x.w[1]),l=rc(x.w[4]);st(rr(l.x-4,E.y+E.h*.12,r.x+r.w-l.x+8,E.h*.8,GD,4),h,h+.9,{hand:1});fade(T('хабар: феълли жумла',(l.x+r.x+r.w)/2,yb+2,42,{col:GD}),at(u,'хабари'));
  const y=yb+345;irq({t:'مَنْ: اِسْمُ اسْتِفْهَامٍ مَبْنِيٌّ عَلَى السُّكُونِ فِي مَحَلِّ رَفْعٍ مُبْتَدَأٌ، وَالْجُمْلَةُ الْفِعْلِيَّةُ بَعْدَهُ خَبَرُهُ'},y,300,RF,k+.2);irq(i,y+360,430,GD);rang(x.w[1],i.st,RF)},

 q9c:([u,o,p])=>{head('Қисқа жавобнинг икки эъроби');const w=T(words('عَبْدُ اللهِ'),540,260,190,{c:'a',col:GD});wr(w,u.st-.1,u.st+.8);const k=at(u,'икки хил');pill('Икки хил эъроби бор',540,560,54,NV,k);
  const S=(y,A,n,ttl,c,W,L,I,t1)=>{st(rr(60,y,960,560,c),A.st-.1,A.st+.9,{hand:1});fade(T(`${n}. ${ttl}`,n>1?225:210,y+18,n>1?48:54,{col:c,css:AP}),A.st+.1);const s=T(words(W).replace(/\(/g,'').replace(/\)/g,''),n>1?670:580,y+56,145,{c:'a',mx:880}),e=[...s.querySelectorAll('.wd')],E=rc(s);const g=e[I];g.style.color=GR;fade(s,A.st+.5);add('fade',g,t1,t1+.35);const G=rc(g);dash(G.x-10,E.y+E.h*.14,G.w+20,E.h*.76,t1,GR);return{e,E,G}};
  const a=S(680,o,1,'Фоил',RF,'يَقْرَأُ عَبْدُ اللهِ',0,0,at(o,'тушиб')),ya=a.E.y+a.E.h;fade(T('тушиб қолган феъл',a.G.cx,ya-4,36,{col:GR,mx:360}),at(o,'тушиб')+.2);const f=at(o,'«Абдуллоҳ»'),r=rc(a.e[1]);fade(T('фоил',r.cx-60,ya-4,42,{col:RF}),at(o,'фоили'));add('gold',a.e[1].querySelector('.lc'),at(o,'замма'),at(o,'замма')+.3,{col:JR});arr(a.G.cx-20,a.E.y+28,r.cx,a.E.y+28,-50,at(o,'фоили'),RF,1);
  const ir='فَاعِلٌ لِفِعْلٍ مَحْذُوفٍ تَقْدِيرُهُ يَقْرَأُ، مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ الظَّاهِرَةُ، وَهُوَ مُضَافٌ'.split(' ');T(ir.map(z=>`<span class=iw>${z}</span>`).join(' '),540,ya+52,47,{c:'a',wrap:900,css:'line-height:1.6;text-wrap:balance;',col:RF}).querySelectorAll('.iw').forEach((z,i)=>fade(z,at(o,'фоили')+.5+i*.3));
  const b=S(1260,p,2,'Мубтадо',GN,'عَبْدُ اللهِ يَقْرَأُ',0,2,at(p,'хабари')),yb=b.E.y+b.E.h,r2=rc(b.e[0]);fade(T('мубтадо',r2.cx-60,yb-4,42,{col:GN}),p.st+.6);fade(T('тушган хабар',b.G.cx,yb-4,36,{col:GR}),at(p,'хабари')+.2);const s=at(p,'Савол');
  fade(T(`савол исм билан: ${AS('مَنْ',JR,1.5)}`,540,yb+62,44,{col:BR}),s);fade(T(`жавоб ҳам исм билан: ${AS('عَبْدُ اللهِ',GN,1.5)}`,540,yb+140,44,{col:BR}),at(p,'жавоб ҳам'))},

 q10:([a,b,u])=>{head('Жор-мажрур нимага боғланади?');const x=sent(a.t,300,135,a.st,a.st+Math.max(1.2,a.d)),E=rc(x.e),y1=E.y+E.h,[q,j]=b.t.split(' – '),Y=y1+190,s=sent(q,Y,125,b.st,at(b,'فِي')-.5),y2=rc(s.e).y+rc(s.e).h,z=sent(j,y2+20,150,at(b,'فِي'),b.st+b.d+.1),F=rc(z.e),y3=F.y+F.h;
  z.e.style.left='300px';const d=at(u,'доим'),f=at(u,'Олдида'),g=at(u,'Феъл бўлмаса'),F2=rc(z.e);const jm=(e,w,t)=>{const A=rc(w[0]),C=rc(w[1]),R=rc(e);st(rr(C.x-6,R.y+R.h*.12,A.x+A.w-C.x+12,R.h*.8,JR,4),t,t+.6);return{cx:(C.x+A.x+A.w)/2,y:R.y}};
  const p=jm(x.e,[x.w[3],x.w[4]],u.st),k=jm(z.e,[z.w[0],z.w[1]],u.st+.3);fade(T('жор-мажрур',p.cx,y1+2,40,{col:JR}),u.st+.2);fade(T('жор-мажрур',k.cx,y3+2,40,{col:JR}),u.st+.4,{nh:1});
  bx(x.e,x.w[1],f,GD);lb(x.w[1],f+.2,'феъл',GD,y1+2,42);const v=rc(x.w[1]);arr(p.cx,E.y+20,v.cx,E.y+20,-36,f+.3,GD,1);fade(T('феъл бор → феълга',540,y1+74,48,{col:GD}),f+.5);
  const H=T('(كَائِنٌ)',800,F2.y,120,{c:'a',col:NV}),h=rc(H);fade(H,g+.3);dash(h.x-4,F2.y+F2.h*.16,h.w+8,F2.h*.72,g+.3,NV);fade(T('тушган хабар',800,y3+2,40,{col:NV}),g+.5);arr(k.cx+40,F2.y+22,800,F2.y+22,-60,g+.6,NV,1);fade(T('феъл йўқ → тушиб қолган хабарга',540,y3+78,48,{col:NV}),g+.7);
  const t=at(u,'Шу қоидани'),yy=y3+200;st(rr(60,yy,960,190,GD),t,t+.8,{hand:1});fade(T('Қоида: олдида феъл борми?',540,yy+22,50,{css:AP,col:GD}),t+.2);fade(T(`<span style="color:${GD}">бор → феълга</span> · <span style="color:${NV}">йўқ → хабарга</span>`,540,yy+104,46),t+.5)},

 q10b:([a,u])=>{head('Жор-мажрур: феъл йўқ');const x=sent(a.t,310,185,a.st,a.st+Math.max(1,a.d)),E=rc(x.e),yb=E.y+E.h;fade(T('Синфда ким бор?',540,yb+82,54,{col:BR}),u.st);const n=at(u,'феъл йўқ'),k=at(u,'мубтадо'),q=at(u,'жор-мажрур'),h=at(u,'тушиб');pill('Феъл борми? — Йўқ',540,yb+175,48,'#c0392b',n);
  bx(x.e,x.w[0],at(u,'«Ким»'),RF);lb(x.w[0],k,'мубтадо',RF,yb+6,44);const A=rc(x.w[1]),C=rc(x.w[2]);st(rr(C.x-6,E.y+E.h*.12,A.x+A.w-C.x+12,E.h*.8,JR,4),q,q+.6,{hand:1});fade(T('жор-мажрур',(C.x+A.x+A.w)/2,yb+6,44,{col:JR}),q+.2);rang(x.w[2],q+.3,JR);
  const Y=yb+285,g=(w,x,c,l,t,wd,d)=>{(d?dash:(...z)=>fade(rr(z[0],z[1],z[2],z[3],z[5],4),z[4]))(x-wd/2,Y+24,wd,140,t,c);ar(w,x,Y,100,t+.1,{col:c,nh:!d});fade(T(l,x,Y+172,38,{col:c}),t+.2,{nh:1})};g('مَنْ',900,RF,'мубтадо',k+.2,200);g('(كَائِنٌ)',615,GD,'тушган хабар',h,270,1);g('فِي الْفَصْلِ',250,JR,'жор-мажрур',q+.3,340);arr(250,Y+20,600,Y+20,-60,at(u,'боғланган')-.2,GD,1);
  irq({t:'الْفَصْلِ: اِسْمٌ مَجْرُورٌ وَعَلَامَةُ جَرِّهِ الْكَسْرَةُ الظَّاهِرَةُ، وَالْجَارُّ وَالْمَجْرُورُ مُتَعَلِّقَانِ بِمَحْذُوفٍ خَبَرٍ لِلْمُبْتَدَإِ'},Y+290,330,JR,q+.4)},

 q10c:([a,u])=>{head('Зарф: феъл бор');const x=sent(a.t,310,200,a.st,a.st+Math.max(1,a.d)),E=rc(x.e),yb=E.y+E.h;fade(T('Бу ерда ўқи.',540,yb+82,54,{col:BR}),u.st);const i=at(u,'исми ишора'),z=at(u,'зарф'),n=at(u,'насб'),o=at(u,'Олдинги'),f=at(u,'«ўқи»');
  bx(x.e,x.w[1],i,NS_);lb(x.w[1],z,'зарф',NS_,yb+6,44);bx(x.e,x.w[0],f,GD);fade(T('феъл',rc(x.w[0]).cx,yb+6,44,{col:GD}),f+.2,{nh:1});const A=rc(x.w[1]),F=rc(x.w[0]);arr(A.cx,E.y+24,F.cx,E.y+24,-70,f+.3,GD,1);
  const y=yb+200;irq({t:'هُنَا: اِسْمُ إِشَارَةٍ لِلْمَكَانِ مَبْنِيٌّ عَلَى السُّكُونِ فِي مَحَلِّ نَصْبٍ عَلَى الظَّرْفِيَّةِ، مُتَعَلِّقٌ بِالْفِعْلِ قَبْلَهُ'},y,330,NS_,i+.2);
  const Y=y+390;fade(T('Солиштиринг',540,Y,46,{col:GR}),o);[[560,o,'2-дарс','أَيْنَ الْمِمْحَاةُ؟ – هُنَا.','тушган хабарга',NV],[80,at(u,'бу ерда эса'),'3-дарс','اِقْرَأْ هُنَا.','«ўқи» феълига',GD]].forEach(([X,t,h,w,l,c])=>{card(X,Y+70,440,310,c,t,h,{sz:44,nh:1});ar(w,X+220,Y+156,84,t+.3,{mx:410,nh:1});fade(T('→ '+l,X+220,Y+308,40,{col:c,mx:410}),t+.6)})},

 q11:([a,u,i])=>{head('Маълум сўз тушиб қолади');const x=sent(a.t,300,165,a.st,a.st+Math.max(1.2,a.d)),E=rc(x.e),yb=E.y+E.h;fade(T('Қалам қаерда? — Бер.',540,yb+20,52,{col:BR}),u.st);const n=at(u,'Нимани'),q=at(u,'Қаламни'),t=at(u,'мафъулун'),d=at(u,'Демак');
  const y=yb+110,k=T(words('هَاتِ'),760,y,130,{c:'a',col:GD}),h=T('(الْقَلَمَ)',380,y,130,{c:'a',col:NS_}),H=rc(h);fade(k,n-.3);dash(H.x-6,H.y+30,H.w+12,H.h-50,q,NS_);wr(h,q,q+.7);fade(T('нимани?',380,H.y+H.h-4,40,{col:GR}),n);fade(T('феъл',760,H.y+H.h-4,42,{col:GD}),n);const m=fade(T('тушган мафъулун биҳ',380,H.y+H.h+44,42,{col:NS_,mx:520}),t);bx(x.e,x.w[1],at(u,'Саволдан'),NS_);
  const Y=H.y+H.h+125;fade(T('Маъноси тушунарли бўлса, тушиши мумкин:',540,Y,44,{col:BR,mx:960}),d);[['мубтадо ҳам','мубтадо',RF,870],['феъл ҳам','феъл',GD,580],['мафъулун биҳ ҳам','мафъулун биҳ',NS_,240]].forEach(([K,s,c,X])=>{const z=u.st+u.c[u.t.indexOf(K,u.t.indexOf('Демак'))];pill(s,X,Y+76,44,c,z)});
  irq(i,Y+210,330,GD);const z=i.st+i.d-1;fade(T('وَالْمَفْعُولُ بِهِ مَحْذُوفٌ (أَيْ: هَاتِهِ)',540,Y+560,64,{c:'a',col:NS_}),z)},

 qf:(v)=>{head('Хулоса');const a=v[0],z=v[8];wr(T('Баракалла!',540,285,84,{css:AP}),a.st+.1,a.st+1.1,{rtl:0});fade(T('Бугунги 7 та қоида',540,400,42,{col:GR}),at(a,'Бугунги'));const A=(x,k=NV)=>AS(x,k,1.3);
  [['Музореъ феъл: 14 сийға','6 ғоиб · 6 мухотаб · 2 мутакаллим'],['Амр мухотабдан ясалади',A('تَكْتُبُ')+' ← '+A('اُكْتُبْ',GN)],['«Кирмоқ» + жой номи','зарфи макон, насбда: '+A('اُدْخُلِ الْحُجْرَةَ',NS_)],['Одамга «ким», нарсага «нима»',A('مَنْ',JR)+' ва '+A('مَا',JR)+' — сукунга мабний'],['Фоил доим феълидан кейин',A('يَقْرَأُ')+' ← '+A('عَبْدُ اللهِ',RF)],['Жор-мажрур ва зарф','феълга, бўлмаса тушган хабарга боғланади'],['Маълум сўз тушиб қолиши мумкин',A('هَاتِ')+' '+A('(الْقَلَمَ)',GR)]].forEach(([h,s],i)=>{
   const e=v[i+1],y=485+i*158,k=i%2?GD:NV;st(rr(60,y,960,142,k,4),e.st,e.st+.7,{hand:1});fade(T(`<div style="width:86px;height:86px;border-radius:50%;background:${k};color:#fff;text-align:center;line-height:86px">${i+1}</div>`,130,y+28,48,{css:AP}),e.st+.1);
   fade(T(`<div style="width:800px;height:142px;display:flex;flex-direction:column;justify-content:center;white-space:nowrap"><div style="font-size:42px;line-height:48px;color:${NV}">${h}</div><div style="font-size:35px;line-height:64px;color:${BR}">${s}</div></div>`,600,y,34),e.st+.5)});
  fade(T('Кейинги дарсда кўришгунча!',540,1630,60,{css:AP,col:GD}),at(z,'Кейинги'))}
});
init=function(ev){EV=ev;let w='';for(let i=0;i<4;i++){w+=`<path d="M430 ${-10-i*9}C640 ${40+i*10} 800 ${40-i*6} 1100 ${190+i*16}"/><path d="M-10 ${1712+i*10}C260 ${1660+i*12} 420 ${1850-i*8} 800 ${1935+i*6}"/>`}$('bg').innerHTML=w;
 const S=(s)=>ev.filter(e=>e.s===s),A=(f,v,o={})=>v.length&&SC.push({f,v,...o,a:v[0].st-(v[0].o||0),b:v[v.length-1].e}),C=(s,...L)=>{const v=S(s);let i=0;if(v.length)for(const[f,n,o]of L){A(f,v.slice(i,i+n),o);i+=n}};
 C(1,['q1',1]);C(2,['q2',1]);C(3,['q3',11]);C(4,['q4',5],['q4b',2],['q4s',1],['q4c',3],['q4d',3]);
 C(5,['q5',3],['qs',2,{uz:'Хонага кир.',q:'Ўзингиз эъроб қилинг',k:'Буни',L:[[0,'феъл',GD],[1,'зарфи макон',NS_]],c:NS_,I:'الْحُجْرَةَ: ظَرْفُ مَكَانٍ مَنْصُوبٌ وَعَلَامَةُ نَصْبِهِ الْفَتْحَةُ الظَّاهِرَةُ، مُتَعَلِّقٌ بِالْفِعْلِ قَبْلَهُ'}]);
 C(6,['q6',3],['q6b',2]);C(7,['q7',3]);C(8,['q8',3]);
 C(9,['q9',1],['q9b',3],['q9c',3],['qs',2,{uz:'Ким дарсни ёдлаяпти?',q:'Мубтадо ва хабарини топинг',k:'Мубтадо',L:[[0,'мубтадо',RF],[1,'хабар',GD,2]],J:[[`мубтадо: ${AS('مَنْ',RF)}`,RF],[`хабар: ${AS('يَحْفَظُ الدَّرْسَ',GD)} — феълли жумла`,GD]]}]);
 C(10,['q10',3],['q10b',2],['q10c',2]);C(11,['q11',3]);A('qf',S(12));return SC.map(s=>[s.f,s.a,s.b])}
