// 1-дарс, қоидалар: саҳналар (eng.js устига)
SC=[];const AP='font-family:NSf;';
const hd3=(s)=>head(s);
const lab=(w,t,txt,g,y)=>{const r=rc(w);return fade(T(txt,Math.max(150,Math.min(930,r.cx)),y,36,{col:g?GD:NV,mx:Math.max(250,r.w+90)}),t)};
const boxw=(e,w,t,g,hand)=>{const E=rc(e),r=rc(w);return st(rr(r.x-7,E.y+E.h*.12,r.w+12,E.h*.8,g?GD:NV,4),t,t+.5,{hand})};
const ttl3=(s,y,t0,o={})=>wr(T(s,540,y,64,{css:AP,...o}),t0,t0+Math.min(1.3,s.length*.06),{rtl:0});
const dash=(x,y,w,h,t,col=GR)=>{const p=rr(x,y,w,h,col,4);p.setAttribute('stroke-dasharray','14 14');return fade(p,t)};
const arr=(x1,y1,x2,y2,b,t,col=GD,hand)=>{const p=P(`M${x1} ${y1}Q${(x1+x2)/2} ${(y1+y2)/2+b} ${x2} ${y2}`,col,6);st(p,t,t+.6,{hand});const a=Math.atan2(y2-(y1+y2)/2-b,x2-(x1+x2)/2);const q=(d)=>`${x2-26*Math.cos(a+d)} ${y2-26*Math.sin(a+d)}`;st(P(`M${q(.5)}L${x2} ${y2}L${q(-.5)}`,col,6),t+.55,t+.75)};
const PL={c:'pill',top:1,css:'color:#fff;'};
Object.assign(B,{
 q1:([o,a,b,u])=>{const WH='#fdf8ea',GG='#f0c14b';const bg=document.createElement('div');bg.style.cssText='position:absolute;inset:0;width:1080px;height:1920px;background:radial-gradient(circle at 50% 38%,#17407a,#081a36 72%)';$('st').append(bg);
  const h0=at(o,'битта')+.15,L=h0+.75,E1=a.st-.25,k=(e)=>(out(e,E1),e);
  const w0=T('الْكُرَّاسَة',540,520,250,{c:'a',col:WH}),w1=T(words('الْكُرَّاسَةُ'),540,520,250,{c:'a',col:WH});
  const lc=w1.querySelector('.lc'),l=rc(lc);add('pop',w0,-.3,.05);out(w0,L-.05);fade(w1,L-.1);add('gold',lc,L,L+.15,{col:GG,from:WH});k(w1);
  const d=T('و',l.cx,l.y+40,150,{col:GG,css:'font-family:Am;line-height:1;text-shadow:0 0 40px #f0c14b;'});add('drop',d,h0,L);out(d,L);
  for(const i of[0,1,2]){const c=circ(l.cx,l.y+l.h*.42,90+i*60,90+i*60,GG,6-i);st(c,L+i*.1,L+.3+i*.1);out(c,L+.45+i*.15)}
  k(fade(T('Битта кичкина белги',540,1130,82,{col:WH,css:AP}),h0),1);const v=at(o,'сўзнинг');fade(T('сўзнинг вазифасини',540,1270,64,{col:GG}),v);fade(T('ошкор қилади',540,1355,64,{col:GG}),at(o,'ошкор'));
  IT.filter(z=>z.type==='fade'&&z.t0>=v-.01&&z.t0<E1).forEach(z=>out(z.el,E1));
  const x=T(words(a.t),540,240,185,{c:'a',col:WH}),y=T(words(b.t),540,740,185,{c:'a',col:WH});wr(x,a.st,a.st+1.1,{hand:0});wr(y,b.st,b.st+1.1,{hand:0});
  const g=[x,y].map(z=>z.querySelectorAll('.wd')[1]),tt=[at(u,'«у»'),at(u,'«а»')];
  g.forEach((z,i)=>{const e=rc(i?y:x),r=rc(z);st(rr(r.x-7,e.y+e.h*.12,r.w+12,e.h*.8,WH,4),at(u,'Сўз битта')+i*.35,at(u,'Сўз битта')+.5+i*.35);add('gold',z.querySelector('.lc'),tt[i],tt[i]+.2,{col:GG,from:WH});const q=rc(z.querySelector('.lc'));st(circ(q.cx,q.y+q.h*.46,q.w/2+36,100,GG,7),tt[i],tt[i]+.4);add('pop',T(i?'«а»':'«у»',q.cx,(i?1085:585),100,{col:GG,css:AP}),tt[i],tt[i]+.35)});
  const n=at(u,'Бу хато'),m=at(u,'Араб тилидаги'),f=at(u,'шу дарсда');const e1=T('Хато эмас!',540,1330,120,{col:'#ff9d8a',css:AP});add('pop',e1,n,n+.35);out(e1,m-.1);
  const e2=T('🔐',540,1250,170,{css:'line-height:1.2;'});add('pop',e2,m+.1,m+.5);fade(T('Араб тилининг сири',540,1475,76,{col:WH,css:AP}),m+.2);
  add('pop',T('Шу дарсда ўзингиз очасиз!',540,1610,58,{c:'pill',css:`background:${GG};color:#081a36;`}),f,f+.4)},
 q2:([a,b,c,d,e])=>{head('Жумла турлари');ttl3('Жумла икки хил бўлади',310,a.st+1.2);
  const z=[[440,'Исмия','Исм билан бошланади','الْجُمْلَةُ الِاسْمِيَّةُ',NV,'Исм билан',b,c],[1050,'Феълия','Феъл билан бошланади','الْجُمْلَةُ الْفِعْلِيَّةُ',GD,'Феъл билан',d,e]];
  for(const[y,n,s,ar,col,k,A,U]of z){const t=at(a,k)-.1;st(rr(80,y,920,540,col),t,t+.9,{hand:1});fade(T(n,290,y+44,64,{col,css:AP}),t+.4);fade(T(ar,730,y+22,66,{c:'a',col,mx:480}),t+.5);fade(T(s,540,y+160,42,{col:BR}),t+.8);
   const x=sent(A.t,y+240,140,A.st,A.st+Math.max(1,A.d));st(circ(rc(x.w[0]).cx,rc(x.w[0]).y+rc(x.w[0]).h/2,rc(x.w[0]).w/2+26,92,col),U.st+.1,U.st+.8,{hand:1})}},
 q3:([a,b,c])=>{head('Исмия жумла');ttl3('Икки бош бўлаги бор',310,a.st+.6);
  [['Мубтадо','эга','ким ёки нима ҳақида',NV,560,'Мубтадо','гап ким'],['Хабар','кесим','у ҳақда нима дейилгани',GD,80,'Хабар','у ҳақда']].forEach(([n,g,s,col,x,k,k2])=>{const t=at(a,k)-.1;st(rr(x,440,440,360,col),t,t+.8,{hand:1});fade(T(n,x+220,470,60,{col,css:AP}),t+.3);fade(T(g,x+220,570,46,{col:BR}),t+.8);fade(T(s,x+220,650,38,{col:GR,wrap:380}),at(a,k2))});
  const x=sent(b.t,900,190,b.st,b.st+1.3),E=rc(x.e),yb=E.y+E.h;const p=at(c,'мубтадо')-.5,q=at(c,'хабар')-.6;
  boxw(x.e,x.w[0],p,0,1);lab(x.w[0],p+.3,'мубтадо (эга)',0,yb+10);boxw(x.e,x.w[1],q,1,1);lab(x.w[1],q+.3,'хабар (кесим)',1,yb+10);gold(x.w[1],q+.4);link(x.w[0],x.w[1],q+.6,E.y+8);
  const o=at(c,'Одатда');fade(T('1',rc(x.w[0]).cx,yb+100,70,{col:NV,css:AP}),o+.4);fade(T('2',rc(x.w[1]).cx,yb+100,70,{col:GD,css:AP}),o+1);arr(rc(x.w[0]).cx-50,yb+150,rc(x.w[1]).cx+50,yb+150,0,o+.8);fade(T('Одатда мубтадо аввал, хабар кейин',540,yb+230,44,{col:BR}),o+.4)},
 qg:([o,a,b,c,d,e,f,h,z])=>{head('Музаккар ва муаннас');ttl3('«Бу» икки хил айтилади',310,at(o,'«бу»'));
  const p=at(o,'музаккар')-.1,q=at(o,'муаннас')-.1;st(rr(560,430,440,380,NV),p,p+.8,{hand:1});fade(T('Музаккар',780,450,54,{css:AP}),p+.3);fade(T('эркак жинси',780,525,38,{col:GR}),at(o,'эркак'));
  st(rr(80,430,440,380,GD),q,q+.8,{hand:1});fade(T('Муаннас',300,450,54,{col:GD,css:AP}),q+.3);fade(T('аёл жинси',300,525,38,{col:GR}),at(o,'аёл'));
  wr(T('هَذَا',780,565,120,{c:'a'}),a.st,a.st+.6,{hand:0});wr(T('هَذِهِ',300,565,120,{c:'a',col:GD}),c.st,c.st+.6,{hand:0});
  const E=e.st-.3,x=sent(a.t,830,140,a.st,a.st+Math.max(1,a.d)),y=sent(c.t,1060,140,c.st,c.st+Math.max(1,c.d)),n=at(d,'Сўзнинг охирига'),l=rc(y.w[1].querySelector('.lc'));
  gold(y.w[1],n);const k=st(circ(l.cx,l.y+l.h*.5,l.w/2+34,82,GD),n,n+.6,{hand:1});const m=at(d,'тои марбута'),g1=T('ة',300,1290,190,{c:'a',col:GD}),g2=T('тои марбута',650,1360,60,{col:NV,css:AP}),g3=T('яъни думалоқ «то»',650,1450,46,{col:BR}),g4=T('муаннаснинг энг кўп учрайдиган белгиси',540,1620,40,{col:GR});
  add('pop',g1,m-.2,m+.15);fade(g2,m);fade(g3,at(d,'думалоқ'));fade(g4,at(d,'муаннаснинг'));for(const w of[x.e,y.e,k,g1,g2,g3,g4])out(w,E);
  const col=(ev,X,cl,G)=>ev.t.split('، ').forEach((w,i)=>{const r=T(words(w),X,830+i*155,112,{c:'a',mx:460}),t=at(ev,w);wr(r,t,t+.6);if(G)add('gold',r.querySelector('.lc'),t+.6,t+.8)});col(e,300,GD,1);col(h,780,NV,0);
  fade(T('Бошқа белгилари кейинги дарсларда',540,1540,46,{col:BR}),at(z,'Улар билан'))},
 q4:([a,b,c])=>{head('Хабар олдинга ўтганда');ttl3('Хабар олдинга ўтиши мумкин',310,a.st+.4);
  const t=at(a,'Улардан');dash(120,460,840,170,t);fade(T('Сабабларидан бири: <span style="color:'+GD+'">сўроқ сўзи</span>',540,475,46,{col:BR}),t+.1);fade(T('у гапнинг бошида туради',540,550,42,{col:GR}),at(a,'у гапнинг'));
  const x=sent(b.t,760,175,b.st,b.st+1.4),E=rc(x.e),yb=E.y+E.h,p=c.st+.2,q=at(c,'«Доска»');
  boxw(x.e,x.w[0],p,1,1);lab(x.w[0],p+.3,'хабар',1,yb+10);boxw(x.e,x.w[1],q,0,1);lab(x.w[1],q+.3,'мубтадо',0,yb+10);
  const A=rc(x.w[0]).cx,Bx=rc(x.w[1]).cx;arr(Bx,E.y+4,A,E.y+4,-110,p+.9,GD);
  fade(T('خَبَرٌ مُقَدَّمٌ',A,yb+90,68,{c:'a',col:GD,mx:420}),p+1);fade(T('олдинга ўтган',A,yb+220,34,{col:GR}),p+1.2);fade(T('مُبْتَدَأٌ مُؤَخَّرٌ',Bx-10,yb+90,68,{c:'a',mx:460}),q+.8);fade(T('кечиккан',Bx-10,yb+220,34,{col:GR}),q+1)},
 q5:([a,b,c])=>{head('Феълия жумла');ttl3('Икки бош бўлаги бор',310,a.st+.6);
  [['Феъл','','иш-ҳаракат',GD,560,'Феъл —'],['Фоил','','бажарувчи',NV,80,'Фоил']].forEach(([n,g,s,col,x,k])=>{const t=at(a,k)-.1;st(rr(x,440,440,250,col),t,t+.8,{hand:1});fade(T(n,x+220,470,62,{col,css:AP}),t+.3);fade(T(s,x+220,580,44,{col:BR}),t+.8)});
  const x=sent(b.t,850,180,b.st,b.st+1.2),E=rc(x.e),yb=E.y+E.h,p=c.st+.1,r=rc(x.w[0]);boxw(x.e,x.w[0],p,1,1);lab(x.w[0],p+.3,'феъл',1,yb+10);
  const k=at(c,'Ким олади');fade(T('Ким олади?',300,yb+110,54,{col:BR}),k);const s=at(c,'Сен');arr(r.cx,yb+70,r.cx,yb+190,0,s,NV);dash(r.cx-150,yb+205,300,190,s+.3,NV);wr(T('(أَنْتَ)',r.cx,yb+190,110,{c:'a',mx:290}),s+.4,s+1.1);
  fade(T('«сен»',300,yb+230,60,{col:NV}),s+.6);fade(T('яширин фоил',r.cx,yb+410,42,{col:NV}),at(c,'яширин'))},
 q6:([a,b,c,d])=>{head('Гап бўлаклари');
  st(rr(560,300,440,400,NV),a.st,a.st+.8,{hand:1});fade(T('Бош бўлаклар',780,320,46,{col:NV}),a.st+.3);
  [['мубтадо','Мубтадо'],['хабар','хабар'],['феъл','феъл'],['фоил','фоил']].forEach(([n,k],i)=>fade(T(n,780,405+i*66,46,{col:BR}),at(a,k)));
  const t=at(a,'иккинчи');st(rr(80,300,440,400,GD),t,t+.8,{hand:1});fade(T('Иккинчи даражали',300,322,40,{col:GD,mx:390}),t+.3);const m=at(a,'мафъулун');fade(T('мафъулун биҳ',300,415,46,{col:BR}),m);fade(T('(тўлдирувчи)',300,475,38,{col:GR}),m+.7);fade(T('«нимани?»',300,535,42,{col:NV}),at(a,'«нимани'));
  const x=sent(b.t,740,150,b.st,b.st+1.3),E=rc(x.e),yb=E.y+E.h,p=c.st+.2;fade(T('Нимани?',rc(x.w[0]).cx,yb+4,44,{col:BR}),p);const q=at(c,'Дафтарни');boxw(x.e,x.w[1],q,1,1);gold(x.w[1],q+.4);lab(x.w[1],at(c,'мафъулун')-.2,'мафъулун биҳ',1,yb+8);
  const y=yb+110;fade(T('зарф (жой, вақт)',300,610,42,{col:BR}),at(d,'Аслида'));
  const w=T(words('أَيْنَ'),820,y,150,{c:'a'});wr(w,d.st,d.st+.8);const W=rc(w);const z=at(d,'зарфи');st(rr(W.x-4,W.y+30,W.w+8,W.h-50,GD,4),z,z+.5,{hand:1});fade(T('зарфи макон',820,W.y+W.h+4,40,{col:GD}),z+.2);fade(T('«қаерда?» (ўрин ҳоли)',820,W.y+W.h+60,32,{col:GR,mx:460}),z+.8);
  const f=at(d,'тушиб');dash(90,W.y+40,400,W.h-60,f,GR);const g=T('хабар',290,W.y+W.h/2-46,54,{col:GR});fade(g,f+.1);fade(T('(тушган)',290,W.y+W.h/2+16,36,{col:GR}),f+.1);arr(W.x-20,W.y+W.h/2,500,W.y+W.h/2,-60,at(d,'ўрнини'),GD);
  fade(T('ўрнини эгаллаган → «хабар» деймиз',540,W.y+W.h+140,44,{col:NV}),at(d,'шунинг'))},
 q7:([a,b,c,d,e])=>{head('Мабний ва мўъраб');const t=at(a,'Баъзи');
  st(rr(80,320,920,560,NV),t,t+1,{hand:1});fade(T('Мабний',300,350,62,{css:AP}),at(a,'мабний'));fade(T('🔒 охири ўзгармайди',700,362,42,{col:BR}),at(a,'ўзгармайди'));
  const W=b.t.split('، ');W.forEach((w,i)=>{const e=T(words(w),[850,610,370,170][i],525,112,{c:'a'}),t=at(b,w);wr(e,t,t+.55);const r=rc(e);st(rr(r.x+4,560,r.w-8,200,NV,4),b.e-.6+i*.12,b.e-.2+i*.12);if(0)0});
  fade(T('Мабний исмлар кўп, 4 таси шу дарсда келди',540,790,40,{col:BR,mx:860}),at(a,'Мабний исмлар'));const u=c.st+.1;st(rr(80,950,920,640,GD),u,u+1,{hand:1});fade(T('Мўъраб',300,980,62,{col:GD,css:AP}),at(c,'мўъраб'));fade(T('охири ўзгаради',700,992,42,{col:BR}),at(c,'ўзгаради'));
  const x=sent(d.t,1090,135,d.st,d.st+1.2),y=sent(e.t,1330,135,e.st,e.st+1.2);gold(x.w[1],d.st+1);gold(y.w[1],e.st+1);for(const[o,q]of[[x,d],[y,e]]){const l=rc(o.w[1].querySelector('.lc'));st(circ(l.cx,l.y+l.h*.5,l.w/2+32,84,GD),q.st+1.1,q.st+1.6,{hand:1})}},
 q8:([a,b,c,d,e,f,g])=>{head('Уч ҳолат');const z=[[300,'Рафъ','رَفْعٌ','ـُ','замма','масалан: мубтадо, хабар, фоил','#0b5fa5',a,b,1,'рафъ','Масалан'],[745,'Насб','نَصْبٌ','ـَ','фатҳа','масалан: мафъулун биҳ, зарф','#0b7a5c',c,d,1,'насб','Масалан'],[1190,'Жарр','جَرٌّ','ـِ','касра','масалан: изофанинг иккинчи сўзи','#b35900',e,f,2,'жарр','Олдинги']];
  for(const[y,n,ar,h,hn,s,col,U,A,i,k,k2]of z){const t=at(U,k)-.2;st(rr(60,y,960,420,col),t,t+.9,{hand:1});fade(T(n,210,y+22,62,{col,css:AP}),t+.3);fade(T(ar,450,y+2,72,{c:'a',col}),t+.5);const m=at(U,hn);fade(T(h,690,y-(k==='жарр'?78:34),130,{c:'a',col}),m);fade(T(hn,860,y+34,48,{col:BR}),m);fade(T(s,540,y+128,42,{col:BR}),k==='жарр'?at(g,'Бундай'):at(U,k2));
   const x=sent(A.t,y+186,118,A.st,A.st+Math.max(1.1,A.d)),w=x.w[i],r=rc(w),E=rc(x.e);add('gold',w.querySelector('.lc'),A.st+1,A.st+1.4,{col})}
  fade(T('сиёҳ қалами',540,1622,44,{col:BR}),at(g,'Сиёҳ қал'));fade(T('Изофа ва қолган ўринлар — кейинги дарсларда',540,1690,40,{col:GR}),at(g,'Изофа билан'))},
 q9:([u,a,b])=>{head('Сир очилди 🔓');const x=T(words(a.t),540,380,165,{c:'a'}),y=T(words(b.t),540,930,165,{c:'a'});fade(x,u.st+.3);fade(y,u.st+.6);
  const X=[...x.querySelectorAll('.wd')],Y=[...y.querySelectorAll('.wd')],e1=rc(x),e2=rc(y),p=at(u,'мубтадо')-.2,r=at(u,'рафъда')-.2,q=at(u,'мафъулун')-.2,s=at(u,'насбда')-.2;
  boxw(x,X[1],p,0,1);fade(T('мубтадо',rc(X[1]).cx,e1.y+e1.h+8,48),p+.3);add('gold',X[1].querySelector('.lc'),r,r+.4,{col:'#0b5fa5'});fade(T('→ рафъ, замма',540,e1.y+e1.h+90,56,{col:'#0b5fa5',css:AP}),r);
  boxw(y,Y[1],q,0,1);fade(T('мафъулун биҳ',rc(Y[1]).cx,e2.y+e2.h+8,48),q+.3);add('gold',Y[1].querySelector('.lc'),s,s+.4,{col:'#0b7a5c'});fade(T('→ насб, фатҳа',540,e2.y+e2.h+90,56,{col:'#0b7a5c',css:AP}),s);
  st(rr(40,e1.y+6,1000,e1.h-14,GD,4),a.st,a.st+.6);st(rr(40,e2.y+6,1000,e2.h-14,GD,4),b.st,b.st+.6)},
 q0:([u])=>{head('Ўзингизни синанг');wr(T('Ўзингиз таҳлил қилинг',540,640,76,{css:AP}),u.st+.2,u.st+1.6,{rtl:0});st(P('M260 770Q540 750 820 772',GD,7),u.st+1.6,u.st+2);fade(T('1. Жумланинг тури қанақа?',540,860,54,{col:BR}),at(u,'Жумланинг'));fade(T('2. Бўлаклари қайси?',540,960,54,{col:BR}),at(u,'Бўлаклари'))},
 qz:([a,u],s)=>{head(`Ўзингизни синанг · ${s.j+1}/3`);pic(s.im,300,230,a.st);const x=sent(a.t,580,175,a.st,a.st+Math.max(1,a.d)),E=rc(x.e),yb=E.y+E.h;
  out(dots('Ўйланг',a.st+a.d,a.e,1560),u.st);const f=dash(120,yb+130,840,170,a.st+a.d);const q=T('؟',540,yb+118,110,{c:'a',col:GR});fade(q,a.st+a.d);out(q,u.st-.1);
  fade(T(s.ty,540,yb+168,66,{css:AP,col:s.ty[0]==='И'?NV:GD}),u.st+.1);st(rr(120,yb+130,840,170,s.ty[0]==='И'?NV:GD),u.st,u.st+.8,{hand:1});
  s.L.forEach(([w,l,k,g])=>{const t=at(u,k);boxw(x.e,x.w[w],t,g,1);lab(x.w[w],t+.3,l,g,yb+10);if(g&&w)gold(x.w[w],t+.4)});
  if(s.hid){const t=at(u,'фоили');fade(T('яширин фоил: <span style="font-family:Am;font-size:1.5em">(أَنْتَ)</span>',540,yb+350,50,{col:NV}),t)}},
 qf:(v)=>{head('Хулоса');const a=v[0],z=v[8];wr(T('Баракалла!',540,285,84,{css:AP}),a.st+.1,a.st+1.1,{rtl:0});fade(T('Бугун ўрганган 7 та муҳим қоида',540,400,42,{col:GR}),at(a,'бугун'));
  const N='#0b5fa5',S='#0b7a5c',J='#b35900',c=(x,k)=>`<span style="color:${k}">${x}</span>`;
  [['Жумла 2 хил',c('исмия',NV)+' ва '+c('феълия',GD)],['Бош бўлаклар',c('исмия',NV)+' = мубтадо + хабар<br>'+c('феълия',GD)+' = феъл + фоил'],['Музаккар ва муаннас',`муаннас белгиларидан: тои марбута <span style="font-family:Am;color:${GD};font-size:1.5em;line-height:.6">ة</span>`],['Хабар олдинга ўтиши мумкин','масалан, сўроқ сўзи бўлса'],['Мафъулун биҳ ва зарф','«нимани?» · «қаерда?», «қачон?»'],['Мабний ва мўъраб','охири ўзгармайди · охири ўзгаради'],['Уч ҳолат, масалан:',c('рафъ',N)+': мубтадо, хабар, фоил · '+c('насб',S)+': мафъулун биҳ, зарф<br>'+c('жарр',J)+': изофанинг иккинчи сўзи']].forEach(([h,s],i)=>{
   const e=v[i+1],y=485+i*158,k=i%2?GD:NV;st(rr(60,y,960,142,k,4),e.st,e.st+.7,{hand:1});
   fade(T(`<div style="width:86px;height:86px;border-radius:50%;background:${k};color:#fff;text-align:center;line-height:86px">${i+1}</div>`,130,y+28,48,{css:AP}),e.st+.1);
   fade(T(`<div style="width:800px;height:142px;display:flex;flex-direction:column;justify-content:center;white-space:nowrap"><div style="font-size:40px;line-height:50px;color:${NV};font-weight:700">${h}</div><div style="font-size:${s.includes('<br>')?26:34}px;line-height:${s.includes('<br>')?36:46}px;color:${BR}">${s}</div></div>`,600,y,34),e.st+.5)});
  fade(T('Кейинги дарсда кўришгунча!',540,1630,60,{css:AP,col:GD}),at(z,'Кейинги'))}
});
init=function(ev){EV=ev;let w='';for(let i=0;i<4;i++){w+=`<path d="M430 ${-10-i*9}C640 ${40+i*10} 800 ${40-i*6} 1100 ${190+i*16}"/><path d="M-10 ${1712+i*10}C260 ${1660+i*12} 420 ${1850-i*8} 800 ${1935+i*6}"/>`}$('bg').innerHTML=w;
 const S=(s)=>ev.filter(e=>e.s===s),A=(f,v,o={})=>v[0]&&SC.push({f,v,...o,a:v[0].st,b:v[v.length-1].e});
 ['q1','q2','q3','qg','q4','q5','q6','q7','q8','q9'].forEach((f,i)=>A(f,S(i+1)));const v=S(11);A('q0',[v[0]]);
 A('qz',v.slice(1,3),{j:0,im:'ruler',ty:'Исмия жумла',L:[[0,'мубтадо','«Бу»',0],[1,'хабар','«чизғич»',1]]});A('qz',v.slice(3,5),{j:1,im:'quill',ty:'Феълия жумла',hid:1,L:[[0,'феъл','«Ол»',0],[1,'мафъулун биҳ','«перо»',1]]});A('qz',v.slice(5,7),{j:2,im:'paper',ty:'Исмия жумла',L:[[0,'хабар','«Қаерда»',0],[1,'мубтадо','«варақ»',1]]});
 A('qf',S(12));return SC.map(s=>[s.f,s.a,s.b])}
