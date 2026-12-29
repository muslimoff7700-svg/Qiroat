// Сарф видеодарслари учун умумий қисм (eng.js дан кейин, sahna.js дан олдин уланади).
// Ранг қоидаси: аслий (ўзак) ҳарф — кўк, зоида ҳарф — тилла.
SC=[];const AP='font-family:NSf;',RF='#0b5fa5',NS_='#0b7a5c',JR='#b35900',GG='#f0c14b',WH='#fdf8ea';
Object.assign(IM,{yoz:'✍️',kursi:'🪑',maktab:'🏫',odam:'👨‍🏫',gul:'🌷',lugat:'📚'});
const Q=(s,col,k=1.5)=>`<span style="font-family:Am;font-weight:400;font-size:${k}em;line-height:.7;${col?'color:'+col:''}">${s}</span>`;
const pil=(s,x,y,sz,col,t,o={})=>add('pop',T(s,x,y,sz,{c:'pill',css:`background:${col};color:#fff;`,...o}),t,t+.4);
const dash=(x,y,w,h,t,col=GR)=>{const p=rr(x,y,w,h,col,4);p.setAttribute('stroke-dasharray','14 14');return fade(p,t)};
const arr=(x1,y1,x2,y2,b,t,col=GD,hand)=>{const p=P(`M${x1} ${y1}Q${(x1+x2)/2} ${(y1+y2)/2+b} ${x2} ${y2}`,col,6);st(p,t,t+.5,{hand});const a=Math.atan2(y2-(y1+y2)/2-b,x2-(x1+x2)/2),q=(d)=>`${x2-24*Math.cos(a+d)} ${y2-24*Math.sin(a+d)}`;st(P(`M${q(.5)}L${x2} ${y2}L${q(-.5)}`,col,6),t+.45,t+.65)};
const fr=(x,y,w,h,col,t,hand=1)=>st(rr(x,y,w,h,col),t,t+.7,{hand});
const ttl=(s,y,t,o={})=>wr(T(s,540,y,60,{css:AP,...o}),t,t+Math.min(1.2,s.length*.05),{rtl:0});
// Сўз бўлакларга бўлиб ёзилади: 'مَ-كْ*-تُ*-و-بٌ*' (* — аслий ҳарф). Қайтаради: e — элемент, o — аслийлари, z — зоидалари
const so=(s,x,y,sz,o={})=>{const e=T(s.split('-').map((p)=>`<span class=${p.endsWith('*')?'o':'z'}>${p.replace('*','')}</span>`).join(''),x,y,sz,{c:'a',...o});return{e,o:[...e.querySelectorAll('.o')],z:[...e.querySelectorAll('.z')]}};
const boya=(L,t,col,from)=>L.forEach((e)=>add('gold',e,t,t+.35,{col,...(from?{from}:{})}));
// Ҳарф катаклари (ўнгдан чапга). Қайтаради: ҳар катак {x, r — рамка, l — ҳарф}
const kat=(s,y,t,o={})=>{const L=s.split('-'),W=o.w||140,H=o.h||150,g=o.g||12,n=L.length,x0=(o.cx||540)+(n*(W+g)-g)/2;return L.map((p,i)=>{const a=p.endsWith('*'),x=x0-(i+1)*W-i*g,tt=t+i*(o.dt??.12),b=p.startsWith('?');
 const r=b?dash(x,y,W,H,tt,GR):st(rr(x,y,W,H,o.col||NV,4),tt,tt+.4),l=fade(T(b?p.slice(1)||'&nbsp;':p.replace('*',''),x+W/2,y+H/2-(o.sz||92)*.99,o.sz||92,{c:'a',mx:W+60,css:'padding:0;'}),tt+.15);return{x:x+W/2,y,r,l,a}})};
const tint=(c,t,col=GD)=>{const w=c.w||140,h=c.h||150;const e=document.createElement('div');e.className='box';e.style.cssText=`left:${c.x-w/2}px;top:${c.y}px;width:${w}px;height:${h}px;background:${col}33;border-radius:26px`;$('st').prepend(e);fade(e,t);add('gold',c.l,t,t+.35,{col})};
// тўқ фонли кириш
const tun=(s)=>{const bg=document.createElement('div');bg.style.cssText='position:absolute;inset:0;width:1080px;height:1920px;background:radial-gradient(circle at 50% 38%,#17407a,#081a36 72%)';$('st').append(bg);T(s,540,150,42,{col:'#9fb6d8'})};
const qulf=(m,d,y=1230)=>{add('pop',T('🔐',540,y,150,{css:'line-height:1.2;'}),m,m+.4);add('pop',T('Шу дарсда ўзингиз очасиз!',540,y+215,56,{c:'pill',css:`background:${GG};color:#081a36;`}),d,d+.4)};
// «ўзингизни синанг» учун ўйлаш вақти: узуқ рамкада «?», жавоб чиқиши билан ўчади
const kut=(y,h,t0,t1)=>{out(dash(90,y,900,h,t0),t1-.1);const q=T('?',540,y+h/2-95,140,{css:AP,col:GR});fade(q,t0);out(q,t1-.2);out(dots('Ўйланг',t0,t1,y+h+36),t1-.1)};
// хулоса: qoida — [сарлавҳа, изоҳ]; биринчи гап «Баракалла», охиргиси хайрлашув
const qoida=(v,R)=>{head('Хулоса');const a=v[0],z=v[v.length-1],H=190;wr(T('Баракалла!',540,285,80,{css:AP}),a.st+.1,a.st+1,{rtl:0});fade(T(`Бугунги ${R.length} та муҳим жиҳат`,540,398,42,{col:GR}),at(a,'муҳим'));
 R.forEach(([h,s],i)=>{const e=v[i+1],y=470+i*(H+12),k=i%2?GD:NV;fr(60,y,960,H,k,e.st);fade(T(`<div style="width:88px;height:88px;border-radius:50%;background:${k};color:#fff;text-align:center;line-height:88px">${i+1}</div>`,132,y+H/2-44,48,{css:AP}),e.st+.1);
  fade(T(`<div style="width:800px;height:${H}px;display:flex;flex-direction:column;justify-content:center;white-space:normal;text-wrap:balance"><div style="font-size:43px;line-height:54px;color:${NV}">${h}</div><div style="font-size:36px;line-height:${s.includes('Am')?72:52}px;color:${BR}">${s}</div></div>`,600,y,36),e.st+.4)});
 pil('Кейинги дарсда кўришгунча!',540,1496,46,GD,z.st+.2)};
const boshla=(ev,F)=>{EV=ev;let w='';for(let i=0;i<4;i++){w+=`<path d="M430 ${-10-i*9}C640 ${40+i*10} 800 ${40-i*6} 1100 ${190+i*16}"/><path d="M-10 ${1712+i*10}C260 ${1660+i*12} 420 ${1850-i*8} 800 ${1935+i*6}"/>`}$('bg').innerHTML=w;
 const S=(s)=>ev.filter(e=>e.s===s),A=(f,v,o={})=>v.length&&SC.push({f,v,...o,a:v[0].st,b:v[v.length-1].e});F(S,A);return SC.map(s=>[s.f,s.a,s.b])};
// Овозсиз намунада айтиладиган матн пастда субтитр бўлиб чиқади (dars.html: KITOB.matn=1; овозли видеода олиб ташланади)
if(KITOB.matn){const d=document.createElement('div');d.style.cssText='position:absolute;left:40px;top:1622px;width:1000px;height:262px;background:#fffdf5;border:3px solid #cfc4a4;border-radius:30px;display:flex;align-items:center;justify-content:center;text-align:center;padding:26px 34px 14px;font:400 42px/1.38 NS;color:#26323f;text-wrap:balance';
 const l=document.createElement('div');l.textContent='Овоз матни';l.style.cssText='position:absolute;left:90px;top:1603px;background:#7d8894;color:#fff;border-radius:20px;padding:2px 22px;font:700 27px/1.4 NS';document.body.append(d,l);
 const C=[];let last;const f0=frame;frame=function(t){const k=f0(t);
  if(!C.length)for(const e of EV){if(e.k==='A'){C.push([e.st,e.e,`<div><span style="font:700 28px NS;color:#8a6a10">арабча ўқилади</span><br><span dir=rtl style="font:400 66px/1.75 Am">${e.t}</span></div>`]);continue}
   const G=e.t.match(/[^.!?]+[.!?]+\s*/g)||[e.t],B=[];for(const g of G){if(B.length&&(B[B.length-1]+g).length<=118)B[B.length-1]+=g;else B.push(g)}let p=0;const n=e.t.length;B.forEach((b,i)=>{const a=e.st+e.d*p/n;p+=b.length;C.push([a,i+1<B.length?e.st+e.d*p/n:e.e,`<div>${b.trim()}</div>`])})}
  const i=C.findIndex(c=>t>=c[0]-1e-6&&t<c[1]-1e-6);if(i!==last&&i>=0){last=i;d.innerHTML=C[i][2]}return k+'|s'+i}}
