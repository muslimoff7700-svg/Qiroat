// 2-дарс, қоидалар: саҳналар (eng.js устига)
SC=[];const AP='font-family:NSf;';
const lab=(w,t,txt,g,y)=>{const r=rc(w);return fade(T(txt,Math.max(150,Math.min(930,r.cx)),y,36,{col:g?GD:NV,mx:Math.max(250,r.w+90)}),t)};
const boxw=(e,w,t,g,hand)=>{const E=rc(e),r=rc(w);return st(rr(r.x-7,E.y+E.h*.12,r.w+12,E.h*.8,g?GD:NV,4),t,t+.5,{hand})};
const ttl3=(s,y,t0,o={})=>wr(T(s,540,y,64,{css:AP,...o}),t0,t0+Math.min(1.3,s.length*.06),{rtl:0});
const dash=(x,y,w,h,t,col=GR)=>{const p=rr(x,y,w,h,col,4);p.setAttribute('stroke-dasharray','14 14');return fade(p,t)};
const arr=(x1,y1,x2,y2,b,t,col=GD,hand)=>{const p=P(`M${x1} ${y1}Q${(x1+x2)/2} ${(y1+y2)/2+b} ${x2} ${y2}`,col,6);st(p,t,t+.6,{hand});const a=Math.atan2(y2-(y1+y2)/2-b,x2-(x1+x2)/2);const q=(d)=>`${x2-26*Math.cos(a+d)} ${y2-26*Math.sin(a+d)}`;st(P(`M${q(.5)}L${x2} ${y2}L${q(-.5)}`,col,6),t+.55,t+.75)};
const RF='#0b5fa5',NS_='#0b7a5c',JR='#b35900',GG='#f0c14b',WH='#fdf8ea';
Object.assign(IM,{kursi:'🪑',oqish:'📖',maktab:'🏫'});
// сўз атрофига рангли рамка; ёрлиқ; охирги ҳаракатни белгилаш (касра пастда бўлади)
const bx=(e,w,t,col,a=.12,h=.8,l=0,R=26)=>{const E=rc(e),r=rc(w);return st(rr(r.x-6-l,E.y+E.h*a,r.w+10+l,E.h*h,col,4,R),t,t+.5,{hand:1})};
const lb=(w,t,s,col,y,sz=36,mx)=>fade(T(s,Math.max(150,Math.min(930,rc(w).cx)),y,sz,{col,mx:mx||Math.max(240,rc(w).w+60)}),t);
const oxr=(w,t,col=GD,b=78)=>{const l=rc(w.querySelector('.lc'));return st(circ(l.cx,l.y+l.h*.5,l.w/2+30,b,col),t,t+.5,{hand:1})};
const rang=(w,t,col)=>add('gold',w.querySelector('.lc'),t,t+.4,{col});
const card=(x,y,w,h,col,t,n,o={})=>{st(rr(x,y,w,h,col),t,t+.8,{hand:1});return n&&fade(T(n,x+w/2,y+20,o.sz||50,{col,css:AP,mx:w-40}),t+.3)};
Object.assign(B,{
 q1:([o,a,b,u])=>{const bg=document.createElement('div');bg.style.cssText='position:absolute;inset:0;width:1080px;height:1920px;background:radial-gradient(circle at 50% 38%,#17407a,#081a36 72%)';$('st').append(bg);
  const n0=IT.length,E1=a.st-.25,k=at(o,'кичкина'),x0=at(o,'охирини');
  const w=T(words('الْفَصْلِ'),430,500,230,{c:'a',col:WH}),w0=T(words('الْفَصْلُ'),430,500,230,{c:'a',col:WH}),f=T('فِي',850,500,230,{c:'a',col:GG});
  add('pop',w0,-.3,.05);out(w0,x0-.05);fade(w,x0-.1);add('drop',f,k,k+.6);add('gold',w.querySelector('.lc'),x0,x0+.2,{col:GG,from:WH});const l=rc(w.querySelector('.lc'));
  const cs=[0,1,2].map(i=>{const c=circ(l.cx,l.y+l.h*.55,90+i*55,90+i*55,GG,6-i);st(c,x0+i*.1,x0+.3+i*.1);out(c,x0+.6+i*.15);return c});
  fade(T('Битта кичкина сўз',540,1120,82,{col:WH,css:AP}),k);fade(T('ёнидаги сўзнинг охирини',540,1260,62,{col:GG}),at(o,'ёнидаги'));fade(T('ўзгартириб юборади',540,1345,62,{col:GG}),at(o,'ўзгартириб'));
  IT.slice(n0).map(z=>z.el).filter((e,i,A)=>A.indexOf(e)===i&&e!==w0&&!cs.includes(e)&&!e.classList.contains('lc')).forEach(e=>out(e,E1));
  const X=T(words(a.t),540,230,200,{c:'a',col:WH}),Y=T(words(b.t),540,740,200,{c:'a',col:WH});wr(X,a.st,a.st+1,{hand:0});wr(Y,b.st,b.st+1.1,{hand:0});
  const xw=X.querySelector('.wd'),[fi,yw]=Y.querySelectorAll('.wd'),q=at(u,'биттагина'),E=rc(Y),r=rc(fi);st(rr(r.x-8,E.y+E.h*.12,r.w+16,E.h*.8,WH,4),q,q+.5);add('gold',fi.querySelector('.lc'),q,q+.2,{col:GG,from:WH});
  [[xw,'«у»',.4,600],[yw,'«и»',.58,1115]].forEach(([z,s,hh,y])=>{const t=at(u,s),c=rc(z.querySelector('.lc'));add('gold',z.querySelector('.lc'),t,t+.2,{col:GG,from:WH});st(circ(c.cx,c.y+c.h*hh,c.w/2+34,100,GG,7),t,t+.4);add('pop',T(s,c.cx,y,96,{col:GG,css:AP}),t,t+.35)});
  const n=at(u,'Нега'),m=at(u,'Бу сирни'),d=at(u,'шу дарсда'),e1=T('Нега?',540,1300,130,{col:'#ff9d8a',css:AP});add('pop',e1,n,n+.35);out(e1,m-.1);
  add('pop',T('🔐',540,1270,170,{css:'line-height:1.2;'}),m+.1,m+.5);add('pop',T('Шу дарсда ўзингиз очасиз!',540,1540,58,{c:'pill',css:`background:${GG};color:#081a36;`}),d,d+.4)},

 q2:([a,b,c,d])=>{head('Сўз турлари');ttl3('Сўз уч хил бўлади',300,at(a,'сўз уч'));
  const Z=[[720,'Исм','اِسْمٌ',NV,'исм'],[390,'Феъл','فِعْلٌ',GD,'феъл'],[60,'Ҳарф','حَرْفٌ',GN,'ҳарф']];
  for(const[x,n,ar,col,k]of Z){const t=at(a,k)-.1;card(x,430,300,300,col,t,n,{sz:58});fade(T(ar,x+150,520,96,{c:'a',col}),t+.4)}
  const s=sent(b.t,786,150,b.st,b.st+Math.max(1.5,b.d)),yb=rc(s.e).y+rc(s.e).h;
  const D=[['Исм —',[0,2,4],'исм',NV,'киши ёки нарсанинг номи'],['Феъл —',[1],'феъл',GD,'замони бор иш-ҳаракат'],['Ҳарф эса',[3],'ҳарф',GN,'маъноси бошқа сўз билан билинади']];
  D.forEach(([k,ws,n,col,tx],i)=>{const t=at(c,k),y=yb+110+i*105;ws.forEach((w,j)=>{bx(s.e,s.w[w],t+j*.35,col,-.05,1.09,w==4?26:w==1?7:0,w==1?16:26);lb(s.w[w],t+.3+j*.35,n,col,yb+20,38)});fade(T(`<span style="color:${col}">${n[0].toUpperCase()+n.slice(1)}</span> — ${tx}`,540,y,44,{col:BR,mx:940}),t+.5)});
  const g=at(c,'«синфда»');fade(T(`<span style="font-family:Am;font-size:1.5em;color:${GN};line-height:.8">فِي</span> = «-да»: синф<span style="color:${GN}">да</span>`,540,yb+440,54,{col:NV}),g);
  const p=d.st;st(rr(110,yb+560,860,150,JR),p,p+.8);fade(T('«Ҳарф» — алифбодаги ҳарф эмас,<br>сўзнинг бир тури',540,yb+575,42,{col:JR}),p+.2)},

 q3:([a,b,c,d,e,f,g,h])=>{head('Алиф лом ва танвин');ttl3('Алиф лом билан ва алиф ломсиз',300,at(a,'баъзан'));
  const P1=[[420,b,d,'Накра','ноаниқ исм','қандайдир бир китоб',NV,'қандайдир','накра','ноаниқ'],[840,c,e,'Маърифа','аниқ исм','маълум бўлган ўша китоб',GD,'сизга','маърифа','аниқ']].map(([y,A,U,n,s,m,col,k1,k2,k3])=>{
   st(rr(60,y,960,390,col),A.st-.2,A.st+.6,{hand:1});const x=sent(A.t,y+18,125,A.st,A.st+1.2);bx(x.e,x.w[1],U.st+.2,col,.02,.9,26);const yb=rc(x.e).y+rc(x.e).h-8;
   fade(T(m,540,yb-4,42,{col:BR}),at(U,k1));fade(T(n,730,yb+60,56,{col,css:AP}),at(U,k2)-.1);fade(T(s,330,yb+66,44,{col:GR}),at(U,k3));return x});
  const t=at(f,'қўш ҳаракат');rang(P1[0].w[1],t,JR);{const l=rc(P1[0].w[1].querySelector('.lc'));st(circ(l.cx-2,l.y+l.h*.5-28,40,30,JR,4),t,t+.5,{hand:1})}
  const y=1262,l=T(`كِتَاب<span class=x>ٌ</span>`,790,y,135,{c:'a'}),r=T(`<span class=x style="color:${GD}">الْ</span>كِتَابُ`,290,y,135,{c:'a'});l.innerHTML=words('كِتَابٌ');
  wr(l,at(f,'Алиф лом келса')-.6,at(f,'Алиф лом келса')+.1);rang(l,at(f,'Алиф лом келса'),JR);wr(r,at(f,'танвин тушади')-.3,at(f,'танвин тушади')+.6);arr(620,y+150,470,y+150,0,at(f,'танвин тушади'));
  const q=at(f,'Иккаласи');fade(T(`<span style="font-family:Am;font-size:1.4em;line-height:.8;color:${GD}">الـ</span> ва танвин бирга келмайди`,540,y+262,48,{col:NV}),q);
  for(const[w,o]of[['كِتَابٌ',l],['الْكِتَابُ',r]]){const E=rc(o),z=at(g,w==='كِتَابٌ'?w:'الْ');st(P(`M${E.x+30} ${E.y+E.h-22}Q${E.cx} ${E.y+E.h-34} ${E.x+E.w-30} ${E.y+E.h-20}`,GD,6),z,z+.5)}
  fade(T(`Атоқли от ҳам маърифа: <span style="font-family:Am;font-size:1.5em;font-weight:400;line-height:.8">فَرِيدٌ، عُثْمَانُ</span>`,540,y+365,42,{col:BR}),at(h,'«Фарид'))},

 q4:([a,b,c,d,e,f,g,h,i])=>{head('Изофа');ttl3('Изофа: икки исм, битта маъно',300,at(a,'изофани'));
  const s=sent(b.t,396,138,b.st,b.st+1.6),yb=rc(s.e).y+rc(s.e).h,p=at(c,'музоф,')-.2,q=at(c,'музофун')-.2;fade(T('Бу — муаллимнинг столи',540,yb+130,46,{col:BR}),c.st);
  bx(s.e,s.w[1],p,NV,0,1.06,0,18);lb(s.w[1],p+.3,'музоф',NV,yb+18,44);lb(s.w[1],at(c,'қаралмиш'),'қаралмиш',GR,yb+72,36);
  bx(s.e,s.w[2],q,GD,0,1.06,28,18);lb(s.w[2],q+.3,'музофун илайҳ',GD,yb+18,44,330);lb(s.w[2],at(c,'қаратқич'),'қаратқич',GR,yb+72,36);
  const y=yb+206,t1=at(d,'Биринчиси'),t2=at(d,'Иккинчиси');st(rr(60,y,960,200,NV),d.st,d.st+.8,{hand:1});const X=(z)=>`<span style="font-family:Am;font-weight:400;font-size:1.3em;line-height:.8;color:${JR}">${z}</span>`;
  fade(T(`1. Музоф ${X('الـ')} ҳам, танвин ҳам олмайди`,540,y+24,44,{mx:900}),t1);fade(T('2. Охири гапдаги ўрнига қараб ўзгаради',540,y+112,44,{mx:900}),t2);
  const R=[[y+215,e,f,'хабар','рафъ',RF,'хабар'],[y+482,g,h,'мафъулун биҳ','насб',NS_,'мафъулун']].map(([Y,A,U,n,hl,col,k])=>{const x=sent(A.t,Y,118,A.st,A.st+1.3),t=at(U,k)-.1,z=rc(x.e);bx(x.e,x.w[1],t,col,.06,.92,0,20);rang(x.w[1],t+.4,col);fade(T(`${n} → ${hl}`,540,z.y+z.h-6,42,{col}),t+.3);return x});
  const z=at(i,'доим');R.forEach((x,j)=>{const t=at(i,'касра')-.3+j*.3;rang(x.w[2],t,JR);const l=rc(x.w[2].querySelector('.lc'));st(circ(l.cx-(j?0:19),l.y+l.h*.5+(j?96:115),32,21,JR,4),t,t+.5,{hand:1})});add('pop',T('Музофун илайҳ доим жаррда 🔒',540,y+768,46,{c:'pill',css:`background:${JR};color:#fff;`}),z,z+.4)},

 q5:([a,b,c])=>{head('Изофа турлари');const t=T('الْإِضَافَةُ',540,280,130,{c:'a'});wr(t,a.st+.1,a.st+1);const yb=rc(t).y+rc(t).h,p=at(a,'маънавий')-.1,q=at(a,'лафзий')-.1;
  arr(600,yb-20,760,yb+66,0,p-.3,NV);arr(480,yb-20,320,yb+66,0,q-.3,GR);
  const y=yb+80;card(560,y,440,240,NV,p,'Маънавий',{sz:56});fade(T('مَعْنَوِيَّةٌ',780,y+78,80,{c:'a'}),p+.4);
  dash(80,y,440,240,q);fade(T('Лафзий',300,y+20,56,{col:GR,css:AP}),q+.3);fade(T('لَفْظِيَّةٌ',300,y+78,80,{c:'a',col:GR}),q+.4);
  const k=at(a,'Биз кўрганимиз');add('pop',T('шу дарсда',925,y-30,34,{c:'pill',top:1,css:`background:${GD};color:#fff;`}),k,k+.4);
  const u=at(a,'«стол»'),m=at(a,'«муаллимнинг'),Y=y+285;fade(T('стол',780,Y,56,{css:AP}),u);fade(T('қайси стол? ❓',780,Y+76,42,{col:GR}),at(a,'қайси'));arr(660,Y+70,520,Y+70,0,m-.3);
  fade(T('муаллимнинг столи',285,Y,48,{css:AP,col:GD,mx:420}),m);fade(T('маълум ✓',285,Y+76,42,{col:NS_}),at(a,'маълум бўлади'));
  const W=b.t.split('، '),UZ=['муаллимнинг столи','ўқувчининг партаси','Абдуллоҳ:<br>Аллоҳнинг бандаси'];st(rr(60,Y+160,960,560,NV),b.st-.3,b.st+.6,{hand:1});
  W.forEach((w,i)=>{const e=T(words(w),730,Y+165+i*178,108,{c:'a',mx:540}),z=at(b,w),E=rc(e);wr(e,z,z+.8);add('gold',[...e.querySelectorAll('.wd')][1].querySelector('.lc'),z+.8,z+1,{col:JR});fade(T(UZ[i],250,E.cy||E.y+E.h/2-(i===2?52:28),40,{col:BR,mx:325}),z+.5)});
  fade(T('Лафзий изофа — кейинги дарсларда',540,Y+738,42,{col:GR}),at(c,'Лафзий'))},

 q6:([a,b,c,d,e,f,g])=>{head('Сир очилди 🔓');const x=sent(b.t,265,150,b.st,b.st+.9),y=sent(c.t,560,175,c.st,c.st+1.1),E=rc(y.e),p=at(d,'ҳарфи жар'),q=at(d,'жарр қилади'),r=at(d,'замма');
  bx(y.e,y.w[0],p,GD);lb(y.w[0],p+.3,'ҳарфи жар',GD,E.y+E.h+2,44);const F=rc(y.w[0]),l=rc(y.w[1].querySelector('.lc'));arr(F.cx,E.y+16,l.cx,E.y+30,-90,q-.4,JR,1);
  rang(y.w[1],q,JR);fade(T('жаррда',l.cx+90,E.y+E.h+2,44,{col:JR}),q+.3);rang(x.w[0],r,RF);oxr(x.w[0],r,RF);oxr(y.w[1],at(d,'касрага'),JR);
  fade(T(`<span style="color:${RF}">замма</span> → <span style="color:${JR}">касра</span>`,540,E.y+E.h+72,58,{css:AP}),r+.2);
  const Y=E.y+E.h+175;fade(T('Исм жаррда келадиган икки ўрин',540,Y,48,{col:BR}),at(e,'исм жаррда'));
  [[560,'музофун','Музофун илайҳ','مَكْتَبُ الْمُعَلِّمِ',NV],[80,'ҳарфи жардан','Ҳарфи жардан кейин','فِي الْفَصْلِ',GD]].forEach(([X,k,n,ar,col])=>{const t=at(e,k)-.1;card(X,Y+80,440,270,col,t,n,{sz:42});const z=T(words(ar),X+220,Y+155,92,{c:'a',mx:410});fade(z,t+.5);rang([...z.querySelectorAll('.wd')][1],t+.9,JR)});
  const s=T(words(f.t),720,Y+350,130,{c:'a',mx:560});wr(s,f.st,f.st+1.1);rang([...s.querySelectorAll('.wd')][1],f.st+1.1,JR);fade(T('мактабда',270,Y+440,54,{col:BR}),g.st);fade(T('Қолган ҳарфи жарлар — кейинги дарсларда',540,Y+610,42,{col:GR}),at(g,'қолганлари'))},

 q7:([a,b,c,d,e,f,g,h])=>{head('Мунсариф ва ғайри мунсариф');ttl3('Иккаласи ҳам мубтадо, рафъда',300,at(a,'Иккаласи'));
  st(rr(560,410,440,1130,NV),a.st,a.st+1,{hand:1});st(rr(80,410,440,1130,GD),a.st+.4,a.st+1.4,{hand:1});
  const W=b.t.split('، '),[u,v]=W.map((w,i)=>{const z=T(words(w),i?300:780,568,132,{c:'a',mx:420});wr(z,at(b,w),at(b,w)+.7);return z});
  const p=at(c,'Биринчиси'),q=at(c,'иккинчиси');rang(u,p,JR);oxr(u,p,JR);oxr(v,q,GR);const n=T('Нега?',540,1000,120,{col:JR,css:AP});add('pop',n,at(c,'Нега'),at(c,'Нега')+.4);out(n,d.st);
  const t=at(d,'мунсариф бўлади'),s=at(d,'ғайри мунсариф');fade(T('Мунсариф',780,435,54,{css:AP}),t);fade(T('مُنْصَرِفٌ',780,480,54,{c:'a',col:GR}),t+.2);fade(T('Ғайри мунсариф',300,438,44,{css:AP,col:GD}),s);fade(T('غَيْرُ مُنْصَرِفٍ',300,480,54,{c:'a',col:GR}),s+.2);
  const G=(z)=>`<span style="color:${NS_}">✓</span> `+z,N=(z)=>`<span style="color:#c0392b">✗</span> `+z;
  fade(T(G('танвин олади'),780,850,40),at(d,'танвин ҳам'));fade(T(G('жаррда касра'),780,925,40),at(d,'касра ҳам'));fade(T(N('танвин олмайди'),300,850,40),at(d,'танвин қабул қилмайди'));fade(T(N('жаррда касра'),300,925,40),at(d,'касра эмас'));fade(T('→ фатҳа олади',300,1000,40,{col:NS_}),at(d,'фатҳа олади'));
  [[780,e,'касра','Фариднинг китоби',JR,'Фариднинг','Бирида'],[300,f,'фатҳа','Усмоннинг китоби',NS_,'Усмоннинг','иккинчисида']].forEach(([x,A,n,uz,col,k,k2])=>{const z=T(words(A.t),x,1100,92,{c:'a',mx:400}),w=[...z.querySelectorAll('.wd')][1];wr(z,A.st,A.st+1.1);const y=rc(z).y+rc(z).h;rang(w,at(g,k2),col);oxr(w,at(g,k2),col,58);fade(T(uz,x,y+8,40,{col:BR,mx:390}),at(g,k));fade(T('жаррда: '+n,x,y+80,46,{col}),at(g,k2)+.2)});
  fade(T('Сабаблари — кейинги дарсларда',540,1590,46,{col:GR}),at(h,'Исм қачон'))},

 q8:([a,b,c])=>{head('Музореъ феъл');ttl3('Феълнинг янги тури',300,at(a,'Бу дарсда'));
  card(560,410,440,390,NV,at(a,'феъли амр')-.1,'Феъли амр',{sz:54});fade(T('буйруқ феъли',780,505,42,{col:BR}),at(a,'буйруқ'));wr(T('خُذْ، هَاتِ',780,560,100,{c:'a',mx:410}),at(a,'«ол»'),at(a,'«ол»')+1.2,{hand:0});
  card(80,410,440,390,GD,at(a,'музореъ')-.1,'Музореъ феъл',{sz:54});fade(T('ҳозирги ёки',300,530,46,{col:BR}),at(a,'ҳозирги'));fade(T('келаси замондаги',300,600,46,{col:BR,mx:370}),at(a,'келаси'));fade(T('иш',300,670,46,{col:BR}),at(a,'ишни'));
  const [x,y]=b.t.split('، ').map((w,i)=>{const z=T(words(w),i?300:780,800,165,{c:'a',mx:440});wr(z,at(b,w),at(b,w)+.8);return z}),X=rc(x),yb=X.y+X.h;
  fade(T('ёзяпти',780,yb-6,52,{col:BR}),at(c,'Ёзяпти'));fade(T('ўқияпти',300,yb-6,52,{col:BR}),at(c,'ўқияпти'));
  const k=at(c,'Ким'),s=at(c,'У. '),f=at(c,'яширин');fade(T('Ким ёзяпти?',300,yb+130,54,{col:NV,css:AP}),k);arr(780,yb+70,780,yb+126,0,s,NV);dash(640,yb+140,280,180,s+.2,NV);wr(T('(هُوَ)',780,yb+128,106,{c:'a'}),s+.3,s+.9);fade(T('«у»',300,yb+215,60,{col:GD}),s+.2);fade(T('яширин фоил',780,yb+335,44),f);
  const Y=yb+440,A=(z)=>`<span style="font-family:Am;font-weight:400;font-size:1.7em;line-height:.8">${z}</span>`;fade(T(`${A('خُذْ')} ичида ${A('(أَنْتَ)')} — «сен»`,540,Y,44,{col:BR}),f+.6);fade(T(`${A('يَكْتُبُ')} ичида ${A('(هُوَ)')} — «у»`,540,Y+100,44,{col:BR}),f+1)},

 q9:([a,b,c])=>{head('Хабар феъл билан келганда');const s=sent(a.t,270,180,a.st,a.st+1.3),E=rc(s.e),yb=E.y+E.h;fade(T('Ўқитувчи ёзяпти',540,yb+4,50,{col:BR}),b.st);
  const v=at(b,'Ичида феъл'),k=st(circ(rc(s.w[1]).cx,E.y+E.h/2,rc(s.w[1]).w/2+24,100,GD),v,v+.6,{hand:1});const q=T('Феълия жумлами? 🤔',540,yb+110,62,{col:GD,css:AP});fade(q,at(b,'бу феълия'));const y0=at(b,'Йўқ');out(q,y0-.15);out(k,y0);
  add('pop',T('Йўқ — исмия жумла!',540,yb+104,60,{c:'pill',css:`background:${NV};color:#fff;`}),y0,y0+.4);const w=at(b,'у исм');const k2=st(circ(rc(s.w[0]).cx,E.y+E.h/2,rc(s.w[0]).w/2+24,100,NV),w,w+.6,{hand:1});out(k2,c.st);const k3=fade(T('исм билан бошланди',540,yb+214,42,{col:GR}),w);
  const y=yb+300,p=at(c,'мубтадо'),h=at(c,'унинг'),f=at(c,'Феъл ўз');bx(s.e,s.w[0],p-.2,NV);bx(s.e,s.w[1],h,GD);
  card(660,y,340,330,NV,p,'мубтадо',{sz:50});fade(T('الْمُعَلِّمُ',830,y+100,100,{c:'a'}),p+.4);card(80,y,540,330,GD,h,'хабар',{sz:50});
  st(rr(365,y+100,235,210,NS_,4),f,f+.6);fade(T('يَكْتُبُ',482,y+92,84,{c:'a',col:NS_}),f+.2);fade(T('феъл',482,y+248,36,{col:NS_}),f+.3);const g=at(c,'яширин');dash(100,y+100,235,210,g,RF);fade(T('(هُوَ)',217,y+92,84,{c:'a',col:RF}),g+.2);fade(T('фоил',217,y+248,36,{col:RF}),g+.3);
  fade(T('ўзи ҳам битта жумла',350,y+345,40,{col:GD}),at(c,'битта жумла'));
  const Y=y+430,m=at(c,'Демак'),A=(z)=>`<span style="font-family:Am;font-weight:400;font-size:1.7em;line-height:.8;color:${NV}">${z}</span>`;st(rr(60,Y,960,330,NV),m,m+.9,{hand:1});fade(T('Хабар',540,Y+16,54,{css:AP}),m+.2);
  fade(T(`битта сўз: ${A('هَذَا <b style="color:'+GD+'">كِتَابٌ</b>')}`,540,Y+100,46,{col:BR}),at(c,'битта сўз'));fade(T(`бутун жумла: ${A('الْمُعَلِّمُ <b style="color:'+GD+'">يَكْتُبُ</b>')}`,540,Y+205,46,{col:BR}),at(c,'бутун'))},

 q10:([a,b,c,d,e,f])=>{head('Қисқа жавоблар');ttl3('Маълум сўз тушиб қолиши мумкин',300,at(a,'маълум'));
  const s=sent(b.t,370,155,b.st,b.st+Math.max(1.3,b.d)),yb=rc(s.e).y+rc(s.e).h;fade(T('Бу нима? — Стул.',540,yb+4,48,{col:BR}),c.st);bx(s.e,s.w[2],at(c,'Стул'),GD);
  const t=at(c,'Тўлиғи'),y=yb+90;const k=T(words('كُرْسِيٌّ'),370,y,130,{c:'a',col:GD}),h=T('(هَذَا)',740,y,130,{c:'a',col:GR});fade(k,t);const H=rc(h);dash(H.x-6,H.y+34,H.w+12,H.h-56,t+.3,GR);wr(h,t+.4,t+1);
  fade(T('хабар',rc(k).cx,H.y+H.h-6,42,{col:GD}),t+.4);fade(T('айтилмаган мубтадо',H.cx,H.y+H.h-6,42,{col:GR}),at(c,'Мубтадо'));
  const z=sent(d.t,H.y+H.h+80,145,d.st,d.st+Math.max(1.4,d.d)),y2=rc(z.e).y+rc(z.e).h;fade(T('Ўчирғич қаерда? — Бу ерда.',540,y2+2,48,{col:BR}),e.st);
  [[560,'هُنَا','яқин','бу ерда',NV,'Яқин','Бу ерда'],[80,'هُنَاكَ','узоқ','у ерда',GD,'Узоқ','«у ерда»']].forEach(([x,ar,n,u,col,q,q2],i)=>{const p=at(e,q)-.1;card(x,y2+95,440,320,col,p,n+' жой',{sz:48});const r=T(ar,x+220,y2+150,120,{c:'a',col});i?wr(r,f.st,f.st+.7,{hand:0}):fade(r,p+.3);fade(T(u,x+220,y2+338,44,{col:BR}),i?at(e,q2):p+.5)})},

 q0:([u])=>{head('Ўзингизни синанг');wr(T('Ўзингиз таҳлил қилинг',540,640,76,{css:AP}),u.st+.2,u.st+1.6,{rtl:0});st(P('M260 770Q540 750 820 772',GD,7),u.st+1.6,u.st+2);fade(T('1. Жумланинг тури қанақа?',540,860,54,{col:BR}),at(u,'Жумланинг'));fade(T('2. Бўлаклари қайси?',540,960,54,{col:BR}),at(u,'Бўлаклари'))},
 qz:([a,u],s)=>{head(`Ўзингизни синанг · ${s.j+1}/3`);pic(s.im,300,230,a.st);const x=sent(a.t,570,165,a.st,a.st+Math.max(1,a.d)),E=rc(x.e),yb=E.y+E.h;
  out(dots('Ўйланг',a.st+a.d,a.e,1580),u.st);const y=yb+190;dash(120,y,840,150,a.st+a.d);const q=T('؟',540,y-20,110,{c:'a',col:GR});fade(q,a.st+a.d);out(q,u.st-.1);
  fade(T('Исмия жумла',540,y+30,66,{css:AP}),u.st+.1);st(rr(120,y,840,150,NV),u.st,u.st+.8,{hand:1});
  s.L.forEach(([w,l,k,col,r])=>{const t=at(u,k);bx(x.e,x.w[w],t,col);lb(x.w[w],t+.3,l,col,yb+10+(r||0)*58,40,330)});
  s.X.forEach(([h,k,col],i)=>fade(T(h,540,y+190+i*120,48,{col}),at(u,k)))},
 qf:(v)=>{head('Хулоса');const a=v[0],z=v[8];wr(T('Баракалла!',540,285,84,{css:AP}),a.st+.1,a.st+1.1,{rtl:0});fade(T('Бугун ўрганган 7 та муҳим қоида',540,400,42,{col:GR}),at(a,'бугун'));
  const c=(x,k)=>`<span style="color:${k}">${x}</span>`,A=(x,k=NV)=>`<span style="font-family:Am;font-weight:400;font-size:1.4em;line-height:.7;color:${k}">${x}</span>`;
  [['Сўз уч хил',c('исм',NV)+' · '+c('феъл',GD)+' · '+c('ҳарф',GN)],['Алиф лом исмни маърифа қилади',A('الـ',GD)+' ва танвин бирга келмайди'],['Маънавий изофа',c('музоф',NV)+': алиф ломсиз ва танвинсиз<br>'+c('музофун илайҳ',JR)+': доим жаррда'],['Ҳарфи жар',A('فِي الْفَصْلِ')+' — кейинги исм жаррда'],['Ғайри мунсариф','танвин олмайди · жаррда фатҳа: '+A('عُثْمَانَ',NS_)],['Музореъ феъл','ҳозирги ёки келаси замон · яширин фоил '+A('(هُوَ)')],['Хабар','битта сўз ёки бутун бир жумла']].forEach(([h,s],i)=>{
   const e=v[i+1],y=485+i*158,k=i%2?GD:NV;st(rr(60,y,960,142,k,4),e.st,e.st+.7,{hand:1});
   fade(T(`<div style="width:86px;height:86px;border-radius:50%;background:${k};color:#fff;text-align:center;line-height:86px">${i+1}</div>`,130,y+28,48,{css:AP}),e.st+.1);
   fade(T(`<div style="width:800px;height:142px;display:flex;flex-direction:column;justify-content:center;white-space:nowrap"><div style="font-size:42px;line-height:52px;color:${NV}">${h}</div><div style="font-size:${s.includes('<br>')?31:s.replace(/<[^>]*>/g,'').length>42?31:35}px;line-height:${s.includes('<br>')?38:48}px;color:${BR}">${s}</div></div>`,600,y,34),e.st+.5)});
  fade(T('Кейинги дарсда кўришгунча!',540,1630,60,{css:AP,col:GD}),at(z,'Кейинги'))}
});
init=function(ev){EV=ev;let w='';for(let i=0;i<4;i++){w+=`<path d="M430 ${-10-i*9}C640 ${40+i*10} 800 ${40-i*6} 1100 ${190+i*16}"/><path d="M-10 ${1712+i*10}C260 ${1660+i*12} 420 ${1850-i*8} 800 ${1935+i*6}"/>`}$('bg').innerHTML=w;
 const S=(s)=>ev.filter(e=>e.s===s),A=(f,v,o={})=>v.length&&SC.push({f,v,...o,a:v[0].st,b:v[v.length-1].e}),H=(z)=>`<span dir=rtl style="display:inline-block;font-family:Am;font-weight:400;font-size:1.6em;line-height:1">${z}</span>`;
 for(let i=1;i<=10;i++)A('q'+i,S(i));const v=S(11);
 if(v.length){A('q0',[v[0]]);
 A('qz',v.slice(1,3),{j:0,im:'kursi',L:[[0,'хабар','«Қаерда»',GD],[1,'мубтадо','«Парта»',NV],[1,'музоф','музоф,',NV,1],[2,'музофун илайҳ','«ўқувчининг»',JR],[2,'жаррда','жаррда',JR,1]],X:[]});
 A('qz',v.slice(3,5),{j:1,im:'oqish',L:[[0,'мубтадо','«Ўқувчи»',NV],[1,'хабар','«ўқияпти»',GD],[2,'мафъулун биҳ','«дарсни»',NS_]],X:[[`яширин фоил: ${H('(هُوَ)')} — «у»`,'фоили',RF]]});
 A('qz',v.slice(5,7),{j:2,im:'maktab',L:[[0,'хабар','«Қаерда»',GD],[1,'мубтадо','«ўқитувчи»',NV],[3,'жаррда','«синф»',JR],[2,'ҳарфи жар','ҳарфи жардан',GN,1]],X:[[`жавобда мубтадо тушган: ${H('(هُوَ) فِي الْفَصْلِ')}`,'Жавобда',BR]]})}
 A('qf',S(12));return SC.map(s=>[s.f,s.a,s.b])}
