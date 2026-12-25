// 1-дарс, тўлиқ эъроб: саҳналар (eng.js устига)
SC=[];const AP='font-family:NSf;',RF='#0b5fa5',NB='#0b7a5c',JR='#b35900',WD=(w)=>`<span style="font-family:Am;font-weight:700;font-size:1.35em;line-height:1;vertical-align:-.06em">${w}</span>`;
const PL={c:'pill',top:1,css:'color:#fff;'};
const dash=(x,y,w,h,t,col=GR)=>{const p=rr(x,y,w,h,col,4);p.setAttribute('stroke-dasharray','14 14');return fade(p,t)};
const arr=(x1,y1,x2,y2,b,t,col=GD)=>{const p=P(`M${x1} ${y1}Q${(x1+x2)/2} ${(y1+y2)/2+b} ${x2} ${y2}`,col,6);st(p,t,t+.5);const a=Math.atan2(y2-(y1+y2)/2-b,x2-(x1+x2)/2),q=(d)=>`${x2-24*Math.cos(a+d)} ${y2-24*Math.sin(a+d)}`,k=P(`M${q(.5)}L${x2} ${y2}L${q(-.5)}`,col,6);st(k,t+.45,t+.6);return [p,k]};
const outs=(L,t)=>L.flat(9).forEach((e)=>out(e,t));
// эъроб қутиси: a — «сўз: эъроб» гапи; сўзлар овозга мос чиқади. Қайтаради: ўчириш учун элементлар
function irBox(a,y,H,col,t0){const k=a.t.indexOf(': '),w=a.t.slice(0,k),b=a.t.slice(k+2);let p=k+2;
 const h=`<span style="color:${col};font-weight:700" class=iw data-p=0>${w}:</span> `+b.replace(/\.$/,'').split(' ').map((z)=>{const s=`<span class=iw data-p=${p}>${z}</span>`;p+=z.length+1;return s}).join(' ');
 const bg=document.createElement('div');bg.className='box';bg.style.cssText=`left:60px;top:${y}px;width:960px;height:${H}px;background:#dfe4e0aa`;$('st').prepend(bg);fade(bg,t0);
 const f=st(rr(60,y,960,H,col),t0,t0+.6),l=fade(T('الإعراب',870,y-32,38,{c:'pill',top:1,css:`color:#fff;font-family:Tj;background:${col};`}),t0+.1);
 let sz=66,X;for(;;){X=T(h,540,y,sz,{c:'a',wrap:900,css:'line-height:1.7;text-wrap:balance;'});if(X.offsetHeight<=H-44||sz<40)break;X.remove();sz-=2}
 X.style.top=y+Math.max(24,(H-X.offsetHeight)/2+6)+'px';X.querySelectorAll('.iw').forEach((e)=>{const t=a.st+(a.c?a.c[+e.dataset.p]:0);fade(e,t-.12)});return [bg,f,l,X]}
// тўрт савол катаги: [ёрлиқ, қиймат, чиқиш вақти]
function grid(R,y,col,t0){const E=[],W=470,H=142;['Тури','Мўъраб / мабний','Вазифаси','Ҳолати, аломати'].forEach((n,i)=>{const x=i%2?550:60,yy=y+(i>>1)*(H+16);
  E.push(fade(rr(x,yy,W,H,GR,3),t0+i*.08),fade(T(`${i+1}. ${n}`,x+W/2,yy+12,32,{col:GR}),t0+i*.08));
  if(R[i]){const[v,t]=R[i];E.push(fade(T(v,x+W/2,yy+60,46,{col,mx:W-40}),t),st(rr(x,yy,W,H,col,4),t,t+.4))}});return E}
Object.assign(B,{
 g5:([a,o,u1,v1,i1,u2,i2],s)=>{const A1=(z)=>at(u1.t.includes(z)?u1:v1,z);head('Матн эъроби · 5/14');pic('pen',285,150,a.st);
  const x=sent(a.t,390,190,a.st,a.st+Math.max(1,a.d)),E=rc(x.e),yb=E.y+E.h,W=x.w.map(rc);
  fade(T('Қаламни ол.',540,yb+76,56,{col:BR}),o.st);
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
  const jm=T('وَالْجُمْلَةُ لَا مَحَلَّ لَهَا مِنَ الْإِعْرَابِ',540,y1+455,46,{c:'a',col:GR});fade(jm,i2.st+i2.d+.2)}
});
init=function(ev){EV=ev;let w='';for(let i=0;i<4;i++){w+=`<path d="M430 ${-10-i*9}C640 ${40+i*10} 800 ${40-i*6} 1100 ${190+i*16}"/><path d="M-10 ${1712+i*10}C260 ${1660+i*12} 420 ${1850-i*8} 800 ${1935+i*6}"/>`}$('bg').innerHTML=w;
 const F={7:'g5'};for(const s of [...new Set(ev.map(e=>e.s))]){const v=ev.filter(e=>e.s===s);if(!F[s]){console.error('саҳна йўқ '+s);continue}SC.push({f:F[s],v,a:v[0].st,b:v[v.length-1].e})}return SC.map(s=>[s.f,s.a,s.b])}
