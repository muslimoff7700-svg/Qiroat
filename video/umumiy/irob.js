// Тўлиқ эъроб дарслари учун умумий қисм (eng.js дан кейин, sahna.js дан олдин уланади). Гаплар сони — dars.html даги KITOB.gap
const GN_=KITOB.gap||14,GQ=616/GN_;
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
// z — узун гап: ёрлиқлар икки қаторда (тоқ сўзники баландроқ)
function gap(a,o,n,im,uz,z){const YL=(i)=>YB+2-(z&&i%2?46:0);head(`Матн эъроби · ${n}/${GN_}`);for(let i=0;i<GN_;i++){const e=document.createElement('div');e.style.cssText=`position:absolute;left:${232+i*GQ}px;top:270px;width:${GQ-8}px;height:7px;border-radius:4px;background:${i<n?GD:'#d8d2bd'}`;$('st').append(e)}
 pic(im,286,96,a.st);const e=T(words(a.t),540,390,190,{c:'a',mx:1000});e.style.top=390+(361-e.offsetHeight)/2+'px';wr(e,a.st,a.st+Math.max(1,a.d));const w=[...e.querySelectorAll('.wd')],W=w.map(rc),E=rc(e);
 fade(T(uz,540,YB+76,56,{col:BR}),o.st);
 const ey=E.y+E.h*.12,eh=E.h*.8;
 // фақат рамка ва ёрлиқ (эъроби ўтган сўз)
 const fr=(i,k,t,o={})=>{const[col,lb]=KD[k];st(rr(W[i].x-3,ey,W[i].w+8,eh,col,5),t,t+.5,{hand:1});fade(T(o.lb||lb,Math.max(o.mn||190,Math.min(o.mm||890,W[i].cx)),YL(i),36,{col,mx:o.lw||Math.max(330,W[i].w+60)}),t+.3)};
 // битта сўзнинг эъроби: рамка, ёрлиқ, тўрт савол, арабча қути. tm — тўрт жавоб вақти
 const soz=(i,k,t0,t1,iv,tm=[],o={})=>{const[col,lb,R,mr]=KD[k];st(rr(W[i].x-3,ey,W[i].w+8,eh,col,5),t0,t0+.5,{hand:1});const v=(j)=>tm[j]??t0+.35+j*.4;
  fade(T(o.lb||lb,Math.max(o.mn||190,Math.min(o.mm||890,W[i].cx)),YL(i),36,{col,mx:o.lw||Math.max(330,W[i].w+60)}),v(2));if(mr)add('gold',w[i].querySelector('.lc'),v(3),v(3)+.4,{col});if(k==='amr')add('gold',w[i].querySelector('.lc'),v(3),v(3)+.4,{});
  const L=[...grid(R.map((r,j)=>[r,v(j)]),YQ,col,t0+.1),...irBox(iv,Y1+20,o.H||500,col,iv.st-.15)];if(t1)outs(L,t1)};
 const tur=(m,f,t1)=>{const t=at(o,m),ft=at(o,f),col=m==='феълия'?GD:NV,r=W[0];out(st(circ(r.cx,E.y+E.h/2,r.w/2+24,E.h*.29,col),ft,ft+.7,{hand:1}),t1-.05);
  const L=[fade(T(m==='феълия'?'Феъл билан бошланди':'Исм билан бошланди',540,YQ+60,58,{css:AP}),ft),wr(T(m==='феълия'?'Феълия жумла':'Исмия жумла',540,YQ+170,92,{css:AP,col}),t,t+.8,{rtl:0}),fade(T(m==='феълия'?'الْجُمْلَةُ الْفِعْلِيَّةُ':'الْجُمْلَةُ الِاسْمِيَّةُ',540,YQ+290,100,{c:'a',col}),t+.7)];outs(L,t1-.05)};
 const jml=(t,y=Y1+530)=>fade(T('وَالْجُمْلَةُ لَا مَحَلَّ لَهَا مِنَ الْإِعْرَابِ',540,y,42,{c:'a',col:GR}),t);
 return{e,w,W,E,fr,soz,tur,jml,bog:(i,j,t)=>link(w[i],w[j],t,E.y+30)}}
// изоҳ ёзувлари: [матн, y, ўлчам, ранг, вақт, арабчами]; t1 да ўчади
const yoz=(R,t1)=>outs(R.map(([h,y,sz,col,t,ar,x])=>fade(T(h,x||540,Y1+y,sz,{col,...(ar?{c:'a'}:{css:AP})}),t)),t1);
const anta=(t,t2,t1)=>outs([dash(290,Y1+75,500,240,t,NV),fade(T('Фоили яширин',540,Y1-15,52,{css:AP}),t),wr(T('(أَنْتَ)',540,Y1+60,140,{c:'a'}),t+.3,t+1,{hand:0}),fade(T('«сен»',540,Y1+335,56,{col:BR}),t2)],t1);
const sr=(n,im,uz,K,ex)=>(v)=>{const[a,o,c,...I]=v,g=gap(a,o,n,im,uz),q=c.st-.1;
 const f=at(o,ex.k||'ўзингиз'),L=[wr(T('Ўзингиз эъроб қилинг',540,YQ+10,76,{css:AP}),f,f+.9,{rtl:0}),dots('Ўйланг',o.st+o.d,o.e,Y1+400)];['Тури?','Мўъраб / мабний?','Вазифаси?','Ҳолати, аломати?'].forEach((z,i)=>L.push(fade(rr(i%2?550:60,YQ+160+(i>>1)*140,470,120,GR,3),f+.5+i*.2),fade(T(`${i+1}. ${z}`,i%2?785:295,YQ+192+(i>>1)*140,42,{col:BR}),f+.5+i*.2)));
 if(ex.f)ex.f(o,c,g,L,I);outs(L,q);
 const t0=(j)=>j||ex.c?I[j].st-.35:c.st+.1;I.forEach((iv,j)=>g.soz(j,K[j],t0(j),j<I.length-1?I[j+1].st-.4:0,iv));if(K[1]==='maful'||1)g.bog(0,1,I[1].st+.8);g.jml(I[I.length-1].st+I[I.length-1].d)};
