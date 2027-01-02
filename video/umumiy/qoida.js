// Қоидалар дарслари учун умумий ёрдамчилар (eng.js дан кейин, sahna.js дан олдин уланади)
SC=[];const AP='font-family:NSf;';
const lab=(w,t,txt,g,y)=>{const r=rc(w);return fade(T(txt,Math.max(150,Math.min(930,r.cx)),y,36,{col:g?GD:NV,mx:Math.max(250,r.w+90)}),t)};
const boxw=(e,w,t,g,hand)=>{const E=rc(e),r=rc(w);return st(rr(r.x-7,E.y+E.h*.12,r.w+12,E.h*.8,g?GD:NV,4),t,t+.5,{hand})};
const ttl3=(s,y,t0,o={})=>wr(T(s,540,y,64,{css:AP,...o}),t0,t0+Math.min(1.3,s.length*.06),{rtl:0});
const dash=(x,y,w,h,t,col=GR)=>{const p=rr(x,y,w,h,col,4);p.setAttribute('stroke-dasharray','14 14');return fade(p,t)};
const arr=(x1,y1,x2,y2,b,t,col=GD,hand)=>{const p=P(`M${x1} ${y1}Q${(x1+x2)/2} ${(y1+y2)/2+b} ${x2} ${y2}`,col,6);st(p,t,t+.6,{hand});const a=Math.atan2(y2-(y1+y2)/2-b,x2-(x1+x2)/2);const q=(d)=>`${x2-26*Math.cos(a+d)} ${y2-26*Math.sin(a+d)}`;st(P(`M${q(.5)}L${x2} ${y2}L${q(-.5)}`,col,6),t+.55,t+.75,{dep:IT[IT.length-1]})};
const RF='#0b5fa5',NS_='#0b7a5c',JR='#b35900',GG='#f0c14b',WH='#fdf8ea';
// сўз атрофига рангли рамка; ёрлиқ; охирги ҳаракатни белгилаш (касра пастда бўлади)
const bx=(e,w,t,col)=>{const E=rc(e),r=rc(w);return st(rr(r.x-6,E.y+E.h*.12,r.w+10,E.h*.8,col,4),t,t+.5,{hand:1})};
const lb=(w,t,s,col,y,sz=36,mx)=>fade(T(s,Math.max(150,Math.min(930,rc(w).cx)),y,sz,{col,mx:mx||Math.max(240,rc(w).w+60)}),t);
const oxr=(w,t,col=GD,b=78)=>{const l=rc(w.querySelector('.lc'));return st(circ(l.cx,l.y+l.h*.5,l.w/2+30,b,col),t,t+.5,{hand:1})};
const rang=(w,t,col)=>add('gold',w.querySelector('.lc'),t,t+.4,{col});
const card=(x,y,w,h,col,t,n,o={})=>{st(rr(x,y,w,h,col),t,t+.8,{hand:1});return n&&fade(T(n,x+w/2,y+20,o.sz||50,{col,css:AP,mx:w-40}),t+.3)};
// экрандаги эъроб қутиси. a — овозли «сўз: эъроб» гапи (сўзлар овозга мос чиқади) ёки {t:'сўз: эъроб', st} — овозсиз (сўзлар бир маромда чиқади)
const irq=(a,y,H,col,t0=a.st-.15)=>{const k=a.t.indexOf(': '),w=a.t.slice(0,k);let p=k+2;
 const h=`<span style="color:${col};font-weight:700" class=iw data-p=0>${w}:</span> `+a.t.slice(k+2).replace(/\.$/,'').split(' ').map(z=>{const q=`<span class=iw data-p=${p}>${z}</span>`;p+=z.length+1;return q}).join(' ');
 const bg=document.createElement('div');bg.className='box';bg.style.cssText=`left:60px;top:${y}px;width:960px;height:${H}px;background:#dfe4e0aa`;$('st').prepend(bg);fade(bg,t0);st(rr(60,y,960,H,col),t0,t0+.6);
 fade(T('الإعراب',870,y-46,36,{c:'pill',top:1,css:`color:#fff;font-family:Tj;background:${col};`}),t0+.1);
 let sz=58,X;for(;;){X=T(h,540,y,sz,{c:'a',wrap:900,css:'line-height:1.65;text-wrap:balance;'});if(X.offsetHeight<=H-34||sz<34)break;X.remove();sz-=2}
 X.style.top=y+Math.max(20,(H-X.offsetHeight)/2+10)+'px';X.querySelectorAll('.iw').forEach((e,i)=>fade(e,a.c?a.st+a.c[+e.dataset.p]-.12:t0+.3+i*.13));return X};
// овозсиз ёзиладиган сўз ёки ибора (мисол ёнида)
const ar=(s,x,y,sz,t,o={})=>fade(T(o.raw?s:words(s),x,y,sz,{c:'a',...o}),t);
const AS=(z,col=NV,sz=1.5)=>`<span style="font-family:Am;font-weight:400;font-size:${sz}em;line-height:.8;color:${col}">${z}</span>`;
// Қўл доим экранда (KITOB.qol = 1): ҳар ёзув ва чизиқни қўл навбати билан ёзади, бўш пайтда пастки ўнг бурчакда туради — чиқиб-йўқолмайди.
// reja() саҳнадаги ёзувларни кетма-кет қўяди (устма-уст келганлари тезроқ ёзилади); {nh:1} — қўлсиз чиқадигани
const TQ=[985,1790];
function reja(s){const C=[];for(const i of IT){if(i.nh||i.dep)continue;const e=i.el;if(i.type==='write'||i.type==='stroke'){C.push([i,i.t1-i.t0]);continue}
  if(i.type!=='fade'||e instanceof SVGElement||e.classList.contains('pill')||e.classList.contains('box'))continue;const x=e.textContent.trim();if(!x)continue;
  const iw=e.classList.contains('iw');if(!iw&&e.offsetHeight>parseFloat(getComputedStyle(e).fontSize)*4.2)continue;
  i.type='write';i.rtl=!/[а-яёўқғҳ0-9]/i.test(x);C.push([i,iw?.32:Math.min(.8,Math.max(.3,x.length*.03))])}
 // табиий тезлик: матн сонияда кўпи билан 800 px, чизиқ 2300 px; кейинги ёзувга бориш вақти ҳам ҳисобда. Улгурмаса, тезлашмайди: танаффус қўшилади (umumiy/tanaffus.js)
 C.sort((a,b)=>a[0].t0-b[0].t0);let c=-9,E=null;s.q=C.map(([i,L])=>{const S=i.type==='stroke';let A,Z;if(S){const l=i.el._L,p=i.el.getPointAtLength(0),q=i.el.getPointAtLength(l);A=[p.x,p.y];Z=[q.x,q.y];L=Math.max(L,Math.min(1.2,l/2300))}
   else{const r=i.r=rc(i.el);A=[i.rtl?r.x+r.w:r.x,r.y+r.h*.6];Z=[i.rtl?r.x:r.x+r.w,A[1]];L=Math.max(L,i.el.classList.contains('iw')?.28:.35,r.w/800)}
   i.t_=i.t0;const y=E?Math.min(.3,.05+Math.hypot(A[0]-E[0],A[1]-E[1])/3200):0;i.t0=Math.max(i.t0,c+y);i.y_=y;i.t1=c=i.t0+L;E=Z;return i});
 for(const i of IT)if(i.dep){const d=i.dep.t1-i.t0;i.t0+=d;i.t1+=d}
 s.kech=Math.max(0,c-s.b)}
function qolda(s,t){const Q=s.q,P0=(i,p)=>{if(i.type==='stroke'){const q=i.el.getPointAtLength(i.el._L*ez(p));return[q.x,q.y]}const r=i.r||(i.r=rc(i.el));return[i.rtl?r.x+r.w*(1-p):r.x+r.w*p,r.y+r.h*(.58+.1*Math.sin(p*r.w/26))]};
 const mx_=(a,b,p)=>{p=ez(cl(p));return[a[0]+(b[0]-a[0])*p,a[1]+(b[1]-a[1])*p]};let k=-1;while(k+1<Q.length&&Q[k+1].t0<=t)k++;
 const ol=k>0&&Q[k].t0-Q[k-1].t1<.9?P0(Q[k-1],1):TQ;let p;const i=Q[k],n=Q[k+1];
 if(i&&t<=i.t1){const d=i.t1-i.t0,g=k>0?Q[k].t0-Q[k-1].t1:9;p=P0(i,(t-i.t0)/d);if(k===0&&i.t0-s.a<.35||i.t0<s.a+.05)p=mx_(TQ,p,(t-Math.max(i.t0,s.a))/.3);else if(g<.12)p=mx_(ol,p,(t-i.t0)/Math.min(.22,d*.6))}
 else{const a=i?i.t1:s.a,A=i?P0(i,1):TQ,b=n?n.t0:s.b,g=b-a;if(n&&i&&g<.9)p=mx_(A,P0(n,0),1-(b-t)/Math.min(g,.42));
  else{p=mx_(A,TQ,(t-a)/Math.min(.45,g/2));if(n&&b-t<Math.min(.4,g/2))p=mx_(TQ,P0(n,0),1-(b-t)/Math.min(.4,g/2))}}
 const o=s.b-t;if(o<.3&&!(i&&t<=i.t1))p=mx_(TQ,p,o/.3);return[p[0],p[1],0]}
