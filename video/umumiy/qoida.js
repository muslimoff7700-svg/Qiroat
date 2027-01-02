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
const card=(x,y,w,h,col,t,n,o={})=>{st(rr(x,y,w,h,col),t,t+.8,{hand:1});return n&&fade(T(n,x+w/2,y+20,o.sz||50,{col,css:AP,mx:w-40}),t+.3,o.nh?{nh:1}:undefined)};
// экрандаги эъроб қутиси. a — овозли «сўз: эъроб» гапи (сўзлар овозга мос чиқади) ёки {t:'сўз: эъроб', st} — овозсиз (сўзлар бир маромда чиқади)
const irq=(a,y,H,col,t0=a.st-.15)=>{const k=a.t.indexOf(': '),w=a.t.slice(0,k);let p=k+2;
 const h=`<span style="color:${col};font-weight:700" class=iw data-p=0>${w}:</span> `+a.t.slice(k+2).replace(/\.$/,'').split(' ').map(z=>{const q=`<span class=iw data-p=${p}>${z}</span>`;p+=z.length+1;return q}).join(' ');
 const bg=document.createElement('div');bg.className='box';bg.style.cssText=`left:60px;top:${y}px;width:960px;height:${H}px;background:#dfe4e0aa`;$('st').prepend(bg);fade(bg,t0);st(rr(60,y,960,H,col),t0,t0+.6);
 fade(T('الإعراب',870,y-46,36,{c:'pill',top:1,css:`color:#fff;font-family:Tj;background:${col};`}),t0+.1);
 let sz=58,X;for(;;){X=T(h,540,y,sz,{c:'a',wrap:900,css:'line-height:1.65;text-wrap:balance;'});if(X.offsetHeight<=H-34||sz<34)break;X.remove();sz-=2}
 X.style.top=y+Math.max(20,(H-X.offsetHeight)/2+10)+'px';X.querySelectorAll('.iw').forEach((e,i)=>fade(e,a.c?a.st+a.c[+e.dataset.p]-.12:t0+.3+i*.13,{sp:a.c?1:0}));return X};
// овозсиз ёзиладиган сўз ёки ибора (мисол ёнида)
const ar=(s,x,y,sz,t,o={})=>fade(T(o.raw?s:words(s),x,y,sz,{c:'a',...o}),t,o.nh?{nh:1}:undefined);
const AS=(z,col=NV,sz=1.5)=>`<span style="font-family:Am;font-weight:400;font-size:${sz}em;line-height:.8;color:${col}">${z}</span>`;
// Қўл доим экранда (KITOB.qol = 1): ҳар ёзув ва чизиқни қўл навбати билан ёзади, бўш пайтда пастки ўнг бурчакда туради — чиқиб-йўқолмайди.
// reja(): ёзув овоз билан бир вақтда бўлсин. Сарлавҳа ва сарлавҳачалар гап бошланишидан олдин, айтилган сўз айтилганда ёзилади; овозсиз эъроб қутиси — бўш қолган вақтда.
// Катта рамка (1900 px дан узун) қўлсиз чиқади; {nh:1} — қўлсиз чиқадигани; матн сонияда кўпи билан 800 px, чизиқ 2300 px. Улгурмаса, тезлашмайди: танаффус қўшилади (umumiy/tanaffus.js)
const TQ=[985,1790];
const yol=(E,A)=>E?Math.min(.3,.05+Math.hypot(A[0]-E[0],A[1]-E[1])/3200):0;
// ёзиш навбати: N — {t: айтилган вақти, L: узунлиги, A, Z: боши ва охири, p: 1 — кейин ёзса бўлади}; тартиби ва вақти (s, f) ни қайтаради
function navbat(N,t0=-9){const R=[...N].sort((a,b)=>a.t-b.t),o=[];let c=t0,E=null,w=0;while(R.length){let k=R.findIndex(x=>!x.p),n=k<0?null:R[k];const q=R.findIndex(x=>x.p),y=q<0?null:R[q];
  if(y&&(!n||n.t>c)){const b=Math.max(y.t,c+yol(E,y.A));if(!n||b+y.L<=n.t+(w?.2:-.5)){k=q;n=y}}
  n.s=Math.max(n.t,c+yol(E,n.A));c=n.f=n.s+n.L;E=n.Z;w=n.p;o.push(n);R.splice(k,1)}return o}
function reja(s){const C=[],V=s.v,nz=x=>x.toLowerCase().replace(/[^а-яёўқғҳ ]/g,' ').trim(),tx=i=>i.el.textContent?.trim()||'';
 const bosh=(i,m)=>{for(let k=0;k<V.length;k++){const e=V[k],d=i.t0-e.st;if(d<-.35||d>.32)continue;const x=nz(tx(i)),w=x.split(/\s+/)[0];if(!m&&!(i.type==='write'&&i.rtl===0)&&(!x||e.k==='U'&&nz(e.t).slice(0,45).includes(w)))continue;return[k?V[k-1].st+V[k-1].d+.08:s.a,k]}return null};
 for(const i of IT){if(i.nh||i.dep)continue;const e=i.el;if(i.type==='stroke'&&e._L>1900){i.t1=i.t0+.5;const b=bosh(i,1);if(b){i.t0=b[0];i.t1=b[0]+.5}continue}
  let L,iw=0;if(i.type==='write'||i.type==='stroke')L=i.t1-i.t0;
  else{if(i.type!=='fade'||e instanceof SVGElement||e.classList.contains('pill')||e.classList.contains('box'))continue;const x=tx(i);if(!x||/^[←→+]$/.test(x)||e.querySelector('.dt'))continue;
   iw=e.classList.contains('iw');if(!iw&&e.offsetHeight>parseFloat(getComputedStyle(e).fontSize)*4.2)continue;L=iw?.28:Math.min(.8,Math.max(.3,x.length*.03))}
  const b=i.type==='stroke'||iw?null:bosh(i);if(i.type==='fade'){i.type='write';i.rtl=!/[а-яёўқғҳ0-9]/i.test(tx(i))}
  let A,Z;if(i.type==='stroke'){const l=e._L,p=e.getPointAtLength(0),q=e.getPointAtLength(l);A=[p.x,p.y];Z=[q.x,q.y];L=Math.max(L,Math.min(1.2,l/2300))}
  else{const r=i.r=rc(e);A=[i.rtl?r.x+r.w:r.x,r.y+r.h*.6];Z=[i.rtl?r.x:r.x+r.w,A[1]];L=Math.max(L,iw?.28:.35,r.w/800)}
  C.push({i,t:b?b[0]:i.t0,L,A,Z,p:iw&&!i.sp?1:0,bosh:b?b[1]:-1})}
 s.C=C;s.q=navbat(C).map(x=>{x.i.t_=x.t;x.i.p_=x.p;x.i.t0=x.s;x.i.t1=x.f;return x.i});
 for(const i of IT)if(i.dep){const d=i.dep.t1-i.t0;i.t0+=d;i.t1+=d}
 s.kech=Math.max(0,...s.q.map(i=>i.t1-s.b))}
function qolda(s,t){const Q=s.q,P0=(i,p)=>{if(i.type==='stroke'){const q=i.el.getPointAtLength(i.el._L*ez(p));return[q.x,q.y]}const r=i.r||(i.r=rc(i.el));return[i.rtl?r.x+r.w*(1-p):r.x+r.w*p,r.y+r.h*(.58+.1*Math.sin(p*r.w/26))]};
 const mx_=(a,b,p)=>{p=ez(cl(p));return[a[0]+(b[0]-a[0])*p,a[1]+(b[1]-a[1])*p]};let k=-1;while(k+1<Q.length&&Q[k+1].t0<=t)k++;
 const ol=k>0&&Q[k].t0-Q[k-1].t1<.9?P0(Q[k-1],1):TQ;let p;const i=Q[k],n=Q[k+1];
 if(i&&t<=i.t1){const d=i.t1-i.t0,g=k>0?Q[k].t0-Q[k-1].t1:9;p=P0(i,(t-i.t0)/d);if(k===0&&i.t0-s.a<.35||i.t0<s.a+.05)p=mx_(TQ,p,(t-Math.max(i.t0,s.a))/.3);else if(g<.12)p=mx_(ol,p,(t-i.t0)/Math.min(.22,d*.6))}
 else{const a=i?i.t1:s.a,A=i?P0(i,1):TQ,b=n?n.t0:s.b,g=b-a;if(!i&&n&&g<.35)p=TQ;else if(n&&i&&g<.9)p=mx_(A,P0(n,0),1-(b-t)/Math.min(g,.42));
  else{p=mx_(A,TQ,(t-a)/Math.min(.45,g/2));if(n&&b-t<Math.min(.4,g/2))p=mx_(TQ,P0(n,0),1-(b-t)/Math.min(.4,g/2))}}
 const o=s.b-t;if(o<.3&&!(i&&t<=i.t1))p=mx_(TQ,p,o/.3);return[p[0],p[1],0]}
