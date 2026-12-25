const NV='#003b78',GD='#b08010',BR='#785038',GR='#8d8a82',GN='#1f6b3a';
const board='<svg viewBox="0 0 300 260"><path d="M60 180L40 252M240 180L260 252" stroke="#8a5a2b" stroke-width="12" stroke-linecap="round"/><rect x="14" y="14" width="272" height="176" rx="10" fill="#1f6b4a" stroke="#8a5a2b" stroke-width="13"/><path d="M60 72h130M60 104h170M60 136h90" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".85"/></svg>';
const well='<svg viewBox="0 0 260 260"><path d="M95 60h70v32c50 14 70 48 70 82 0 46-26 66-105 66S25 220 25 174c0-34 20-68 70-82z" fill="#dbe7f3" stroke="#24415f" stroke-width="9"/><path d="M36 156h188c10 56-16 74-94 74s-104-18-94-74z" fill="#1c2f5c"/><rect x="82" y="26" width="96" height="38" rx="9" fill="#24415f"/></svg>';
const ink='<svg viewBox="0 0 260 260"><path d="M130 14c42 62 74 98 74 144a74 74 0 0 1-148 0c0-46 32-82 74-144z" fill="#1c2f5c"/><path d="M92 158a40 40 0 0 0 34 42" stroke="#8fb0e6" stroke-width="11" fill="none" stroke-linecap="round"/></svg>';
const IM={book:'📕',ruler:'📏',board,well,pen:'🖊️',nb:'📓',paper:'📄',fpen:'🖋️',quill:'🪶',ink};
const IW=["book","pen","paper","ink","ruler","board","well","nb","quill"], IS=["book","ruler","board","well","pen","nb","paper","book","ruler","fpen","quill","nb","paper","ink"];
const KH='خَبَرٌ مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ الظَّاهِرَةُ',MM='مُبْتَدَأٌ مُؤَخَّرٌ مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ الظَّاهِرَةُ',MF='مَفْعُولٌ بِهِ مَنْصُوبٌ وَعَلَامَةُ نَصْبِهِ الْفَتْحَةُ الظَّاهِرَةُ';
const kh=['мубтадо','хабар'],mm=['хабар','мубтадо'],mf=['буйруқ феъли','мафъулун биҳ'];
// [ёрлиқлар, эъроб: [сўз рақами, матн], тилла сўзлар]
const IRB=[[kh,[[1,KH]]],[kh,[[1,KH]]],[mm,[[1,MM]]],[mm,[[1,MM]]],[mf,[[1,MF]]],[mf,[[1,MF]]],[kh,[[1,KH]]],[mf,[[1,MF]]],
 [['мубтадо','хабар','хабар'],[[2,'خَبَرٌ لِمُبْتَدَإٍ مَحْذُوفٍ تَقْدِيرُهُ: هِيَ (أَوْ: هَذِهِ)، مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ الظَّاهِرَةُ']]],
 [['буйруқ феъли','мафъул','музофун илайҳ'],[[1,MF+'، وَهُوَ مُضَافٌ'],[2,'مُضَافٌ إِلَيْهِ مَجْرُورٌ وَعَلَامَةُ جَرِّهِ الْكَسْرَةُ الظَّاهِرَةُ']]],
 [mf,[[1,MF]]],[mm,[[1,MM]]],[mm,[[1,MM]]],[kh,[[1,KH]]]];
const $=(i)=>document.getElementById(i),cl=(x)=>Math.max(0,Math.min(1,x)),ez=(x)=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2,NS='http://www.w3.org/2000/svg';
let EV,SC=[],cur=null,IT=[],sd=1; const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647-.5;
const CR=/[^\u064B-\u0652\u0670][\u064B-\u0652\u0670]*/g;
const words=(s)=>s.replace('؟ م','؟ – م').split(' ').map((w)=>{const m=w.match(/^(.*?)([.؟]?)$/),c=m[1].match(CR)||[];const L=c.pop()||'';return /^–$/.test(w)?'<span>–</span>':`<span class=wd>${c.join('')}<span class=lc>${L}</span></span>${m[2]}`}).join(' ');
function T(h,x,y,sz,o={}){const e=document.createElement('div');e.className='t '+(o.c||'');e.innerHTML=h;e.style.cssText+=`left:${x}px;top:${y}px;font-size:${sz}px;color:${o.col||NV};${o.css||''}`;$(o.top?'tp':'st').append(e);
 const mx=o.mx||980;if(e.offsetWidth>mx&&!o.wrap)e.style.fontSize=Math.floor(sz*mx/e.offsetWidth)+'px';if(o.wrap){e.style.whiteSpace='normal';e.style.width=o.wrap+'px'}return e}
const add=(type,el,t0,t1,o={})=>{IT.push({type,el,t0,t1,...o});return el};
const wr=(el,t0,t1,o={})=>add('write',el,t0,t1,{rtl:1,hand:1,...o}),fade=(el,t0,o)=>add('fade',el,t0,t0+.35,o),out=(el,t0)=>add('out',el,t0,t0+.3);
function P(d,col,w,fill,dash){const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('stroke',col);p.setAttribute('stroke-width',w);p.setAttribute('fill','none');p.setAttribute('stroke-linecap','round');if(dash)p.setAttribute('stroke-dasharray',dash);$('ov').append(p);p._L=p.getTotalLength();return p}
const sm=(q)=>{let d='';for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];d+=i?`Q${a[0]} ${a[1]} ${m[0]} ${m[1]}`:`M${m[0]} ${m[1]}`}return d+`Q${q[0][0]} ${q[0][1]} ${(q[0][0]+q[1][0])/2} ${(q[0][1]+q[1][1])/2}Z`};
function rr(x,y,w,h,col,lw=5){const r=26,q=[],j=()=>rnd()*3,ln=(x1,y1,x2,y2)=>{const n=Math.max(2,Math.round(Math.hypot(x2-x1,y2-y1)/90));for(let i=0;i<=n;i++)q.push([x1+(x2-x1)*i/n+j(),y1+(y2-y1)*i/n+j()])};
 ln(x+w-r,y,x+r,y);ln(x,y+r,x,y+h-r);ln(x+r,y+h,x+w-r,y+h);ln(x+w,y+h-r,x+w,y+r);return P(sm(q),col,lw)}
function circ(x,y,a,b,col,lw=5){const q=[];for(let i=0;i<14;i++){const t=-Math.PI/2-i/14*2*Math.PI;q.push([x+Math.cos(t)*(a+rnd()*5),y+Math.sin(t)*(b+rnd()*5)])}return P(sm(q),col,lw)}
const st=(p,t0,t1,o={})=>add('stroke',p,t0,t1,o),rc=(e)=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height,cx:r.x+r.width/2}};
const at=(e,s)=>{const i=e.t.indexOf(s);if(i<0)console.error('AT '+s);return e.st+(e.c?e.c[Math.max(0,i)]:e.d*Math.max(0,i)/e.t.length)};
function dots(lb,t0,t1,y){const e=T(`${lb} <span class=dt>●</span> <span class=dt>●</span> <span class=dt>●</span>`,540,y,46,{col:GN});fade(e,t0);e.querySelectorAll('.dt').forEach((d,i)=>add('dot',d,t0+(t1-t0)*i/3,t0+(t1-t0)*i/3+.01));return e}
function pic(k,y,h,t0){const v=IM[k],e=T(v,540,y,h*.82,{css:`height:${h}px;line-height:${h}px;`});const s=e.querySelector('svg');if(s)s.style.height=h+'px';add('pop',e,t0,t0+.4);return e}
// Дарс рақами dars.html да: <script>var KITOB={qism:1,dars:2}</script>
function head(s){const n=(x)=>`<span style="background:${GD};color:#fff;border-radius:30px;padding:2px 20px;font-size:.8em">${x}</span>`;T(`Мабдаул қироат ${n(KITOB.qism+'-қисм')} ${n(KITOB.dars+'-дарс')}`,540,146,46);T(s,540,218,34,{col:GR})}
function link(a,b,t0,y0){const A=rc(a),B=rc(b),y=y0;const d=`M${A.cx} ${y}Q${(A.cx+B.cx)/2} ${y-70} ${B.cx} ${y}`;const p=P(d,GD,4,0,'1 12');fade(p,t0);for(const c of[A,B]){const q=P(`M${c.cx} ${y}l.1 0`,GD,15);fade(q,t0)}}
function sent(s,y,sz,t0,t1){const e=T(words(s),540,y,sz,{c:'a',mx:1000});wr(e,t0,t1);return{e,w:[...e.querySelectorAll('.wd')]}}
const gold=(w,t)=>add('gold',w.querySelector('.lc'),t,t+.4);
const B={
 1:([a],s)=>{T('ДАРС',540,330,44,{col:BR,css:'letter-spacing:6px'});st(circ(540,520,122,112,GD,7),.2+a.st,1.1+a.st,{hand:1});const n=T('1',540,420,146,{col:GD,css:'font-family:NSf;'});fade(n,a.st+.7);
  const t=T('الدَّرْسُ الْأَوَّلُ',540,690,150,{c:'a'});wr(t,a.st+1.2,a.st+3.1);fade(T('«Мабдаул қироат» · 1-қисм',540,1000,50,{col:BR}),a.st+3);
  [['«бу»','هَذَا / هَذِهِ','бу'],['«қаерда»','أَيْنَ؟','қаерда?'],['«ол»','خُذْ، هَاتِ','ол, келтир']].forEach(([m,ar,uz],i)=>{const y=1150+i*170,q=at(a,m)-.1;st(rr(120,y,840,152,i%2?NV:GD),q,q+.6);wr(T(ar,690,y+8,74,{c:'a'}),q+.1,q+.8,{hand:0});fade(T(uz,320,y+42,48,{col:BR}),q+.2)})},
 ttl:([a],s)=>{head(s.h);wr(T(s.t,540,760,100,{css:'font-family:NSf;'}),a.st+.2,a.st+1.6,{rtl:0});fade(T(s.u,540,955,48,{col:BR,wrap:900}),a.st+1.6);const p=P('M300 922Q540 902 780 924',GD,7);st(p,a.st+1.6,a.st+2)},
 word:([a,u],s)=>{head(`Янги сўзлар · ${s.i+1}/9`);pic(IW[s.i],480,300,a.st);const{e}=sent(a.t,820,200,a.st,a.st+Math.max(.9,a.d));const r=rc(e);fade(T(u.t.replace('.',''),540,1230,66,{c:'pill',css:'color:#fff;'}),u.st);st(P(`M${r.x+40} 1190Q540 1172 ${r.x+r.w-40} 1192`,GD,7),u.st,u.st+.5);dots('Такрорланг',u.st+u.d,u.e,1400)},
 rule:(v,s)=>{head('Қоида');const[a,b,c,d,e,f,g]=v;wr(T('Ҳар бир исм:',540,320,72,{css:'font-family:NSf;'}),a.st+.8,a.st+2,{rtl:0});
  const p=at(a,'музаккар')-.1,q=at(a,'муаннас')-.1;st(rr(80,470,440,440,NV),p,p+.9,{hand:1});fade(T('Музаккар',300,500,54),p+.4);fade(T('эркак жинси',300,575,38,{col:GR}),p+.8);
  st(rr(560,470,440,440,GD),q,q+.9,{hand:1});fade(T('Муаннас',780,500,54,{col:GD}),q+.4);fade(T('аёл жинси',780,575,38,{col:GR}),q+.8);
  wr(T('هَذَا',300,650,130,{c:'a'}),b.st,b.st+.9);wr(T('هَذِهِ',780,650,130,{c:'a',col:GD}),d.st,d.st+.9);
  const z=at(e,'сўз охир');fade(T('Муаннас белгиси:',430,990,50,{col:BR}),e.st+.2);wr(T('ة',760,930,130,{c:'a',col:GD}),z,z+.6);st(circ(760,1050,80,72,GD),z+.7,z+1.4,{hand:1});
  const x=sent(f.t,1170,140,f.st,f.st+Math.max(1,f.d)),y=sent(g.t,1430,140,g.st,g.st+Math.max(1,g.d));const l=rc(y.w[1].querySelector('.lc'));gold(y.w[1],g.st+1.1);st(circ(l.cx,l.y+l.h*.52,l.w/2+34,78,GD),g.st+1.1,g.st+1.7)},
 sen:([a,u],s)=>{const i=s.i,[lb,ir]=IRB[i];head(`Дарс матни · ${i+1}/14`);pic(IS[i],330,230,a.st);const{e,w}=sent(a.t,600,150,a.st,a.st+Math.max(1,a.d));const E=rc(e),yb=E.y+E.h;
  fade(T(u.t.replace('? Ч','? – Ч'),540,yb+92,58,{col:BR}),u.st);
  link(w[0],w[1],a.st+Math.max(1,a.d)-.1,E.y+8);
  const t0=u.st+.5;w.forEach((x,k)=>{const r=rc(x),g=ir.some(z=>z[0]===k),t=t0+k*.55;st(rr(r.x-7,E.y+E.h*.12,r.w+12,E.h*.8,g?GD:NV,4),t,t+.5,{hand:g?1:0});fade(T(lb[k],Math.max(150,Math.min(930,r.cx)),yb+8,34,{col:g?GD:NV,mx:Math.max(210,r.w+60)}),t+.2);if(g)gold(x,t+.4)});
  const y=yb+215,t1=t0+w.length*.55,ws=a.t.replace(/[.؟]/g,'').split(' ').filter(z=>z);
  const h=ir.map(([k,x],n)=>`<div style="${n?'margin-top:14px':''}"><span style="color:${GD};font-weight:700">${ws[k]}:</span> `+x.split(' ').map(z=>`<span class=iw>${z}</span>`).join(' ')+'</div>').join('');
  const X=T(h,540,y+34,ir.length>1?50:56,{c:'a',wrap:900,css:'line-height:1.75;text-wrap:balance;'}),H=X.offsetHeight+70;fade(X,t1);
  const bx=document.createElement('div');bx.className='box';bx.style.cssText=`left:60px;top:${y}px;width:960px;height:${H}px;background:#dfe4e0aa`;$('st').prepend(bx);fade(bx,t1-.2);st(rr(60,y,960,H,NV),t1-.3,t1+.5);
  fade(T('الإعراب',870,y-32,38,{c:'pill',top:1,css:'color:#fff;font-family:Tj;'}),t1);const I=[...X.querySelectorAll('.iw')],D=Math.min(1.9,I.length*.17);I.forEach((z,n)=>fade(z,t1+.35+n*D/I.length));
  dots('Такрорланг',u.st+u.d,u.e,1640)},
 quiz:([u,a],s)=>{head(`Ўзингизни синанг · ${s.j+1}/5`);pic(IS[s.i],400,260,u.st);wr(T(u.t,540,740,78,{css:'font-family:NSf;'}),u.st,u.st+Math.max(.8,u.d),{rtl:0});
  const f=rr(100,960,880,330,GR,4);f.setAttribute('stroke-dasharray','14 14');fade(f,u.st);const q=T('؟',540,1010,150,{c:'a',col:GR});fade(q,u.st+.2);out(q,a.st-.15);dots('Арабчасини айтинг',u.st+u.d,a.st,1400);
  const{w}=sent(a.t,980,150,a.st,a.st+Math.max(1,a.d));gold(w[w.length-1],a.st+a.d);st(rr(100,960,880,330,GD,6),a.st+a.d,a.st+a.d+.7)},
 all:(v,s)=>{head('Матнни қайта тинглаш');v.forEach((a,i)=>{const y=290+i*110,e=T(words(a.t),540,y,64,{c:'a'});const r=rc(e);add('dim',e,v[0].st+i*.05,v[0].st+i*.05+.3);add('hi',e,a.st-.1,a.e-.15);const p=rr(r.x-6,y+4,r.w+12,112,GD,4);st(p,a.st-.1,a.st+.45);out(p,a.e-.25)})},
 fin:([a],s)=>{head('Хулоса');st(rr(90,560,900,560,BR,6),a.st,a.st+1,{hand:1});fade(T('Ёдлаб олинг',540,528,46,{c:'pill',top:1,css:'color:#fff;'}),a.st+.5);
  wr(T(`هَذَا كِتَابٌ`,540,620,140,{c:'a'}),a.st+1,a.st+2);wr(T(`هَذِهِ مِسْطَرَ<span style="color:${GD}">ةٌ</span>`,540,850,140,{c:'a'}),a.st+2.1,a.st+3.2);
  fade(T('Дарс тугади. Саломат бўлинг!',540,1230,58,{css:'font-family:NSf;'}),a.st+3.3);fade(T('Кейингиси: 2-дарс',540,1340,44,{col:BR}),a.st+3.8)}
};
function init(ev){EV=ev;let w='';for(let i=0;i<4;i++){w+=`<path d="M430 ${-10-i*9}C640 ${40+i*10} 800 ${40-i*6} 1100 ${190+i*16}"/><path d="M-10 ${1712+i*10}C260 ${1660+i*12} 420 ${1850-i*8} 800 ${1935+i*6}"/>`}$('bg').innerHTML=w;
 const S=(s)=>ev.filter(e=>e.s===s),A=(f,v,o={})=>SC.push({f,v,...o,a:v[0].st,b:v[v.length-1].e});
 A(1,S(1));let v=S(2);A('ttl',[v[0]],{t:'Янги сўзлар',u:'Эшитинг ва такрорланг',h:'9 та сўз'});for(let i=0;i<9;i++)A('word',v.slice(1+2*i,3+2*i),{i});A('rule',S(3));
 v=S(4);A('ttl',[v[0]],{t:'Дарс матни',u:'Гапни эшитинг, эъробини кўринг, такрорланг',h:'14 та гап'});for(let i=0;i<14;i++)A('sen',v.slice(1+2*i,3+2*i),{i});
 v=S(5);A('ttl',[v[0]],{t:'Ўзингизни синанг',u:'Ўзбекчасини эшитинг, арабчасини айтинг',h:'5 та савол'});[0,2,4,5,9].forEach((i,j)=>A('quiz',v.slice(1+2*j,3+2*j),{i,j}));
 v=S(6);A('ttl',[v[0]],{t:'Баракалла!',u:'Энди матнни бошидан охиригача тингланг',h:'Матнни қайта тинглаш'});A('all',v.slice(1,15));A('fin',[v[15]]);return SC.map(s=>[s.f,s.a,s.b])}
// Ўнг қўл: орқа томони бизга, кафти досқага қараган; ручка учи (0,0) чап юқорида, енги пастки ўнгдан келади
$('hd').innerHTML=`<defs><linearGradient id=sl gradientUnits=userSpaceOnUse x1=270 y1=220 x2=420 y2=415><stop offset=0 stop-color="#123f78"/><stop offset=.45 stop-color="#2d5a96"/><stop offset=1 stop-color="#2d5a96" stop-opacity=0 /></linearGradient></defs><g id=hg><path d="M236 262L312 186L470 372L372 462Z" fill="url(#sl)"/><path d="M226 254L304 176L326 200L248 278Z" fill="#1a1f2b" stroke="#1a1f2b" stroke-width="8" stroke-linejoin="round"/><path d="M236 108Q236 62 214 46" stroke="#3a2a20" stroke-width="39" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M236 108Q236 62 214 46" stroke="#edc09a" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M208 96Q204 44 178 26" stroke="#3a2a20" stroke-width="42" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M208 96Q204 44 178 26" stroke="#edc09a" stroke-width="33" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M182 92Q170 36 138 18Q112 10 92 22" stroke="#3a2a20" stroke-width="43" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M182 92Q170 36 138 18Q112 10 92 22" stroke="#edc09a" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M150 92C166 66 190 60 212 68C240 72 256 92 266 118C276 146 288 160 302 178L230 252C206 246 184 238 164 222C138 200 122 178 124 156C126 140 138 112 150 92Z" fill="#edc09a" stroke="#3a2a20" stroke-width="5" stroke-linejoin="round"/><path d="M150 196Q104 160 82 118Q68 92 54 70" stroke="#3a2a20" stroke-width="43" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M166 199L150 196Q104 160 82 118Q68 92 54 70" stroke="#edc09a" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M43 74Q46 60 57 60Q64 66 67 78Q58 88 50 86Z" fill="#f8dcc4" stroke="#d9a67e" stroke-width="2.5"/><g transform="rotate(-50)"><path d="M0 0L-10 30H10Z" fill="#dfe6ee" stroke="#1a2c48" stroke-width="3" stroke-linejoin="round"/><rect x="-13" y="30" width="26" height="214" rx="9" fill="#123f78" stroke="#0a2448" stroke-width="3"/><rect x="-13" y="40" width="26" height="9" fill="#c79a2a"/><rect x="2" y="56" width="5" height="170" rx="2" fill="#4f7fbd"/></g><path d="M160 98Q136 52 108 36Q84 24 60 32" stroke="#3a2a20" stroke-width="42" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M170 110Q137 52 108 36Q84 24 60 32" stroke="#edc09a" stroke-width="33" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M47 33Q48 21 60 20Q74 19 80 25Q78 36 68 38Q56 42 47 33Z" fill="#f8dcc4" stroke="#d9a67e" stroke-width="2.5"/><path d="M110 27Q118 32 118 42M118 32Q125 37 125 47" stroke="#d9a67e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M196 92Q206 84 218 92M226 104Q236 98 246 108M160 84Q168 76 180 82" stroke="#d9a67e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M92 112Q86 118 78 118" stroke="#d9a67e" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
const mix=(a,b,p)=>`color-mix(in srgb, ${b} ${Math.round(p*100)}%, ${a})`;
function frame(t){const s=SC.find(s=>t>=s.a-1e-6&&t<s.b-1e-6)||SC[SC.length-1];
 if(s!==cur){cur=s;$('st').innerHTML='';$('ov').innerHTML='';$('tp').innerHTML='';IT=[];sd=1000+SC.indexOf(s)*77;B[s.f](s.v,s);for(const i of IT)if(i.type==='write')i.r=rc(i.el)}
 let hx=null,key=SC.indexOf(s)+'|';const op=cl((s.b-t)/.16);$('st').style.opacity=$('ov').style.opacity=$('tp').style.opacity=op;key+=op.toFixed(2);
 for(const i of IT){const p=cl((t-i.t0)/(i.t1-i.t0)),e=i.el;key+=','+p.toFixed(3);
  if(i.type==='write'){const g=p*108;e.style.visibility=p>0?'visible':'hidden';e.style.maskImage=p>=1?'none':`linear-gradient(to ${i.rtl?'left':'right'},#000 ${g-8}%,transparent ${g}%)`;
   if(i.hand&&t>=i.t0-.15&&t<i.t1+.3){const r=i.r,x=i.rtl?r.x+r.w*(1-p):r.x+r.w*p;hx=[x,r.y+r.h*(.58+.1*Math.sin(p*r.w/26)),t>i.t1?(t-i.t1)/.3:t<i.t0?(i.t0-t)/.15:0]}}
  else if(i.type==='fade'){e.style.opacity=p}
  else if(i.type==='out'){if(p>0)e.style.opacity=1-p}
  else if(i.type==='pop'){e.style.opacity=cl(p*2);const k=p<1?.7+.3*(1+1.6*Math.sin(p*Math.PI)*.25)*ez(p):1;e.style.transform=`translateX(-50%) scale(${k})`}
  else if(i.type==='drop'){e.style.visibility=p>0?'visible':'hidden';e.style.transform=`translate(-50%,${-620*(1-p*p)}px) scale(${1.9-.9*p})`}
  else if(i.type==='stroke'){e.style.visibility=p>0?'visible':'hidden';e.style.strokeDasharray=p<1?`${e._L*ez(p)} ${e._L+9}`:'none';
   if(i.hand&&t>=i.t0-.1&&t<i.t1+.25&&(!hx||hx[2]>0)){const q=e.getPointAtLength(e._L*ez(p));hx=[q.x,q.y,t>i.t1?(t-i.t1)/.25:0]}}
  else if(i.type==='gold')e.style.color=p>0?mix(i.from||NV,i.col||GD,p):'';
  else if(i.type==='dim')e.style.opacity=p;
  else if(i.type==='hi')e.style.color=t>=i.t0&&t<i.t1?GD:NV;
  else if(i.type==='dot')e.style.opacity=p>0?1:.22;}
 const h=$('hg');if(hx){h.style.display='';h.style.opacity=1-hx[2];h.setAttribute('transform',`translate(${hx[0].toFixed(1)} ${(hx[1]+hx[2]*60).toFixed(1)}) scale(.75)`);key+='H'+hx.map(x=>x.toFixed(2))}else h.style.display='none';
 return key}
