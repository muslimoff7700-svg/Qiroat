// Қоидалар дарслари учун умумий ёрдамчилар (eng.js дан кейин, sahna.js дан олдин уланади)
SC=[];const AP='font-family:NSf;';
const lab=(w,t,txt,g,y)=>{const r=rc(w);return fade(T(txt,Math.max(150,Math.min(930,r.cx)),y,36,{col:g?GD:NV,mx:Math.max(250,r.w+90)}),t)};
const boxw=(e,w,t,g,hand)=>{const E=rc(e),r=rc(w);return st(rr(r.x-7,E.y+E.h*.12,r.w+12,E.h*.8,g?GD:NV,4),t,t+.5,{hand})};
const ttl3=(s,y,t0,o={})=>wr(T(s,540,y,64,{css:AP,...o}),t0,t0+Math.min(1.3,s.length*.06),{rtl:0});
const dash=(x,y,w,h,t,col=GR)=>{const p=rr(x,y,w,h,col,4);p.setAttribute('stroke-dasharray','14 14');return fade(p,t)};
const arr=(x1,y1,x2,y2,b,t,col=GD,hand)=>{const p=P(`M${x1} ${y1}Q${(x1+x2)/2} ${(y1+y2)/2+b} ${x2} ${y2}`,col,6);st(p,t,t+.6,{hand});const a=Math.atan2(y2-(y1+y2)/2-b,x2-(x1+x2)/2);const q=(d)=>`${x2-26*Math.cos(a+d)} ${y2-26*Math.sin(a+d)}`;st(P(`M${q(.5)}L${x2} ${y2}L${q(-.5)}`,col,6),t+.55,t+.75)};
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
